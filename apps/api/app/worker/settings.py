"""ARQ worker settings.

Defines the job queue, redis connection, and cron jobs for background workers.
"""

from typing import ClassVar

from arq.connections import RedisSettings

from app.core.config import settings


class WorkerSettings:
    redis_settings = RedisSettings.from_dsn(settings.redis_url)
    max_jobs = settings.arq_max_jobs
    job_timeout = 300

    functions: ClassVar[list[str]] = [
        'app.worker.jobs.process_outbox',
        'app.worker.jobs.embed_profile',
        'app.worker.jobs.embed_pod',
        'app.worker.jobs.send_notification',
        'app.worker.jobs.warm_og_card',
        'app.worker.jobs.archive_stale_pods',
    ]

    cron_jobs: ClassVar[list[dict]] = [
        # archive_stale_pods runs every 24 hours
        {
            'function': 'app.worker.jobs.archive_stale_pods',
            'cron': {'hour': 2, 'minute': 0},
        },
    ]
