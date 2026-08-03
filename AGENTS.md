# AGENTS.md — WERUH Implementation Rules

## Mission

Implement WERUH quickly, incrementally, and directly in the existing repository.

`FULLSPEC.md` defines the intended product behavior. The current user request defines the implementation slice to work on now.

Code first. Stop after the requested implementation is complete so the user can inspect and test it manually.

Do not spend the majority of a run on planning, documentation, repeated validation, or unrelated cleanup.

---

## Authority and Scope

Use this precedence:

1. `FULLSPEC.md`
2. The current explicit user request
3. Approved competition requirements
4. Existing design references in `docs/design-reference/`
5. Existing implementation
6. Agent assumptions

Interpretation rules:

- `FULLSPEC.md` is the final product target.
- A narrow user request means implement only that slice.
- A request to implement the full specification means implement **Phase F0 only**.
- Phases F1–F4 remain future work unless explicitly requested.
- Do not silently remove existing screens, routes, flows, or features.

---

## Current Product Phase

The active phase is:

```text
Phase F0 — Frontend Completion
```

Do not implement these unless explicitly requested:

- Supabase
- FastAPI
- production authentication
- production backend APIs
- PostGIS
- production push notifications
- news ingestion
- production AI or machine learning
- CCTV processing
- moderator dashboard
- administrator dashboard
- institutional integrations

Backend-ready interfaces are allowed. Backend implementation is not.

---

## Core Flow Priority

Always protect this end-to-end flow:

```text
Citizen submits report
→ report appears in My Reports
→ map communicates incident and risk context
→ candidate routes are compared
→ lower-risk route is recommended
→ active navigation displays a contextual risk alert
→ user can reroute
```

When trade-offs are necessary, prioritize this flow before secondary polish.

---

## Implementation Order

For a broad Phase F0 request, work in this order:

1. App shell, navigation, hydration, and persistent mock session.
2. Domain models, repositories, providers, and shared state.
3. Incident map and incident detail flow.
4. Destination search, origin selection, route comparison, and route detail.
5. Active navigation, risk alert, rerouting, and trip summary.
6. Incident report submission and My Reports tracking.
7. Alert center, profile, notification settings, and privacy settings.
8. Loading, empty, error, permission, timeout, and offline states.
9. Final TypeScript validation.

Do not interrupt implementation to create reports or screenshots before this pass is complete.

---

## Execution Policy

For every task:

1. Read only the relevant sections of `FULLSPEC.md`.
2. Inspect the repository structure once.
3. Open only files related to the requested implementation.
4. Reuse existing components and patterns.
5. Implement the smallest complete solution.
6. Connect navigation and state transitions.
7. Run one practical validation pass.
8. Stop and report the result.

Do not produce a long implementation plan before editing code.

Do not repeatedly inspect the same files unless an error requires it.

Do not continue polishing after the requested behavior works.

---

## Change Discipline

Prefer:

- extending the current repository;
- small, targeted edits;
- existing screen layouts;
- existing design tokens;
- existing components;
- simple deterministic prototype logic;
- mock repositories with asynchronous behavior;
- clear provider interfaces for future integrations.

Avoid:

- rebuilding from another template;
- project-wide refactors;
- renaming large directory trees;
- replacing working UI without necessity;
- speculative abstractions;
- adding libraries for small amounts of duplicated code;
- rewriting unrelated screens;
- changing formatting across untouched files.

A working vertical slice is more important than theoretical architectural perfection.

---

## Frontend Architecture

Target stack:

- Expo SDK 54
- React Native
- TypeScript
- Expo Router
- Zustand
- TanStack Query for server-like state
- React Hook Form and Zod for forms

Keep Expo Router files thin.

Place business and domain logic under:

```text
src/features/
src/services/
src/store/
src/hooks/
src/schemas/
src/types/
src/utils/
```

Screens must not import mock arrays or provider response objects directly.

Use repository or provider interfaces for:

```ts
AuthRepository
IncidentRepository
RouteRepository
ReportRepository
AlertRepository
ProfileRepository
MediaRepository
LocationProvider
RoutingProvider
```

Do not build abstractions that are unused by the requested feature.

---

## State Rules

Use Zustand for client-owned state:

- onboarding completion;
- mock session;
- report draft;
- selected route;
- active trip;
- map filters;
- saved destinations;
- recent destinations;
- settings;
- demo mode.

Use query-style asynchronous state for:

- incidents;
- routes;
- alerts;
- submitted reports;
- profile data.

Persist only state required by `FULLSPEC.md`.

Do not persist transient loading states, raw errors, or large provider responses.

---

## UI Rules

- Use Indonesian user-facing copy.
- Use values from the design-token system.
- Do not hardcode new colors or spacing outside tokens.
- Preserve `RiskBadge` for risk level.
- Preserve `StatusBadge` for verification status.
- Never merge risk and verification into one concept.
- Keep primary touch targets at least 44 px high.
- Use safe areas and keyboard-safe forms.
- Do not communicate status through color alone.
- Do not create dead controls.

Every visible pressable must:

- navigate;
- update state;
- submit;
- retry;
- open a modal;
- open device settings;
- invoke a platform action;
- or be visibly disabled with a reason.

---

## Maps, Location, and Routing

Follow `FULLSPEC.md` for the requested implementation slice.

Rules:

- Keep screens independent from a specific map vendor.
- Put map-vendor behavior behind an adapter or provider.
- Use real interactive maps when implementing the full Phase F0 scope.
- Use real foreground device location plus an explicit demo provider.
- Never silently replace denied location permission with demo location.
- Use real road geometry for route candidates.
- Do not present a straight line as a valid road route.
- Do not call Google Routes directly from the mobile client.
- Handle provider timeout, route-not-found, offline, and unavailable states.

For a narrow task unrelated to maps, do not migrate map infrastructure unnecessarily.

---

## Risk and Safety Semantics

WERUH provides relative risk guidance, not a safety guarantee.

Keep separate:

- risk level;
- verification status;
- source type;
- confidence;
- severity;
- event time;
- publication time;
- received time.

Use uncertainty-aware Indonesian copy such as:

- `laporan terverifikasi`
- `potensi risiko`
- `disarankan menghindari`
- `informasi dapat berubah`

Do not use absolute claims such as:

- `jalan ini pasti aman`
- `jalan ini pasti berbahaya`

Do not infer criminal identity, ethnicity, affiliation, or intent from appearance.

---

## Mock and Prototype Rules

Frontend mock behavior must be explicit and deterministic.

Allowed:

- asynchronous mock repositories;
- configurable artificial delay;
- deterministic report IDs;
- deterministic report-status simulation;
- deterministic risk scoring;
- explicit demo navigation progression;
- explicit demo location mode.

Not allowed:

- fake loading with no state transition;
- random behavior that makes the demo unreliable;
- mock data imported directly by screens;
- simulated data presented as real production evidence;
- `console.log` as final button behavior.

---

## Error Handling

Use typed application errors where practical.

User-facing errors must:

- be written in Indonesian;
- explain what happened;
- offer a retry or recovery action where possible;
- never expose stack traces or raw provider messages.

Do not block the whole implementation to perfect every theoretical edge case. Cover the states required by the current flow first.

---

## Validation Policy

Implementation comes before exhaustive QA.

After the requested change:

1. Run `npm run typecheck` once when practical.
2. Fix errors caused by the current change.
3. Run `npm run doctor` only when dependencies, Expo configuration, or native setup changed.
4. Do not repeatedly run both commands in a long validation loop.
5. Do not spend time fixing unrelated pre-existing issues unless they block the requested feature.

The user will manually inspect:

- Android viewport;
- small iPhone viewport;
- visual consistency;
- keyboard behavior;
- back navigation;
- route flow;
- report flow;
- interaction quality.

Report unverified behavior instead of continuing indefinitely.

---

## Documentation Policy

Do not create or update these before implementation unless explicitly requested:

```text
docs/FRONTEND_IMPLEMENTATION.md
API_CONTRACTS.md
```

These remain required final project deliverables, but they are deferred until:

- the user asks for them; or
- the implementation has been manually reviewed and accepted.

Update `README.md` or `.env.example` only when the current change introduces setup requirements that the user must know to run the project.

---

## Completion Boundary

Stop when all of the following are true:

- the requested behavior is implemented;
- the relevant entry and exit navigation paths work;
- important state transitions are connected;
- there are no known TypeScript errors caused by the change;
- limitations are documented in the response.

Do not begin the next feature automatically.

---

## Completion Response

After coding, provide only:

1. What was implemented.
2. Main files changed.
3. Validation performed.
4. Known limitations or unverified behavior.
5. Command needed to run the project.

Keep the response concise.

---

## Forbidden Agent Behavior

Do not:

- attempt all 35 sections of `FULLSPEC.md` for a narrow task;
- implement phases F1–F4 without an explicit request;
- perform broad cleanup before feature implementation;
- spend most of the run writing plans or reports;
- repeatedly rerun checks after the requested feature works;
- redesign unrelated screens;
- replace working architecture without evidence it blocks the task;
- hide incomplete behavior;
- claim manual QA was completed when it was not;
- continue working after reaching the completion boundary.

Implement first. Let the user review. Continue only after the next instruction.
