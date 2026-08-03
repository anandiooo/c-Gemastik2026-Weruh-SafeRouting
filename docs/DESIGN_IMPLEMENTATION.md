# WERUH Design Implementation Reference

Consolidated UI/UX execution brief, implementation plan, implementation report, and QA checklist. References to the former source filenames identify sections preserved in this document.

- [Execution brief](#weruh--uiux-best-practice-implementation-prompt)
- [Implementation plan](#weruh-design-implementation-plan)
- [Implementation report](#weruh-design-implementation-report)
- [QA checklist](#weruh-design-qa-checklist)

---

<!-- Merged from: UI_UX_BEST_PRACTICE_AGENT_PROMPT.md -->

## WERUH — UI/UX BEST-PRACTICE IMPLEMENTATION PROMPT

You are the principal mobile product designer and senior React Native frontend engineer responsible for improving the WERUH application.

Repository:

```text
https://github.com/anandiooo/weruh-Gemastik2026.git
```

Your task is to implement the WERUH frontend according to the product, engineering, accessibility, and mobile UI/UX standards defined in the repository.

This is not a visual-redesign-only task.

You must improve:

- information architecture;
- interaction behavior;
- visual hierarchy;
- design consistency;
- accessibility;
- map usability;
- form usability;
- risk communication;
- error recovery;
- loading and empty states;
- responsive behavior;
- maintainability of the design system.

Do not stop after producing recommendations. Inspect the repository, modify the code, validate the implementation, and document the result.

---

## 1. Mandatory Reading Order

Before changing any code, read the following completely:

```text
FULLSPEC.md
DESIGN.md
README.md
FRONTEND_IMPLEMENTATION_PLAN.md, if present
docs/design-reference/**
src/theme/**
src/components/**
src/app/**
src/features/**
```

Use this precedence when requirements conflict:

```text
FULLSPEC.md
> DESIGN.md
> approved design references
> existing reusable components
> existing screen implementation
> your assumptions
```

Do not ignore `DESIGN.md`.

Do not invent a new visual language that conflicts with the approved product.

---

## 2. Primary Objective

Make the existing WERUH frontend follow professional mobile UI/UX best practices while preserving its product identity.

The final application must:

- feel calm, credible, and safety-oriented;
- avoid fear-based visual design;
- use clear semantic hierarchy;
- communicate risk without claiming certainty;
- use a consistent reusable design system;
- work with one hand on a compact mobile screen;
- remain understandable under low attention;
- support larger text and accessibility services;
- provide recovery for errors, denied permissions, and offline conditions;
- keep all existing product flows functional;
- avoid dead buttons or static mock interactions;
- remain ready for backend integration.

---

## 3. Do Not Rebuild the App

Continue the current repository.

Do not:

- replace the project with a new template;
- redesign every screen from zero;
- remove existing routes without justification;
- change product terminology arbitrarily;
- introduce a new state-management architecture unless needed;
- implement backend, database, or production AI;
- add decorative animation that does not improve understanding;
- use generated images as a substitute for interface implementation.

Refactor incrementally.

Preserve working behavior.

---

## 4. Required Initial Audit

Before implementing, create or update:

```text
DESIGN_IMPLEMENTATION_PLAN.md
```

The audit must include:

### 4.1 Screen Inventory

For every existing screen, record:

- route;
- main purpose;
- primary action;
- secondary actions;
- incomplete controls;
- inconsistent styling;
- accessibility issues;
- missing system states;
- map-related issues;
- form-related issues;
- responsive-layout issues.

### 4.2 Component Inventory

Identify:

- reusable buttons;
- inputs;
- cards;
- chips;
- badges;
- sheets;
- dialogs;
- feedback states;
- map components;
- duplicated components;
- hardcoded styles.

### 4.3 Token Audit

Find:

- hardcoded colors;
- hardcoded spacing;
- inconsistent radii;
- inconsistent text sizes;
- incorrect shadows;
- duplicated typography;
- use of red as both brand and primary action;
- color-only status communication.

### 4.4 Accessibility Audit

Check:

- touch targets;
- contrast;
- visible labels;
- screen-reader labels;
- dynamic text;
- reading order;
- reduced motion;
- keyboard avoidance;
- focus behavior on web;
- map alternatives.

### 4.5 Interaction Audit

Find:

- dead buttons;
- empty `onPress`;
- console-only actions;
- fake loading;
- buttons with no visible state change;
- actions without feedback;
- missing confirmations;
- missing recovery actions.

Do not stop after the audit.

Continue implementation immediately.

---

## 5. Design-System Implementation

Create or normalize semantic design tokens before styling individual screens.

Required token groups:

```ts
colors
spacing
typography
radius
border
elevation
motion
iconSize
touchTarget
zIndex
```

Use semantic names.

Good:

```ts
colors.actionPrimary
colors.textPrimary
colors.surface
colors.riskHigh
colors.danger
colors.warningSoft
```

Bad:

```ts
colors.blue500
colors.redButton
colors.cardGray
```

Raw palette values may exist internally, but screens and reusable components must consume semantic tokens.

---

## 6. Critical Color Correction

The existing WERUH visual system may use red both as:

- brand identity;
- primary action;
- danger;
- critical risk.

This is not acceptable for a safety application.

Implement the following semantic separation:

### Brand

Use the existing red only for:

- WERUH logo;
- limited brand accents;
- approved identity assets.

### Standard primary action

Use blue or navy for:

- main buttons;
- selected navigation;
- selected controls;
- links;
- current location;
- selected route.

### Red

Reserve semantic red for:

- critical risk;
- destructive actions;
- validation errors;
- severe system failure.

### Amber

Use for:

- caution;
- attention;
- pending risk;
- warning state.

### Green

Use for:

- success;
- relatively lower risk;
- completed positive state.

Do not use green to claim that an area is completely safe.

---

## 7. Typography Requirements

Use the platform system font.

Implement a consistent type scale based on `DESIGN.md`.

Minimum rules:

- body text: normally 16 dp;
- supporting body: no smaller than 14 dp;
- metadata: 12 dp only when noncritical;
- sentence case;
- no excessive uppercase;
- maximum three font weights;
- text wrapping supported;
- no critical text clipped;
- no fixed card height that breaks larger text;
- support system font scaling.

Test important screens with increased font size.

---

## 8. Spacing and Layout

Use the 4-point base system and 8-point primary rhythm defined in `DESIGN.md`.

Default mobile horizontal padding:

```text
16 dp
```

Use safe-area insets.

Do not position overlays using arbitrary fixed screen coordinates.

Required:

- consistent vertical rhythm;
- logical section spacing;
- readable content density;
- no unnecessary cards;
- no excessive shadows;
- no edge-to-edge form text;
- no primary action hidden behind the keyboard;
- no map control hidden by a bottom sheet.

---

## 9. Touch Targets

Every interactive control must have at least:

```text
48 × 48 dp
```

This includes:

- icon buttons;
- map controls;
- bottom-navigation items;
- chips;
- close buttons;
- back buttons;
- media remove buttons;
- small inline actions.

The visible icon may be smaller, but the pressable area must meet the requirement.

Avoid placing multiple small controls too close together.

---

## 10. Navigation Best Practices

Use four top-level destinations:

```text
Peta
Lapor
Peringatan
Profil
```

Requirements:

- icon and label always visible;
- stable ordering;
- selected state not communicated by color alone;
- unread badge on Peringatan;
- tab state preserved;
- bottom bar hidden during focused full-screen flows.

Use stack navigation for:

- details;
- report wizard;
- route flow;
- settings;
- active navigation.

Every pushed screen requires:

- clear title;
- correct back behavior;
- no ambiguous close action.

Use bottom sheets for map context, not unnecessary full-screen pages.

---

## 11. Primary Action Hierarchy

Each screen must have one dominant action.

Examples:

```text
Masuk
Mulai perjalanan
Gunakan rute baru
Kirim laporan
Pilih lokasi
```

Secondary actions must be visually quieter.

Do not create two equal filled primary buttons next to each other.

Destructive actions must not use the same style as routine primary actions.

---

## 12. Button Best Practices

Create reusable variants:

```text
Primary
Secondary
Tertiary
Destructive
Icon
Floating map control
```

Required states:

- default;
- pressed;
- focused;
- disabled;
- loading.

Button requirements:

- minimum 48 dp height;
- clear Indonesian verb;
- loading indicator;
- no width jump while loading;
- visible disabled reason when not obvious;
- screen-reader label;
- haptic feedback only where useful.

Forbidden:

```text
OK
Submit
Yes
empty onPress
console.log-only action
fake loading
```

---

## 13. Form Best Practices

Use React Hook Form and Zod where the project architecture permits.

Every field needs:

- persistent visible label;
- field control;
- helper text when needed;
- inline error;
- accessible label;
- correct keyboard type;
- preserved value after failure.

Do not use placeholder text as the only label.

Validation rules:

- do not show errors before interaction;
- validate on blur or progression;
- focus or scroll to first invalid field;
- explain how to fix the error;
- do not expose technical validation messages.

Example:

```text
Pilih lokasi pada peta agar laporan dapat diproses.
```

Not:

```text
location is required
```

---

## 14. Report Wizard UX

Use three conceptual stages:

```text
1. Kejadian
2. Lokasi & bukti
3. Tinjau
```

Required:

- explicit step text;
- preserved draft;
- auto-save feedback;
- back without losing data;
- edit from preview;
- duplicate-submission prevention;
- individual upload status;
- failed-file retry;
- successful files preserved.

Do not use progress dots without text.

---

## 15. Map Best Practices

The map is a decision-support interface, not a decorative background.

Implement:

- quiet base map;
- current-location marker;
- incident markers;
- risk overlays;
- selected route;
- origin and destination;
- recenter control;
- filter controls;
- selected incident bottom sheet;
- list alternative;
- update timestamp.

Do not cover the map with too many cards.

### Map overlays

Risk overlays must:

- remain translucent;
- preserve road readability;
- contain border or pattern;
- use labels or icons;
- have a visible legend;
- show data freshness.

### Markers

Markers must:

- remain tappable;
- use category icon plus color;
- have selected state;
- have cluster behavior where needed;
- expose equivalent list access.

### Location selection

Users must be able to:

- tap to select;
- drag marker where supported;
- use current location;
- see address text;
- confirm through a clear action;
- recover from permission denial.

Do not submit location immediately after a tap.

---

## 16. Route UX Best Practices

Display at most three main route candidates:

```text
Fastest
Balanced
Safest
```

Default recommendation:

```text
Balanced
```

unless current product research supports another default.

Selected route:

- strong blue line;
- white outline;
- clear start and destination;
- selected route card;
- visible explanation.

Unselected routes:

- neutral;
- lower visual priority.

Do not use three equally bright route colors.

Each route card must show:

- duration;
- distance;
- estimated relative risk;
- time difference;
- incidents avoided;
- selection state;
- recommendation badge when relevant.

The UI must explain why the route is recommended.

Example:

```text
4 menit lebih lama
Estimasi risiko 38% lebih rendah
Menghindari 2 laporan aktif
```

Use `Safest` only to mean the lowest estimated risk among returned candidates.

Do not imply guaranteed safety.

---

## 17. Risk Communication

Risk must never be communicated through color alone.

Every risk state requires:

- label;
- icon;
- semantic color;
- accessible description.

Use:

```text
Risiko relatif rendah
Perlu waspada
Risiko tinggi
Kejadian kritis
Data belum cukup
```

Do not use:

```text
100% aman
Pasti berbahaya
Zona bebas kriminalitas
```

Keep severity and confidence separate.

Example:

```text
Risiko tinggi
Terverifikasi
18 menit lalu
```

Do not show one combined ambiguous badge.

---

## 18. Alert UX Best Practices

Alerts must answer:

```text
Apa yang terjadi?
Di mana?
Kapan?
Bagaimana status verifikasinya?
Apa pengaruhnya terhadap pengguna?
Apa tindakan yang disarankan?
```

Use calm and direct copy.

Example:

```text
Laporan tawuran terverifikasi
Sekitar 700 m di depan · 18 menit lalu

Rute alternatif tersedia dengan tambahan sekitar 4 menit.
```

Actions:

```text
Gunakan rute baru
Lihat detail
```

`Tetap di rute ini` should be tertiary.

Only use a blocking critical modal when:

- the event affects the active route;
- severity is critical;
- data is verified or high-confidence;
- immediate action is required.

Prevent alert fatigue:

- deduplicate;
- expire stale alerts;
- respect preferences;
- do not repeat without material change;
- avoid repeated vibration;
- group low-priority events.

---

## 19. Loading, Empty, Error, and Offline States

Every asynchronous screen must implement relevant states.

Required reusable components:

```text
LoadingState
LoadingOverlay
ErrorState
EmptyState
OfflineBanner
PermissionState
ConfirmationModal
Toast or Snackbar
StatusBadge
RiskBadge
RetryButton
FormFieldError
```

### Loading

- use skeletons for known layouts;
- use button spinner for submission;
- use route-calculation status;
- do not use indefinite full-screen spinner without explanation.

### Empty

Contain:

- clear title;
- explanation;
- useful action.

### Error

Contain:

- what happened;
- what is affected;
- what the user can do.

### Offline

Show:

- offline state;
- cached-data timestamp;
- retry or continue action.

Do not present cached data as live.

---

## 20. Permission UX

Explain the benefit before triggering the native permission request.

Location example:

```text
Izinkan akses lokasi

WERUH menggunakan lokasi saat ini untuk menampilkan laporan di sekitar Anda dan menghitung rute. Anda tetap dapat memilih lokasi secara manual.
```

Actions:

```text
Izinkan lokasi
Pilih manual
```

Notification permission must be skippable.

Do not:

- force permission;
- hide skip;
- silently enable demo mode;
- repeatedly request blocked permission;
- request permission without context.

---

## 21. Accessibility Requirements

Target WCAG 2.2 AA where applicable.

Required:

- minimum 48 dp targets;
- normal-text contrast at least 4.5:1;
- large-text contrast at least 3:1;
- nontext and focus contrast at least 3:1;
- visible focus on web;
- screen-reader labels;
- logical reading order;
- dynamic text support;
- reduced-motion support;
- color-independent meaning;
- accessible status announcements;
- map alternative list;
- no essential drag-only action;
- keyboard-safe forms.

Example screen-reader label:

```text
Pilih rute Balanced, 24 menit, estimasi risiko 31
```

Not:

```text
Button
```

Test with:

- Android TalkBack;
- Android Accessibility Scanner;
- larger font size;
- reduced motion;
- color-blind simulation;
- web keyboard navigation;
- iOS VoiceOver if available.

---

## 22. Motion and Haptics

Use motion only to communicate:

- hierarchy;
- continuity;
- selection;
- state transition.

Suggested durations:

```text
Press state: 80–120 ms
Small component: 120–180 ms
Bottom sheet: 200–300 ms
Map camera: 300–500 ms
```

Respect reduced motion.

Avoid:

- decorative parallax;
- permanent pulsing markers;
- long transitions;
- animation before critical information appears.

Use haptics selectively:

- route selection;
- successful report;
- one-time critical warning;
- destructive confirmation.

Do not vibrate on every control.

---

## 23. Content and Microcopy

All user-facing copy must be Indonesian.

Use:

- short sentences;
- familiar terminology;
- neutral tone;
- actionable language;
- explicit time;
- explicit validation status.

Standard terms:

```text
Laporan kejadian
Peta risiko
Rute dengan risiko lebih rendah
Terverifikasi
Menunggu verifikasi
Kedaluwarsa
Lokasi saat ini
Mode demonstrasi
Estimasi risiko relatif
```

Do not mix terminology randomly.

Do not expose:

- HTTP status;
- stack trace;
- provider response;
- database terminology;
- raw validation key.

---

## 24. Privacy and Ethical UX

Make privacy visible during collection.

Explain:

- why location is requested;
- who sees evidence;
- how anonymous reporting works;
- whether data is local, mocked, or live;
- whether exact location is generalized.

Do not:

- preselect consent;
- use fear to increase engagement;
- hide data deletion;
- expose exact sensitive locations;
- show mock data as production data;
- classify a person as belonging to a criminal group from appearance.

When demo data is active, show:

```text
Mode demonstrasi
Data dan estimasi pada tampilan ini digunakan untuk simulasi prototipe.
```

---

## 25. Screen-by-Screen Implementation

Apply the requirements in `DESIGN.md` to all 32 screens.

For every screen, verify:

- purpose;
- primary action;
- hierarchy;
- navigation;
- interaction;
- loading;
- empty;
- error;
- offline;
- permission;
- accessibility;
- large-text behavior;
- visual consistency;
- semantic color;
- touch target;
- responsive behavior.

Do not mark a screen complete if it only looks correct but its interactions do not work.

---

## 26. Component Refactoring

Create reusable components where repetition exists.

At minimum review or implement:

```text
PrimaryButton
SecondaryButton
TertiaryButton
DestructiveButton
IconButton
MapControlButton
TextField
PasswordField
SearchField
SelectField
FormSection
IncidentCard
RouteCard
AlertCard
ReportCard
StatusBadge
RiskBadge
VerificationBadge
FilterChip
SegmentedControl
BottomSheet
ConfirmationDialog
Snackbar
EmptyState
ErrorState
LoadingState
PermissionState
OfflineBanner
```

Do not create a generic component that hides all semantics behind dozens of boolean props.

Prefer focused variants and typed props.

---

## 27. Performance

Required:

- memoize markers;
- avoid unnecessary map rerenders;
- debounce search;
- cancel obsolete route requests;
- cache identical route requests;
- use stable query keys;
- avoid large arrays in Zustand;
- use FlatList;
- isolate risk calculations;
- avoid inline object recreation in large lists;
- prevent duplicate submissions;
- avoid animation work on the JS thread when possible.

Do not sacrifice clarity for premature micro-optimization.

---

## 28. Required QA Documents

Create or update:

```text
DESIGN_IMPLEMENTATION_PLAN.md
DESIGN_IMPLEMENTATION_REPORT.md
DESIGN_QA_CHECKLIST.md
```

`DESIGN_QA_CHECKLIST.md` must contain:

```text
Screen
Primary action
Navigation verified
All controls work
Touch targets verified
Contrast verified
Semantic colors verified
Large text verified
Screen-reader labels verified
Loading state
Empty state
Error state
Offline state
Permission state
Map alternative
Responsive behavior
Status
Notes
```

Complete every row.

---

## 29. Heuristic Review

Conduct a heuristic review using:

1. Visibility of system status.
2. Match with the real world.
3. User control and freedom.
4. Consistency and standards.
5. Error prevention.
6. Recognition rather than recall.
7. Flexibility and efficiency.
8. Minimalist design.
9. Error recognition and recovery.
10. Help and documentation.

Use severity:

```text
0 = not an issue
1 = cosmetic
2 = minor
3 = major
4 = critical
```

No unresolved severity 3 or 4 issue may remain before declaring completion.

Document findings in `DESIGN_IMPLEMENTATION_REPORT.md`.

---

## 30. Validation Commands

Run:

```bash
npm install
npx expo install --fix
npm run typecheck
npx expo-doctor
npm run web
```

Also run Android when available.

Run tests and accessibility checks.

Report:

- command;
- result;
- remaining warning;
- reason;
- mitigation.

Do not suppress TypeScript or lint issues using broad:

```text
any
@ts-ignore
eslint-disable
```

unless a specific library limitation is documented.

---

## 31. Definition of Done

Do not state that the design implementation is complete unless:

- all 32 screens follow `DESIGN.md`;
- all screens remain functional;
- primary actions use blue/navy;
- red is reserved for critical, error, and destructive meaning;
- all touch targets meet 48 dp;
- contrast passes;
- risk is not color-only;
- severity and verification are separate;
- map and route layers remain readable;
- route explanations are clear;
- reports retain input;
- permission denial has fallback;
- all async states exist;
- demo data is disclosed;
- important flows support larger text;
- all critical controls have accessible names;
- map flows have non-map alternatives;
- reduced motion is respected;
- no dead button exists;
- no heuristic severity 3–4 issue remains;
- QA documentation is complete;
- TypeScript passes;
- Expo diagnostics contain no unresolved project error.

---

## 32. Final Response Format

After implementation, return:

### Design Implementation Summary

Explain the major improvements.

### Design-System Changes

List tokens, components, and semantic corrections.

### Screen Completion Matrix

Show all 32 screens and status.

### Accessibility Results

List touch-target, contrast, screen-reader, text-scaling, and motion results.

### Map and Routing UX

Explain map hierarchy, markers, routes, sheets, risk overlays, and alternatives.

### Heuristic Findings

List severity 2–4 issues found and how they were resolved.

### Validation Results

Provide exact commands and outcomes.

### Files Changed

List important files.

### Remaining Limitations

Only genuine limitations. Do not hide unfinished work.

Do not return recommendations only. Implement the changes in the repository.

---

<!-- Merged from: DESIGN_IMPLEMENTATION_PLAN.md -->

## WERUH Design Implementation Plan

Audit date: 2 August 2026  
Product authority: `FULLSPEC.md` v1.0  
UI/UX authority: `DESIGN.md` v1.0  
Execution brief: `UI_UX_BEST_PRACTICE_AGENT_PROMPT.md`

### Outcome

Migrate the completed Phase F0 prototype to the WERUH semantic design system without breaking the citizen-report → report-history → risk-map → route-comparison → recommendation → route-alert → reroute flow. The acceptance baseline is compact Android and iPhone portrait, with a functional responsive web preview.

### Baseline findings

#### Token audit

- `src/theme/tokens.ts` contains only color, spacing, radius, a 44 dp touch size, map heights, and one shadow.
- Red `brand` is consumed as the primary action, selected state, link, tab, current selection, FAB, and route color. This conflicts with `DESIGN.md`.
- Missing required semantic groups: typography, border, elevation, motion, icon size, 48 dp touch targets, and z-index.
- No raw color literals exist outside the token module, which makes a central semantic migration safe.
- Many screen-local styles use 10–13 dp for supporting text and fixed horizontal rows that can fail at larger text sizes.

#### Component inventory and action

| Existing component | Finding | Planned action |
|---|---|---|
| `Screen` | Uses deprecated React Native safe-area view and has no wide-layout constraint | Use safe-area-context, responsive widths, keyboard-safe scrolling, and focus visibility |
| `Header` | Clear title/back pattern, but subtitle is too small | Retain; move to type tokens and scalable layout |
| `Button` | Primary is red; no explicit tertiary naming; incomplete focus treatment | Blue primary, semantic variants, loading announcement, focus/pressed/disabled states, 48 dp minimum |
| `IconButton` | 42 dp; filled state is red | Convert to 48 dp semantic map/icon control |
| `Field` | Persistent labels exist; input/body sizes are too small | Add helper, disabled, blur, return-key and error accessibility support; 48 dp minimum |
| `RiskBadge` | Text plus dot is color-independent, but wording is too absolute/short | Use required relative-risk labels and semantic risk icons |
| `StatusBadge` | Verification is incorrectly green | Make verification neutral blue; keep risk and verification separate |
| `ChoiceChip` | 44 dp and selected state relies mainly on color | 48 dp, check icon, state label, semantic action blue |
| Feedback states | Loading/error/empty/offline/permission/modal/toast exist | Normalize copy, status announcements, timestamps/actions, and semantic colors |
| `IncidentCard` | Full-card press lacks descriptive accessible name | Add 48 dp target, category/risk icon, full description, pressed/focus state |
| `RouteCard` | Selection and recommendation use green; route explanation is incomplete | Blue selection with check, recommendation badge, time difference and incidents avoided |
| `MapSurface` | Real native/web adapters exist; route colors are equally bright; selected route lacks casing | Add white casing + blue route, neutral alternatives, semantic markers, reduced-motion camera, and text alternative support |

Focused components to add or expose: `PrimaryButton`, `SecondaryButton`, `TertiaryButton`, `DestructiveButton`, `MapControlButton`, `TextField`, `PasswordField`, `SearchField`, `FormSection`, `FilterChip`, `SegmentedControl`, `BottomSheet`, `ConfirmationDialog`, `Snackbar`, `DemoModeBanner`, and `RiskLegend`. Existing domain cards remain focused rather than becoming boolean-heavy generic components.

#### Accessibility audit

- Shared icon buttons and chips are 42–44 dp; evidence remove controls are 26 dp; several inline links have no 48 dp hit area.
- The bottom navigation uses red active tint, labels `Beranda` instead of `Peta`, and has no unread badge or non-color selected indicator.
- Many controls have roles, but several cards, map controls, switches, and report evidence actions lack descriptive accessible names or state/value text.
- Verification green conflicts with dangerous verified-event semantics.
- Screen-local 10–13 dp supporting copy and fixed side-by-side actions threaten 200% text scaling.
- Native map camera always animates and web uses `flyTo`; reduced-motion preference is not respected.
- Home provides an incident list and routing provides route cards, so the non-map path exists, but it needs explicit freshness, legend, and demo disclosure.

#### Interaction audit

- The Phase F0 report, route, alert, authentication, persistence, and settings actions are wired; no empty handler or console-only action was found.
- The report wizard says two steps while the approved conceptual model is three stages (`Kejadian`, `Lokasi & bukti`, `Tinjau`).
- Route comparison defaults are data-driven, but selected-route color and explanation hierarchy need correction.
- Map overlays lack an always-readable legend/freshness line.
- Permission denial provides manual/demo/settings recovery and notification permission remains skippable.
- Async states exist across query screens; shared offline state needs cached timestamp and action support.

### Screen audit and implementation matrix

| # | Screen / route | Purpose and primary action | Baseline gap | Required implementation |
|---:|---|---|---|---|
| 1 | Splash `/(auth)/splash` | Restore state and route | Brand/action semantics; scalable status | Brand-logo-only red, accessible initialization status, responsive copy |
| 2 | Onboarding `/(auth)/onboarding` | Explain value; `Lanjut` / `Mulai` | Red controls, dots-only progress, fixed artwork | Blue controls, explicit `Langkah x dari 3`, 48 dp skip/back, scalable layout |
| 3 | Login `/(auth)/login` | `Masuk` | Tiny inline links, red action | 48 dp links, blue action, helper/error announcement, responsive form |
| 4 | Registration `/(auth)/register` | `Daftar` | 44 dp checkbox, small help | 48 dp checkbox row, blue action, text scaling and correction copy |
| 5 | Forgot password `/(auth)/forgot-password` | `Kirim tautan reset` | Disabled reason not explicit | Semantic action, countdown/status announcement, disabled explanation |
| 6 | Location permission `/(auth)/location-permission` | `Izinkan lokasi` | Red location/action | Blue location/action; keep manual/demo/settings fallback and denial state |
| 7 | Notification permission `/(auth)/notification-permission` | `Aktifkan notifikasi` | Primary red | Blue primary, visible skip, denial/settings state |
| 8 | Home map `/(tabs)` | Search destination / inspect risk | Red FAB/tab, crowded wrapped filters, no legend/freshness/demo label | Peta tab, horizontal filters, blue controls, legend/freshness/demo banner, incident list alternative |
| 9 | Incident preview (home sheet) | `Cari rute` | Sheet is visually improvised; nested card behavior | Standard bottom-sheet surface, one dominant action, close/detail separation |
| 10 | Incident detail `/incident/[id]` | `Cari rute lebih rendah risiko` | Source terms, evidence URI exposure, no demo disclosure | Indonesian source copy, privacy-safe evidence summary, risk/status separation, map alternative |
| 11 | Destination search `/routing/search` | Choose destination | Small metadata; no explicit async search status | 48 dp rows, debounced status/empty recovery, recent/saved headings, scalable rows |
| 12 | Starting point `/routing/starting-point` | `Lanjut` | Option metadata too small, disabled reason tiny | 48 dp options, readable disabled reason, manual/demo disclosure |
| 13 | Route comparison `/routing/comparison` | Select route then continue | Selected route green, competing map route colors | Blue selected route + white casing, neutral alternatives, complete explanation/card states |
| 14 | Route detail `/routing/detail` | `Mulai perjalanan` | Metrics dense; action order | Human-readable explanation first, risk disclaimer, accessible route/map alternative |
| 15 | Active navigation `/routing/navigation` | Continue/reroute/stop | 44 dp controls, green navigation banner, terse demo badge | ≥48 controls, blue navigation hierarchy, calm alert action, reduced motion, explicit demo notice |
| 16 | Navigation risk alert `/routing/risk-alert` | `Hitung rute alternatif` | Alert layout/action hierarchy | What/where/when/status/effect/action anatomy; primary reroute and tertiary continue |
| 17 | Rerouting `/routing/rerouting` | `Gunakan rute baru` | Comparison lacks clear old/new selection treatment | Blue new-route selection, time/risk tradeoff, failure/retry retained |
| 18 | GPS error `/routing/gps-error` | `Coba lagi` | Recovery exists but hierarchy can improve | Permission/settings/manual/demo alternatives and accessible status |
| 19 | Trip summary `/routing/summary` | `Kembali ke Peta` | Green implies safety; fixed feedback tiles | Success without guaranteed-safety language, scalable feedback targets, derived metrics |
| 20 | Report step one `/(tabs)/report` | `Lanjut ke lokasi & bukti` | Says step 1/2; fixed category heights | `Langkah 1 dari 3 · Kejadian`, scalable tiles, 48 dp selection and draft feedback |
| 21 | Report location `/report/location` | `Gunakan lokasi ini` | Map control size/confirmation composition | `Langkah 2 dari 3`, 48 dp recenter, address and warning, explicit confirmation |
| 22 | Report step two `/report/step-two` | `Tinjau laporan` | Says 2/2; remove target 26 dp; status tiny | `Langkah 2 dari 3 · Lokasi & bukti`, 48 dp remove/retry, privacy copy, per-file announcements |
| 23 | Report preview `/report/preview` | `Kirim laporan` | Preview stage not numbered, rows may compress | `Langkah 3 dari 3 · Tinjau`, edit actions, duplicate prevention, scalable summaries |
| 24 | Report success `/report/success` | `Lihat laporan saya` | Completion copy needs privacy/demo clarity | Accessible success announcement, validation process/privacy notice, blue next action |
| 25 | Upload error `/report/upload-error` | `Coba unggah lagi` | Error recovery compact | Individual retry/remove preserved, successful media preserved, save-draft path |
| 26 | Alert center `/(tabs)/alerts` | Review relevant warning | No tab unread badge; nested press targets | Unread badge in navigation, 48 dp mark action, unread non-color indicator, full states |
| 27 | Alert detail `/alert/[id]` | `Cari rute alternatif` | Technical confidence phrasing | Calm alert anatomy, Indonesian confidence explanation, expiration and actions |
| 28 | Profile `/(tabs)/profile` | Manage profile/settings | Edit text 30 dp; verification green | 48 dp edit/avatar, neutral verification, semantic settings links, logout confirmation |
| 29 | My reports `/reports` | Open report status | Small row metadata | Report cards with descriptive labels, 48 dp target, filters/search/empty/error |
| 30 | My report detail `/reports/[id]` | Track/edit pending report | Timeline/actions need scalable layout | Separate status timeline, pending-only edit/cancel, evidence privacy and confirmation |
| 31 | Notification settings `/settings/notifications` | Save preferences | Red switches, small helper copy | Blue switches, labelled values, 48 dp controls, readable helper/error states |
| 32 | Privacy & security `/settings/privacy` | Manage local privacy/data | Some 36 dp visual icons; raw permission values | 48 dp action rows, translated status, separated destructive zone and confirmations |

### Implementation sequence

1. Replace legacy visual tokens with semantic light-theme tokens and compatibility aliases; add typography, border, elevation, motion, icon, touch-target, and z-index groups.
2. Refactor shared controls and feedback components for 48 dp targets, semantic blue actions, verification/risk separation, dynamic text, focus, status announcements, and responsive widths.
3. Correct the four-tab shell, unread badge, selected-state redundancy, safe areas, and focused-flow tab visibility.
4. Correct native/web map route casing, neutral alternatives, markers, reduced motion, attribution, legend/freshness/demo disclosure, and list alternatives.
5. Migrate authentication, routing/navigation, reporting, alerts, reports, profile, and settings screens to the shared standards; repair undersized controls and three-stage report language.
6. Run a hardcoded-color, touch-target, dead-control, terminology, fixed-height, and accessibility-label scan; resolve every severity 3–4 heuristic issue.
7. Produce `DESIGN_IMPLEMENTATION_REPORT.md` and the complete 32-row `DESIGN_QA_CHECKLIST.md` with honest device/manual-test limitations.
8. Run dependency repair, TypeScript, tests, Expo Doctor, web startup/export, and Android when available; record exact results and mitigation for unavailable checks.

### Validation gates

```text
npm install
npx expo install --fix
npm run typecheck
npx expo-doctor
npm test
npm run web
```

Additional checks: raw colors outside tokens, controls below 48 dp, dead handlers, red primary semantics, screen-route reachability, larger-text layout review, web keyboard focus, reduced-motion behavior, map alternative content, and Android availability.

### Known environment constraint

Physical TalkBack, VoiceOver, Accessibility Scanner, and color-blind simulation require device/manual tools outside static repository validation. The implementation will expose the required names, roles, focus, scalable layout, and color-independent meaning; unavailable physical checks will be recorded as limitations rather than claimed as passed.

### Completion status

All eight implementation-sequence items were completed on 2 August 2026. The repository implementation, 32-screen QA matrix, heuristic review, automated design/contrast audit, TypeScript, tests, Expo Doctor, development-web smoke test, and production-web export are complete. Physical device, assistive-technology, and participant usability checks remain the explicit release-validation constraints recorded in `DESIGN_IMPLEMENTATION_REPORT.md` and `DESIGN_QA_CHECKLIST.md`.

---

<!-- Merged from: DESIGN_IMPLEMENTATION_REPORT.md -->

## WERUH Design Implementation Report

Date: 2 August 2026  
Product authority: `FULLSPEC.md` v1.0  
UI/UX authority: `DESIGN.md` v1.0  
Execution brief: `UI_UX_BEST_PRACTICE_AGENT_PROMPT.md`

### Result

The Phase F0 prototype has been migrated to the WERUH semantic design system across all 32 specified screens. The complete citizen journey remains implemented: submit report → report history → risk map → route comparison → lower-risk recommendation → navigation alert → reroute.

The implementation is code-complete and passes TypeScript, unit tests, Expo Doctor, the automated design audit, web development startup, compact-web smoke testing, and production web export. Physical Android/iPhone, TalkBack/VoiceOver, 200% device text, and moderated task-based usability testing could not be performed in this Windows environment; those checks are explicitly not represented as completed device testing.

### Design-system implementation

#### Semantic tokens

`src/theme/tokens.ts` now provides:

- brand-logo red isolated from action blue and navy structure;
- surface, text, border, focus, disabled, information, success, warning, danger, risk, and map roles;
- typography roles and minimum readable sizes;
- 4-based spacing, radii, borders, elevation, motion, icon sizes, 48 dp touch targets, responsive widths, map sizing, and z-index;
- compatibility aliases so existing domain UI consumes semantic values without raw colors.

Primary actions, links, tabs, selected controls, route selection, focus, and location controls use blue/navy. Red is reserved for danger, high risk, critical warning, error, destructive actions, and the WERUH logo.

#### Shared components

The shared UI layer now contains keyboard-safe/safe-area screens, responsive content limits, visible focus, pressed/disabled/loading states, and accessible roles/state. It exposes the required design vocabulary: primary, secondary, tertiary, and destructive buttons; text/password/search fields; filter chips; segmented controls; form sections; bottom sheets; confirmation dialogs; snackbars; feedback states; permission states; map controls; risk legend; and demo-mode disclosure.

`RiskBadge` and `StatusBadge` remain separate. Risk communicates an estimate with icon plus text; verification uses neutral information blue and never implies that a verified incident is safe.

### Screen implementation summary

| Area | Screens | Implemented outcome |
|---|---:|---|
| Authentication | 7 | Responsive onboarding and forms, explicit 3-step progress, 48 dp links/consent, permission denial recovery, notification skip |
| Map and incident | 3 | Demo disclosure, freshness and legend, accessible controls, incident-list alternative, privacy-safe detail |
| Routing and navigation | 9 | Search/start recovery, explained comparison, readable selected route, active navigation, alert anatomy, reroute trade-off, GPS recovery, summary disclaimer |
| Reporting | 6 | Explicit `Kejadian → Lokasi & bukti → Tinjau`, autosaved draft, accessible media controls/status, duplicate prevention, success and partial-upload recovery |
| Alerts | 2 | Unread tab badge, non-color unread state, calm warning detail, confidence/status explanation, reroute action |
| Profile/reports/settings | 5 | 48 dp rows, neutral verification, report lifecycle, translated permission values, accessible switches and isolated destructive actions |

The detailed row-by-row result is in `DESIGN_QA_CHECKLIST.md`.

### Accessibility results

- Touch targets: shared controls use 48 dp minimum; undersized inline links, chips, evidence controls, profile actions, map controls, and navigation controls were corrected.
- Contrast: the audit reports 5.41:1 for primary blue on white, 17.44:1 for primary text, 4.97:1 for secondary text and strong borders, and at least 5.40:1 for semantic status pairs.
- Non-color meaning: risk uses icon and label; route selection uses outline/check/text; tab selection uses filled icon/label; unread alerts use label and leading border.
- Screen readers: buttons, switches, cards, chips, map controls, upload status, alert state, route summaries, and live loading/error/success states have names, roles, state, or announcements as appropriate.
- Text: screen-local 10–13 px text was removed, heavy 800/900 weights were normalized, fixed action rows were allowed to wrap, and compact artwork became responsive.
- Motion: app navigation observes reduced-motion preference; map fit/recenter does not force animation; web `flyTo` was removed.
- Map alternatives: incident lists/facts, route cards/explanations, address confirmation, and non-map recovery actions remain available.

Static code review supports accessibility semantics and scalable layout. It is not a substitute for TalkBack, VoiceOver, physical Dynamic Type/font-scale, keyboard traversal on every route, or Accessibility Scanner.

### Map and routing UX

- Native and web remain behind `MapSurface`; screens do not depend on a map vendor.
- The selected route uses a white casing and blue foreground. Alternatives are neutral and visually subordinate.
- Incident markers combine category glyph/shape with risk color. Origin is green, destination navy, and current location blue.
- Risk overlays are translucent with defined borders, preserving streets and route readability.
- Home exposes a risk legend, data freshness, demo-mode disclosure, filters, accessible map controls, and an incident-list alternative.
- Route comparison explains recommendation, estimated time difference, risk estimate, and avoided incidents. It does not promise safety.
- Navigation alerts state what happened, where, when, confidence/verification, route effect, and available actions. Rerouting compares old/new trade-offs before selection.

### Heuristic review

All discovered severity 3–4 issues were resolved. No unresolved severity 3 or 4 heuristic issue remains.

| Heuristic | Severity | Finding | Resolution | State |
|---|---:|---|---|---|
| Consistency and standards | 4 | Red was used for primary actions, selected tabs, links, route selection, and map controls | Introduced action blue/navy tokens and reserved red semantics | Resolved |
| Consistency and standards | 4 | Verification used success green, conflating evidence status with risk/safety | `StatusBadge` now uses neutral information blue; `RiskBadge` remains independent | Resolved |
| Visibility of system status | 3 | Report wizard described two steps although the approved flow has three stages | All report screens now show explicit 1/3, 2/3, and 3/3 stage labels | Resolved |
| Error prevention | 3 | Evidence remove/retry and several inline actions were below the required target size | Rebuilt all critical controls around a 48 dp minimum | Resolved |
| Recognition rather than recall | 3 | Risk layers lacked an always-readable legend/freshness explanation | Added `RiskLegend`, freshness copy, and explicit prototype/demo disclosure | Resolved |
| Accessibility / minimalist design | 3 | 10–13 px metadata and fixed rows could fail at larger text | Raised text floor, normalized line heights/weights, enabled wrapping, responsive artwork | Resolved |
| User control and freedom | 3 | Forced map camera movement and navigation animation ignored reduced motion | Removed forced camera animation and wired the OS reduce-motion preference | Resolved |
| Match with the real world | 3 | Selected/recommended routes used green, which could imply guaranteed safety | Route selection is blue; copy consistently says relative prototype risk and no guarantee | Resolved |
| Error recognition and recovery | 3 | Upload and permission recovery controls were compact/inconsistently described | Added per-file retry/remove, settings/manual/demo fallbacks, and explicit status copy | Resolved |
| Visibility of system status | 2 | Unread alerts depended too heavily on visual styling and had no tab count | Added unread badge, text label, leading border, and accessible full-card description | Resolved |
| Flexibility and efficiency | 2 | Map-first screens did not clearly identify their non-map alternative | Added incident lists, route cards, address summaries, and recovery actions | Resolved |
| Error prevention | 2 | Report success and route summary copy could be read as guaranteeing safety or remote storage | Added moderation/privacy/demo disclaimers and qualified risk language | Resolved |
| System compatibility | 4 | Zustand 5 ESM middleware emitted `import.meta` in Metro's classic development web bundle, preventing React from mounting | Added a narrow Metro resolver for the equivalent CommonJS middleware entry and re-ran browser smoke tests | Resolved |

### Validation record

| Command/check | Result | Remaining warning | Reason | Mitigation |
|---|---|---|---|---|
| `npm install` | Pass; 905 packages current | npm audit: 13 moderate, 1 high | Expo SDK 54 dependency tree contains PostCSS/UUID advisories; automated fix requires Expo 57 major | Keep SDK 54 compatibility, accept no untrusted CSS/source-map input, schedule controlled SDK upgrade; never use `--force` blindly |
| `npx expo install --fix` | Pass; dependencies compatible | None | — | — |
| `npm run typecheck` | Pass; no TypeScript errors | None | — | — |
| `npm test` | Pass; 5 files, 13 tests | None | — | — |
| `npm run design:audit` | Pass; 42 UI files and 9 contrast pairs | Static scan cannot emulate assistive technology | Environment boundary | Complete physical accessibility pass before competition sign-off |
| `npx expo-doctor` / `npm run doctor` | Pass; 18/18 checks | None | — | — |
| `npm run web -- --port 8088 --clear` | Pass; HTTP 200 and browser mount | Leaflet unused default-icon CSS URL warnings; React Native web shadow/image deprecations; notification listener unsupported on web | Vendor/library development warnings | Custom map markers avoid missing assets; notification behavior remains native-only; track dependency migration |
| Chrome compact smoke tests | Pass at headless minimum 500×800/900 for onboarding, alerts, and routing empty state; no runtime exception | Chrome headless does not provide a true 320 px CSS viewport with the simple screenshot runner | Browser runner limitation | Responsive widths were additionally statically checked; verify 320/360 on physical devices |
| `npx expo export --platform web --output-dir .codex-web-export` | Pass; production bundle generated | Leaflet unused default marker/layer asset warnings; Babel code-frame deprecation | Vendor CSS/build tooling | Custom marker implementation is unaffected; output directory is gitignored |
| Android launch | Not available | `adb` and Android emulator not installed | Host capability | Run `npm run android` on the judging-device toolchain before release |

### Dependency advisory assessment

`npm audit --omit=dev` reports the same 14 transitive findings. The one high advisory is `postcss <=8.5.17`, reached through Expo Metro tooling. npm's offered remediation upgrades Expo from SDK 54 to Expo 57, a major platform change outside the product's fixed architecture. Because WERUH does not accept user-controlled CSS or source-map directives, immediate exploitability in the mobile prototype is constrained. The correct mitigation is a planned Expo SDK upgrade with regression testing—not a forced dependency rewrite during this implementation.

### Remaining limitations

1. No Android emulator/ADB or physical iPhone was available, so safe areas, native map gestures, keyboard obstruction, OS permissions, and back behavior still require judging-device verification.
2. TalkBack, VoiceOver, Accessibility Scanner, color-blind simulation, physical 200% text, and a fully keyboard-operated route pass were not available.
3. Task-based usability testing with representative Semarang citizens has not been conducted. The implementation must not be labelled research-validated until the critical report/routing/reroute tasks are observed with users.
4. Incident moderation, alerts, reports, and profile data remain demo repositories; public OSRM/OSM infrastructure is prototype-only.
5. Expo SDK 54's transitive audit findings remain until a controlled SDK upgrade can be performed.

These are validation and prototype-platform limitations, not hidden severity 3–4 implementation defects.

---

<!-- Merged from: DESIGN_QA_CHECKLIST.md -->

## WERUH Design QA Checklist

Date: 2 August 2026  
Scope: all 32 screens required by `UI_UX_BEST_PRACTICE_AGENT_PROMPT.md`

### Evidence legend

- **Pass**: verified by automated audit, test, export, code inspection, or compact-web smoke test as noted.
- **Wired**: handler, state transition, and destination exist; physical tapping is still required on final Android/iPhone hardware.
- **Shared**: supplied by the shared UI/repository state component and used when the screen performs that asynchronous operation.
- **Code**: responsive/scalable implementation inspected; not a claim of physical 200% font or assistive-technology validation.
- **N/A**: not relevant to the screen's purpose; no fake state was added merely to fill the matrix.

All contrast entries refer to `npm run design:audit`; all touch entries refer to the shared 48 dp token plus the static undersized-control scan. Screen-reader and large-text entries remain pending physical-device confirmation as described in the report.

| Screen | Primary action | Navigation verified | All controls work | Touch targets verified | Contrast verified | Semantic colors verified | Large text verified | Screen-reader labels verified | Loading state | Empty state | Error state | Offline state | Permission state | Map alternative | Responsive behavior | Status | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1. Splash `/(auth)/splash` | Restore state and continue | Route/export pass | Wired | 48 dp/N/A | Pass | Pass | Code | Status/live code | Visible | N/A | Recovery copy | N/A | N/A | N/A | Code + compact web | Implemented | Brand red appears only as logo; hydration controls redirect |
| 2. Onboarding `/(auth)/onboarding` | `Lanjut` / `Mulai` | Route/export + compact web | Wired | Pass | Pass | Pass | Code | Button/progress code | N/A | N/A | N/A | N/A | N/A | N/A | Code + compact web | Implemented | Explicit `Langkah x dari 3`; responsive artwork; visible skip |
| 3. Login `/(auth)/login` | `Masuk` | Route/export | Wired | Pass | Pass | Pass | Code | Fields/actions code | Visible on submit | N/A | Inline + feedback | Shared auth failure | N/A | N/A | Code | Implemented | 48 dp links; Indonesian correction copy |
| 4. Registration `/(auth)/register` | `Daftar` | Route/export | Wired | Pass | Pass | Pass | Code | Fields/consent code | Visible on submit | N/A | Inline + feedback | Shared auth failure | N/A | N/A | Code | Implemented | Consent row is 48 dp; `Masuk` remains separate |
| 5. Forgot password `/(auth)/forgot-password` | `Kirim tautan reset` | Route/export | Wired | Pass | Pass | Pass | Code | Field/button/status code | Visible on submit | N/A | Inline + feedback | Shared failure | N/A | N/A | Code | Implemented | Success/cooldown status announced; disabled state visible |
| 6. Location permission `/(auth)/location-permission` | `Izinkan lokasi` | Route/export | Wired | Pass | Pass | Pass | Code | Buttons/status code | Request progress | N/A | Denial/retry | N/A | Grant/deny/settings | Manual location + explicit demo | Code | Implemented | Denial never silently enables demo location |
| 7. Notification permission `/(auth)/notification-permission` | `Aktifkan notifikasi` | Route/export | Wired | Pass | Pass | Pass | Code | Buttons/status code | Request progress | N/A | Denial/settings | N/A | Grant/deny/skip | N/A | Code | Implemented | Permission remains skippable |
| 8. Home map `/(tabs)` | Search destination / inspect risk | Export/code path | Wired | Pass | Pass | Pass | Code | Map/filter/card code | Shared | Incident empty | Shared | Offline banner/repository | Location fallback | Incident list + legend | Code | Implemented | Demo disclosure, freshness, horizontal filters, four-tab shell |
| 9. Incident preview sheet | `Cari rute` | Parent interaction wired | Wired | Pass | Pass | Pass | Code | Sheet/actions code | N/A | N/A | N/A | Uses cached parent data | N/A | Text facts/card | Code | Implemented | One dominant action; separate detail/close behavior |
| 10. Incident detail `/incident/[id]` | `Cari rute lebih rendah risiko` | Route/export | Wired | Pass | Pass | Pass | Code | Card/actions code | Shared | Not-found state | Shared retry | Cached/retry copy | N/A | Facts and address | Code | Implemented | Evidence URI hidden; risk and verification separate |
| 11. Destination search `/routing/search` | Select destination | Route/export | Wired | Pass | Pass | Pass | Code | Search/results code | Search status | No-result recovery | Shared retry | Offline/cached recents | Location not required | Results list | Code | Implemented | Debounced search; recent/saved sections |
| 12. Starting point `/routing/starting-point` | `Lanjut` | Route/export | Wired | Pass | Pass | Pass | Code | Options/button code | Location progress | N/A | Recovery | Offline manual/demo | Real/manual/demo/settings | Address/options | Code | Implemented | Disabled reason and mode disclosure remain visible |
| 13. Route comparison `/routing/comparison` | Select route and continue | Route/export + compact empty | Wired | Pass | Pass | Pass | Code | Route cards/map code | Shared | Missing-trip recovery | Shared retry | Provider/offline recovery | N/A | Complete route cards | Code + compact web | Implemented | Selected route uses white casing + blue; alternatives neutral |
| 14. Route detail `/routing/detail` | `Mulai perjalanan` | Route/export | Wired | Pass | Pass | Pass | Code | Summary/actions code | Shared | Missing-route recovery | Shared retry | Cached/provider copy | Location mode visible | Route explanation/card | Code | Implemented | Explanation precedes metrics; no safety guarantee |
| 15. Active navigation `/routing/navigation` | Continue / reroute / stop | Route/export | Wired | Pass | Pass | Pass | Code | Controls/instruction code | Position status | Missing-trip recovery | GPS/provider recovery | Explicit demo/offline | GPS settings/manual/demo | Instruction + route facts | Code | Implemented | 48 dp controls; stop is destructive; reduced motion respected |
| 16. Navigation risk alert `/routing/risk-alert` | `Hitung rute alternatif` | Route/export | Wired | Pass | Pass | Pass | Code | Alert/actions code | Reroute progress | Expired/missing recovery | Shared retry | Cached incident context | N/A | What/where/when/effect text | Code | Implemented | Primary reroute; tertiary continue; calm alert anatomy |
| 17. Rerouting `/routing/rerouting` | `Gunakan rute baru` | Route/export | Wired | Pass | Pass | Pass | Code | Comparison/actions code | Shared | No-alternative recovery | Retry | Provider/offline recovery | N/A | Old/new route cards | Code | Implemented | Trade-off and selected new route are explicit |
| 18. GPS error `/routing/gps-error` | `Coba lagi` | Route/export | Wired | Pass | Pass | Pass | Code | Recovery actions code | Retry progress | N/A | Visible diagnosis | Offline/manual fallback | Settings/manual/demo | Text recovery options | Code | Implemented | User retains control when GPS is unavailable |
| 19. Trip summary `/routing/summary` | `Kembali ke Peta` | Route/export | Wired | Pass | Pass | Pass | Code | Feedback/actions code | N/A | Missing-trip recovery | Feedback failure safe | N/A | N/A | Metrics and incident summary | Code | Implemented | Success language avoids implying guaranteed safety |
| 20. Report step 1 `/(tabs)/report` | `Lanjut ke Lokasi & Bukti` | Route/export | Wired | Pass | Pass | Pass | Code | Categories/fields code | Draft hydration | N/A | Inline validation | Draft persists locally | N/A | Location action starts next stage | Code | Implemented | `Langkah 1 dari 3 · Kejadian`; scalable category tiles |
| 21. Report location `/report/location` | `Gunakan lokasi ini` | Route/export | Wired | Pass | Pass | Pass | Code | Map/control code | Geocode/location progress | Address unavailable state | Retry/manual | Offline manual/demo | Grant/deny/settings | Address + coordinate summary | Code | Implemented | Explicit confirmation; no immediate submit |
| 22. Report step 2 `/report/step-two` | `Tinjau laporan` | Route/export | Wired | Pass | Pass | Pass | Code | Media/status/consent code | Per-file progress | No-evidence valid state | Per-file retry/remove | Draft and successful files retained | Media permission/recovery | Address/evidence list | Code | Implemented | Privacy copy; 48 dp remove/retry; individual announcements |
| 23. Report preview `/report/preview` | `Kirim laporan` | Route/export | Wired | Pass | Pass | Pass | Code | Edit/submit code | Submit progress | N/A | Validation/submit retry | Draft retained | N/A | Text location/evidence summary | Code | Implemented | `Langkah 3 dari 3 · Tinjau`; duplicate-submit prevention |
| 24. Report success `/report/success` | `Lihat laporan saya` | Route/export | Wired | Pass | Pass | Pass | Code | Status/actions code | N/A | N/A | N/A | Local/demo disclosure | N/A | Report ID/status text | Code | Implemented | `Menunggu verifikasi`; moderation/privacy explanation |
| 25. Upload error `/report/upload-error` | `Coba unggah lagi` | Route/export | Wired | Pass | Pass | Pass | Code | Retry/remove/status code | Per-file progress | N/A | Per-file visible | Successful items/draft retained | Media recovery | File list | Code | Implemented | Partial success is preserved; save-draft path remains |
| 26. Alert center `/(tabs)/alerts` | Open relevant warning | Route/export + compact web | Wired | Pass | Pass | Pass | Code | Filters/cards/tab badge code | Shared | Empty filters | Shared retry | Cached alerts | Notification setting separate | Full alert list | Code + compact web | Implemented | Unread uses badge, label, and border—not color alone |
| 27. Alert detail `/alert/[id]` | `Cari rute alternatif` | Route/export | Wired | Pass | Pass | Pass | Code | Alert/actions code | Shared | Expired/not-found | Shared retry | Cached alert copy | N/A | What/where/when/confidence | Code | Implemented | `Tingkat keyakinan data`; verification stays independent |
| 28. Profile `/(tabs)/profile` | Manage profile/settings | Route/export | Wired | Pass | Pass | Pass | Code | Rows/edit/logout code | Hydration | N/A | Shared feedback | Local profile retained | N/A | N/A | Code | Implemented | Neutral verification; destructive logout confirmation |
| 29. My reports `/reports` | Open report status | Route/export | Wired | Pass | Pass | Pass | Code | Search/filter/cards code | Shared | Empty/search recovery | Shared retry | Cached local history | N/A | Report cards/list | Code | Implemented | Persistent search label and descriptive status cards |
| 30. My report detail `/reports/[id]` | Track/edit pending report | Route/export | Wired | Pass | Pass | Pass | Code | Timeline/actions code | Shared | Not-found | Shared retry | Cached local report | N/A | Timeline/evidence/address text | Code | Implemented | Edit/cancel only while pending; cancel is confirmed |
| 31. Notification settings `/settings/notifications` | Save preferences | Route/export | Wired | Pass | Pass | Pass | Code | Labelled switches/values | Save feedback | N/A | Save retry | Local settings retained | Device status/settings | N/A | Code | Implemented | Blue switches; translated device permission; readable helpers |
| 32. Privacy & security `/settings/privacy` | Manage privacy/local data | Route/export | Wired | Pass | Pass | Pass | Code | Rows/switch/dialog code | Action feedback | N/A | Recovery feedback | Local state disclosed | Translated permission/settings | N/A | Code | Implemented | Destructive data/logout section is visually isolated and confirmed |

### Manual release checks still required

- Android phone and small iPhone hardware at 320/360-class logical width.
- Keyboard open on login, registration, search, and every report text field.
- Android system back and iOS back gesture across auth, routing, reporting, alerts, and settings.
- TalkBack and VoiceOver reading/focus order, Accessibility Scanner, Switch Control/keyboard-only web traversal.
- Device text at 200%, display zoom, landscape interruption, reduced motion, and color-vision simulation.
- Task-based observation with representative users: submit a report, find it in history, compare routes, understand why one is recommended, respond to a risk alert, and reroute.

These items remain release validation gates and are not marked as performed in this document.

