"""Application settings via pydantic-settings. All config from environment variables."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')

    # App
    environment: str = 'development'
    secret_key: str = 'change-me-in-production'
    debug: bool = False

    # Database (asyncpg)
    database_url: str = 'postgresql+asyncpg://bumpo:bumpo@localhost:5432/bumpo'

    # Redis
    redis_url: str = 'redis://localhost:6379/0'

    # JWT
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 30
    algorithm: str = 'HS256'

    # Password hashing (argon2id)
    argon2_time_cost: int = 3
    argon2_memory_cost: int = 65536
    argon2_parallelism: int = 4

    # CORS
    cors_origins: str = 'http://localhost:3000,http://localhost:19006'

    # Sentry (optional)
    sentry_dsn: str = ''

    # ARQ
    arq_max_jobs: int = 10

    # Embeddings provider (fake | hosted)
    embedding_provider: str = 'fake'
    embedding_model: str = 'bumpo-fake-v1'
    embedding_dim: int = 1024
    embedding_api_url: str = ''
    embedding_api_key: str = ''

    # HNSW
    hnsw_m: int = 16
    hnsw_ef_construction: int = 64

    # SMTP (stubbed)
    smtp_host: str = ''
    smtp_port: int = 587
    smtp_user: str = ''
    smtp_pass: str = ''

    # Outbox poller interval (seconds)
    outbox_poll_interval: int = 2


settings = Settings()
