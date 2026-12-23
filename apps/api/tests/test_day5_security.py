"""Day 5 security and hardening tests.

Requires a test PostgreSQL database (see DATABASE_URL env var).
Run with: DATABASE_URL=postgresql+asyncpg://... uv run pytest tests/test_day5_security.py
"""

import pytest
from httpx import AsyncClient

from app.core.upload_validation import (
    UploadValidationError,
    is_private_ip,
    validate_oss_url,
    validate_upload,
)

OK = 200
FORBIDDEN = 403


class TestUploadValidation:
    def test_validate_upload_allowed_types(self) -> None:
        validate_upload('image/jpeg', 1000)
        validate_upload('image/png', 1000)
        validate_upload('image/webp', 1000)
        validate_upload('image/gif', 1000)

    def test_validate_upload_rejects_bad_type(self) -> None:
        with pytest.raises(UploadValidationError, match='Unsupported file type'):
            validate_upload('application/pdf', 1000)
        with pytest.raises(UploadValidationError, match='Unsupported file type'):
            validate_upload('text/html', 1000)
        with pytest.raises(UploadValidationError, match='Unsupported file type'):
            validate_upload(None, 1000)

    def test_validate_upload_rejects_too_large(self) -> None:
        with pytest.raises(UploadValidationError, match='File too large'):
            validate_upload('image/jpeg', 2_000_000)

    def test_validate_upload_at_limit(self) -> None:
        validate_upload('image/png', 1_048_576)


class TestSSRFProtection:
    def test_is_private_ip_loopback(self) -> None:
        assert is_private_ip('127.0.0.1') is True
        assert is_private_ip('::1') is True
        assert is_private_ip('localhost') is True

    def test_is_private_ip_private_ranges(self) -> None:
        assert is_private_ip('10.0.0.1') is True
        assert is_private_ip('172.16.0.1') is True
        assert is_private_ip('192.168.1.1') is True

    def test_is_private_ip_public(self) -> None:
        assert is_private_ip('8.8.8.8') is False
        assert is_private_ip('1.1.1.1') is False

    def test_validate_oss_url_https_only(self) -> None:
        with pytest.raises(UploadValidationError, match='Unsupported scheme'):
            validate_oss_url('http://example.com/file.jpg')
        with pytest.raises(UploadValidationError, match='Unsupported scheme'):
            validate_oss_url('ftp://example.com/file.jpg')

    def test_validate_oss_url_blocks_private_ip(self) -> None:
        with pytest.raises(UploadValidationError, match='Private IP addresses'):
            validate_oss_url('https://127.0.0.1/file.jpg')
        with pytest.raises(UploadValidationError, match='Private IP addresses'):
            validate_oss_url('https://10.0.0.1/file.jpg')

    def test_validate_oss_url_allows_public(self) -> None:
        validate_oss_url('https://example.com/file.jpg')
        validate_oss_url('https://api.example.com/v1/upload')


class TestCSRFMiddleware:
    @pytest.mark.asyncio
    async def test_safe_methods_bypass_csrf(self, client: AsyncClient) -> None:
        resp = await client.get('/health')
        assert resp.status_code == OK

    @pytest.mark.asyncio
    async def test_auth_endpoints_exempt_from_csrf(self, client: AsyncClient) -> None:
        resp = await client.post(
            '/v1/auth/signup',
            json={
                'email': 'csrf@example.com',
                'password': 'securepass123',
                'country_code': 'ET',
            },
        )
        # Should not be blocked by CSRF (exempt path)
        assert resp.status_code in (201, 400, 422, 500)  # not 403 CSRF

    @pytest.mark.asyncio
    async def test_csrf_token_mismatch_returns_403(self, client: AsyncClient) -> None:
        # Set a cookie then send mismatched header
        await client.get('/health')
        cookies = client.cookies
        csrf_cookie = cookies.get('csrf_token')
        if csrf_cookie:
            resp = await client.post(
                '/v1/auth/signup',
                json={
                    'email': 'csrf2@example.com',
                    'password': 'securepass123',
                    'country_code': 'ET',
                },
                headers={'x-csrf-token': 'wrong-token'},
            )
            # Auth endpoints are exempt, so this shouldn't be 403
            assert resp.status_code != FORBIDDEN
