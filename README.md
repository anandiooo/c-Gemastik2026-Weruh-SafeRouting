# WERUH

WERUH (Warning and Emergency Routing for Urban Hazards) is a competition-ready urban-safety mobility prototype for GEMASTIK XIX 2026. It combines an Expo mobile client with a FastAPI service, PostgreSQL/PostGIS support, private evidence storage, deterministic risk scoring, route comparison, contextual alerts, and report tracking.

WERUH provides relative, confidence-aware risk guidance. It does not guarantee safety, replace emergency services, identify offenders, or claim access to official, news, or CCTV systems.

## Implementation status

| Label | Capability |
| --- | --- |
| Implemented | 32-screen Expo flow, native/web maps, device/manual location, auth, API repositories, reports, private evidence, moderation transitions, alerts, profile/settings, migrations, tests, Docker Compose |
| Simulated with deterministic logic | Offline road-like route provider, active-navigation progression, risk scoring over seeded events, rerouting, trip summary, sample news/CCTV ingestion boundary |
| Mocked through repository | Credential-free frontend data mode, local report/evidence metadata, deterministic failures |
| Configurable external integration | OSRM-compatible routing, PostgreSQL/PostGIS, remote API base URL |
| Planned institutional integration | Official incident feeds, operational moderation, production push, real news ingestion, authorized CCTV processing, calibrated risk model |

## Architecture

- Frontend: Expo SDK 54, React Native, TypeScript, Expo Router, Zustand persistence, TanStack Query, React Hook Form, Zod, `react-native-maps`, and Leaflet/OpenStreetMap.
- Backend: FastAPI, SQLAlchemy 2, Pydantic, JWT access/refresh sessions, Alembic, PostgreSQL/PostGIS or SQLite local mode, and private filesystem evidence storage.
- Providers: centralized `mock | api` data source, `deterministic | osrm` routing, explicit real/manual/demo location modes, and a vendor-independent map surface.
- Risk: configurable freshness, spatial, severity, confidence, source, and validation weighting; `0.70 × mean + 0.30 × maximum` route exposure; preference-specific generalized cost.

See the consolidated [backend guide](docs/BACKEND_GUIDE.md), the [API contracts](API_CONTRACTS.md), and the [documentation index](docs/README.md).

The repository is split into `frontend/` (Expo) and `backend/` (FastAPI). Shared specifications, deployment files, and Docker Compose remain at the repository root.

## One-command iPhone development

Install [Expo Go](https://apps.apple.com/app/expo-go/id982107779) on the iPhone and connect the iPhone and development computer to the same Wi-Fi network. After the one-time dependency setup below, run one command from the repository root:

```bash
npm run dev
```

The launcher detects the computer's LAN address, migrates and seeds the local SQLite database, starts FastAPI on port `8000`, starts Expo in LAN mode, and injects the iPhone-reachable API URL. Scan the displayed QR code using Expo Go. Press `Ctrl+C` to stop both services.

One-time dependency setup:

```bash
cd frontend
npm install
npm run backend:install
cd ..
```

If Windows asks for network access, allow Node.js and Python on private networks. You can test backend reachability from iPhone Safari using the `/health` URL printed by the launcher. If the detected network adapter is incorrect, set `WERUH_LAN_IP` to the computer's Wi-Fi IPv4 address before running the command.

## Quick start: frontend mock mode

Requirements: current Node.js LTS, npm, and an Android/iOS device, emulator, or browser.

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

On macOS/Linux use `cp .env.example .env`. Mock mode is the most reliable credential-free competition rehearsal.

## Full local stack with SQLite

Install Python 3.11+ first.

```bash
cd frontend
npm install
npm run backend:install
copy ..\backend\.env.example ..\backend\.env
npm run db:migrate
npm run db:seed
npm run backend:dev
```

In a second terminal, set the frontend `.env`:

```env
EXPO_PUBLIC_DATA_SOURCE=api
EXPO_PUBLIC_API_BASE_URL=http://localhost:8000
EXPO_PUBLIC_ROUTING_PROVIDER=mock
EXPO_PUBLIC_DEMO_MODE=true
```

Then run `npm run dev` from `frontend/`. Android Emulator normally reaches the host API at `http://10.0.2.2:8000`; a physical device needs the development machine's LAN IP. Web and iOS Simulator normally use `http://localhost:8000`.

For SQLite, set `WERUH_DATABASE_URL=sqlite:///./.data/weruh.db` in `backend/.env`. The API creates the SQLite schema on startup; migrations remain the documented path and are required for PostgreSQL.

## Full local stack with PostgreSQL/PostGIS

Docker Desktop or Docker Engine with Compose is required.

```bash
docker compose up --build
```

This starts PostGIS on port `5432`, applies Alembic migrations, seeds deterministic data, starts the API on `http://localhost:8000`, and mounts private evidence storage in a named volume.

- Swagger UI: `http://localhost:8000/docs`
- Health: `http://localhost:8000/health`
- Readiness: `http://localhost:8000/ready`

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| User | `demo@weruh.id` | `WeruhDemo123!` |
| Moderator API | `moderator@weruh.id` | `WeruhDemo123!` |

These are local seed credentials only. Never reuse them in deployment.

## Competition demo flow

1. Sign in as the demo user, grant or explicitly skip permissions, and open the risk map.
2. Submit an incident with a location and optional evidence; verify it appears in **Laporan Saya** as `pending`.
3. Sign in to Swagger as the moderator and call `POST /moderation/reports/{id}/status` with `verified`.
4. Refresh incidents and alerts; the verified report now has stronger public risk influence and creates an alert.
5. Search for a Semarang destination, choose an origin, compare Fastest/Balanced/Safest routes, and open the explanation.
6. Start deterministic navigation, open the contextual warning, compare a reroute, accept or reject it, and complete the trip summary.

## Commands

Run npm commands from `frontend/`:

```bash
npm run dev                 # Expo development server
npm run android             # Android
npm run ios                 # iOS (macOS)
npm run web                 # Web
npm run typecheck           # TypeScript
npm test                    # Frontend/shared tests
npm run doctor              # Expo diagnostics
npm run lint                # Typecheck + design audit
npm run build               # Expo production export
npm run backend:install     # Install FastAPI and test dependencies
npm run backend:dev         # FastAPI with reload
npm run backend:test        # Pytest
npm run db:migrate          # Alembic upgrade
npm run db:seed             # Idempotent deterministic seed
npm run db:reset            # Development reset + seed
npm run compose:up          # PostGIS + API
npm run compose:down        # Stop Compose services
```

## Environment

Frontend variables are documented in [frontend/.env.example](frontend/.env.example). Backend variables are documented in [backend/.env.example](backend/.env.example). Important production changes include a strong `WERUH_JWT_SECRET`, restrictive CORS, HTTPS-aware `WERUH_PUBLIC_BASE_URL`, managed PostgreSQL/PostGIS, durable private object storage, and `WERUH_ROUTING_PROVIDER=osrm` or another reviewed server-side provider.

## Validation

The current implementation was validated with:

- `npm run typecheck`
- `npm test` — 13 tests
- `npm run doctor` — 18/18 checks
- `python -m pytest` — 10 tests
- Alembic upgrade and deterministic seed against SQLite
- `npm run build` — Android, iOS, and web bundles exported successfully

Device-level Android/iOS behavior and the Docker/PostGIS runtime still require manual verification in the target environment. See the consolidated [frontend implementation document](docs/FRONTEND_IMPLEMENTATION.md#frontend-qa-checklist).

## Known limitations

- Deterministic routing is repeatable and road-like for local tests but is not a live road network. Use the configurable OSRM adapter for real road geometry.
- Public OSRM and OpenStreetMap services have availability and usage-policy constraints; production needs an approved provider arrangement.
- Active navigation is a foreground visual prototype without spoken directions or background tracking.
- Filesystem evidence is private through authenticated short-lived signed URLs but is single-instance storage; production should use private object storage, malware scanning, retention automation, and key rotation.
- Rate limiting is an in-process hook. Multi-instance production requires a shared limiter.
- News and CCTV records are explicit deterministic samples only. No real feeds, large models, or institutional access are claimed.
- The risk coefficients are explainable prototype assumptions, not a calibrated prediction of crime or a safety guarantee.

Deployment and security follow-up are documented in the [backend guide](docs/BACKEND_GUIDE.md).
