"""Redis token-bucket rate limiter dependency."""

import time
from typing import Any

import redis.asyncio as redis  # type: ignore[import-untyped]
from fastapi import HTTPException, status

from app.core.redis import get_redis


class TokenBucket:
    def __init__(self, redis_client: redis.Redis, key: str, rate: float, capacity: int) -> None:
        self.redis = redis_client
        self.key = key
        self.rate = rate  # tokens per second
        self.capacity = capacity

    async def consume(self, tokens: int = 1) -> bool:
        now = time.time()
        lua = """
        local key = KEYS[1]
        local rate = tonumber(ARGV[1])
        local capacity = tonumber(ARGV[2])
        local now = tonumber(ARGV[3])
        local tokens = tonumber(ARGV[4])
        local data = redis.call('HMGET', key, 'tokens', 'ts')
        local t = tonumber(data[1])
        local ts = tonumber(data[2])
        if t == nil then
            t = capacity
            ts = now
        end
        t = math.min(capacity, t + (now - ts) * rate)
        ts = now
        if t >= tokens then
            t = t - tokens
            redis.call('HMSET', key, 'tokens', t, 'ts', ts)
            return 1
        else
            redis.call('HMSET', key, 'tokens', t, 'ts', ts)
            return 0
        end
        """
        allowed = await self.redis.eval(
            lua,
            1,
            self.key,
            self.rate,
            self.capacity,
            now,
            tokens,
        )
        return bool(allowed)


async def rate_limit(request: Any, key: str, rate: float, capacity: int) -> None:
    redis_client = await get_redis()
    bucket = TokenBucket(redis_client, key, rate, capacity)
    if not await bucket.consume():
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail='Rate limit exceeded',
        )
