# WERUH Frontend Implementation

Consolidated Phase F0 plan, implementation report, QA checklist, execution brief, and detailed implementation reference. Historical references to the former source filenames identify sections preserved in this document.

- [Current implementation plan](#frontend-implementation-plan)
- [Current implementation report](#frontend-implementation-report)
- [Current QA checklist](#frontend-qa-checklist)
- [Detailed implementation reference](#weruh-frontend-implementation-reference)

---

<!-- Merged from: FRONTEND_IMPLEMENTATION_PLAN.md -->

## Frontend Implementation Plan

Status: implementation completed; retained as the requested execution record.

1. Complete app hydration, onboarding/auth routing, permission choices, and versioned persistence.
2. Isolate screens behind repository/provider contracts and central `mock | api` configuration.
3. Replace simulated map views with native `react-native-maps` and web Leaflet surfaces.
4. Implement real/manual/demo location, curated Semarang search, OSRM/deterministic routes, and risk scoring.
5. Connect route comparison, active navigation, warnings, rerouting, and trip summary.
6. Connect validated report forms, draft autosave, evidence state, submission, history, and cancellation.
7. Complete alerts, profile, notification/privacy settings, reusable failure states, and accessibility tokens.
8. Connect API repositories, session renewal, private evidence upload, and server-backed settings.
9. Validate TypeScript, unit/business logic tests, Expo diagnostics, and design audit; record manual QA separately.

No frontend screen imports backend ORM/provider response shapes. Mock mode remains deterministic and API mode is centralized through environment configuration.

---

<!-- Merged from: FRONTEND_IMPLEMENTATION_REPORT.md -->

## Frontend Implementation Report

### Overall status

Phase F0 is implemented across the retained 32-screen scope. All route files have entry/exit actions, forms and asynchronous repositories are connected, and the high-priority report → map/risk → route → navigation warning → reroute flow is present.

### Capability status

| Area | Status | Notes |
|---|---|---|
| App shell, hydration, protected app routes | Implemented | Zustand schema version 4, AsyncStorage migration, splash resolution |
| Onboarding/auth/forgot password | Implemented | Mock and backend JWT modes; refresh handled centrally |
| Native/web maps | Implemented | Map adapter surface with markers, circles, polylines, fit/recenter |
| Location | Implemented | Foreground Expo Location, manual selection, explicit demo mode |
| Search | Implemented | Debounced curated Semarang name/address/category/district data |
| Road routes | Configurable external integration | OSRM-compatible provider; deterministic local provider for rehearsal |
| Risk engine | Simulated with deterministic logic | Explainable severity/confidence/status/source/freshness/spatial scoring |
| Navigation/rerouting | Simulated with deterministic logic | Foreground visual prototype, not commercial navigation |
| Reports/evidence | Implemented | Drafts, validation, preview, progress/failure state, mock or private API upload |
| Alerts | Implemented | Read/dismiss/filter/persistence and contextual trip warning |
| Profile/settings/privacy | Implemented | Persistent controls; API notification preference sync |
| News/CCTV | Planned institutional integration | Only explicit sample service boundaries exist |

### Main implementation locations

- Routes/screens: `src/app/`
- Shared feedback/forms/badges: `src/components/UI.tsx`
- Vendor-independent maps: `src/components/map/`
- Contracts and data modes: `src/services/contracts.ts`, `src/services/repositories/`, `src/services/api/`
- Location/search/routing providers: `src/services/providers/`
- Persisted client state: `src/store/useAppStore.ts`
- Schemas/domain/risk: `src/schemas/`, `src/types/`, `src/utils/`

### Intentional deviations and limitations

- The backend adds FastAPI/PostGIS beyond `FULLSPEC.md` Phase F0 because the explicit implementation request authorized it.
- Navigation is a visual prototype without spoken instructions/background tracking.
- Demo routing is labeled simulated. Real road geometry requires the OSRM-compatible provider.
- Mobile tokens currently persist in AsyncStorage; production requires secure platform storage.
- Manual device QA is not claimed. See the [current QA checklist](#frontend-qa-checklist).

---

<!-- Merged from: FRONTEND_QA_CHECKLIST.md -->

## Frontend QA Checklist

Automated validation is recorded below; Android/Web columns remain manual until run on the target judging devices. `Kode` means the state and recovery action are implemented but not manually exercised in this run. N/A means the state does not apply to that screen.

| Screen | Entry path | Controls tested | Expected result | Loading tested | Empty tested | Error tested | Permission tested | Persistence tested | Android status | Web status | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Splash | `/` → `/splash` | Automated routing logic | Correct onboarding/session/permission destination | Kode | N/A | Kode | N/A | Unit | Belum manual | Belum manual | No arbitrary timeout |
| Onboarding | Fresh install | Next/back/skip/start | Completion persists | N/A | N/A | N/A | N/A | Kode | Belum manual | Belum manual | Swipe/manual controls |
| Login | Splash/no session | Login/register/forgot/show password | Session or Indonesian error | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Mock/API |
| Registration | Login | Submit/back/terms | Valid account/session; duplicate handled | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Schema tested |
| Forgot Password | Login | Submit/resend/back | Enumeration-safe success and countdown | Kode | N/A | Kode | N/A | N/A | Belum manual | Belum manual | No account leak |
| Location Permission | Auth flow | Request/retry/settings/manual/demo | Explicit location mode | Kode | N/A | Kode | Kode | Kode | Belum manual | Belum manual | No silent demo fallback |
| Notification Permission | Auth flow | Request/settings/skip | Device state stored, app remains usable | Kode | N/A | Kode | Kode | Kode | Belum manual | Belum manual | In-app alerts remain |
| Home Map | Peta tab | Marker/filter/list/refresh/recenter/search/report | Risk context and navigation | Kode | Kode | Kode | Kode | Kode | Belum manual | Belum manual | Native/web map adapters |
| Incident Preview | Tap map marker | Close/detail/safer route | Marker and selected data stay synchronized | N/A | N/A | N/A | N/A | N/A | Belum manual | Belum manual | Embedded in Home |
| Incident Detail | Preview/card/alert | Back/map/route/feedback/share | Correct incident actions | Kode | N/A | Kode | N/A | N/A | Belum manual | Belum manual | Risk/status separate |
| Destination Search | Home CTA | Search/clear/save/recent/map choose | Debounced matching destination | Kode | Kode | Kode | N/A | Kode | Belum manual | Belum manual | Semarang dataset |
| Starting Point | Destination selected | Current/saved/recent/map/demo/continue | Valid origin required | Kode | Kode | Kode | Kode | Kode | Belum manual | Belum manual | Disabled with reason |
| Route Comparison | Valid origin/destination | Select/retry/detail/back | 3 ranked route cards and geometry | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Timeout/not-found handled |
| Route Detail | Route card | Start/change/incident/back | Explanation and disclaimer visible | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Mean/max risk shown |
| Active Navigation | Route detail | Recenter/overview/pause/resume/stop/reroute | Progress updates and exits work | Kode | N/A | Kode | Kode | Kode | Belum manual | Belum manual | Foreground prototype |
| Navigation Risk Alert | Active trip trigger | Alternative/detail/continue/dismiss | Contextual uncertain-language warning | Kode | Kode | Kode | N/A | Kode | Belum manual | Belum manual | Uses current alert incident |
| Rerouting | Risk alert/navigation | Retry/accept/remain | Old/new time-risk comparison applied | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Route selection updates |
| GPS Error | Navigation failure | Retry/permission/settings/manual/demo | Recoverable origin/location path | Kode | N/A | Kode | Kode | Kode | Belum manual | Belum manual | Explicit fallback |
| Trip Summary | Complete/stop trip | Feedback/report/home | Derived trip metrics and exit | N/A | N/A | N/A | N/A | Kode | Belum manual | Belum manual | No safety guarantee |
| Report Step One | Lapor tab | Fields/continue | Validation and autosave | N/A | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Schema tested |
| Report Location | Step One | Tap/drag/current/recenter/confirm | Coordinate/address retained | Kode | N/A | Kode | Kode | Kode | Belum manual | Belum manual | Supported-area warning |
| Report Step Two | Location | Pick/remove/retry/toggles/continue | Evidence and confirmations retained | Kode | Kode | Kode | Kode | Kode | Belum manual | Belum manual | Max five files |
| Report Preview | Step Two | Edit/save/cancel/submit | Idempotent report submission | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Loading overlay |
| Report Success | Successful submit | View/another/home | Generated report reachable | N/A | Kode | N/A | N/A | Kode | Belum manual | Belum manual | Mock/API copy accurate |
| Upload Error | Partial failure | Retry/remove/save/back | Successful evidence preserved | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | API partial upload state |
| Alert Center | Peringatan tab | Filter/refresh/read-all/item | Read count/list update | Kode | Kode | Kode | N/A | Kode | Belum manual | Belum manual | Expired filtered |
| Alert Detail | Alert item | Read/dismiss/route/incident/back | Related context/action | Kode | Kode | Kode | N/A | Kode | Belum manual | Belum manual | Map included |
| Profile | Profil tab | Avatar/edit/reports/settings/logout | Profile/state/routes update | Kode | Kode | Kode | Kode | Kode | Belum manual | Belum manual | Logout confirmation |
| My Reports | Profile | Filter/search/sort/refresh/item | Own persisted reports listed | Kode | Kode | Kode | N/A | Kode | Belum manual | Belum manual | API ownership tested |
| My Report Detail | Report item/success | Add note/cancel/back | Timeline and pending-only actions | Kode | N/A | Kode | N/A | Kode | Belum manual | Belum manual | Authorization tested |
| Notification Settings | Profile | Toggles/categories/radius/quiet hours | Settings persist and affect alerts | Kode | N/A | Kode | Kode | Kode | Belum manual | Belum manual | API sync with local fallback |
| Privacy & Security | Profile | Settings/anonymous/clear/export/delete/logout | Confirmed privacy/local-data actions | Kode | N/A | Kode | Kode | Kode | Belum manual | Belum manual | Export/delete are labeled mock |

### Automated result

- TypeScript: pass.
- Vitest: 13/13 pass.
- Expo Doctor: 18/18 pass.
- Backend integration: 10/10 pass.
- Manual Android, small iPhone, keyboard, back navigation, and real permission QA: not executed in this environment.

---

<!-- Merged from: FRONTEND_IMPLEMENTATION_REFERENCE.md -->

## WERUH Frontend Implementation Reference

Consolidated Phase F0 execution brief, detailed implementation plan, implementation report, and QA checklist. References to the former source filenames identify sections preserved in this document.

- [Execution brief](#1-mandatory-source-of-truth)
- [Detailed implementation plan](#phase-f0-frontend-implementation-plan)
- [Implementation report](#phase-f0-frontend-implementation-report)
- [QA checklist](#frontend-qa-checklist)

---

<!-- Merged from: FRONTEND_IMPLEMENTATION_PROMPT.md -->

You are the principal React Native engineer responsible for continuing the WERUH application.

Repository:

```text
https://github.com/anandiooo/weruh-Gemastik2026.git
```

The repository contains a frontend prototype for GEMASTIK XIX 2026, Kompetisi VI Kota Cerdas.

Your current mission is to complete **Phase F0 — Frontend Completion**.

---

### 1. Mandatory Source of Truth

Before writing code:

1. Open and read `FULLSPEC.md` completely.
2. Read `README.md`.
3. Inspect all files under:
   - `src/app`
   - `src/components`
   - `src/data`
   - `src/store`
   - `src/theme`
   - `src/types`
   - `docs/design-reference`
4. Run the current application.
5. Map every route, screen, button, form, and incomplete interaction.

`FULLSPEC.md` is authoritative.

When implementation and specification conflict:

```text
FULLSPEC.md
> approved design references
> existing implementation
> your assumptions
```

Do not rewrite the product from scratch. Continue the current repository and preserve its design identity.

---

### 2. Immediate Objective

Complete the frontend so that:

- all 32 existing screens are reachable;
- every visible button performs a meaningful action;
- all forms validate;
- all lists and details use dynamic data;
- all relevant state persists;
- real interactive maps replace `MapCanvas`;
- real foreground device location works;
- users can select locations on a map;
- road-route alternatives can be fetched and rendered;
- route comparison and risk scores react to data;
- active-navigation demo works;
- incident reporting works end-to-end with local evidence;
- alerts, profile, settings, and report history are functional;
- every asynchronous screen has proper feedback states;
- the frontend is ready for later Supabase and FastAPI integration without screen refactoring.

Do not stop after analysis or planning. Modify the code and finish the phase.

---

### 3. Explicit Scope

#### Implement now

- React Native frontend;
- Expo Router navigation;
- real maps;
- foreground location;
- local POI search;
- configurable road-routing provider;
- asynchronous mock repositories;
- frontend prototype risk scoring;
- persistent mock authentication;
- dynamic reports and alerts;
- local photo/video selection;
- offline/demo behavior;
- forms and validation;
- accessibility;
- testing and documentation.

#### Do not implement now

- Supabase database;
- Supabase Auth;
- Supabase Storage;
- production FastAPI;
- production machine learning;
- live CCTV processing;
- official government integration;
- facial recognition;
- production remote push infrastructure;
- police or emergency dispatch;
- background location.

Create interfaces for later integration, but remain frontend-first.

---

### 4. First Required Output in the Repository

Create `FRONTEND_IMPLEMENTATION_PLAN.md` after auditing the repository.

It must contain:

- current route inventory;
- current component inventory;
- current dependencies;
- dead-button inventory;
- static-data inventory;
- current `MapCanvas` usage;
- architecture gaps;
- phased implementation tasks;
- risks and mitigations;
- final acceptance checklist.

Then continue implementation immediately.

---

### 5. Architecture Requirements

Refactor incrementally toward:

```text
src/
├── app/
├── features/
│   ├── auth/
│   ├── map/
│   ├── incidents/
│   ├── routing/
│   ├── reports/
│   ├── alerts/
│   └── profile/
├── components/
│   ├── common/
│   ├── feedback/
│   ├── forms/
│   └── map/
├── services/
│   ├── repositories/
│   ├── providers/
│   ├── mock/
│   └── api/
├── hooks/
├── store/
├── schemas/
├── types/
├── config/
├── utils/
└── data/
    ├── mock/
    └── semarang/
```

Route files must remain thin.

Do not place:

- mock arrays;
- HTTP calls;
- risk formulas;
- complex validation;
- large business logic

directly inside screens.

---

### 6. Dependencies

Use `npx expo install` for Expo-managed dependencies.

Install compatible versions of:

```bash
npx expo install react-native-maps
npx expo install expo-location
npx expo install expo-image-picker
npx expo install expo-notifications
npx expo install expo-haptics
npx expo install @react-native-async-storage/async-storage

npm install @tanstack/react-query
npm install react-hook-form
npm install zod
npm install @hookform/resolvers
```

For web maps:

```bash
npm install leaflet react-leaflet
npm install --save-dev @types/leaflet
```

Use platform-specific files when packages are incompatible:

```text
MapSurface.native.tsx
MapSurface.web.tsx
```

Do not add unnecessary dependencies.

---

### 7. State Rules

#### Zustand

Use for client state:

- onboarding completion;
- mock session;
- report draft;
- selected route;
- active trip;
- map filters;
- demo mode;
- notification settings;
- saved locations;
- recent locations.

Persist only appropriate state with AsyncStorage and a versioned migration.

#### TanStack Query

Use for server-like state:

- incidents;
- incident details;
- risk zones;
- route recommendations;
- alerts;
- submitted reports;
- profile.

#### React Hook Form and Zod

Use for:

- login;
- registration;
- forgot password;
- reporting;
- profile editing;
- settings validation.

---

### 8. Repository and Provider Abstraction

Create interfaces and mock implementations for:

```ts
AuthRepository
IncidentRepository
RouteRepository
ReportRepository
AlertRepository
ProfileRepository
MediaRepository
LocationProvider
PlaceSearchProvider
RoutingProvider
RouteRiskScorer
```

Screens must not import `src/data/mock.ts` directly.

Mock repositories must:

- return Promises;
- simulate latency;
- support deterministic failure scenarios;
- return cloned data;
- mutate mock state through clear methods;
- behave like future API repositories.

Central source configuration:

```env
EXPO_PUBLIC_DATA_SOURCE=mock
EXPO_PUBLIC_API_BASE_URL=
EXPO_PUBLIC_ROUTING_PROVIDER=osrm
EXPO_PUBLIC_OSRM_BASE_URL=https://router.project-osrm.org
EXPO_PUBLIC_DEMO_MODE=true
```

Changing `mock` to `api` later must not require screen changes.

---

### 9. Real Maps

Replace the simulated `MapCanvas`.

Native requirements:

- pan;
- zoom;
- user marker;
- incident markers;
- selected marker;
- risk circle or polygon;
- route polylines;
- origin and destination;
- active route progress;
- fit-to-coordinates;
- recenter;
- loading;
- map failure fallback.

Web requirements:

- real interactive map;
- markers;
- risk layers;
- polylines;
- correct tile attribution;
- no native imports.

Default center:

```ts
{
  latitude: -6.9667,
  longitude: 110.4167
}
```

Do not reset camera position after manual user movement.

Create a reusable map API rather than using map-library components directly on every screen.

---

### 10. Location

Implement:

```text
ExpoLocationProvider
DemoLocationProvider
```

Support:

- request foreground permission;
- current position;
- position watch;
- denied permission;
- permanently denied permission;
- disabled service;
- retry;
- open settings;
- choose manually;
- explicit demo mode.

Never silently use a fake location.

---

### 11. Search and Routing

#### Destination search

Use a curated Semarang POI dataset for the frontend phase.

Support:

- name search;
- address search;
- district search;
- category search;
- debounce;
- recent locations;
- saved locations;
- current location;
- choose on map.

Do not implement uncontrolled client-side public geocoding autocomplete.

#### Routing

Create:

```text
OsrmRoutingProvider
MockRoutingProvider
```

The configurable OSRM provider must:

- request alternatives;
- request GeoJSON geometry;
- return distance and duration;
- use timeout;
- use AbortController;
- handle malformed response;
- expose typed domain errors.

Do not display a straight line as a valid road route after provider failure.

---

### 12. Frontend Risk Scoring

Implement the deterministic prototype described in `FULLSPEC.md`.

Required behavior:

- sample each route;
- calculate distance between events/zones and route;
- account for severity;
- account for confidence;
- account for event age;
- apply spatial relevance;
- calculate weighted mean risk;
- preserve maximum segment risk;
- rank Fastest, Balanced, and Safest.

Use:

```text
routeRisk =
0.70 × weightedMeanRisk
+ 0.30 × maximumSegmentRisk
```

Use:

```text
generalizedCost =
(1 - lambda) × normalizedTravelTime
+ lambda × normalizedRouteRisk
```

Preference values:

```text
Fastest  = 0.20
Balanced = 0.50
Safest   = 0.75
```

Display explanations such as:

- additional travel time;
- estimated risk reduction;
- active reports avoided;
- high-risk areas avoided.

Label scores as prototype estimates.

---

### 13. Complete Every Screen

Implement every requirement in Section 13 of `FULLSPEC.md`.

The complete screen list is:

1. Splash
2. Onboarding
3. Login
4. Registration
5. Forgot Password
6. Location Permission
7. Notification Permission
8. Home Map
9. Incident Preview
10. Incident Detail
11. Destination Search
12. Starting-Point Selection
13. Route Comparison
14. Route Detail
15. Active Navigation
16. Navigation Risk Alert
17. Rerouting
18. GPS Error
19. Trip Summary
20. Report Step One
21. Report Location Picker
22. Report Step Two
23. Report Preview
24. Report Success
25. Upload Error
26. Alert Center
27. Alert Detail
28. Profile
29. My Reports
30. My Report Detail
31. Notification Settings
32. Privacy and Security

Do not declare completion while any screen is unreachable or static.

---

### 14. Interaction Standard

There must be no dead controls.

Forbidden final behavior:

```text
empty onPress
console.log-only action
TODO action
fake loading
hardcoded success without state mutation
button that visually presses but changes nothing
link to missing screen
unexplained disabled button
```

A disabled action must show why it is disabled.

---

### 15. Required Feedback States

Create reusable:

```text
LoadingState
LoadingOverlay
ErrorState
EmptyState
OfflineBanner
PermissionState
ConfirmationModal
Toast
StatusBadge
RiskBadge
RetryButton
FormFieldError
```

Test:

- loading;
- refreshing;
- empty;
- error;
- timeout;
- offline;
- denied permission;
- partial upload failure;
- expired data;
- retry success.

---

### 16. Persistence

Persist:

- onboarding;
- mock session;
- profile;
- drafts;
- reports;
- alert read state;
- settings;
- saved locations;
- recent locations;
- demo mode.

Use versioned persisted state and migration.

Do not persist transient query state.

---

### 17. Accessibility and UX

Required:

- Indonesian user-facing copy;
- accessibility labels;
- accessibility roles;
- status not communicated by color alone;
- safe-area handling;
- keyboard avoidance;
- touch targets;
- readable risk explanation;
- confirmation before destructive actions.

Preserve the current design system unless it blocks usability.

Do not perform an unrelated visual redesign.

---

### 18. Performance

Required:

- memoized markers;
- debounced search;
- canceled obsolete route calls;
- stable query keys;
- cached identical routes;
- FlatList for lists;
- no large arrays in Zustand;
- no risk recalculation on unrelated render;
- no duplicate report submission;
- no infinite query loops.

---

### 19. Typed Errors

Implement the error codes defined in `FULLSPEC.md`.

User-facing errors must be concise Indonesian messages.

Never display raw stack traces or external-provider response bodies.

---

### 20. Tests

Add automated tests for pure critical logic:

- Haversine distance;
- freshness decay;
- route-risk scoring;
- route ranking;
- schemas;
- repository source switching;
- persistence migration.

Create `FRONTEND_QA_CHECKLIST.md`.

Manually test all screens on Android. Test web where platform support is required.

---

### 21. Required Documentation

Create or update:

```text
README.md
.env.example
FRONTEND_IMPLEMENTATION_PLAN.md
FRONTEND_IMPLEMENTATION_REPORT.md
FRONTEND_QA_CHECKLIST.md
API_CONTRACTS.md
```

`README.md` must explain:

- setup;
- commands;
- environment;
- mock mode;
- API mode;
- real location;
- demo location;
- native map;
- web map;
- routing provider;
- prototype limitations;
- later backend integration.

`API_CONTRACTS.md` must use the domain contracts from `FULLSPEC.md`.

---

### 22. Validation Commands

Run and report exact results:

```bash
npm install
npx expo install --fix
npm run typecheck
npx expo-doctor
npm run web
```

Run Android when an emulator or device is available.

Fix errors introduced by your work.

Do not suppress errors through broad `any`, `@ts-ignore`, or disabled lint rules.

---

### 23. Git Discipline

Work incrementally.

Recommended commits:

```text
chore: audit frontend and document implementation plan
refactor: introduce repositories providers and query layer
feat: replace simulated map with real platform maps
feat: implement location and place selection
feat: implement dynamic route comparison and risk scoring
feat: complete report submission flow
feat: complete alerts profile and settings
test: add frontend logic tests and QA checklist
docs: update implementation and API documentation
```

Do not commit secrets, generated build folders, or local machine files.

---

### 24. Definition of Done

Do not state that the frontend is finished unless every frontend criterion in Section 31 of `FULLSPEC.md` is satisfied.

At completion, return:

#### Implementation Summary

What now works.

#### Architecture Changes

Repositories, providers, stores, query hooks, schemas, and components added.

#### Maps and Routing

Native/web map status, location behavior, route provider, and limitations.

#### Screen Completion Matrix

All 32 screens with status.

#### Test and Validation Results

Exact commands and results.

#### Files Created or Updated

Important files only.

#### Remaining Work

Only backend, database, AI, CCTV, institutional, or production infrastructure items.

#### Known Limitations

State them honestly.

Do not return only suggestions, pseudocode, or isolated snippets. Implement the repository.

---

<!-- Merged from: FRONTEND_IMPLEMENTATION_PLAN.md -->

### Phase F0 Frontend Implementation Plan

Audit date: 2 August 2026  
Authority: `FULLSPEC.md` v1.0  
Baseline commit: `e959edc`

#### Current route inventory

| Product screen | Expo Router entry | Baseline status |
|---|---|---|
| Splash | `/(auth)/splash` | Static timeout redirect |
| Onboarding | `/(auth)/onboarding` | Next/skip only; no persistence or swipe |
| Login | `/(auth)/login` | Uncontrolled and always succeeds |
| Registration | `/(auth)/register` | Uncontrolled and always succeeds |
| Forgot password | `/(auth)/forgot-password` | Uncontrolled and immediately returns |
| Location permission | `/(auth)/location-permission` | Does not request device permission |
| Notification permission | `/(auth)/notification-permission` | Does not request device permission |
| Home map | `/(tabs)` | Simulated map and static incident |
| Incident preview | Home bottom sheet | Only a static nearest-report card |
| Incident detail | `/incident/[id]` | Static mock lookup and fallback-to-first behavior |
| Destination search | `/routing/search` | Static places; input is not connected |
| Starting-point selection | `/routing/starting-point` | Static selection; option presses do nothing |
| Route comparison | `/routing/comparison` | Static routes and simulated geometry |
| Route detail | `/routing/detail` | Static copy, no selected-route data |
| Active navigation | `/routing/navigation` | Static values; several controls do nothing |
| Navigation risk alert | `/routing/risk-alert` | Static incident and route |
| Rerouting | `/routing/rerouting` | Static route replacement |
| GPS error | `/routing/gps-error` | Static recovery actions |
| Trip summary | `/routing/summary` | Static metrics and dead feedback controls |
| Report step one | `/(tabs)/report` | Partial Zustand draft, incomplete fields/validation |
| Report location picker | `/report/location` | Simulated map and hardcoded coordinate/address |
| Report step two | `/report/step-two` | Static evidence, date, time, and confirmation |
| Report preview | `/report/preview` | Static evidence; submission does not mutate data |
| Report success | `/report/success` | Hardcoded report ID |
| Upload error | `/report/upload-error` | Whole-report retry only |
| Alert center | `/(tabs)/alerts` | In-memory seed; filters/actions are static |
| Alert detail | `/alert/[id]` | Direct mock lookup; incomplete actions |
| Profile | `/(tabs)/profile` | Static profile/statistics; immediate logout |
| My reports | `/reports` | Screen-local static array |
| My report detail | `/reports/[id]` | Static content; dead update button |
| Notification settings | `/settings/notifications` | Local-only partial state; dead controls |
| Privacy and security | `/settings/privacy` | All rows are dead controls |

Every route file renders in the baseline, but no screen meets all `FULLSPEC.md` Section 13 acceptance requirements.

#### Current component inventory

| Component file | Exported UI | Finding |
|---|---|---|
| `src/components/UI.tsx` | Screen, Header, IconButton, Button, Field, RiskBadge, StatusBadge, SectionTitle, Card, ChoiceChip, EmptyState | Strong visual primitives; missing feedback, form-error, modal, toast, offline and permission components; accessibility metadata is sparse |
| `src/components/MapCanvas.tsx` | MapCanvas | View-based illustration only; no map, camera, layers, coordinates, or gestures |
| `src/components/IncidentCard.tsx` | IncidentCard | Reusable but coupled to legacy incident shape |
| `src/components/RouteCard.tsx` | RouteCard | Reusable but coupled to legacy static route shape |

#### Current dependencies

- Expo SDK `~54.0.25`, Expo Router `~6.0.24`, React Native `0.81.5`, React `19.1.0`.
- Zustand `^5.0.8` is present without persistence middleware/storage configuration.
- Missing required map, location, notification, media, storage, query, form, schema, and web-map dependencies.
- No test runner or pure-logic test script is configured.

#### Dead-button inventory

- Home: layer selector, recenter, “Lihat semua”, and filter chips.
- Login: Google and Apple buttons.
- Onboarding: no previous or swipe gesture.
- Report step two: add evidence, date, time, anonymous/accuracy behavior.
- Active navigation: close/overview button and audio control; no progression, pause, recenter, or reroute state.
- Trip summary: all three feedback choices.
- Alert center: header filter icon, tabs, and category/read-all/refresh actions.
- Profile: avatar and edit are absent; help/about are misrouted; logout has no confirmation.
- My reports: all filters; no search, sort, or refresh.
- My report detail: “Tambahkan Informasi”.
- Notification settings: master switch, radius chips, minimum-risk chips, and quiet-hours row.
- Privacy/security: every action row.
- Several visible `SectionTitle` action labels are plain text instead of controls.

#### Static-data inventory

- `src/data/mock.ts`: three incidents, three route cards, three alerts.
- `src/app/routing/search.tsx`: hardcoded POIs, recent locations, and saved locations.
- `src/app/reports/index.tsx`: hardcoded report history.
- Incident, alert, route-detail, navigation, risk-alert, rerouting, GPS, summary, success, and report-detail screens contain hardcoded domain values.
- Authentication, profile, permission status, evidence, dates, trip metrics, and settings are not repository-backed.

#### Current MapCanvas usage

`MapCanvas` is used by Home, Incident Detail, Alert Detail, Starting-Point Selection, Route Comparison, Active Navigation, Navigation Risk Alert, Rerouting, and Report Location Picker. All uses must migrate to a platform-specific `MapSurface` API. The legacy canvas will be removed from route imports after migration.

#### Architecture gaps

- Domain types do not match Section 15 and conflate legacy labels with canonical status/risk fields.
- Screens directly import mock arrays and contain business rules.
- No repository/provider registry or data-source switch exists.
- No TanStack Query provider, stable query keys, or async data lifecycle.
- No persisted, versioned client state or migration.
- No React Hook Form/Zod schemas.
- No typed application error mapping.
- No location, media, place-search, or routing provider abstractions.
- No deterministic route sampling/risk/ranking implementation.
- No native/web map split.
- No automated tests or API contract document.

#### Phased implementation tasks

1. Install Expo-compatible dependencies and establish configuration, domain types, typed errors, schemas, and versioned Zustand persistence.
2. Add asynchronous mock repositories, central source selection, Query client/provider, stable keys, and repository hooks.
3. Add curated Semarang POIs, Expo/demo location providers, OSRM/mock routing providers, Haversine/freshness/spatial/risk calculations, ranking, cancellation, timeout, and cache behavior.
4. Replace `MapCanvas` with `MapSurface.native.tsx` and `MapSurface.web.tsx`, including incidents, risk circles, polylines, selection, user/origin/destination markers, recenter/fit, and fallback states.
5. Make auth/onboarding/permissions functional and persistent with validated forms and explicit demo behavior.
6. Make home, incident, search, comparison, detail, navigation, risk-alert, rerouting, GPS, and summary flows data-driven.
7. Complete report draft validation, map location, media selection/progress/removal, repository submission, success identity, report history/detail, edit/cancel constraints, and retry behavior.
8. Complete alert filtering/read state, dynamic profile/edit/avatar, notification settings, privacy actions, confirmation modals, and local-data controls.
9. Add reusable async/permission/offline/form feedback states, accessibility labels/roles, and keyboard-safe layouts.
10. Add pure-logic tests and finish README, environment, API contract, implementation report, and QA checklist.

#### Risks and mitigations

| Risk | Mitigation |
|---|---|
| Public OSRM is unavailable or rate-limited during judging | Typed timeout/provider states, retry, request cache, and an explicitly labelled demo routing provider; never represent a straight line as a road route |
| Native map support differs from web | Platform-specific files behind one domain API; no native map imports in web bundles |
| Device permission cannot be exercised on web/emulator | Expose real, manual, denied, and explicit demo paths without silent fallback |
| Persisted legacy Zustand data becomes incompatible | Versioned `partialize` and migration with safe defaults |
| Local media URIs expire or are inaccessible later | Clearly label local-only frontend evidence and keep future storage behind `MediaRepository` |
| Route scoring overstates safety | Label every score as an estimate, expose factors and uncertainty, and retain maximum-segment risk |
| Full-screen refactor changes approved identity | Reuse the existing tokens, red/white visual hierarchy, cards, badges, and portrait composition |
| Dependency compatibility breaks Expo SDK 54 | Use `npx expo install`, then `expo install --fix`, TypeScript, and Expo Doctor |

#### Final acceptance checklist

- [ ] All 32 screens have valid entry and exit paths.
- [ ] No visible control is dead or silently disabled.
- [ ] All forms use schema validation and retain user input after errors.
- [ ] Screens consume repositories/hooks rather than mock arrays.
- [ ] Appropriate client state persists through a versioned migration.
- [ ] Native and web real maps render supported layers and interactions.
- [ ] Real foreground, manual, denied, retry, settings, and explicit demo location flows work.
- [ ] Curated search, recent/saved places, road alternatives, route rendering, risk scoring, ranking, and explanations work.
- [ ] Active navigation progression, alert, reroute, stop, and summary are state-derived.
- [ ] Report submission with local evidence appears in My Reports and supports pending-state actions.
- [ ] Alerts, profile, notification settings, and privacy/local-data actions are dynamic.
- [ ] Loading, empty, error, timeout, offline, permission, partial failure, expired, and retry states are represented.
- [ ] Status and risk remain semantically separate and readable without color.
- [ ] Critical logic tests pass.
- [ ] `npm install`, `npx expo install --fix`, `npm run typecheck`, `npx expo-doctor`, tests, and web validation are reported exactly.
- [ ] Android and small-iPhone manual checks are honestly recorded; unavailable hardware is not claimed as tested.

---

<!-- Merged from: FRONTEND_IMPLEMENTATION_REPORT.md -->

### Phase F0 Frontend Implementation Report

Date: 2 August 2026  
Specification: `FULLSPEC.md` v1.0  
Status: frontend code implementation complete; hands-on Android/iPhone acceptance remains pending because no device tooling was available in this workspace.

#### Implementation Summary

The original 32-route static prototype has been continued rather than redesigned. Its red/white identity, token system, cards, badges, and portrait-first composition remain, while domain behavior is now asynchronous, stateful, persisted, and provider-backed.

The primary demonstration is functional in code:

```text
Citizen completes validated report
→ local evidence is processed
→ asynchronous repository creates a persistent report
→ report appears in My Reports
→ real platform map renders risk incidents/zones
→ road-route candidates are requested/rendered
→ deterministic risk scorer ranks and explains routes
→ active-navigation state progresses
→ route-risk alert is shown
→ user can accept a lower-risk reroute
→ trip summary is derived from active-trip state
```

Every visible control in the audited routes now navigates, changes state, invokes a platform action, submits/retries, or is disabled with a reason. Reusable Indonesian loading, error, empty, offline, permission, confirmation, toast, retry, badge, and form-error feedback is available.

#### Architecture Changes

- Expanded canonical domain types for coordinates, incidents, risk zones, routes, places, reports/evidence/history, alerts, sessions, profiles, settings, permissions, and active trips.
- Added `AuthRepository`, `IncidentRepository`, `RouteRepository`, `ReportRepository`, `AlertRepository`, `ProfileRepository`, `MediaRepository`, `LocationProvider`, `PlaceSearchProvider`, `RoutingProvider`, and `RouteRiskScorer` contracts.
- Added centrally selected mock/API repository bundles. Mock repositories are asynchronous, clone outputs, simulate latency/failure, and expose explicit mutation methods.
- Added TanStack Query provider, stable query keys, cached queries, cancellation-aware route query, report mutation, and alert actions.
- Rebuilt Zustand state with AsyncStorage schema version 3, migration, partial persistence, report/history state, notification preferences, alert state, saved/recent places, map filters, selected journey, and active trip.
- Added React Hook Form/Zod schemas for authentication, registration, password reset, report steps, profile, and notification quiet hours.
- Added typed `AppError` normalization and Indonesian user messages.
- Added curated Semarang POIs and a debounced local search provider.
- Added pure Haversine, route sampling, freshness decay, spatial decay, route-risk, and generalized-cost ranking utilities.
- Kept route files focused on orchestration and UI; provider responses, formulas, seed arrays, and HTTP calls are outside screens.

#### Maps and Routing

##### Native

`MapSurface.native.tsx` uses `react-native-maps` for pan/zoom, incident markers, selected marker, risk circles, multiple route polylines, user/origin/destination markers, draggable report/manual location, fit, and recenter. Expo Location provides foreground permission, current position, foreground watch, reverse geocoding, retry, and settings access.

##### Web

`MapSurface.web.tsx` uses Leaflet/React Leaflet with OpenStreetMap tiles and attribution. It includes the same marker, risk-circle, route, selection, fit, and recenter domain API without native imports.

##### Routing

`OsrmRoutingProvider` requests alternatives with full GeoJSON geometry, validates response shape, supports caller cancellation and an 8-second timeout, maps failures to typed domain errors, and caches identical coordinate requests. `MockRoutingProvider` is available only as an explicitly configured/demo provider; provider failure never becomes a fake straight road route.

##### Risk

Routes are sampled and scored using incident severity, confidence, validation status, age/freshness, distance/spatial relevance, and risk zones. The implemented route formula is exactly:

```text
routeRisk = 0.70 × weightedMeanRisk + 0.30 × maximumSegmentRisk
```

Generalized costs use lambda `0.20`, `0.50`, and `0.75` for Fastest, Balanced, and Safest preferences. Cards expose time, distance, mean/p maximum estimate, overhead, active reports, avoided incidents/zones, and uncertainty explanations.

#### Screen Completion Matrix

“Implemented” below means the route and its code/state interactions are complete and pass TypeScript/web bundling. It does not replace the pending hands-on device checklist.

| # | Screen | Status | Key behavior |
|---:|---|---|---|
| 1 | Splash | Implemented | Hydration-driven state resolution and retry; no arbitrary redirect timer |
| 2 | Onboarding | Implemented | Swipe, previous/next, progress, skip/start, persistence |
| 3 | Login | Implemented | Schema, password visibility, async failure/session, social mock paths |
| 4 | Registration | Implemented | Schema, terms, confirmation, duplicate email, persistent session |
| 5 | Forgot Password | Implemented | Async response/error and resend countdown |
| 6 | Location Permission | Implemented | Real foreground, denied/blocked, retry/settings, manual, explicit demo |
| 7 | Notification Permission | Implemented | Device request, denied/settings, skip, persisted in-app setting |
| 8 | Home Map | Implemented | Platform map, user/incidents/zones, marker/list, filters, refresh/recenter |
| 9 | Incident Preview | Implemented | Home map/list selected incident preview and close/change behavior |
| 10 | Incident Detail | Implemented | Full domain detail, map, share, safer route, incorrect-info action |
| 11 | Destination Search | Implemented | Debounced Semarang POIs, recent/saved/current/manual search paths |
| 12 | Starting-Point Selection | Implemented | Current/saved/recent/map/demo choices and disabled reason |
| 13 | Route Comparison | Implemented | Async alternatives, all polylines, preferences, dynamic cards/errors |
| 14 | Route Detail | Implemented | Selected geometry, explanation, high segment, avoided items, disclaimer |
| 15 | Active Navigation | Implemented | Real watch/demo progress, pause, speaker, recenter/overview, stop/reroute |
| 16 | Navigation Risk Alert | Implemented | Dynamic incident/route context and all four decision actions |
| 17 | Rerouting | Implemented | Async old/new comparison, risk/time delta, accept/remain/retry |
| 18 | GPS Error | Implemented | Retry, permission, settings, manual and explicit demo recovery |
| 19 | Trip Summary | Implemented | State-derived metrics, feedback, report, home |
| 20 | Report Step One | Implemented | Complete fields, Zod validation, autosaved draft |
| 21 | Report Location Picker | Implemented | Real map tap/drag/current/reverse-geocode/support warning |
| 22 | Report Step Two | Implemented | Image/video picker, local preview, progress/failure/remove, privacy checks |
| 23 | Report Preview | Implemented | Dynamic summary, section editing, submit/draft/cancel/idempotent UI |
| 24 | Report Success | Implemented | Generated report identity, process/privacy copy, report/history links |
| 25 | Upload Error | Implemented | Per-file retry/remove, successful-item preservation, draft/return |
| 26 | Alert Center | Implemented | All/unread/risk filters, counts, refresh, mark one/all, empty/error |
| 27 | Alert Detail | Implemented | Related incident/map/distance/confidence/recommendation/expiry/dismiss |
| 28 | Profile | Implemented | Repository profile, local avatar, edit name, derived stats, logout confirm |
| 29 | My Reports | Implemented | Persisted dynamic FlatList, filters/search/sort/refresh |
| 30 | My Report Detail | Implemented | Full report/evidence/timeline/message, pending update/cancel constraints |
| 31 | Notification Settings | Implemented | Master/types/categories/radius/quiet hours persist and filter alert delivery |
| 32 | Privacy and Security | Implemented | Permission status, anonymous default, confirmed clears/export/delete mock |

#### Test and Validation Results

Commands were run from the repository root on 2 August 2026.

| Command | Exact result |
|---|---|
| `npm install` | Exit 0; dependencies up to date. Initial audit: 15 vulnerabilities (13 moderate, 2 high). |
| `npx expo install --fix` | Exit 0; `Dependencies are up to date`. Re-run after audit changes with the same result. |
| `npm run typecheck` | Exit 0; `tsc --noEmit` produced no diagnostics. |
| `npm test` | Exit 0; 5 test files passed, 13 tests passed. |
| `npx expo-doctor` | Exit 0; 18/18 checks passed, no issues detected. |
| `npm run web -- --port 8089` | Metro bundled 1,225 modules; HTTP probe returned 200 with the Expo root document. The long-running dev server was then intentionally stopped, so the wrapper process ended after the successful probe. |
| `npx expo export --platform web --output-dir .expo/web-audit` | Exit 0; production web export completed. Leaflet emitted non-fatal warnings for unused default marker/layer image URLs; WERUH uses custom markers. |
| Android availability | `ADB_AVAILABLE=false`; no emulator/device run was possible. |
| `npm audit fix` | Applied the non-breaking fix (28 added, 21 removed, 4 changed). Residual: 14 transitive Expo/Metro advisories (13 moderate, 1 high). The suggested full fix upgrades to Expo 57 and was not forced into the SDK 54 project. |

Automated coverage includes Haversine distance, route sampling, freshness/spatial decay, route-risk scoring, ranking/explanations, form schemas, repository source selection, and persisted-state migration.

#### Files Created or Updated

- Project/runtime: `package.json`, `package-lock.json`, `app.json`, `.env.example`, `README.md`.
- Domain/config/state: `src/types/index.ts`, `src/config/env.ts`, `src/store/useAppStore.ts`.
- Repositories/providers: `src/services/contracts.ts`, `src/services/repositories/index.ts`, `src/services/providers/*`, `src/services/mock/latency.ts`.
- Data/logic: `src/data/mock/seeds.ts`, `src/data/semarang/places.ts`, `src/utils/geo.ts`, `src/utils/risk.ts`, `src/utils/errors.ts`.
- Query/forms: `src/hooks/queries.ts`, `src/schemas/index.ts`.
- Maps/feedback: `src/components/map/*`, `src/components/UI.tsx`, `src/components/RouteCard.tsx`; simulated `MapCanvas.tsx` removed.
- All existing route files under `src/app` were updated while retaining the same route inventory.
- Tests: five `*.test.ts` files and `vitest.config.mts`.
- Documentation: `FRONTEND_IMPLEMENTATION_PLAN.md`, `FRONTEND_IMPLEMENTATION_REPORT.md`, `FRONTEND_QA_CHECKLIST.md`, `API_CONTRACTS.md`.

#### Remaining Work

The remaining product implementation is outside Phase F0:

- Supabase Auth, Postgres/PostGIS, RLS, private evidence storage, and signed access.
- FastAPI/Edge Function route proxy, API repositories, idempotency, moderation, rate limiting, and audit logs.
- Production push infrastructure and server-side alert eligibility/deduplication.
- Validated institutional/historical data ingestion and calibrated production risk scoring.
- Production AI/data evaluation, CCTV pipeline, human moderation tooling, government/institutional integrations, and emergency-service coordination.

#### Known Limitations

- Android and small-iPhone hands-on testing could not be performed because no `adb`, emulator, device, or iOS runtime was available. The unchecked manual checklist must be completed before declaring final device acceptance.
- Public OSRM and OpenStreetMap tile availability/policies are external dependencies. Demo routing is deterministic but explicitly simulated.
- Media remains local URI evidence; it is not durable remote storage.
- Expo SDK 54's current transitive toolchain retains 14 audit advisories after the safe fix. Resolving all via the suggested command would force an unrequested breaking Expo 57 upgrade.
- Active navigation is foreground visual/demo progression, not production turn-by-turn guidance.
- Risk values are uncalibrated prototype estimates and never a guarantee of safety.

---

<!-- Merged from: FRONTEND_QA_CHECKLIST.md -->

### Frontend QA Checklist

Legend: **Pass (code)** means interaction/state paths were audited and TypeScript/web bundling succeeded; it is not a claim of hands-on device testing. **Not run** means the required hardware/manual pass was unavailable in this workspace.

| Screen | Entry path | Controls tested | Expected result | Loading tested | Empty tested | Error tested | Permission tested | Persistence tested | Android status | Web status | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Splash | `/` → `/(auth)/splash` | Hydration retry, state redirect | Routes by onboarding/session/permissions without timer loop | Yes | N/A | Yes | State branch | Yes | Not run | Bundle pass | Needs cold-start device timing |
| Onboarding | Splash | Swipe, next, previous, skip, start | Progress changes and completion persists | N/A | N/A | N/A | N/A | Yes | Not run | Bundle pass | FlatList paging |
| Login | Onboarding/splash | Fields, show password, reset, register, Google/Apple mock, submit | Valid session or concise error | Yes | N/A | Yes | N/A | Yes | Not run | Bundle pass | Invalid mock credentials supported |
| Registration | Login | Fields, terms, submit, back | Validation, duplicate email, session | Yes | N/A | Yes | N/A | Yes | Not run | Bundle pass | Password confirmation schema tested |
| Forgot Password | Login | Email, send, countdown, return | Async response and resend countdown | Yes | N/A | Yes | N/A | N/A | Not run | Bundle pass | Deterministic missing-email case |
| Location Permission | Splash/login | Allow, retry, settings, manual, demo | Explicit real/manual/demo state | Yes | N/A | Yes | Yes | Yes | Not run | Bundle pass | No silent demo fallback |
| Notification Permission | Location flow | Allow, settings, skip | Device and in-app preferences separated | Yes | N/A | Yes | Yes | Yes | Not run | Bundle pass | Web/device behavior requires manual test |
| Home Map | Main tab | Search, markers, filters, layers, recenter, report, list | Real platform map and synchronized incident selection | Yes | Yes | Yes | Location state | Yes | Not run | Bundle pass | Web tiles require network |
| Incident Preview | Home sheet/marker | Select, expand list, open detail | Selected incident card follows marker/filter | Yes | Yes | Yes | N/A | Filter state | Not run | Bundle pass | Implemented within Home |
| Incident Detail | Incident preview/alert | Share, map, safer route, incorrect-info | Dynamic incident with confidence/time/source | Yes | N/A | Yes | N/A | N/A | Not run | Bundle pass | Evidence privacy placeholder intentional |
| Destination Search | Home/search flow | Debounced input, clear recent, results, saved, map choice | Name/address/district/category search | Yes | Yes | Yes | Current-location state | Yes | Not run | Bundle pass | Curated POIs only |
| Starting-Point Selection | Search/permission/GPS | Current, saved, recent, map, demo, continue | Valid origin/destination set before continue | Yes | Yes | Yes | Yes | Yes | Not run | Bundle pass | Disabled reason displayed |
| Route Comparison | Search result | Preference, route select, retry, detail, start | OSRM/demo candidates ranked and rendered | Yes | Yes | Yes | N/A | Selected journey | Not run | Bundle pass | Public OSRM requires network |
| Route Detail | Comparison | Start, alternate, avoided incident, back | Dynamic explanation/limits/map | Yes | N/A | Yes | N/A | Selected journey | Not run | Bundle pass | Prototype estimate labelled |
| Active Navigation | Route start | Pause, speaker, recenter, overview, report, alert, reroute, stop | Progress/watch updates active trip | Yes | N/A | Yes | Location watch | Yes | Not run | Bundle pass | Visual foreground navigation only |
| Navigation Risk Alert | Active navigation | Alternative, incident, continue, dismiss/back | Alert count and chosen action update | Yes | N/A | Yes | N/A | Active trip | Not run | Bundle pass | Uncertainty language present |
| Rerouting | Alert/navigation | Retry, accept new, remain | Old/new risk/time compared and trip updated | Yes | N/A | Yes | N/A | Active trip | Not run | Bundle pass | Route provider dependent |
| GPS Error | Location watch failure | Retry, permission, settings, manual, demo | Explicit recovery without hidden fallback | Yes | N/A | Yes | Yes | Yes | Not run | Bundle pass | Trigger path from real watch failure |
| Trip Summary | Stop/completion | Feedback, report, home | Metrics derive from active trip | Yes | N/A | Graceful missing route | N/A | Feedback/trip | Not run | Bundle pass | Real travel accuracy not evaluated |
| Report Step One | Report tab | Category, status, date/time, location, text, severity | Schema validation and autosave | N/A | N/A | Validation | Map permission downstream | Yes | Not run | Bundle pass | Draft retained after errors |
| Report Location Picker | Step one | Tap, drag, locate, confirm | Coordinate/address update with support warning | Yes | Yes | Yes | Yes | Draft | Not run | Bundle pass | Reverse geocode provider dependent |
| Report Step Two | Step one | Pick, preview, progress, remove, anonymous, accuracy | Local evidence and validation persist | Yes | Yes | Yes | Media permission | Yes | Not run | Bundle pass | Local URIs only |
| Report Preview | Step two | Edit sections, submit, draft, cancel | Single async mutation or preserved draft | Yes | N/A | Yes | N/A | Yes | Not run | Bundle pass | Duplicate submit disabled while pending |
| Report Success | Submit success | View report, another, home | Generated ID and report-history entry | N/A | Missing-result fallback | Yes | N/A | Yes | Not run | Bundle pass | Mock validation label |
| Upload Error | Failed evidence | Retry file, remove, draft, return | Successful files preserved | Yes | Yes | Yes | Media permission earlier | Yes | Not run | Bundle pass | Filename containing `fail` gives deterministic failure |
| Alert Center | Alerts tab | All/unread/high, mark one/all, refresh, open | Dynamic read/filter state and empty state | Yes | Yes | Yes | Notification prefs | Yes | Not run | Bundle pass | Expired/dismissed filtered |
| Alert Detail | Alert Center | Safer route, incident, read, dismiss | Related incident/map/expiry shown | Yes | N/A | Yes | N/A | Yes | Not run | Bundle pass | Marks read on open |
| Profile | Profile tab | Avatar, edit name, menus, logout | Repository profile/stats and confirmation | Yes | N/A | Yes | Media permission | Yes | Not run | Bundle pass | Avatar URI local |
| My Reports | Profile | Filters, search, sort, refresh, open, new | Persisted submitted reports listed | Yes | Yes | Yes | N/A | Yes | Not run | Bundle pass | FlatList used |
| My Report Detail | My Reports/success | Add info, cancel pending, evidence, map return | Status constraints enforced | Yes | N/A | Yes | N/A | Yes | Not run | Bundle pass | Moderator message placeholder explicit |
| Notification Settings | Profile | Master/types/categories/radius/quiet hours | Settings validate, persist, and filter alerts | N/A | N/A | Validation | Device status visible | Yes | Not run | Bundle pass | Critical alerts can override quiet hours |
| Privacy and Security | Profile | Permission settings, anonymous default, clears, export/delete mock | Confirmed destructive state changes | N/A | N/A | N/A | Status/settings | Yes | Not run | Bundle pass | Full clear returns to splash |

#### Manual viewport and navigation checklist

- [ ] Android phone: complete onboarding → login → permissions → home.
- [ ] Android phone: pan/zoom map, tap marker, filter, recenter, open incident.
- [ ] Android phone: search POI → select origin → compare route → detail → active navigation → alert → reroute → summary.
- [ ] Android phone: submit report with image and video → history → detail → cancel pending.
- [ ] Android phone: denied/blocked location and notification settings recovery.
- [ ] Small iPhone: keyboard does not cover auth/report actions.
- [ ] Small iPhone: all primary targets remain at least 44 px and content can scroll.
- [ ] Back navigation returns to the expected parent for all nested routes.
- [ ] Web: map tiles, attribution, marker selection, route polylines, risk circles, and map picking.
- [ ] Web: all 32 routes opened in browser and controls exercised.

The unchecked items require hands-on devices/browser interaction and are intentionally not marked complete by automated bundling.

