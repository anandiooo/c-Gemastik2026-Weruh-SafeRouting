# WERUH — FULL PRODUCT SPECIFICATION

**Product:** WERUH — Warning and Emergency Routing for Urban Hazards
**Competition:** GEMASTIK XIX 2026 — Kompetisi VI Kota Cerdas
**Primary pilot area:** Kota Semarang, Indonesia
**Document role:** Single source of truth for product, frontend, backend, data, AI, and evaluation
**Version:** 1.0
**Status:** Approved implementation baseline
**Repository:** https://github.com/anandiooo/weruh-Gemastik2026

---

# 1. Document Authority

This document defines the intended behavior of WERUH.

When implementation details conflict, use this precedence:

1. `FULLSPEC.md`
2. Approved product and competition requirements
3. Existing design references in `docs/design-reference`
4. Existing implementation
5. Agent assumptions

The existing interface should be preserved when it does not conflict with this specification. Do not silently remove screens, flows, or features. Any intentional deviation must be documented in an implementation report.

---

# 2. Product Summary

WERUH is a mobile Urban Safety Intelligence platform that helps people understand relative safety risks before and during a journey.

The system combines:

- verified citizen incident reports;
- historical incident records;
- public-news-derived historical events;
- official or institutional data when available;
- prototype CCTV event signals;
- spatial and temporal risk analysis;
- real map and route data.

WERUH produces:

1. **Crime Risk Map** — a visual representation of relative area risk.
2. **SafeRoute Recommendation** — route alternatives ranked by travel time and estimated risk.
3. **Proximity Safety Alert** — contextual warnings for verified active incidents near the user or active route.
4. **Crowdsourced Incident Reporting** — structured reporting with location, time, category, description, and evidence.
5. **Personal Report Tracking** — transparent validation status and history.

WERUH is a decision-support system. It does not guarantee that a route is safe, replace law enforcement, identify criminals, or declare a person guilty.

---

# 3. GEMASTIK Alignment

## 3.1 Competition Theme

WERUH supports the GEMASTIK XIX theme:

> Berdampak, Inklusif, dan Berkelanjutan menuju Masyarakat Cerdas.

It also aligns with the Kota Cerdas theme:

> Smart City Berbasis AI: Transformasi Tata Kelola Kota untuk Pelayanan Publik yang Efektif, Transparan, Berdampak, dan Berkelanjutan menuju masyarakat cerdas.

## 3.2 Smart City Dimensions

### Primary dimensions

- **Smart Living:** safer daily mobility and access to contextual safety information.
- **Smart Society / Smart People:** structured citizen participation and digital safety literacy.

### Supporting dimension

- **Smart Governance:** auditable data validation, risk analytics, and potential institutional dashboards.

## 3.3 SDG Mapping

### SDG 11 — Sustainable Cities and Communities

WERUH supports safer, more inclusive, and more resilient urban mobility.

Suggested indicators for a controlled pilot:

- percentage of journeys where users compare risk-aware alternatives;
- median estimated route-risk reduction;
- percentage of target users who report improved situational awareness;
- coverage of mapped and validated safety events.

### SDG 16 — Peace, Justice and Strong Institutions

WERUH supports access to structured safety information and accountable community reporting.

Suggested indicators:

- verified report ratio;
- median report-validation time;
- percentage of reports with traceable validation history;
- false or duplicate report handling rate.

---

# 4. Problem Definition

Residents currently receive safety information through fragmented channels such as social media, messaging groups, local news, and informal reports.

These channels have four major weaknesses:

1. Information is not consistently structured by location, event time, severity, and source.
2. Information may be outdated, duplicated, incomplete, or unverified.
3. Information is usually reactive and not directly connected to navigation.
4. Conventional navigation primarily optimizes distance and travel time, not contextual safety risk.

The central product problem is:

> Urban safety information exists, but it is fragmented and cannot be converted quickly into an explainable travel decision.

---

# 5. Product Goals

## 5.1 Primary Goals

- Help users compare route alternatives using both travel efficiency and relative risk.
- Convert fragmented incident information into structured geospatial events.
- Present risk transparently, including recency, source, and validation status.
- Support citizen reporting without allowing one unverified report to dominate the system.
- Prepare a maintainable frontend and service architecture for later backend and AI integration.
- Demonstrate a credible end-to-end Smart City process for GEMASTIK.

## 5.2 Non-Goals

WERUH does not:

- guarantee personal safety;
- predict with certainty that a crime will occur;
- replace police, emergency dispatch, or official navigation;
- perform facial recognition;
- determine ethnicity, affiliation, or criminal identity;
- classify a person as “kreak” from visual appearance;
- expose victim, reporter, or evidence locations publicly at exact precision;
- automatically publish all submitted reports;
- use dummy data as proof of real-world model accuracy.

---

# 6. Product Principles

1. **Preventive over reactive**
   Information must help users act before entering a higher-risk area.

2. **Confidence-aware**
   Source credibility, evidence, corroboration, and moderation affect influence.

3. **Time-aware**
   Recent incidents affect live risk more strongly than old incidents.

4. **Explainable**
   Route and risk recommendations must state why they were produced.

5. **Human-in-the-loop**
   High-impact labels and public alerts require human or trusted-source validation.

6. **Privacy by design**
   Exact sensitive locations and evidence are not public by default.

7. **Graceful uncertainty**
   The UI must communicate insufficient data and uncertainty rather than invent certainty.

8. **Frontend-backend separation**
   Screens must depend on domain interfaces, not mock arrays or provider response shapes.

9. **Competition honesty**
   Simulated, implemented, planned, and production-ready capabilities must be clearly distinguished.

---

# 7. Users and Stakeholders

## 7.1 Primary Users

### A. Students and young commuters

Needs:

- understand risk near campus and commuting routes;
- choose a safer alternative at night;
- receive concise warnings;
- submit reports quickly.

### B. Night-shift workers

Needs:

- reliable late-night route context;
- low-friction active-trip monitoring;
- route alternatives with understandable time trade-offs.

### C. Motorcycle riders

Needs:

- route information suitable for road mobility;
- fast recentering and low-distraction interfaces;
- warnings before reaching affected road segments.

### D. Couriers and online transport drivers

Needs:

- repeated destination search;
- route comparison;
- alerts that do not create excessive false alarms.

### E. Residents unfamiliar with an area

Needs:

- destination search;
- clear risk legend;
- explanation rather than unexplained red zones.

## 7.2 Institutional Stakeholders

- City government and Smart City administrators.
- Public safety and emergency stakeholders.
- Universities and schools.
- Community safety organizations.
- Transport and logistics organizations.
- Data and infrastructure providers.
- Moderators and system operators.

## 7.3 Internal Roles

### User

Can:

- browse incidents and risk areas;
- search destinations;
- compare routes;
- receive alerts;
- submit incidents;
- track own reports;
- manage preferences.

### Moderator

Future role. Can:

- review report evidence;
- merge duplicates;
- verify, reject, expire, or request clarification;
- audit model suggestions;
- view restricted evidence.

### Administrator

Future role. Can:

- manage moderators and configuration;
- view operational analytics;
- manage data sources;
- configure risk and alert thresholds;
- audit access.

---

# 8. Product Scope by Phase

## Phase F0 — Current Frontend Completion

This is the immediate implementation phase.

Required:

- all existing screens functional;
- all visible buttons functional;
- real interactive maps;
- real device foreground location;
- real road-route rendering through a provider abstraction;
- dynamic mock data through asynchronous repositories;
- complete loading, empty, error, denied-permission, and offline states;
- persistent session, drafts, settings, alerts, and report status;
- frontend prototype risk scoring;
- backend-ready domain contracts.

Not included:

- real Supabase;
- real FastAPI;
- production AI;
- production CCTV;
- official-data integration;
- production remote push notifications.

## Phase F1 — Backend and Database

Planned:

- Supabase Auth;
- PostgreSQL and PostGIS;
- private evidence storage;
- row-level security;
- FastAPI service layer;
- report validation;
- real API repositories;
- geospatial queries;
- background jobs;
- server-side risk scoring.

## Phase F2 — Data Intelligence

Planned:

- historical-news ingestion;
- event-time extraction;
- geocoding and deduplication;
- confidence-aware fusion;
- evaluation datasets;
- risk model calibration.

## Phase F3 — CCTV Prototype

Planned:

- prerecorded video input;
- region-of-interest configuration;
- person detection or segmentation;
- tracking;
- temporal action recognition;
- persistence filtering;
- operator validation;
- privacy filtering.

## Phase F4 — Institutional Pilot

Planned:

- verified data partnerships;
- operational moderator workflows;
- stakeholder dashboard;
- policy and legal review;
- controlled pilot evaluation;
- service-level and incident-response procedures.

---

# 9. Current Repository Baseline

The repository currently contains:

- Expo SDK 54;
- React Native and TypeScript;
- Expo Router;
- Zustand;
- four main tabs: Home, Report, Alerts, Profile;
- design tokens and reusable components;
- seeded mock incidents, routes, alerts, and report status;
- approximately 32 screens;
- a simulated `MapCanvas` constructed from React Native views.

Current major limitations:

- authentication is simulated;
- maps are not real;
- route geometry is not fetched from road data;
- incidents are static;
- location is not a complete device-location flow;
- persistence is limited;
- data repositories and API contracts are not fully separated;
- backend, storage, notifications, and AI are not connected.

The implementation must extend the repository. Do not rebuild it from an unrelated template.

---

# 10. Functional Modules

1. App initialization
2. Onboarding
3. Authentication
4. Permissions
5. Home risk map
6. Incident discovery
7. Destination search
8. Origin selection
9. Route generation and comparison
10. Active navigation prototype
11. Route-risk alerts and rerouting
12. Incident reporting
13. Report submission and tracking
14. Alert center
15. Profile
16. Notification preferences
17. Privacy and security settings
18. Future moderation
19. Future data ingestion
20. Future risk intelligence
21. Future CCTV event detection

---

# 11. End-to-End Business Processes

## 11.1 User Finds a Safer Route

```text
Open application
→ Resolve user session and permissions
→ Show current map and nearby risk information
→ User enters destination
→ User selects origin
→ Routing provider generates road-route candidates
→ Risk scorer samples route geometry
→ Risk scorer combines nearby incidents and risk zones
→ Candidates are ranked by selected preference
→ User sees Fastest, Balanced, and Safest alternatives
→ User opens route explanation
→ User starts active-navigation mode
→ New relevant event can trigger an in-app warning
→ User accepts rerouting or continues
→ Trip summary is generated
```

## 11.2 User Submits an Incident

```text
Open Report tab
→ Select incident category and status
→ Enter event date, event time, description, and observed severity
→ Select location on real map
→ Add optional photo or video
→ Review privacy and accuracy statement
→ Preview complete report
→ Submit through repository
→ Receive report identifier
→ Report appears in My Reports
→ Mock status changes can simulate validation
```

Future backend continuation:

```text
API schema validation
→ Spam and rate-limit checks
→ Spatial-temporal duplicate detection
→ Preliminary confidence calculation
→ Moderator review
→ Verify, reject, merge, request clarification, or expire
→ Update risk cells
→ Trigger alerts when thresholds are satisfied
```

## 11.3 News Becomes Historical Data

```text
Allowed news source
→ Article extraction
→ Crime-category classification
→ Location extraction
→ Event-time extraction
→ Geocoding
→ Duplicate clustering
→ Human validation
→ Historical event storage
→ Historical baseline update
```

The system must distinguish:

- `eventTime`: when the incident occurred;
- `publishedTime`: when the article was published;
- `receivedTime`: when WERUH received or processed it.

A newly processed old article must not become a live alert.

## 11.4 CCTV Produces a Candidate Event

```text
Prerecorded or authorized video source
→ Region of interest
→ Person detection or instance segmentation
→ Multi-object tracking
→ Temporal video windows
→ Action classification
→ Persistence filtering
→ Privacy filtering
→ Human review
→ Verified or rejected event
```

Segmentation alone does not identify violence. Temporal action analysis is required.

---

# 12. Information Architecture and Screens

The existing 32-screen scope is retained.

## 12.1 Authentication and Onboarding

1. Splash
2. Onboarding
3. Login
4. Registration
5. Forgot Password
6. Location Permission
7. Notification Permission

## 12.2 Home and Incidents

8. Home Map
9. Incident Preview
10. Incident Detail

## 12.3 Search and Routing

11. Destination Search
12. Starting-Point Selection
13. Route Comparison
14. Route Detail
15. Active Navigation
16. Navigation Risk Alert
17. Rerouting
18. GPS Error
19. Trip Summary

## 12.4 Reporting

20. Report Step One
21. Report Location Picker
22. Report Step Two
23. Report Preview
24. Report Success
25. Upload Error

## 12.5 Alerts and Profile

26. Alert Center
27. Alert Detail
28. Profile
29. My Reports
30. My Report Detail
31. Notification Settings
32. Privacy and Security

No screen may remain a static mockup. Every screen must have a valid entry path and exit path.

---

# 13. Screen Requirements

## 13.1 Splash

Responsibilities:

- hydrate persisted state;
- resolve onboarding completion;
- resolve mock authentication session;
- load configuration;
- route to onboarding, auth, permissions, or app shell;
- handle initialization failure.

Acceptance:

- no redirect based only on an arbitrary timeout;
- no navigation loop;
- user reaches the correct screen after reload.

## 13.2 Onboarding

Required interactions:

- next;
- previous;
- swipe;
- progress indicator;
- skip;
- get started.

Persist completion.

## 13.3 Login

Fields:

- email;
- password.

Requirements:

- schema validation;
- show/hide password;
- loading state;
- invalid credentials;
- navigation to registration and forgot password;
- keyboard-safe layout;
- persistent mock session.

## 13.4 Registration

Fields:

- full name;
- email;
- password;
- confirmation;
- terms acceptance.

Requirements:

- password feedback;
- duplicate-email simulation;
- successful session creation;
- persistence.

## 13.5 Forgot Password

Requirements:

- email validation;
- mock asynchronous request;
- success and error states;
- resend countdown;
- return to login.

## 13.6 Location Permission

Requirements:

- real foreground permission request;
- denied and permanently-denied states;
- retry;
- open device settings;
- manual map selection;
- explicit demo-location mode.

The system must never silently replace denied real location with demo location.

## 13.7 Notification Permission

Requirements:

- request permission;
- allow skip;
- display denied status;
- open device settings;
- persist user preference;
- distinguish device permission from in-app notification settings.

## 13.8 Home Map

Required:

- real map;
- user location;
- incident markers;
- marker clustering or controlled density if needed;
- risk circles or polygons;
- selected incident preview;
- map/list synchronization;
- category filter;
- validation filter;
- time filter;
- risk legend;
- refresh;
- recenter;
- destination-search entry;
- report CTA;
- loading, empty, error, and offline states.

## 13.9 Incident Preview

Required:

- selected incident data;
- location and time;
- verification badge;
- severity or risk indicator;
- view detail;
- find safer route;
- close;
- focus marker.

## 13.10 Incident Detail

Required:

- category;
- title;
- description;
- address;
- event time;
- received time;
- source;
- confidence;
- validation status;
- severity;
- evidence gallery;
- distance;
- expiration.

Actions:

- view on map;
- start safer-route flow;
- report incorrect information;
- share through native share interface where available.

## 13.11 Destination Search

Required:

- local curated Semarang POI search for frontend phase;
- debounce;
- recent destinations;
- saved destinations;
- current location;
- choose on map;
- clear search;
- result-empty state.

Direct public Nominatim autocomplete is not a frontend requirement.

## 13.12 Starting-Point Selection

Options:

- current location;
- saved location;
- recent location;
- choose on map;
- demo location.

Continue remains disabled without a valid origin.

## 13.13 Route Comparison

Required:

- request candidate road routes;
- render all route polylines;
- Fastest, Balanced, and Safest cards;
- selected-route state;
- duration;
- distance;
- risk score;
- maximum segment risk;
- time overhead;
- incidents avoided;
- explanation;
- loading, timeout, retry, and route-not-found states.

## 13.14 Route Detail

Required:

- selected route;
- map geometry;
- origin and destination;
- risk explanation;
- highest-risk segment;
- avoided events;
- disclaimer that risk is an estimate.

Actions:

- start;
- choose another route;
- inspect avoided incident;
- back.

## 13.15 Active Navigation

Frontend prototype requirements:

- watch real foreground location where possible;
- provide explicit demo progression along route;
- show route progress;
- show remaining distance and time;
- show current risk state;
- recenter;
- overview;
- pause or resume demo;
- stop;
- reroute.

Spoken turn-by-turn navigation is not required.

## 13.16 Navigation Risk Alert

Triggered when a relevant event intersects the route corridor.

Actions:

- calculate alternative;
- view incident;
- continue current route;
- dismiss.

Language must communicate risk and uncertainty without claiming certainty.

## 13.17 Rerouting

Required:

- old/new route comparison;
- risk reduction;
- added or reduced time;
- accept new route;
- remain;
- loading;
- failure;
- retry.

## 13.18 GPS Error

Actions:

- retry;
- request permission;
- open settings;
- manual origin;
- explicit demo mode.

## 13.19 Trip Summary

Derived from trip state:

- duration;
- distance;
- route preference;
- estimated avoided risk;
- alerts received;
- reroute count;
- completion time.

Actions:

- feedback;
- report incident;
- home.

## 13.20 Report Step One

Fields:

- category;
- event status;
- date;
- time;
- description;
- observed severity.

Requirements:

- form validation;
- auto-save draft;
- retain values after errors.

## 13.21 Report Location Picker

Required:

- real map;
- tap-to-select;
- draggable marker;
- current-location control;
- reverse-geocoded display text where provider permits;
- supported-area warning;
- confirm.

## 13.22 Report Step Two

Required:

- image/video picker;
- preview;
- remove;
- mock upload progress;
- per-file error;
- anonymous toggle;
- accuracy confirmation;
- permission handling.

Frontend phase stores local URIs only.

## 13.23 Report Preview

Required:

- complete report summary;
- edit each section;
- submit;
- save draft;
- cancel;
- duplicate-submission prevention.

## 13.24 Report Success

Required:

- generated mock report ID;
- submission status;
- expected validation process;
- privacy notice;
- view report;
- report another;
- home.

## 13.25 Upload Error

Required:

- retry individual file;
- remove failed file;
- preserve successful items;
- save draft;
- return.

## 13.26 Alert Center

Required:

- all and unread;
- category filter;
- unread count;
- refresh;
- mark one;
- mark all;
- remove expired items;
- empty and error states;
- persistent read status.

## 13.27 Alert Detail

Required:

- related event;
- map;
- distance;
- time;
- confidence;
- recommended action;
- expiration.

Actions:

- safer route;
- incident detail;
- mark state;
- dismiss.

## 13.28 Profile

Required:

- dynamic profile;
- avatar picker;
- edit name;
- user statistics;
- report counts;
- settings links;
- logout confirmation.

## 13.29 My Reports

Required:

- status filters;
- search;
- sort;
- refresh;
- report cards;
- empty states;
- persistent submitted reports.

## 13.30 My Report Detail

Required:

- complete report;
- evidence;
- status timeline;
- moderator-message placeholder;
- update history;
- edit/cancel only while pending.

## 13.31 Notification Settings

Persist and apply:

- master toggle;
- critical events;
- nearby incidents;
- report status;
- route-risk changes;
- categories;
- radius;
- quiet hours.

## 13.32 Privacy and Security

Required:

- location permission status;
- notification permission status;
- anonymous-report default;
- clear recent locations;
- clear drafts;
- clear local data;
- mock data-export request;
- mock delete-account request;
- privacy explanation;
- device settings.

Destructive operations require confirmation.

---

# 14. Frontend Architecture

## 14.1 Target Structure

```text
src/
├── app/
│   ├── (auth)/
│   ├── (tabs)/
│   ├── alert/
│   ├── incident/
│   ├── report/
│   ├── reports/
│   ├── routing/
│   └── settings/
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

Expo Router files should be thin. Business logic should live outside route files.

## 14.2 State Responsibilities

### Zustand

Use for client-owned state:

- onboarding;
- mock session;
- selected route;
- active trip;
- report draft;
- map filters;
- settings;
- demo mode;
- saved and recent destinations.

### TanStack Query

Use for server-like state:

- incidents;
- incident detail;
- route recommendations;
- alerts;
- submitted reports;
- user profile.

### React Hook Form and Zod

Use for all user-input validation.

## 14.3 Repository Abstraction

Screens must not import mock arrays or HTTP clients directly.

Required repositories:

```ts
interface AuthRepository {}
interface IncidentRepository {}
interface RouteRepository {}
interface ReportRepository {}
interface AlertRepository {}
interface ProfileRepository {}
interface MediaRepository {}
```

Create mock implementations now and API implementations later.

Data source is selected centrally:

```ts
type DataSourceMode = "mock" | "api";
```

Changing source must not require editing screens.

---

# 15. Domain Models

## 15.1 Coordinate

```ts
export interface Coordinate {
  latitude: number;
  longitude: number;
}
```

## 15.2 Incident

```ts
export type IncidentSource =
  | "citizen"
  | "news"
  | "cctv"
  | "official"
  | "simulation";

export type IncidentCategory =
  | "begal"
  | "tawuran"
  | "theft"
  | "harassment"
  | "suspicious_activity"
  | "other";

export type ValidationStatus = "pending" | "verified" | "rejected" | "expired";

export interface Incident {
  id: string;
  category: IncidentCategory;
  title: string;
  description: string;
  sourceType: IncidentSource;
  coordinate: Coordinate;
  address: string;
  eventTime: string;
  publishedTime?: string;
  receivedTime: string;
  severity: 1 | 2 | 3 | 4 | 5;
  confidence: number;
  validationStatus: ValidationStatus;
  evidenceUrls: string[];
  reporterName?: string;
  isAnonymous: boolean;
  expiresAt?: string;
}
```

“Kreak” may appear in local narrative or source text, but system-level observable categories should focus on incident behavior such as violence, armed group activity, or suspicious group activity. A person must not be visually classified as belonging to a social group.

## 15.3 Risk Zone

```ts
export interface RiskZone {
  id: string;
  center: Coordinate;
  radiusMeters: number;
  historicalRisk: number;
  liveRisk: number;
  cctvRisk: number;
  finalRisk: number;
  level: "low" | "warning" | "high" | "critical";
  updatedAt: string;
}
```

## 15.4 Route

```ts
export type RoutePreference = "fastest" | "balanced" | "safest";

export interface RouteCandidate {
  id: string;
  name: string;
  preference: RoutePreference;
  coordinates: Coordinate[];
  distanceMeters: number;
  durationSeconds: number;
  riskScore: number;
  maximumSegmentRisk: number;
  travelTimeOverheadPercent: number;
  avoidedIncidentIds: string[];
  explanation: string[];
}
```

## 15.5 Reports

Required models:

- `ReportDraft`
- `CreateReportInput`
- `SubmittedReport`
- `ReportEvidence`
- `ReportStatusHistory`
- `UploadProgress`

## 15.6 Alerts

Required fields:

- ID;
- category;
- related incident;
- title and message;
- coordinate;
- distance;
- created time;
- expiration;
- read state;
- recommended action.

All data-layer dates use ISO 8601 strings.

---

# 16. Maps and Location

## 16.1 Map Requirements

Native:

- real pan and zoom;
- incident markers;
- selected marker;
- risk circles or polygons;
- route polylines;
- user position;
- origin and destination;
- fit to coordinates;
- recenter;
- error fallback.

Web:

- platform-specific implementation;
- OpenStreetMap-based tiles or another properly attributed provider;
- markers, risk layers, and routes;
- no native-only imports.

## 16.2 Initial Pilot Center

```ts
export const SEMARANG_CENTER = {
  latitude: -6.9667,
  longitude: 110.4167,
};
```

The app must not reset the camera after the user manually moves it unless the user presses recenter.

## 16.3 Location Provider

```ts
interface LocationProvider {
  requestForegroundPermission(): Promise<LocationPermissionResult>;
  getCurrentPosition(): Promise<Coordinate>;
  watchPosition(
    callback: (coordinate: Coordinate) => void,
  ): Promise<() => void>;
  reverseGeocode(coordinate: Coordinate): Promise<string>;
}
```

Implement:

- real Expo location provider;
- explicit demo provider.

Background location is outside frontend phase.

---

# 17. Destination and Routing

## 17.1 Place Search

Frontend phase:

- curated Semarang POI dataset;
- name, address, category, and district search;
- recent and saved locations;
- choose on map;
- provider interface for future geocoding.

## 17.2 Routing Provider

```ts
interface RoutingProvider {
  getCandidateRoutes(
    origin: Coordinate,
    destination: Coordinate,
  ): Promise<RawRouteCandidate[]>;
}
```

Frontend development may use a configurable OSRM-compatible provider.

Provider behavior must include:

- alternative road routes;
- GeoJSON route geometry;
- distance and duration;
- timeout;
- cancellation;
- typed errors;
- no provider response shapes in screens.

A straight line must not be presented as a valid road route when routing fails.

---

# 18. Risk Intelligence

## 18.1 Two-Layer Time Model

### Historical Risk

Derived from long-term validated events and patterns.

Uses:

- area;
- day;
- hour;
- frequency;
- severity;
- smoothing;
- neighboring cells.

### Live Risk

Derived from recent verified or confidence-qualified events.

Uses:

- severity;
- confidence;
- age;
- distance;
- active or expired status.

Historical news does not automatically become live risk.

## 18.2 Freshness Decay

Prototype formula:

```text
freshnessWeight = 2 ^ (-age / halfLife)
```

Suggested prototype half-lives:

- active violence: 60 minutes;
- suspicious activity: 3 hours;
- completed theft event: 12 hours;
- unverified CCTV candidate: 30 minutes;
- historical news: excluded from live layer.

These are configurable prototype assumptions, not validated production constants.

## 18.3 Spatial Decay

Prototype formula:

```text
spatialWeight = exp(-(distance²) / (2 × sigma²))
```

## 18.4 Live Risk

```text
liveRisk =
Σ severity
× confidence
× freshnessWeight
× spatialWeight
```

## 18.5 Route Risk

```text
routeRisk =
0.70 × weightedMeanRisk
+ 0.30 × maximumSegmentRisk
```

The maximum component prevents a short critical segment from being hidden by many low-risk segments.

## 18.6 Route Ranking

```text
generalizedCost =
(1 - lambda) × normalizedTravelTime
+ lambda × normalizedRouteRisk
```

Prototype values:

- Fastest: `lambda = 0.20`
- Balanced: `lambda = 0.50`
- Safest: `lambda = 0.75`

The UI must explain:

- additional time;
- estimated risk difference;
- active incidents avoided;
- high-risk zones avoided;
- limitations of the estimate.

---

# 19. Report Confidence and Validation

Future confidence components:

```text
confidence =
0.30 × sourceReliability
+ 0.25 × evidenceQuality
+ 0.25 × corroboration
+ 0.20 × validation
```

Prototype values are configurable.

Factors increasing confidence:

- verified user;
- relevant media;
- independent corroborating reports;
- trusted or official source;
- moderator verification;
- consistent event time and location.

Factors reducing confidence:

- unclear location;
- missing event time;
- duplicate old media;
- spam history;
- contradictory evidence;
- unverified source.

One pending anonymous report must not produce the same effect as a verified cluster.

---

# 20. CCTV Methodology

## 20.1 Correct Interpretation

Segmentation detects pixels or object instances. It does not understand a fight by itself.

A credible pipeline requires:

1. Region-of-interest selection.
2. Person detection or instance segmentation.
3. Multi-object tracking.
4. Temporal video windowing.
5. Action recognition.
6. Persistence filtering.
7. Human validation.
8. Privacy filtering.

## 20.2 Observable Classes

Allowed prototype event labels:

- normal activity;
- crowd gathering;
- running or dispersing;
- physical fight;
- aggressive group interaction;
- person falling.

Disallowed inference:

- criminal identity;
- gang membership;
- ethnicity;
- intent based only on appearance.

## 20.3 Privacy

- blur faces and license plates in moderator-visible clips when feasible;
- do not publish raw CCTV to general users;
- store only limited event clips and metadata;
- enforce access control and retention;
- log restricted evidence access.

CCTV remains a later prototype and is not part of frontend completion.

---

# 21. Alerts

An alert may be shown when:

- the incident is verified or exceeds an approved confidence threshold;
- it is not expired;
- the user or route corridor is within configured range;
- relevant category preferences are enabled;
- quiet-hour rules permit it or severity overrides them;
- the same alert has not already been delivered.

Alert copy must use:

- “laporan terverifikasi”;
- “potensi risiko”;
- “disarankan menghindari”;
- “informasi dapat berubah”.

Avoid absolute statements such as “jalan ini pasti berbahaya”.

---

# 22. Privacy and Security

## 22.1 Frontend Phase

- do not commit API keys;
- environment variables are documented;
- local sensitive state is minimized;
- destructive actions require confirmation;
- permission state is visible;
- demo mode is explicit;
- local data can be cleared.

## 22.2 Future Backend

- Supabase Auth or equivalent;
- role-based authorization;
- Postgres RLS;
- private evidence bucket;
- signed URLs;
- audit log;
- rate limiting;
- file validation;
- duplicate media hash;
- retention policy;
- generalized public coordinates;
- protected victim and reporter information.

---

# 23. UI States

Every asynchronous feature must support where relevant:

- idle;
- loading;
- refreshing;
- success;
- empty;
- validation failure;
- permission denied;
- network failure;
- timeout;
- provider unavailable;
- offline;
- retrying;
- partial success;
- expired data.

Required reusable feedback components:

- `LoadingState`
- `LoadingOverlay`
- `ErrorState`
- `EmptyState`
- `OfflineBanner`
- `PermissionState`
- `ConfirmationModal`
- `Toast`
- `StatusBadge`
- `RiskBadge`
- `RetryButton`
- `FormFieldError`

---

# 24. Global Interaction Rules

There must be no dead controls.

Every visible pressable must:

- navigate;
- change state;
- submit;
- open a modal;
- retry;
- open settings;
- invoke a real platform action;
- or be visibly disabled with a reason.

Forbidden:

- empty `onPress`;
- `console.log` as final behavior;
- fake loading without state transition;
- static selected states;
- inaccessible screens;
- silently swallowed errors;
- placeholder buttons with no explanation.

---

# 25. Accessibility

Required:

- accessible labels;
- proper roles;
- readable focus order;
- adequate touch targets;
- status not communicated by color alone;
- screen-reader-friendly risk descriptions;
- keyboard avoidance;
- safe-area support;
- scalable layouts;
- confirmation for destructive operations;
- Indonesian user-facing copy.

---

# 26. Performance

Frontend targets:

- responsive map interaction;
- no duplicate route requests;
- no duplicate report submission;
- debounced search;
- canceled obsolete requests;
- cached identical route queries;
- stable query keys;
- memoized marker rendering;
- FlatList for lists;
- large remote arrays excluded from Zustand;
- risk calculation isolated from unrelated rerenders.

Suggested measurable targets for a controlled device:

- first usable app shell under 3 seconds after cached startup;
- route request timeout handled within configured threshold;
- no visible freeze longer than 200 ms during common interaction;
- smooth basic map pan and zoom with pilot dataset.

These are engineering targets, not competition performance claims.

---

# 27. Error Model

```ts
type AppErrorCode =
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "PERMISSION_DENIED"
  | "LOCATION_UNAVAILABLE"
  | "ROUTE_NOT_FOUND"
  | "VALIDATION_ERROR"
  | "UPLOAD_FAILED"
  | "NOT_FOUND"
  | "UNAUTHORIZED"
  | "PROVIDER_UNAVAILABLE"
  | "OFFLINE"
  | "UNKNOWN";
```

Users receive clear Indonesian messages. Raw stack traces and provider errors are never displayed.

---

# 28. Persistence

Persist with a versioned schema:

- onboarding completion;
- mock session;
- profile;
- drafts;
- submitted mock reports;
- alert read state;
- settings;
- saved destinations;
- recent destinations;
- demo versus real location mode;
- selected active trip where safe.

Do not persist:

- transient loading;
- transient errors;
- raw large map datasets;
- stale provider response objects.

Migration must handle older local-state versions.

---

# 29. Future API Contract

Planned endpoints:

```text
POST   /auth/login
POST   /auth/register
POST   /auth/forgot-password

GET    /incidents
GET    /incidents/:id
GET    /incidents/nearby
GET    /risk/cells

POST   /routes/recommend

POST   /reports
GET    /reports/me
GET    /reports/me/:id
PATCH  /reports/me/:id
POST   /reports/me/:id/cancel

GET    /alerts
GET    /alerts/:id
POST   /alerts/:id/read
POST   /alerts/read-all

GET    /profile
PATCH  /profile
```

Screens must use domain models so future API integration does not change UI contracts.

---

# 30. Evaluation

## 30.1 Frontend Engineering Evaluation

- route reachability;
- button coverage;
- form validation;
- map behavior;
- permission behavior;
- data persistence;
- error-state coverage;
- TypeScript correctness;
- device compatibility.

## 30.2 Product Evaluation

Future controlled pilot:

- task completion rate;
- route-comparison comprehension;
- report-submission completion;
- perceived usefulness;
- alert relevance;
- trust calibration;
- SUS or equivalent usability score.

## 30.3 Routing Evaluation

- route availability rate;
- route request latency;
- travel-time overhead;
- estimated route-risk difference;
- explanation comprehension;
- reroute success.

## 30.4 Report Evaluation

- valid-submission completion;
- duplicate detection performance;
- moderator agreement;
- verification latency;
- precision and recall when automated validation exists.

## 30.5 CCTV Evaluation

Future:

- Macro-F1;
- AUROC;
- false alarms per camera-hour;
- persistence-filter impact;
- cross-domain performance;
- operator review agreement.

---

# 31. Frontend Definition of Done

Frontend phase is complete only when:

- all existing routes render;
- all 32 screens are reachable;
- every visible button works;
- every form validates;
- mock repositories are asynchronous;
- screens do not import mock data directly;
- important state persists;
- real maps replace the simulated map;
- foreground location works;
- manual and demo location work;
- destination search works;
- real road-route alternatives render;
- route comparison is dynamic;
- route-risk scoring changes with incidents and routes;
- route explanations are visible;
- active-navigation prototype works;
- report creation works end-to-end;
- local evidence selection works;
- submitted reports appear in My Reports;
- alert state is dynamic;
- settings affect behavior;
- loading, empty, error, denied, timeout, and offline states exist;
- TypeScript passes;
- Expo diagnostics have no unresolved project issue;
- implementation and QA reports are complete.

---

# 32. Required Frontend Deliverables

The implementation phase must create or update:

```text
FULLSPEC.md
README.md
.env.example
docs/FRONTEND_IMPLEMENTATION.md
API_CONTRACTS.md
```

QA checklist columns:

```text
Screen
Entry path
Controls tested
Expected result
Loading tested
Empty tested
Error tested
Permission tested
Persistence tested
Android status
Web status
Notes
```

---

# 33. GEMASTIK Evidence Strategy

The team should preserve evidence that supports the proposal and final judging:

- screenshots of every completed flow;
- screen recording of end-to-end route selection;
- report submission recording;
- before/after architecture comparison;
- test output;
- usability-test protocol and results;
- risk-scoring explanation;
- clear labels for mock and real components;
- Git history showing implementation progress;
- privacy and limitation documentation.

For judging, describe implementation status using:

- **Implemented**
- **Simulated with deterministic logic**
- **Mocked through repository**
- **Planned after backend integration**
- **Future institutional integration**

Do not merge these categories.

---

# 34. Product Risks and Mitigation

| Risk                       | Mitigation                                                                             |
| -------------------------- | -------------------------------------------------------------------------------------- |
| Limited real incident data | Use transparent simulation and validated public data; do not claim production accuracy |
| False reports              | Confidence scoring, deduplication, reputation, human moderation                        |
| Old news treated as live   | Separate event, publication, and ingestion time                                        |
| Ambiguous locations        | Lower confidence and require validation                                                |
| Route provider unavailable | Typed error, retry, cached result, no fake road route                                  |
| False sense of safety      | Relative risk language, uncertainty, disclaimer                                        |
| CCTV false positive        | Temporal model, persistence filter, human review                                       |
| Privacy leakage            | Generalization, private evidence, access control, retention                            |
| Frontend/backend coupling  | Repositories, providers, domain types, central configuration                           |
| One-month scope failure    | Freeze frontend phase and defer backend/AI                                             |
| Competition overclaim      | Explicit implementation-status labels                                                  |

---

# 35. Final Product Statement

WERUH transforms fragmented urban-safety information into structured, confidence-aware, and explainable route guidance.

Its core value is not merely displaying incidents or adding “AI” to a map. Its value is the complete decision pipeline:

```text
Collect
→ Normalize
→ Validate
→ Locate
→ Apply time and distance relevance
→ Estimate relative risk
→ Compare route alternatives
→ Explain the recommendation
→ Alert the user when conditions change
```

The frontend phase must make this experience completely interactive using real maps, real device location, real road geometry, dynamic mock services, and backend-ready contracts.
