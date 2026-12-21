"""Embeddings service interface.

Pluggable provider. A fake deterministic provider is used for tests and local
dev. A documented slot exists for BGE-M3 / multilingual-e5 or a hosted API.
"""

from abc import ABC, abstractmethod
from typing import cast

import numpy as np

from app.core.config import settings


class EmbeddingProvider(ABC):
    @abstractmethod
    async def embed_text(self, text: str) -> list[float]: ...

    @property
    @abstractmethod
    def model(self) -> str: ...

    @property
    @abstractmethod
    def version(self) -> str: ...

    @property
    @abstractmethod
    def dim(self) -> int: ...


class FakeEmbeddingProvider(EmbeddingProvider):
    """Deterministic fake provider for local dev and tests."""

    def __init__(self, dim: int = 1024, model: str = 'bumpo-fake-v1') -> None:
        self._dim = dim
        self._model = model
        self._version = '1'

    async def embed_text(self, text: str) -> list[float]:
        rng = np.random.default_rng(abs(hash(text)) % (2**32))
        vec = rng.standard_normal(self._dim)
        norm = np.linalg.norm(vec)
        return cast(list[float], (vec / norm).tolist())

    @property
    def model(self) -> str:
        return self._model

    @property
    def version(self) -> str:
        return self._version

    @property
    def dim(self) -> int:
        return self._dim


class HostedEmbeddingProvider(EmbeddingProvider):
    """Hosted API slot for BGE-M3 / multilingual-e5. Documented, not wired."""

    def __init__(self, api_url: str, api_key: str, model: str, dim: int) -> None:
        self._api_url = api_url
        self._api_key = api_key
        self._model = model
        self._dim = dim

    async def embed_text(self, text: str) -> list[float]:
        raise NotImplementedError('Hosted embedding provider not implemented')

    @property
    def model(self) -> str:
        return self._model

    @property
    def version(self) -> str:
        return 'hosted-1'

    @property
    def dim(self) -> int:
        return self._dim


class EmbeddingProviderError(ValueError):
    """Raised when the configured embedding provider is unknown."""

    def __init__(self, provider: str) -> None:
        super().__init__(f'Unknown embedding provider: {provider}')


def embedding_service() -> EmbeddingProvider:
    provider = settings.embedding_provider
    if provider == 'fake':
        return FakeEmbeddingProvider(dim=settings.embedding_dim, model=settings.embedding_model)
    if provider == 'hosted':
        return HostedEmbeddingProvider(
            api_url=settings.embedding_api_url,
            api_key=settings.embedding_api_key,
            model=settings.embedding_model,
            dim=settings.embedding_dim,
        )
    raise EmbeddingProviderError(provider)
