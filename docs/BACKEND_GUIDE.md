# WERUH Backend Guide

Consolidated architecture, database, security, and deployment documentation for the FastAPI service.

- [Backend architecture](#backend-architecture)
- [Database schema](#database-schema)
- [Security notes](#security-notes)
- [Deployment](#deployment)

---

<!-- Merged from: BACKEND_ARCHITECTURE.md -->

## Backend Architecture

### Status

The FastAPI backend is implemented as a competition-prototype service under `backend/`. It is production-oriented in separation and data modeling, while remaining runnable without paid credentials.

### Request flow

```text
Expo repository
→ FastAPI router and Pydantic validation
→ authentication/role dependency
→ domain service (routing, risk, storage, moderation)
→ SQLAlchemy transaction
→ SQLite local mode or PostgreSQL/PostGIS
```

`app/main.py` owns startup, CORS, request IDs, structured request logging, in-process rate limiting, and sanitized exception responses. `app/api/router.py` owns the HTTP contract. Domain calculations live in `app/services/`; database entities live in `app/models/`.

### Major components

- Auth: scrypt password hashing, JWT access/refresh pairs, refresh rotation/revocation, role checks, audit records.
- Incidents: public filtered discovery, nearby distance queries, feedback auditing, separate event/publication/received timestamps.
- Reports: idempotent submission, owner authorization, pending-only edits/cancellation, complete status history.
- Evidence: `FileSystemStorageProvider`, MIME/size validation, randomized keys, hashes, private paths, signed five-minute access.
- Moderation: moderator/admin transition endpoint; verification publishes an incident and eligible alert records.
- Routing: deterministic local or OSRM-compatible provider; server-side normalization; route persistence.
- Risk: freshness/spatial decay, severity/confidence/source/validation weights, historical cells, route sampling, mean/max exposure, preference ranking.
- Alerts/settings: persistent read/dismiss/delivery state and notification preferences.
- Ingestion boundary: explicit deterministic news and CCTV candidate interfaces. No real feed access is claimed.

### Runtime modes

| Mode | Database | Storage | Routing | Label |
|---|---|---|---|---|
| Local lightweight | SQLite | private filesystem | deterministic | Simulated where appropriate |
| Docker local | PostgreSQL/PostGIS | private Docker volume | deterministic by default | Implemented local infrastructure |
| External provider | PostgreSQL/PostGIS | replaceable provider boundary | OSRM-compatible | Configurable external integration |

### Background work

`app/jobs/` defines ingestion boundaries. Actual distributed queues, scheduled expiration, malware scanning, retention, news crawling, and CCTV processing remain production/institutional work. They are not faked by the local service.

### OpenAPI

FastAPI serves Swagger at `/docs`, ReDoc at `/redoc`, and the machine-readable contract at `/openapi.json`. See the root [API contracts](../API_CONTRACTS.md).

---

<!-- Merged from: DATABASE_SCHEMA.md -->

## Database Schema

### Storage engines

- SQLite is the credential-free development/test fallback.
- PostgreSQL 16 + PostGIS 3.5 is the Docker and deployment target.
- Alembic revision `20260803_0001` creates all tables. On PostgreSQL it enables PostGIS and adds generated `geometry(Point,4326)` columns plus GiST indexes to incidents, reports, risk cells, saved destinations, and recent destinations.

Latitude/longitude remain provider-neutral scalar columns. The generated PostGIS point stays synchronized and supports spatial indexing/query migration.

### Tables

| Table | Purpose and important constraints |
|---|---|
| `users` | Unique email, password hash, user/moderator/admin role, active/deleted state |
| `profiles` | One-to-one user profile and verification flag |
| `refresh_tokens` | Hashed refresh token, expiration, revocation |
| `incidents` | Category/source/location/time/severity/confidence/validation/expiration; risk-relevant indexes |
| `incident_evidence` | Private object metadata, hash, MIME, size, report/incident ownership |
| `incident_validation_history` | Moderator transitions and reasons |
| `reports` | User report, idempotency, structured event/location/privacy/status |
| `report_status_history` | Status, actor, note, timestamp |
| `risk_cells` | Historical/live/CCTV/final risk and radius |
| `alerts` | User/incident deduplication, delivery/read/dismiss/expiry |
| `notification_preferences` | Master/types/categories/radius/quiet hours |
| `saved_destinations` | User-owned named locations |
| `recent_destinations` | User-owned search history |
| `route_requests` | Origin/destination/preference/provider/method |
| `route_candidates` | Geometry JSON, duration/distance/risk/cost/explanation |
| `active_trips` | Active/completed trip state and reroute count |
| `trip_alerts` | Alert delivery/action for a trip |
| `audit_records` | Sensitive-action actor/entity/metadata trace |
| `source_events` | Normalized news/CCTV candidate boundary with three timestamps |

All service dates are returned as ISO 8601. Foreign keys, unique idempotency constraints, validation checks, timestamps, soft-deletion fields, and status histories protect core transitions.

### Commands

```bash
cd frontend
npm run db:migrate
npm run db:seed
npm run db:reset
```

Create a new revision from `backend/` with `python -m alembic revision --autogenerate -m "description"`. Review generated migrations before applying them, especially PostGIS operations.

### Seed data

The idempotent seed creates a demo user, moderator, notification preferences, three incidents with different validation/source semantics, two risk cells, one alert, and explicitly simulated news/CCTV source events.

---

<!-- Merged from: SECURITY_NOTES.md -->

## Security Notes

### Implemented safeguards

- Passwords use salted `scrypt`; plaintext passwords are never stored.
- JWT access tokens are short-lived; refresh tokens rotate, are revocable, and are stored as digests.
- Report/evidence ownership and moderator/admin role checks are enforced server-side.
- Report creation supports idempotency to reduce duplicate submissions.
- Pydantic validates request types, bounds, lengths, coordinates, and status transitions.
- SQLAlchemy uses parameterized statements and database constraints.
- Evidence MIME/size is allow-listed, object names are randomized, files are private by default, and signed links expire after five minutes.
- Sensitive operations create audit records.
- Responses use sanitized Indonesian errors with request IDs and no raw stack traces.
- CORS is allow-listed; request logging avoids bodies/tokens; a development rate-limit hook exists.
- Reporter identity is omitted for anonymous incidents.

### Production work still required

- Store mobile tokens in platform secure storage rather than AsyncStorage.
- Use a secrets manager and rotate signing keys; consider asymmetric JWT signing and key IDs.
- Replace in-process rate limiting with a shared gateway/Redis policy and endpoint-specific abuse controls.
- Use managed private object storage, antivirus/content scanning, duplicate-media detection, encryption policy, signed upload, lifecycle retention, and access monitoring.
- Add email ownership verification and a real, single-use password-reset delivery flow.
- Add RLS/defense-in-depth database policies, administrative MFA, session/device management, and formal moderator access review.
- Generalize sensitive public coordinates according to incident category and victim risk.
- Add CSRF analysis for any future cookie-based web client, security headers, TLS/HSTS, dependency/SBOM scanning, penetration testing, and incident response.
- Complete Indonesian privacy/legal review before collecting real public or institutional data.

### Threat boundaries

The deterministic news/CCTV records are samples and do not ingest untrusted external content. Any future ingestion must add source allow-lists, parser isolation, prompt-injection/content handling, provenance, deduplication, human review, and retention controls. CCTV must not infer identity, ethnicity, affiliation, or intent from appearance.

---

<!-- Merged from: DEPLOYMENT.md -->

## Deployment

### Local options

For the frontend-only rehearsal use mock mode and `npm run dev`. For a lightweight full stack use SQLite plus `npm run backend:dev`. For the infrastructure-equivalent local stack use `docker compose up --build`.

See [README.md](README.md) for exact setup and emulator networking.

### Production-oriented checklist

1. Provision PostgreSQL with PostGIS and backups.
2. Set a random high-entropy `WERUH_JWT_SECRET`; do not use sample credentials.
3. Set the managed database URL, HTTPS public API URL, restrictive CORS origins, and routing provider.
4. Replace filesystem evidence with private durable object storage behind the same provider boundary.
5. Apply `alembic upgrade head` as a release step before API rollout.
6. Run backend/frontend tests, TypeScript, Expo Doctor, and an Expo production export.
7. Put the API behind HTTPS, a reverse proxy/API gateway, shared rate limiting, monitoring, and centralized sanitized logs.
8. Create non-seed moderator accounts through an approved administrative process.
9. Validate evidence retention, privacy, legal, abuse, and incident-response procedures.

### Build commands

```bash
cd frontend
npm ci
npm run typecheck
npm test
npm run build
npm run backend:install
npm run backend:test
cd ..
docker compose build
```

The backend image runs Alembic, performs an idempotent seed for local Compose, then starts Uvicorn. Remove automatic seed execution from a production deployment command.

### Unverified environment-specific items

- Docker/PostGIS startup was not executed in the current validation environment.
- Android, iOS, and physical-device permission behavior require target-device QA.
- Expo store signing/submission, DNS, TLS, managed secrets, backups, and object storage require deployment credentials.
- External OSRM capacity and tile usage policies require an approved service arrangement.

