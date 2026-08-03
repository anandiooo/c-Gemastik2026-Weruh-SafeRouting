# WERUH API Contracts

Status: implemented competition-prototype contract. Interactive OpenAPI documentation is served at `/docs`; the schema is at `/openapi.json`. JSON fields use camelCase, dates use ISO 8601, and coordinates use WGS84 decimal degrees.

## Authentication

Protected routes use `Authorization: Bearer <accessToken>`. Access tokens are short-lived JWTs. Refresh tokens are rotated and stored server-side by SHA-256 digest.

| Method | Path | Request | Response |
|---|---|---|---|
| POST | `/auth/register` | `fullName`, `email`, `password`, `termsAccepted` | session + profile |
| POST | `/auth/login` | `email`, `password` | session + profile |
| POST | `/auth/forgot-password` | `email` | enumeration-safe accepted message |
| POST | `/auth/refresh` | `refreshToken` | rotated session + profile |
| POST | `/auth/logout` | optional `refreshToken` | 204 |

Session response:

```json
{
  "session": {
    "accessToken": "jwt",
    "refreshToken": "jwt",
    "expiresAt": "2026-08-03T12:00:00Z"
  },
  "profile": {
    "id": "uuid",
    "fullName": "Bagas Pradana",
    "email": "demo@weruh.id",
    "verified": true
  }
}
```

## Incidents and risk

| Method | Path | Notes |
|---|---|---|
| GET | `/incidents` | `category`, `status`, `offset`, `limit`; excludes rejected/expired |
| GET | `/incidents/{id}` | Public incident detail |
| GET | `/incidents/nearby` | Requires `latitude`, `longitude`; accepts `radiusMeters`, `limit` |
| POST | `/incidents/{id}/feedback` | Authenticated incorrect-information feedback |
| GET | `/risk/cells` | Historical/live/final risk cells |

List endpoints return arrays and expose pagination metadata through `X-Total-Count` and, where relevant, `X-Offset`.

An incident keeps `eventTime`, optional `publishedTime`, and `receivedTime` separate. Risk level, validation status, source, confidence, severity, and expiration are also separate fields.

## Route recommendation

`POST /routes/recommend` is authenticated.

```json
{
  "origin": { "latitude": -6.9667, "longitude": 110.4167 },
  "destination": { "latitude": -7.0051, "longitude": 110.4381 },
  "preference": "balanced",
  "travelMode": "driving",
  "avoidIncidentIds": []
}
```

The response contains three candidate routes when the provider supplies them, `recommendedRouteId`, timestamps, `methodVersion`, and an uncertainty disclaimer. Each route includes road geometry, distance, duration, weighted risk, maximum segment risk, generalized cost, avoided incidents/zones, and Indonesian explanations.

Errors distinguish `TIMEOUT`, `ROUTE_NOT_FOUND`, and `PROVIDER_UNAVAILABLE`. Provider bodies are not exposed. Deterministic mode is explicitly simulated; OSRM mode is configurable server-side.

## Reports and private evidence

| Method | Path | Notes |
|---|---|---|
| POST | `/reports` | `Idempotency-Key` supported; exact fallback hash if omitted |
| GET | `/reports/me` | Own reports; supports status/search/offset/limit |
| GET | `/reports/me/{id}` | Own report with evidence and history |
| PATCH | `/reports/me/{id}` | Pending reports only |
| POST | `/reports/me/{id}/cancel` | Pending reports only; removes local evidence objects |
| POST | `/reports/me/{id}/evidence` | Multipart field `file`; maximum five files |
| GET | `/media/{evidenceId}/signed` | Authorized short-lived URL |
| GET | `/media/{evidenceId}/content?token=...` | Signed content; omitted from OpenAPI |

Accepted media: JPEG, PNG, WebP, MP4, and MOV. Default limits are 10 MiB per image and 25 MiB per video. Object keys are randomized; raw storage paths are never returned.

## Alerts, profile, and settings

| Method | Path |
|---|---|
| GET | `/alerts` |
| GET | `/alerts/{id}` |
| POST | `/alerts/{id}/read` |
| POST | `/alerts/read-all` |
| POST | `/alerts/{id}/dismiss` |
| GET | `/profile` |
| PATCH | `/profile` |
| GET | `/settings/notifications` |
| PATCH | `/settings/notifications` |

Expired/dismissed alerts are excluded from normal lists. Alert delivery creation respects the master toggle and category preferences. Device permission remains a device-owned frontend value.

## Moderation development boundary

`POST /moderation/reports/{id}/status` requires `moderator` or `admin`. Body:

```json
{
  "status": "verified",
  "reason": "Evidence and event details reviewed.",
  "confidence": 0.9
}
```

Allowed statuses are `verified`, `rejected`, and `expired`. Verification creates an incident, links evidence, records validation/audit history, and creates eligible alerts. This is a moderator-ready API boundary, not a full moderator dashboard.

## System and errors

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Process health/version |
| GET | `/ready` | Database and storage readiness |

Error response:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Data yang dikirim belum valid.",
    "fieldErrors": { "description": "..." },
    "details": {},
    "requestId": "uuid"
  }
}
```

Implemented codes include `NETWORK_ERROR`, `TIMEOUT`, `ROUTE_NOT_FOUND`, `VALIDATION_ERROR`, `UPLOAD_FAILED`, `NOT_FOUND`, `UNAUTHORIZED`, `FORBIDDEN`, `PROVIDER_UNAVAILABLE`, `RATE_LIMITED`, `CONFLICT`, and `UNKNOWN`. Raw stack traces are logged server-side and never returned.
