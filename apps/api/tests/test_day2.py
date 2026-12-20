"""Day 2: Pods, roles, applications, Accept flow tests.

Requires a test PostgreSQL database (see DATABASE_URL env var).
Run with: DATABASE_URL=postgresql+asyncpg://... uv run pytest tests/test_day2.py
"""

import asyncio

import pytest
from httpx import AsyncClient
from sqlalchemy import text

from app.core.db import async_session

HTTP_OK = 200


@pytest.mark.asyncio
async def test_create_and_publish_pod(client: AsyncClient) -> None:
    # Create draft
    resp = await client.post(
        '/v1/pods',
        json={
            'title': 'FaceCut',
            'problem_summary': 'Need short-form video editing for TikTok',
            'category': 'creator',
            'country_code': 'ET',
            'city': 'Addis Ababa',
            'roles': [
                {
                    'title': 'Short-form editor',
                    'seats': 1,
                    'compensation_type': 'rev_share',
                    'hours_min': 5,
                    'hours_max': 10,
                    'screening_question': 'Which editing app do you use daily?',
                }
            ],
        },
    )
    assert resp.status_code == HTTP_OK
    pod = resp.json()
    assert pod['status'] == 'draft'
    assert len(pod['roles']) == 1
    pod_id = pod['id']

    # Publish with 3-field gate
    resp = await client.post(
        f'/v1/pods/{pod_id}/publish',
        json={'first_deliverable': 'Ten edited reels for pilot client'},
    )
    assert resp.status_code == HTTP_OK
    published = resp.json()
    assert published['status'] == 'open'

    # Verify conversation was created
    async with async_session() as session:
        result = await session.execute(
            text('SELECT id FROM conversations WHERE pod_id = :pod_id'),
            {'pod_id': pod_id},
        )
        conv = result.scalar_one_or_none()
        assert conv is not None

        # Verify outbox event
        result = await session.execute(
            text("SELECT id FROM outbox_events WHERE event_type = 'pod.published'")
        )
        assert result.scalar_one_or_none() is not None

    # Cleanup
    async with async_session() as session:
        await session.execute(
            text('DELETE FROM outbox_events WHERE payload::text LIKE :pid'),
            {'pid': f'%{pod_id}%'},
        )
        await session.execute(
            text(
                'DELETE FROM conversation_members WHERE conversation_id IN '
                '(SELECT id FROM conversations WHERE pod_id = :pid)'
            ),
            {'pid': pod_id},
        )
        await session.execute(
            text('DELETE FROM conversations WHERE pod_id = :pid'), {'pid': pod_id}
        )
        await session.execute(text('DELETE FROM pod_roles WHERE pod_id = :pid'), {'pid': pod_id})
        await session.execute(text('DELETE FROM pods WHERE id = :pid'), {'pid': pod_id})
        await session.commit()


@pytest.mark.asyncio
async def test_publish_missing_gate_fields(client: AsyncClient) -> None:
    # Create draft without problem_summary
    resp = await client.post(
        '/v1/pods',
        json={
            'title': 'No Summary Pod',
            'category': 'startup',
            'country_code': 'ET',
        },
    )
    assert resp.status_code == HTTP_OK
    pod_id = resp.json()['id']

    # Try publish without problem_summary - should fail gate
    resp = await client.post(
        f'/v1/pods/{pod_id}/publish',
        json={'first_deliverable': 'Some deliverable'},
    )
    assert resp.status_code == 400  # noqa: PLR2004

    # Cleanup
    async with async_session() as session:
        await session.execute(text('DELETE FROM pods WHERE id = :pid'), {'pid': pod_id})
        await session.commit()


@pytest.mark.asyncio
async def test_apply_and_accept_atomic(client: AsyncClient) -> None:  # noqa: PLR0915
    # Create and publish a pod with one role
    resp = await client.post(
        '/v1/pods',
        json={
            'title': 'Test Pod',
            'problem_summary': 'Test problem',
            'category': 'sprint',
            'country_code': 'ET',
            'roles': [
                {
                    'title': 'Tester',
                    'seats': 1,
                    'compensation_type': 'equity',
                }
            ],
        },
    )
    assert resp.status_code == HTTP_OK
    pod = resp.json()
    pod_id = pod['id']
    role_id = pod['roles'][0]['id']

    # Publish
    await client.post(
        f'/v1/pods/{pod_id}/publish',
        json={'first_deliverable': 'Test deliverable'},
    )

    # Two users signup
    await client.post(
        '/v1/auth/signup',
        json={
            'email': 'applicant1@example.com',
            'password': 'securepass123',
            'country_code': 'ET',
        },
    )
    await client.post(
        '/v1/auth/signup',
        json={
            'email': 'owner@example.com',
            'password': 'securepass123',
            'country_code': 'ET',
        },
    )

    # Login as applicant
    resp = await client.post(
        '/v1/auth/login',
        json={'email': 'applicant1@example.com', 'password': 'securepass123'},
    )
    applicant_token = resp.json()['access_token']

    # Apply to role
    resp = await client.post(
        f'/v1/roles/{role_id}/applications',
        json={'quick_pitch': 'I can test this well'},
    )
    assert resp.status_code == HTTP_OK
    application = resp.json()
    application_id = application['id']

    # Duplicate application should fail
    resp = await client.post(
        f'/v1/roles/{role_id}/applications',
        json={'quick_pitch': 'I can test this well'},
    )
    assert resp.status_code == 409  # noqa: PLR2004

    # Login as owner
    resp = await client.post(
        '/v1/auth/login',
        json={'email': 'owner@example.com', 'password': 'securepass123'},
    )
    owner_token = resp.json()['access_token']

    # List applications (owner only)
    resp = await client.get(
        f'/v1/pods/{pod_id}/applications',
        headers={'Authorization': f'Bearer {owner_token}'},
    )
    assert resp.status_code == HTTP_OK
    assert len(resp.json()) == 1

    # Accept the application
    resp = await client.post(
        f'/v1/applications/{application_id}/accept',
        headers={'Authorization': f'Bearer {applicant_token}'},
    )
    assert resp.status_code == HTTP_OK
    accepted = resp.json()
    assert accepted['status'] == 'accepted'
    assert accepted['seats_filled'] == 1
    assert accepted['role_is_open'] is False  # seat filled
    assert accepted['pod_status'] == 'team_full'  # no open roles remain

    # Verify pod_member inserted
    async with async_session() as session:
        result = await session.execute(
            text('SELECT count(*) FROM pod_members WHERE pod_id = :pid'),
            {'pid': pod_id},
        )
        assert result.scalar() == 1

        # Verify system message
        result = await session.execute(text("SELECT body FROM messages WHERE kind = 'system'"))
        msg = result.scalar_one_or_none()
        assert msg is not None
        assert 'joined the Pod' in msg

        # Verify dm_unlocks
        result = await session.execute(text('SELECT count(*) FROM dm_unlocks'))
        assert result.scalar() == 1

        # Verify outbox events
        result = await session.execute(
            text("SELECT count(*) FROM outbox_events WHERE event_type = 'application.accepted'")
        )
        assert result.scalar() == 1

    # Cleanup
    async with async_session() as session:
        await session.execute(
            text('DELETE FROM outbox_events WHERE payload::text LIKE :pid'),
            {'pid': f'%{pod_id}%'},
        )
        await session.execute(text('DELETE FROM dm_unlocks'))
        await session.execute(text('DELETE FROM messages'))
        await session.execute(text('DELETE FROM conversation_members'))
        await session.execute(
            text('DELETE FROM conversations WHERE pod_id = :pid'), {'pid': pod_id}
        )
        await session.execute(text('DELETE FROM pod_members WHERE pod_id = :pid'), {'pid': pod_id})
        await session.execute(
            text('DELETE FROM applications WHERE role_id = :rid'), {'rid': role_id}
        )
        await session.execute(text('DELETE FROM pod_roles WHERE pod_id = :pid'), {'pid': pod_id})
        await session.execute(text('DELETE FROM pods WHERE id = :pid'), {'pid': pod_id})
        await session.execute(
            text("DELETE FROM users WHERE email IN ('applicant1@example.com', 'owner@example.com')")
        )
        await session.commit()


@pytest.mark.asyncio
async def test_accept_concurrency_no_overfill(client: AsyncClient) -> None:
    """Two simultaneous accepts for a 1-seat role must not overfill."""
    # Create pod with 1-seat role
    resp = await client.post(
        '/v1/pods',
        json={
            'title': 'Concurrency Test',
            'problem_summary': 'Test concurrency',
            'category': 'sprint',
            'country_code': 'ET',
            'roles': [{'title': 'Solo Role', 'seats': 1}],
        },
    )
    assert resp.status_code == HTTP_OK
    pod = resp.json()
    pod_id = pod['id']
    role_id = pod['roles'][0]['id']
    await client.post(
        f'/v1/pods/{pod_id}/publish',
        json={'first_deliverable': 'Deliverable'},
    )

    # Two applicants signup
    for email in ['concur1@example.com', 'concur2@example.com']:
        await client.post(
            '/v1/auth/signup',
            json={'email': email, 'password': 'securepass123', 'country_code': 'ET'},
        )

    # Both apply
    tokens = []
    for email in ['concur1@example.com', 'concur2@example.com']:
        resp = await client.post(
            '/v1/auth/login',
            json={'email': email, 'password': 'securepass123'},
        )
        tokens.append(resp.json()['access_token'])

    # Both apply to the same role
    apps = []
    for token in tokens:
        resp = await client.post(
            f'/v1/roles/{role_id}/applications',
            json={'quick_pitch': 'I want this role'},
            headers={'Authorization': f'Bearer {token}'},
        )
        apps.append(resp.json()['id'])

    # Both accept simultaneously - only one should succeed
    async def accept(client: AsyncClient, app_id: str, token: str) -> int:
        resp = await client.post(
            f'/v1/applications/{app_id}/accept',
            headers={'Authorization': f'Bearer {token}'},
        )
        return resp.status_code

    results = await asyncio.gather(
        accept(client, apps[0], tokens[0]),
        accept(client, apps[1], tokens[1]),
    )

    # Exactly one should succeed (200), the other should get 409 (role full)
    success_count = sum(1 for r in results if r == HTTP_OK)
    assert success_count == 1, f'Expected exactly 1 success, got {results}'

    # Verify seats_filled == 1
    async with async_session() as session:
        result = await session.execute(
            text('SELECT seats_filled FROM pod_roles WHERE id = :rid'),
            {'rid': role_id},
        )
        assert result.scalar() == 1

    # Cleanup
    async with async_session() as session:
        await session.execute(
            text("DELETE FROM users WHERE email IN ('concur1@example.com', 'concur2@example.com')")
        )
        await session.execute(
            text('DELETE FROM outbox_events WHERE payload::text LIKE :pid'),
            {'pid': f'%{pod_id}%'},
        )
        await session.execute(text('DELETE FROM pod_members WHERE pod_id = :pid'), {'pid': pod_id})
        await session.execute(
            text('DELETE FROM conversations WHERE pod_id = :pid'), {'pid': pod_id}
        )
        await session.execute(
            text('DELETE FROM applications WHERE role_id = :rid'), {'rid': role_id}
        )
        await session.execute(text('DELETE FROM pod_roles WHERE pod_id = :pid'), {'pid': pod_id})
        await session.execute(text('DELETE FROM pods WHERE id = :pid'), {'pid': pod_id})
        await session.commit()


@pytest.mark.asyncio
async def test_list_own_pods(client: AsyncClient) -> None:
    # Signup and login as owner
    await client.post(
        '/v1/auth/signup',
        json={
            'email': 'owner2@example.com',
            'password': 'securepass123',
            'country_code': 'ET',
        },
    )
    resp = await client.post(
        '/v1/auth/login',
        json={'email': 'owner2@example.com', 'password': 'securepass123'},
    )
    token = resp.json()['access_token']

    # Create a pod
    resp = await client.post(
        '/v1/pods',
        json={
            'title': 'Owned Pod',
            'problem_summary': 'Test',
            'category': 'startup',
            'country_code': 'ET',
        },
    )
    assert resp.status_code == HTTP_OK

    # List own pods
    resp = await client.get('/v1/pods/me', headers={'Authorization': f'Bearer {token}'})
    assert resp.status_code == HTTP_OK

    # Cleanup
    async with async_session() as session:
        await session.execute(text("DELETE FROM users WHERE email = 'owner2@example.com'"))
        await session.commit()
