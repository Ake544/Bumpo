.PHONY: help install dev api realtime worker web mobile migrate revision test lint generate-client up down precommit

help:
	@echo "Bumpo monorepo commands"
	@echo ""
	@echo "  install         Install all dependencies (pnpm + uv)"
	@echo "  dev             Start api, realtime, worker, web (concurrently)"
	@echo "  api             Start FastAPI backend"
	@echo "  realtime        Start WebSocket server"
	@echo "  worker          Start ARQ worker"
	@echo "  web             Start Next.js dev server"
	@echo "  mobile          Start Expo dev server"
	@echo "  migrate         Run Alembic migrations to head"
	@echo "  revision        Create a new Alembic revision (arg M=message)"
	@echo "  test            Run backend tests (pytest)"
	@echo "  lint            Run ruff + prettier + eslint"
	@echo "  typecheck       Run mypy + tsc --noEmit"
	@echo "  generate-client Regenerate the TypeScript API client from OpenAPI"
	@echo "  up              Start docker compose services"
	@echo "  down            Stop docker compose services"
	@echo "  precommit       Run ruff check/format + prettier check"

install:
	pnpm install
	cd apps/api && uv sync --dev

dev:
	pnpm --filter @bumpo/api dev-api &
	pnpm --filter @bumpo/api dev-realtime &
	pnpm --filter @bumpo/api dev-worker &
	pnpm --filter @bumpo/web dev

api:
	cd apps/api && uv run uvicorn app.main:app --reload --port 8000

realtime:
	cd apps/api && uv run uvicorn app.realtime.main:app --reload --port 8001

worker:
	cd apps/api && uv run arq app.worker.settings:WorkerSettings

web:
	cd apps/web && pnpm dev

mobile:
	cd apps/mobile && pnpm expo start

migrate:
	cd apps/api && uv run alembic upgrade head

revision:
	cd apps/api && uv run alembic revision --autogenerate -m "$(M)"

test:
	cd apps/api && uv run pytest

lint:
	cd apps/api && uv run ruff check . && uv run ruff format --check .
	pnpm --filter @bumpo/* exec prettier --check .

typecheck:
	cd apps/api && uv run mypy .
	pnpm --filter @bumpo/* exec tsc --noEmit

generate-client:
	cd apps/api && uv run python scripts/generate_openapi_client.py

up:
	docker compose up -d

down:
	docker compose down

precommit:
	cd apps/api && uv run ruff check . && uv run ruff format .
	pnpm --filter @bumpo/* exec prettier --write .
