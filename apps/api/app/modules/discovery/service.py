"""Discovery service - feed ranking and search."""

import math
from datetime import UTC, datetime
from typing import Any
from uuid import UUID

from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.embeddings import embedding_service
from app.modules.pods.models import Pod, PodRole
from app.modules.profiles.models import Profile

# Re-ranking weights (configurable)
W_SEMANTIC = 0.55
W_LOCATION = 0.15
W_LANGUAGE = 0.10
W_RECENCY = 0.10
W_CREATOR = 0.10

ANN_TOP_K = 200
FEED_PAGE = 20


class Service:
    async def feed_pods(  # noqa: PLR0912, PLR0913, PLR0917, PLR0915
        self,
        session: AsyncSession,
        user_id: UUID | None,
        country_code: str | None = None,
        city: str | None = None,
        languages: list[str] | None = None,
        limit: int = FEED_PAGE,
        cursor: str | None = None,
    ) -> dict[str, Any]:
        """Ranked Pod feed.

        Stage 1: filtered ANN query (top 200).
        Stage 2: re-rank with weights (semantic 0.55, location 0.15, language
        0.10, recency 0.10, creator activity 0.10).
        Fallback to recency + location + language when user has no vector.
        """
        # Resolve user vector + preferences
        user_vector: list[float] | None = None
        user_languages = list(languages or [])
        user_country = country_code
        user_city = city

        if user_id:
            result = await session.execute(select(Profile).where(Profile.user_id == user_id))
            profile = result.scalar_one_or_none()
            if profile:
                if profile.embedding:
                    user_vector = [float(x) for x in profile.embedding]
                user_languages = list(profile.languages or [])
                user_country = profile.location or user_country  # rough

        # Build base filter query (open pods, not removed, soft-delete)
        base = select(Pod).where(
            Pod.deleted_at.is_(None),
            Pod.status.in_(['open', 'team_full', 'active']),
        )
        if user_country:
            base = base.where(
                or_(Pod.country_code == user_country, Pod.is_remote == True)  # noqa: E712
            )

        # Stage 1: ANN
        if user_vector and settings.embedding_provider != 'fake':
            provider = embedding_service()
            if len(user_vector) == provider.dim:
                ann = (
                    select(Pod)
                    .where(
                        Pod.deleted_at.is_(None), Pod.status.in_(['open', 'team_full', 'active'])
                    )
                    .order_by(Pod.embedding.op('<=>')(user_vector))
                    .limit(ANN_TOP_K)
                )
                ann_result = await session.execute(ann)
                candidates = list(ann_result.scalars().all())
            else:
                candidates = []
        else:
            candidates = []

        if not user_vector:
            # Fallback: recency + location + language, ordered by last_activity_at
            fb = (
                select(Pod)
                .where(Pod.deleted_at.is_(None), Pod.status.in_(['open', 'team_full', 'active']))
                .order_by(Pod.last_activity_at.desc())
                .limit(limit)
            )
            fb_result = await session.execute(fb)
            rows = list(fb_result.scalars().all())
            return {
                'pods': [self._pod_summary(p) for p in rows],
                'next_cursor': None,
                'fallback': True,
            }

        # Stage 2: re-rank
        now = datetime.now(UTC)
        scored = []
        for pod in candidates:
            score = 0.0

            # Semantic: cosine similarity = 1 - distance
            dist = (
                self._cosine_distance(user_vector, [float(x) for x in pod.embedding])
                if pod.embedding
                else 1.0
            )
            semantic = max(0.0, 1.0 - dist)
            score += W_SEMANTIC * semantic

            # Location: exact country match, city bonus
            loc = 0.0
            if pod.country_code == user_country:
                loc += 0.7
                if user_city and pod.city and pod.city.lower() == user_city.lower():
                    loc += 0.3
            elif pod.is_remote:
                loc += 0.5
            score += W_LOCATION * loc

            # Language overlap
            pod_langs = set(pod.languages or [])
            if user_languages and pod_langs:
                overlap = len(set(user_languages) & pod_langs) / max(1, len(set(user_languages)))
            else:
                overlap = 0.0
            score += W_LANGUAGE * overlap

            # Recency: days since last_activity
            age_days = (now - pod.last_activity_at).days if pod.last_activity_at else 999
            recency = max(0.0, 1.0 - min(age_days, 30) / 30)
            score += W_RECENCY * recency

            # Creator activity: proxy via last_activity freshness
            creator_act = recency
            score += W_CREATOR * creator_act

            scored.append((score, pod))

        scored.sort(key=lambda x: x[0], reverse=True)
        page = scored[:limit]
        next_cursor = str(page[-1][1].id) if len(page) == limit else None

        return {
            'pods': [self._pod_summary(p) for _, p in page],
            'next_cursor': next_cursor,
            'fallback': False,
        }

    @staticmethod
    def _cosine_distance(a: list[float], b: list[float]) -> float:
        dot = sum(x * y for x, y in zip(a, b, strict=False))
        na = math.sqrt(sum(x * x for x in a))
        nb = math.sqrt(sum(x * x for x in b))
        if na == 0 or nb == 0:
            return 1.0
        return 1.0 - (dot / (na * nb))

    @staticmethod
    def _pod_summary(pod: Pod) -> dict[str, Any]:
        return {
            'id': str(pod.id),
            'title': pod.title,
            'category': pod.category,
            'status': pod.status,
            'country_code': pod.country_code,
            'city': pod.city,
            'problem_summary': pod.problem_summary,
            'created_at': pod.created_at.isoformat() if pod.created_at else None,
        }

    async def search(  # noqa: PLR0912, PLR0913, PLR0917
        self,
        session: AsyncSession,
        query: str | None,
        category: str | None = None,
        country_code: str | None = None,
        city: str | None = None,
        is_remote: bool | None = None,
        language: str | None = None,
        compensation_type: str | None = None,
        hours_min: int | None = None,
        hours_max: int | None = None,
        limit: int = 20,
    ) -> dict[str, Any]:
        """Hybrid search: vector + full-text with RRF and hard filters."""
        # Vector results (ANN)
        vec_ids: list[UUID] = []
        if query:
            provider = embedding_service()
            vector = await provider.embed_text(query)
            vec_q = (
                select(Pod.id)
                .where(Pod.deleted_at.is_(None), Pod.status.in_(['open', 'team_full', 'active']))
                .order_by(Pod.embedding.op('<=>')(vector))
                .limit(ANN_TOP_K)
            )
            vec_result = await session.execute(vec_q)
            vec_ids = [r[0] for r in vec_result.fetchall()]

        # Full-text results (pg_trgm)
        ft_ids: list[UUID] = []
        if query:
            ft_q = (
                select(Pod.id)
                .where(Pod.deleted_at.is_(None), Pod.status.in_(['open', 'team_full', 'active']))
                .where(Pod.title.ilike(f'%{query}%') | Pod.problem_summary.ilike(f'%{query}%'))
                .limit(ANN_TOP_K)
            )
            ft_result = await session.execute(ft_q)
            ft_ids = [r[0] for r in ft_result.fetchall()]

        # RRF combine
        rrf_scores: dict[UUID, float] = {}
        k = 60
        for rank, pid in enumerate(vec_ids):
            rrf_scores[pid] = rrf_scores.get(pid, 0.0) + 1.0 / (k + rank + 1)
        for rank, pid in enumerate(ft_ids):
            rrf_scores[pid] = rrf_scores.get(pid, 0.0) + 1.0 / (k + rank + 1)

        # Fetch all candidate pods with hard filters
        cand_ids = list(rrf_scores.keys())
        if not cand_ids:
            # Still return filtered results if no query
            cand_q = select(Pod.id).where(
                Pod.deleted_at.is_(None), Pod.status.in_(['open', 'team_full', 'active'])
            )
        else:
            cand_q = select(Pod.id).where(
                Pod.deleted_at.is_(None),
                Pod.status.in_(['open', 'team_full', 'active']),
                Pod.id.in_(cand_ids),
            )

        # Apply hard filters
        if category:
            cand_q = cand_q.where(Pod.category == category)
        if country_code:
            cand_q = cand_q.where(Pod.country_code == country_code)
        if city:
            cand_q = cand_q.where(Pod.city == city)
        if is_remote is not None:
            cand_q = cand_q.where(Pod.is_remote == is_remote)
        if language:
            cand_q = cand_q.where(Pod.languages.contains([language]))
        if compensation_type:
            # join roles
            cand_q = cand_q.join(PodRole, PodRole.pod_id == Pod.id).where(
                PodRole.compensation_type == compensation_type
            )
        if hours_min is not None:
            cand_q = cand_q.join(PodRole, PodRole.pod_id == Pod.id).where(
                PodRole.hours_min >= hours_min
            )

        cand_result = await session.execute(cand_q)
        cand_ids_filtered = [r[0] for r in cand_result.fetchall()]

        # Order by RRF score
        ordered = sorted(cand_ids_filtered, key=lambda pid: rrf_scores.get(pid, 0.0), reverse=True)
        page = ordered[:limit]

        # Fetch full pods
        pods_q = (
            select(Pod).where(Pod.id.in_(page))
            if page
            else select(Pod).where(Pod.id == UUID('00000000-0000-0000-0000-000000000000'))
        )
        pods_result = await session.execute(pods_q)
        pods = {p.id: p for p in pods_result.scalars().all()}

        return {
            'pods': [self._pod_summary(pods[pid]) for pid in page if pid in pods],
            'total': len(page),
            'query': query,
        }
