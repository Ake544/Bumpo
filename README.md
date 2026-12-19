# Bumpo

**Find your team. Ship your idea.**

Bumpo is a collaboration platform where self-taught builders and creators find teammates, form teams in one click, and ship real projects together. Post a **Pod** (an idea or project), apply to open roles, get matched by skills, location, and language, and work together in a built-in team workspace.

> **Status:** In active development. The v1 target is a launch in Ethiopia, with an architecture ready to expand across Africa and globally.

---

## Table of Contents

- [Why Bumpo](#why-bumpo)
- [Core Features](#core-features)
- [How It Works](#how-it-works)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Development Workflow](#development-workflow)
- [Testing](#testing)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Why Bumpo

Talented people with skills and people with ideas rarely find each other, and when they do, most "teams" fall apart before shipping anything. Bumpo is built around that gap:

- **Semantic matching, not keyword luck.** A video editor listing "Premiere Pro, CapCut, faceless reels" is matched with a Pod asking for a "short-form editor for TikTok automation."
- **Proof of work over résumés.** Profiles are built on links to real work and on verified shipped collaborations.
- **Teams that actually start.** Every Pod needs a clear problem, at least one open role, and a first 14-day deliverable before it can be published.
- **Built for low bandwidth.** Link-based file sharing, compressed images, offline drafts, and lightweight payloads.

---

## Core Features

| Area | Highlights |
|---|---|
| **Onboarding** | Email/password, Google, and Telegram login; required country plus optional city; multi-language profiles; two onboarding paths ("I have an idea" / "I have a skill") |
| **Profiles** | Skills with levels, proof-of-work link cards, availability, verified shipped collabs counter, peer endorsements tied to completed Pods |
| **Pods** | Templates for Startup/MVP, Creator/Automation, and Portfolio/Learning Sprint; structured open roles with hours and compensation type; readiness tags; auto-generated share cards |
| **Discovery** | Personalized "For You" feed using vector similarity, hybrid semantic search with hard filters, a Find a Pod / Find Builders toggle |
| **Applications** | Quick Pitch cards, applicant inbox grouped by role, one-click Accept that auto-creates the team membership and chat access |
| **Workspace** | Pod group chat, match-first direct messages, shared resource links (Drive, GitHub, Figma), a 14-day sprint Kanban, a "Shipped" milestone |
| **Networking** | Skill peer circles and mutual connect requests |
| **Trust & safety** | Rate limiting, reports and moderation queue, member removal, automatic archiving of stale Pods |

---

## How It Works

1. **Post a Pod.** Describe the problem, define open roles, and set the first 14-day deliverable.
2. **Get discovered.** Bumpo embeds the Pod and surfaces it to builders whose skills, languages, and location fit.
3. **Apply with a pitch.** Applicants send a Quick Pitch with a proof-of-work link and a weekly time commitment.
4. **Accept to form the team.** One click adds the member to the roster, fills the role slot, opens the group chat, and sends a notification.
5. **Sprint and ship.** Use the workspace to complete the first deliverable, then mark the Pod as Shipped to award verified collab badges.

---

## Architecture

Bumpo is a **modular monolith** with a few separately deployed processes.

```
 Web (Next.js)        Mobile (React Native / Expo)
        \                   /
         Cloudflare (CDN, WAF, image resizing, R2)
              |                    |
        REST API (FastAPI)   Realtime (FastAPI WebSockets)
              |                    |
              +---- PostgreSQL + pgvector ----+
              |                               |
            Redis (cache, queues, pub/sub) ---+
              |
        Workers (ARQ): embeddings, notifications,
        OG cards, link previews, scheduled jobs
```

Key design decisions:

- **PostgreSQL + pgvector** is both the system of record and the vector store, so a Pod, its roles, its members, and its chat stay transactionally consistent.
- **Outbox pattern** for side effects (embeddings, notifications, system chat messages), so nothing is lost and nothing blocks a request.
- **Atomic Accept transaction** with row locking on role slots to prevent over-filling seats.
- **Two-stage ranking:** vector retrieval with hard filters, then re-ranking by location, language overlap, recency, and creator activity.
- **Near-zero storage cost:** only tiny native uploads (avatars, covers, screenshots); everything else is a link.

The full design lives in the architecture document (see `docs/architecture.md`).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Web | Next.js (App Router), TypeScript, Tailwind CSS |
| Mobile | React Native, Expo (EAS) |
| Backend | Python 3.12, FastAPI, Pydantic v2 |
| Database | PostgreSQL 16, pgvector (HNSW), SQLAlchemy 2.0 (async), Alembic |
| Cache / queues | Redis, ARQ |
| Realtime | FastAPI WebSockets with Redis pub/sub |
| Storage / CDN | Cloudflare R2 and CDN |
| Embeddings | Multilingual model (for example BGE-M3 or multilingual-e5) |
| Push / email | Expo Push (FCM/APNs), Web Push, Resend or SES |
| Observability | Sentry, OpenTelemetry, PostHog |
| Tooling | uv, ruff, mypy, pytest, pnpm, Turborepo, GitHub Actions |

---

## Repository Structure

```
bumpo/
├── apps/
│   ├── api/                  # FastAPI backend (REST, realtime, workers)
│   │   ├── app/
│   │   │   ├── main.py
│   │   │   ├── core/         # config, db, redis, security, rate limiting
│   │   │   ├── modules/      # auth, users, profiles, pods, roles, applications,
│   │   │   │                 # teams, chat, connections, workspace, discovery,
│   │   │   │                 # embeddings, notifications, trust, media, links, admin
│   │   │   ├── realtime/     # WebSocket endpoint and connection manager
│   │   │   └── workers/      # ARQ jobs and outbox poller
│   │   ├── alembic/          # database migrations
│   │   └── tests/
│   ├── web/                  # Next.js web app
│   └── mobile/               # Expo React Native app
├── packages/
│   ├── api-client/           # TypeScript client generated from the OpenAPI spec
│   ├── domain/               # shared helpers, formatters, i18n keys
│   └── ui-tokens/            # shared design tokens
├── docs/                     # architecture and design docs
├── docker-compose.yml        # local Postgres (pgvector) and Redis
└── README.md
```

Each backend module follows the same shape: `router.py`, `service.py`, `models.py`, `schemas.py`, `policies.py`. Modules may import only another module's `service.py`.

---

## Getting Started

### Prerequisites

- Python 3.12 and [uv](https://docs.astral.sh/uv/)
- Node.js (LTS) and [pnpm](https://pnpm.io/)
- Docker and Docker Compose
- Expo Go or a simulator for mobile development

### 1. Clone and install

```bash
git clone https://github.com/<your-org>/bumpo.git
cd bumpo

# JavaScript workspaces (web, mobile, shared packages)
pnpm install

# Python API
cd apps/api
uv sync
cd ../..
```

### 2. Start local services

```bash
docker compose up -d   # PostgreSQL with pgvector, and Redis
```

### 3. Configure environment

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env
```

Fill in the values described in [Configuration](#configuration).

### 4. Run database migrations

```bash
cd apps/api
uv run alembic upgrade head
```

### 5. Run the apps

```bash
# API (from apps/api)
uv run uvicorn app.main:app --reload

# Realtime service (from apps/api)
uv run uvicorn app.realtime.main:app --reload --port 8001

# Background worker (from apps/api)
uv run arq app.workers.settings.WorkerSettings

# Web (from repo root)
pnpm --filter web dev

# Mobile (from repo root)
pnpm --filter mobile start
```

The interactive API docs are available at `http://localhost:8000/docs` once the API is running.

---

## Configuration

Create the `.env` files from the examples above. The main variables for the API:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Async PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `JWT_PRIVATE_KEY` / `JWT_PUBLIC_KEY` | Signing and verifying access tokens |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth |
| `TELEGRAM_BOT_TOKEN` | Telegram login and notifications |
| `R2_ACCOUNT_ID` / `R2_ACCESS_KEY` / `R2_SECRET_KEY` / `R2_BUCKET` | Image storage |
| `EMBEDDING_MODEL` / `EMBEDDING_API_KEY` | Embedding provider or local model name |
| `SENTRY_DSN` | Error tracking (optional locally) |

Never commit real secrets. Use a secret manager in staging and production.

---

## Development Workflow

- **Regenerate the API client** after changing endpoints or schemas:

  ```bash
  pnpm --filter api-client generate   # reads the FastAPI OpenAPI spec
  ```

- **Create a migration** after changing SQLAlchemy models:

  ```bash
  cd apps/api
  uv run alembic revision --autogenerate -m "describe change"
  uv run alembic upgrade head
  ```

- **Lint and type-check:**

  ```bash
  cd apps/api && uv run ruff check . && uv run mypy .
  pnpm lint && pnpm typecheck
  ```

- **Branching:** create feature branches from `main`, open a pull request, and let CI pass before merging.

---

## Testing

```bash
# Backend unit and integration tests
cd apps/api
uv run pytest

# Web and mobile
pnpm test
```

Priority test areas: the Accept transaction under concurrency, idempotent message sending, ranking and search quality (including Amharic and Afaan Oromo queries), and the end-to-end flow of signup, create Pod, apply, accept, and chat.

---

## Deployment

- **Web:** Vercel or Cloudflare Pages.
- **API, realtime, and worker:** one Docker image, three processes with different start commands, on Fly.io, Railway, Render, or a VPS.
- **Database and cache:** managed PostgreSQL (with pgvector) and managed Redis.
- **Mobile:** EAS Build and Submit, with OTA updates for JavaScript-only fixes.
- **Migrations:** run `alembic upgrade head` as a release step before starting new API instances.

Choose the hosting region by measuring latency from your target users.

---

## Roadmap

- [x] Product spec and system architecture
- [ ] Foundations: monorepo, CI, auth, onboarding, i18n
- [ ] Profiles and Pod creation (3-field gate, roles, share cards)
- [ ] Discovery: embeddings, feed, hybrid search
- [ ] Core loop: applications, Accept flow, group chat, notifications
- [ ] Workspace: resources, sprint board, DMs, peer connect, Shipped flow
- [ ] Trust and safety: moderation tools, rate limits, stale-Pod archiving
- [ ] Closed beta in Addis Ababa

**Planned after v1:** regional expansion (city, country, continent, global), monetization (featured Pods, verified users, local and global payments), and one-click auto-resume export from verified shipped collabs.

---

## Contributing

Contributions are welcome once the project opens up. Until then, issues and discussions are the best way to share feedback.

1. Fork the repository and create a feature branch.
2. Follow the module layout and code style (ruff, mypy, ESLint, Prettier).
3. Add or update tests for your change.
4. Open a pull request describing what changed and why.

---

