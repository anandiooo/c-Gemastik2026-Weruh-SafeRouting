# WERUH — MOBILE UI/UX DESIGN SYSTEM

**Document:** `DESIGN.md`  
**Product:** WERUH — Warning and Emergency Routing for Urban Hazards  
**Platform:** Expo React Native for Android and iOS, with supported web preview  
**Primary context:** Urban-safety map, risk-aware routing, incident reporting, and safety alerts  
**Version:** 1.0  
**Status:** Implementation standard  
**Companion specification:** `FULLSPEC.md`  
**Repository:** `https://github.com/anandiooo/weruh-Gemastik2026`

---

# 1. Purpose and Authority

This document translates the product requirements in `FULLSPEC.md` into an implementation-ready mobile design system.

It defines:

- product-level UX principles;
- information architecture;
- interaction patterns;
- navigation rules;
- visual hierarchy;
- semantic color;
- typography;
- spacing;
- map behavior;
- route visualization;
- safety-alert communication;
- form behavior;
- loading and error states;
- accessibility;
- motion;
- content design;
- usability evaluation;
- design acceptance criteria.

When design decisions conflict, use this precedence:

1. `FULLSPEC.md`
2. `DESIGN.md`
3. Approved `docs/design-reference`
4. Existing design tokens and components
5. Individual screen implementation
6. Agent assumptions

Do not silently introduce a new visual language. Improve the existing WERUH design through semantic tokens, consistency, accessibility, and clearer interaction behavior.

---

# 2. Research Basis

This design system is derived from:

- Apple Human Interface Guidelines;
- Material Design 3;
- Android accessibility guidance;
- WCAG 2.2;
- Nielsen Norman Group usability heuristics;
- the current WERUH repository and design references;
- the WERUH product and GEMASTIK requirements.

Research-derived requirements used in this document include:

- keep users informed about system status;
- use terminology users understand;
- preserve user control and recovery;
- prevent errors before they happen;
- use consistent platform conventions;
- keep mobile navigation to a small set of top-level destinations;
- use large touch targets;
- meet accessible contrast;
- never communicate meaning through color alone;
- use direct, neutral alert copy;
- support larger text and reduced motion;
- provide visible labels, errors, progress, and recovery actions;
- test with actual users in addition to heuristic review.

References are listed in Section 32.

---

# 3. Product Experience Positioning

WERUH must feel:

- **calm**, not alarmist;
- **credible**, not sensational;
- **preventive**, not fear-driven;
- **data-informed**, not falsely certain;
- **local and understandable**, not technically abstract;
- **fast under pressure**, not feature-heavy;
- **transparent**, not opaque about risk and confidence.

WERUH is not an emergency siren interface.

The default interface should feel like a trustworthy navigation product with an additional safety-intelligence layer. High-intensity visual treatment is reserved for a small number of genuinely critical events.

---

# 4. Core UX Principles

## 4.1 Action Before Analysis

The primary interface must answer:

1. Where am I?
2. What has changed?
3. Does it affect my route?
4. What can I do next?

Do not make users interpret raw risk data before giving them an actionable option.

### Required

- Every risk message includes a recommended action.
- Every route card states the trade-off between time and estimated risk.
- Every error provides a recovery path.
- Every permission screen provides a fallback.

### Avoid

- Risk numbers without explanation.
- Large paragraphs above the main action.
- Technical terms such as `H3`, `time decay`, or `confidence fusion` in user-facing copy.

---

## 4.2 Calm Urgency

The interface must distinguish between:

- informational context;
- caution;
- high risk;
- immediate critical disruption.

Most content must use neutral surfaces and standard typography. Red is not the default app accent.

### Required

- Use red only for critical risk, destructive actions, and validation errors.
- Use amber for warning or attention.
- Use blue for primary actions and selected controls.
- Use green only for success and relatively lower risk.
- Never call an area completely “safe.”

### Preferred wording

- `Risiko relatif rendah`
- `Perlu waspada`
- `Risiko tinggi`
- `Kejadian kritis terverifikasi`

### Forbidden wording

- `Dijamin aman`
- `Pasti berbahaya`
- `Pasti terjadi kriminalitas`
- `Zona bebas kriminalitas`

---

## 4.3 Explainability Over Score Decoration

The user must understand why the system recommends a route.

A risk score is secondary to an explanation.

### Route explanation hierarchy

1. Recommended route label.
2. Added or reduced travel time.
3. Estimated relative-risk difference.
4. Active incidents avoided.
5. High-risk segments avoided.
6. Confidence and data-recency note.

Example:

> **Direkomendasikan**  
> 4 menit lebih lama, dengan estimasi risiko 38% lebih rendah. Rute ini menghindari dua laporan aktif yang telah diverifikasi.

Do not display a score such as `31/100` without a label and explanation.

---

## 4.4 Confidence Is Separate from Severity

Severity describes the possible impact of an event.

Confidence describes how strongly the available data supports the event.

They must never be merged into one visual label.

Example:

```text
Tawuran
Risiko tinggi · Laporan terverifikasi
18 menit lalu
```

A severe but unverified report should be displayed differently from a severe verified event.

---

## 4.5 Recency Is a First-Class Signal

Every safety event must show when it occurred or was last updated.

Use both relative and exact time when space permits:

```text
18 menit lalu · diperbarui 22.14
```

For news-derived historical data, clearly label it as historical.

Never present `receivedTime` as though it were `eventTime`.

---

## 4.6 User Control and Reversibility

Users must be able to:

- dismiss noncritical overlays;
- go back without losing form data;
- edit a report before submission;
- cancel a pending report where permitted;
- decline rerouting;
- choose manual location;
- continue without notification permission;
- leave demo mode;
- clear saved local data.

Destructive actions require confirmation. Routine navigation does not.

---

## 4.7 Recognition Over Recall

The interface must show relevant choices instead of requiring memory.

Examples:

- recent destinations;
- saved destinations;
- visible route preference cards;
- persistent field labels;
- clear report-status timeline;
- visible risk legend;
- category icons plus labels.

Do not require users to remember what a color, icon, or numeric score means.

---

## 4.8 Progressive Disclosure

Show essential information first and reveal details on demand.

### Map default layer

Show:

- current location;
- relevant risk markers;
- selected filters;
- destination search;
- primary report action;
- compact risk legend.

### Incident preview

Show:

- category;
- status;
- distance;
- recency;
- one recommended action.

### Incident detail

Show:

- full evidence;
- source;
- confidence;
- history;
- detailed explanation.

Do not put full incident metadata directly on the map.

---

## 4.9 One Dominant Action

Each screen or bottom sheet should have one visually dominant action.

Examples:

- Login: `Masuk`
- Route detail: `Mulai perjalanan`
- Report preview: `Kirim laporan`
- Rerouting: `Gunakan rute baru`

Secondary actions use outlined, tonal, or text styles.

Never place two visually equal destructive or primary actions side by side.

---

## 4.10 Design for Interruption

WERUH may be used while commuting, under low attention, in poor lighting, or during stress.

Therefore:

- essential text must be scannable;
- active navigation uses large, glanceable elements;
- alerts use no more than two immediate choices;
- long descriptions are collapsed;
- critical actions stay within thumb reach;
- no essential action depends on a complex gesture;
- animation must not delay decisions.

---

## 4.11 Honest System Status

Always communicate whether data is:

- loading;
- cached;
- live;
- simulated;
- unavailable;
- outdated;
- pending validation;
- verified;
- expired.

Examples:

```text
Data diperbarui 2 menit lalu
Mode demonstrasi aktif
Menampilkan data tersimpan karena koneksi terputus
Laporan menunggu verifikasi
```

Do not disguise mock or cached data as real-time production data.

---

## 4.12 Privacy Must Be Visible

Privacy is not only a settings-page concern.

Explain privacy at the moment of collection:

- why location is needed;
- whether location is precise;
- who can view evidence;
- what anonymous reporting changes;
- how long a draft is stored locally;
- whether data is simulated.

Do not request a permission before explaining its benefit.

---

# 5. Information Architecture

## 5.1 Top-Level Navigation

Use four persistent bottom destinations:

1. **Peta**
2. **Lapor**
3. **Peringatan**
4. **Profil**

This fits the recommended compact-phone navigation range of three to five destinations.

### Rules

- Always show icon and label.
- Keep item order stable.
- Never use the bottom bar for transient actions.
- Do not hide labels for inactive tabs.
- Show unread count on `Peringatan`, capped visually at `9+`.
- Preserve tab state when switching.
- Hide the bottom bar during focused flows:
  - active navigation;
  - report wizard;
  - authentication;
  - permission onboarding;
  - full-screen map location selection.

## 5.2 Stack Navigation

Use stack navigation for:

- incident detail;
- route flow;
- report flow;
- alert detail;
- settings;
- personal report detail.

Every pushed screen must have:

- a platform-appropriate back action;
- a clear title;
- no ambiguous close icon unless the screen is actually modal.

## 5.3 Bottom Sheets

Use bottom sheets for map-context content:

- incident preview;
- marker cluster preview;
- filter selection;
- route summary;
- noncritical route warning;
- choose-on-map confirmation.

Use:

- **standard sheet** when users can continue interacting with the map;
- **modal sheet** when a decision must be completed before returning.

Do not use a full-screen modal for short map-context information.

## 5.4 Dialogs

Use dialogs only for:

- destructive confirmation;
- irreversible account or data actions;
- stopping an active trip;
- discarding unsaved work;
- critical permission explanation when no alternative exists.

Do not use dialogs for normal success messages or long informational content.

## 5.5 Snackbars and Toasts

Use a snackbar for short, nonblocking confirmation:

- alert marked as read;
- draft saved;
- destination saved;
- local data cleared;
- action undone.

A snackbar may include one action such as `Urungkan`.

Do not use an auto-dismissing snackbar for critical safety information.

---

# 6. Layout System

## 6.1 Base Grid

Use a 4-point base unit with an 8-point primary rhythm.

```ts
export const space = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;
```

## 6.2 Screen Padding

Default compact-phone horizontal padding:

```text
16 dp
```

Use `20–24 dp` only for:

- onboarding;
- authentication;
- large empty states;
- tablet or wide layouts.

Do not add horizontal padding to the map canvas itself. Apply safe insets to map overlays.

## 6.3 Vertical Rhythm

Preferred gaps:

| Relationship | Gap |
|---|---:|
| Icon and label inside compact control | 8 dp |
| Label and input | 8 dp |
| Related fields | 16 dp |
| Card internal sections | 12–16 dp |
| Separate content sections | 24–32 dp |
| Screen title and first section | 16–24 dp |

## 6.4 Safe Areas

All screen-level content must respect:

- status bar;
- display cutout;
- home indicator;
- gesture navigation;
- keyboard;
- bottom navigation.

Map overlays must use safe-area plus component spacing, not fixed absolute coordinates.

## 6.5 Content Width

On web or tablet preview:

- center forms at a maximum width of `480 dp`;
- center content lists at `720 dp`;
- keep maps full-width;
- replace bottom navigation with a navigation rail only at clearly defined wider breakpoints.

Phone design remains the primary requirement.

---

# 7. Shape, Border, and Elevation

## 7.1 Radius Tokens

```ts
export const radius = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;
```

Recommended use:

| Radius | Use |
|---|---|
| 8 | chips, compact controls |
| 12 | fields, buttons, small cards |
| 16 | standard cards |
| 24 | sheets, prominent cards |
| full | badges, avatars, circular controls |

Do not use a different radius on every screen.

## 7.2 Borders

Use borders to separate quiet surfaces before adding shadows.

```ts
border.default = "#E4E7EC"
border.strong = "#D0D5DD"
```

## 7.3 Elevation

Use elevation sparingly.

| Layer | Intended use |
|---|---|
| 0 | page, inline card |
| 1 | raised card |
| 2 | floating map controls |
| 3 | bottom sheet |
| 4 | modal dialog |

Avoid heavy shadows on every card. They reduce hierarchy and make the interface visually noisy.

---

# 8. Color System

## 8.1 Critical Correction to Existing Tokens

The current repository uses red as both:

- a brand color;
- a danger color.

This creates semantic ambiguity in a safety application.

### New rule

- Keep the existing bright red for the WERUH logo or very limited brand expression.
- Use blue or navy for standard primary actions.
- Reserve semantic red for critical risk, destructive actions, and validation errors.

The main CTA must not look like an emergency warning.

## 8.2 Semantic Light Theme

```ts
export const lightColors = {
  // Brand identity
  brandLogo: "#E60012",
  brandNavy: "#17233D",

  // Interactive
  actionPrimary: "#155EEF",
  actionPrimaryPressed: "#004EEB",
  actionPrimarySoft: "#EFF4FF",
  focus: "#155EEF",

  // Text
  textPrimary: "#151A23",
  textSecondary: "#667085",
  textTertiary: "#98A2B3",
  textInverse: "#FFFFFF",

  // Surfaces
  page: "#F7F8FA",
  surface: "#FFFFFF",
  surfaceMuted: "#F1F3F5",
  surfaceRaised: "#FFFFFF",
  overlay: "rgba(21, 26, 35, 0.48)",

  // Borders
  border: "#E4E7EC",
  borderStrong: "#D0D5DD",

  // Semantic
  info: "#155EEF",
  infoStrong: "#1849A9",
  infoSoft: "#EFF8FF",

  success: "#067647",
  successStrong: "#05603A",
  successSoft: "#ECFDF3",

  warning: "#B54708",
  warningStrong: "#93370D",
  warningSoft: "#FFFAEB",

  danger: "#B42318",
  dangerStrong: "#7A271A",
  dangerSoft: "#FEF3F2",

  // Risk
  riskLow: "#067647",
  riskLowSoft: "#ECFDF3",
  riskCaution: "#B54708",
  riskCautionSoft: "#FFFAEB",
  riskHigh: "#B42318",
  riskHighSoft: "#FEF3F2",
  riskCritical: "#7A271A",
  riskUnknown: "#667085",
  riskUnknownSoft: "#F2F4F7",

  // Map
  mapLand: "#EEF2EE",
  mapRoad: "#D8DED9",
  mapWater: "#DCECF7",
  routeSelected: "#155EEF",
  routeUnselected: "#667085",
  routeOutline: "#FFFFFF",
  currentLocation: "#155EEF",
} as const;
```

## 8.3 Contrast Requirements

Minimum requirements:

- normal text: `4.5:1`;
- large text: `3:1`;
- essential icons, boundaries, and focus indicators: `3:1`;
- white text on primary interactive blue must pass normal-text contrast;
- white text on amber must not be used because amber is too light;
- dark text must be used on warning-soft backgrounds.

## 8.4 Risk Is Not Color Alone

Every risk treatment must contain at least two of:

- text label;
- icon;
- shape;
- pattern;
- border style;
- color.

Examples:

```text
[shield-check icon] Risiko relatif rendah
[triangle icon] Perlu waspada
[alert icon] Risiko tinggi
[octagon icon] Kejadian kritis
```

## 8.5 Status and Risk Must Not Be Confused

`Verified` is a validation state, not a risk level.

Use separate visual elements:

```text
Risiko tinggi
Terverifikasi
```

Do not make `verified` green when the verified event itself is dangerous. Use a neutral blue verification badge.

## 8.6 Dark Theme Strategy

The token system must be semantic so dark mode can be added without rewriting components.

For the current frontend phase:

- light theme is the canonical acceptance baseline;
- components must not hardcode light-only colors;
- dark theme should follow the device setting only after all critical flows and contrast checks are complete;
- never automatically switch theme based on location or time without user/system control.

---

# 9. Typography

## 9.1 Font Family

Use platform system fonts:

- iOS: San Francisco through system font;
- Android: Roboto through system font;
- Web: system UI stack.

Do not add a custom body font unless it has measurable readability or brand value.

## 9.2 Type Scale

```ts
export const type = {
  display: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700",
  },
  heading1: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
  },
  heading2: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "700",
  },
  heading3: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "600",
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400",
  },
  bodySmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400",
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "600",
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "400",
  },
} as const;
```

## 9.3 Typography Rules

- Use `16 dp` for important body copy and form input text.
- Do not use body text below `14 dp`.
- Use `12 dp` only for supplementary metadata.
- Avoid all caps except very short, established labels.
- Use sentence case for buttons and headings.
- Limit font weights to regular, semibold, and bold.
- Allow text wrapping.
- Do not force one-line truncation for critical safety information.
- Support font scaling and larger accessibility sizes.
- Test layouts at `200%` text scaling where platform tools permit.

## 9.4 Numeric Information

Use tabular-number support where possible for:

- time;
- distance;
- risk score;
- countdown;
- report ID;
- statistics.

Keep units visually connected to values:

```text
4 menit
2,3 km
38% lebih rendah
```

---

# 10. Iconography

Use one consistent icon library across the app.

Rules:

- standard icon size: `24 dp`;
- compact supporting icon: `20 dp`;
- prominent empty-state icon: `40–48 dp`;
- interactive icon target: minimum `48 × 48 dp`;
- icons must have accessible labels when there is no visible text;
- decorative icons must be hidden from screen readers;
- do not use an icon whose local meaning is ambiguous without text.

## Risk Icons

Recommended semantic forms:

- low: shield/check;
- caution: warning triangle;
- high: alert circle;
- critical: octagon or siren;
- unknown: question or information circle.

Do not use police imagery as the universal safety symbol.

---

# 11. Touch Targets and One-Handed Use

## 11.1 Minimum Target

All interactive controls must have a target of at least:

```text
48 × 48 dp
```

A visible icon can remain `20–24 dp` inside a `48 dp` target.

## 11.2 Spacing Between Controls

Maintain at least `8 dp` between separate high-frequency controls where practical.

Dense map pins are an exception because their location is meaningful, but equivalent selection must be available through:

- cluster expansion;
- incident list;
- bottom-sheet list.

## 11.3 Thumb Reach

High-frequency actions should be in the lower two-thirds:

- report action;
- route selection;
- start navigation;
- alert response;
- confirm location;
- submit report.

Do not place the only primary action at the far top edge on tall screens.

---

# 12. Navigation Components

## 12.1 Bottom Navigation

Specification:

- four items;
- height follows platform component plus safe inset;
- selected icon and label use `actionPrimary`;
- unselected items use `textSecondary`;
- selected state includes more than color, such as a pill or icon fill;
- unread badge must not cover the icon meaning;
- labels remain visible.

## 12.2 Top App Bar

Use:

- back;
- concise title;
- up to two context actions.

Avoid:

- centered logo on every internal screen;
- three or more unlabeled icon actions;
- placing a destructive action as the primary app-bar action.

## 12.3 Search Bar

Use a prominent search bar on the home map.

Required:

- visible placeholder: `Mau pergi ke mana?`;
- search icon;
- clear button when text exists;
- current loading state;
- full `48–56 dp` height;
- accessible role and label.

Search should open a focused search screen rather than expand unpredictably over the map.

---

# 13. Button System

## 13.1 Variants

### Primary

Use for the dominant action.

- blue filled background;
- white text;
- minimum height `48 dp`;
- full width in form flows;
- loading state preserves button width.

### Secondary

Use for alternative actions.

- white or soft-blue surface;
- blue border or blue text;
- same minimum height.

### Tertiary

Use for low-priority actions.

- text or tonal style;
- no heavy border.

### Destructive

Use only for:

- delete;
- cancel report when destructive;
- clear data;
- stop and discard;
- account deletion.

Use semantic danger red, not brand logo red.

## 13.2 Button Copy

Use a verb and object where useful:

- `Mulai perjalanan`
- `Gunakan rute baru`
- `Kirim laporan`
- `Pilih lokasi`
- `Coba lagi`

Avoid:

- `OK`
- `Submit`
- `Yes`
- `Continue` in an Indonesian flow without context.

## 13.3 Button States

Required:

- default;
- pressed;
- focused;
- disabled;
- loading;
- success only when meaningful.

Disabled buttons must still meet readable contrast and must show why they are disabled when the reason is not obvious.

---

# 14. Cards and Lists

## 14.1 Card Rule

A card represents one grouped object or decision.

Do not create cards only to add decoration.

## 14.2 Full-Card Interaction

If a card navigates to detail, make the full card a single target.

Avoid nested conflicting targets. Secondary actions inside the card must be clearly separated.

## 14.3 Incident Card Anatomy

```text
Category icon + category
Validation status
Location
Relative time
Short description
Distance
Risk label
Primary contextual action
```

Maximum default description: two to three lines.

## 14.4 Route Card Anatomy

```text
Route label
Recommended badge, when applicable
Duration and distance
Estimated risk label
Time difference
Incidents avoided
Selection indicator
```

The selected card must use:

- border;
- background;
- selection icon;
- not color alone.

## 14.5 Alert List Item

Show:

- severity icon;
- concise title;
- location;
- time;
- read/unread state;
- expiration when relevant.

Unread state uses weight and indicator, not only a colored background.

---

# 15. Chips, Filters, and Segmented Controls

Use chips for:

- incident categories;
- time ranges;
- validation status;
- route preferences where horizontal space permits.

Rules:

- selected state uses fill, icon/check, and text change;
- horizontal chip rows must be scrollable;
- first and last chip need screen-edge padding;
- do not use more than one row of wrapped filter chips over a map;
- show active-filter count when filters are collapsed.

Use a segmented control only for two to four mutually exclusive options of equal importance.

---

# 16. Form Design

## 16.1 Persistent Labels

Every input requires a visible label.

Placeholder text is an example, not a label.

Example:

```text
Lokasi kejadian
Contoh: Jalan Pemuda dekat halte
```

## 16.2 Input Anatomy

- label;
- optional/required status where needed;
- field;
- helper text;
- inline error;
- character count only when useful.

## 16.3 Validation Timing

- validate format after blur or attempted submission;
- validate required fields on progression;
- do not show errors before the user interacts;
- preserve entered values after failure;
- focus or scroll to the first invalid field.

## 16.4 Error Copy

Error messages explain correction.

Good:

```text
Masukkan waktu kejadian.
Pilih lokasi pada peta agar laporan dapat diproses.
Deskripsi minimal 20 karakter.
```

Bad:

```text
Invalid input
Error 422
Field required
```

## 16.5 Report Wizard

Use three conceptual stages:

1. **Kejadian**
2. **Lokasi & bukti**
3. **Tinjau**

Display explicit progress:

```text
Langkah 1 dari 3
```

Do not rely on dots alone.

## 16.6 Draft Behavior

- auto-save after meaningful changes;
- show `Draf tersimpan`;
- allow exit;
- restore the draft;
- confirm only when a user explicitly discards it.

## 16.7 Evidence Upload

Each evidence item requires:

- thumbnail;
- type;
- progress;
- state;
- remove action;
- retry action after failure.

If one file fails, preserve other successful selections.

---

# 17. Map UX

## 17.1 Map Is a Decision Canvas

The map exists to support decisions, not to display maximum data density.

Default visible layers:

- user position;
- relevant incidents;
- risk overlay;
- selected route;
- route origin and destination.

Optional layers belong in filters.

## 17.2 Base Map

Use a visually quiet base map:

- muted land;
- subdued roads;
- low-saturation POIs;
- clear water;
- readable street labels;
- minimal decorative detail.

The safety overlay and selected route must remain legible.

## 17.3 Map Screen Composition

Recommended home-map composition:

```text
Safe-area top
→ Search bar
→ Horizontal filter chips
→ Full map canvas
→ Right-side recenter/layer controls
→ Bottom incident or status sheet
→ Bottom navigation
```

Do not place unrelated cards in every map corner.

## 17.4 Incident Markers

Markers must communicate:

- category;
- selected state;
- validation state where necessary;
- cluster count at lower zoom.

Rules:

- marker visible body: approximately `32–40 dp`;
- target may be larger;
- selected marker grows slightly and gains an outline;
- verified state uses a small verification indicator;
- do not encode all categories only by color;
- use clustering when density becomes high.

## 17.5 Risk Zones

Use translucent overlays.

Recommended opacity:

```text
12–24%
```

Higher opacity may obscure roads and labels.

Every risk overlay needs:

- border or pattern;
- accessible list alternative;
- collapsible legend;
- update timestamp.

Label areas as relative risk, not absolute safety.

## 17.6 Current Location

Current-location marker requires:

- high-contrast blue center;
- white border;
- optional accuracy circle;
- no red;
- accessible textual status outside the map when location is unavailable.

## 17.7 Recenter Control

- minimum `48 × 48 dp`;
- placed above bottom-sheet maximum collapsed height;
- visible state change when the map is no longer following the user;
- pressing it recenters and resumes follow mode only when appropriate.

## 17.8 Map Selection

For location selection:

- tap map to move marker;
- allow marker drag where supported;
- show coordinate-derived address;
- show confirm button in a bottom sheet;
- do not submit immediately on map tap;
- provide current-location shortcut;
- show unsupported-area warning before confirmation.

## 17.9 Map Accessibility Alternative

Every map-based discovery flow must have a non-map path:

- incident list;
- route cards;
- current-location text;
- selected-place address;
- risk summary.

Screen-reader users must not need to navigate dozens of pins individually to complete a core task.

---

# 18. Route Visualization

## 18.1 Route Lines

Selected route:

```text
white casing: 8 dp
blue line: 5–6 dp
```

Unselected route:

```text
neutral line: 3 dp
reduced opacity
```

Do not use three equally bright route colors.

## 18.2 Route Direction

Use direction cues sparingly:

- start and destination markers;
- optional small directional arrows;
- no excessive animated dashes.

## 18.3 Risk Along Route

Do not recolor the entire selected route into a rainbow gradient by default.

Preferred:

- keep route blue;
- mark higher-risk segments with small warning overlays or edge annotations;
- show the explanation in the route card or detail sheet.

This preserves route legibility and avoids conflating navigation state with risk state.

## 18.4 Route Comparison

Display no more than three primary alternatives:

- Fastest;
- Balanced;
- Safest.

The labels describe optimization preference, not certainty.

`Safest` means the lowest estimated relative risk among returned candidates.

## 18.5 Default Recommendation

Default to `Balanced` unless product testing supports another default.

Reason:

- always defaulting to fastest weakens the product purpose;
- always defaulting to safest may create unacceptable detours;
- balanced communicates explicit trade-off.

## 18.6 Route Explanation

Each selected route must show:

```text
Travel time
Distance
Estimated relative risk
Maximum segment risk
Time overhead
Events avoided
Data recency
```

Use human-readable language before technical metrics.

---

# 19. Active Navigation UX

## 19.1 Focus Mode

During active navigation:

- hide bottom navigation;
- minimize nonessential controls;
- show next high-level route state;
- show remaining time and distance;
- keep stop and overview accessible;
- place recenter within thumb reach.

## 19.2 Glanceability

Use:

- large route status;
- high-contrast metrics;
- one-line warning;
- large buttons;
- no dense incident list.

Do not require reading paragraphs while moving.

## 19.3 Risk Alert During Trip

A route-impacting event alert contains:

1. What happened.
2. Where relative to route.
3. How recent.
4. Validation state.
5. Recommended action.
6. Up to two immediate actions.

Example:

```text
Laporan tawuran terverifikasi
Sekitar 700 m di depan · 18 menit lalu

Rute alternatif tersedia dengan tambahan sekitar 4 menit.

[Gunakan rute baru] [Lihat detail]
```

`Tetap di rute ini` may be a tertiary action below, not a visually equal primary button.

## 19.4 Critical Interruption Threshold

Use a full-screen or blocking modal only when all are true:

- event affects the active route;
- severity is critical;
- confidence is high or verified;
- immediate user action is needed.

All other warnings use a sheet or banner.

---

# 20. Safety and Alert Communication

## 20.1 Alert Anatomy

Every alert must answer:

- **What:** incident category;
- **Where:** location or route relationship;
- **When:** event recency;
- **Evidence state:** verified, pending, or source type;
- **Effect:** why the user should care;
- **Action:** what they can do.

## 20.2 Tone

Use direct, neutral, nonaccusatory language.

Good:

> Terdapat laporan tawuran terverifikasi di Jalan X, sekitar 700 meter dari rute Anda. Pertimbangkan rute alternatif.

Bad:

> Bahaya! Penjahat sedang berkeliaran! Segera kabur!

## 20.3 Alert Fatigue Prevention

- deduplicate the same event;
- do not repeat an alert after dismissal unless risk materially changes;
- respect category and radius preferences;
- group multiple nearby low-priority events;
- expire stale alerts;
- show only route-relevant alerts during active navigation;
- avoid repeated pulsing animation;
- haptic warning occurs once, not continuously.

## 20.4 Verification Labels

Use:

- `Terverifikasi`
- `Menunggu verifikasi`
- `Sinyal sensor—belum diverifikasi`
- `Data historis`
- `Kedaluwarsa`

Do not use a generic checkmark without label on safety-critical information.

---

# 21. Feedback and System States

## 21.1 Immediate Interaction Feedback

Every press must produce immediate visual feedback.

For async actions:

```text
pressed
→ loading
→ success or error
```

## 21.2 Loading

Use:

- skeletons for known card/list layouts;
- spinner for compact button actions;
- map placeholder and status for first map load;
- progress indicator for uploads;
- route-calculation status for routing.

Do not show an indefinite full-screen spinner without context.

## 21.3 Empty States

An empty state contains:

- clear title;
- cause or meaning;
- one useful action.

Examples:

```text
Belum ada peringatan
Peringatan yang relevan dengan area dan preferensi Anda akan muncul di sini.
```

```text
Belum ada laporan Anda
Laporkan kejadian untuk membantu membangun informasi keselamatan bersama.
[Lapor kejadian]
```

## 21.4 Errors

Error pattern:

```text
What happened
→ What is affected
→ What the user can do
```

Example:

> **Rute belum dapat dihitung**  
> Penyedia rute tidak merespons. Lokasi dan laporan Anda tetap tersimpan.  
> `[Coba lagi]`

## 21.5 Offline

Show a persistent, nonblocking banner:

```text
Mode offline · menampilkan data tersimpan dari 22.10
```

Do not label cached data as current.

## 21.6 Success

Use inline confirmation or snackbar for reversible, low-risk actions.

Use a dedicated success screen for:

- report submission;
- account creation where onboarding continues;
- completed trip summary.

---

# 22. Motion and Haptics

## 22.1 Motion Purpose

Motion must communicate:

- hierarchy;
- continuity;
- state change;
- spatial relationship.

Motion must not exist only for decoration.

## 22.2 Duration

Suggested ranges:

| Motion | Duration |
|---|---:|
| Press/state transition | 80–120 ms |
| Small component enter/exit | 120–180 ms |
| Sheet transition | 200–300 ms |
| Screen transition | platform default |
| Map camera transition | 300–500 ms |

Avoid custom motion longer than `500 ms` in task flows.

## 22.3 Reduced Motion

When reduced motion is enabled:

- remove repeated pulse;
- replace large zoom transitions with fades or immediate state changes;
- reduce map-camera animation;
- avoid parallax;
- preserve state clarity without animation.

## 22.4 Haptics

Use:

- light selection: route or chip selection;
- success: report submitted;
- warning: one-time route-impacting alert;
- destructive: confirmation only where helpful.

Do not vibrate for every tap, scroll, or marker selection.

---

# 23. Accessibility Standard

Target:

```text
WCAG 2.2 AA where applicable
Android accessibility guidance
Apple accessibility and Dynamic Type behavior
```

## 23.1 Required Checklist

- minimum `48 × 48 dp` interactive targets;
- normal text contrast `4.5:1`;
- large text and essential nontext contrast `3:1`;
- visible labels;
- accessible names;
- accessible roles;
- logical reading order;
- color-independent status;
- scalable text;
- reduced motion;
- keyboard-safe forms;
- visible focus on web;
- clear errors in text;
- status changes announced;
- map alternative;
- no automatic audio;
- no essential drag-only interaction.

## 23.2 Focus

For web and external-keyboard navigation:

- use a visible focus indicator;
- minimum visual equivalent of a `2 px` perimeter;
- ensure focus is not hidden under sheets or sticky navigation;
- preserve logical focus order after modal open/close.

## 23.3 Screen Reader Labels

Bad:

```text
Button
Marker
Warning icon
```

Good:

```text
Buka detail laporan tawuran, 700 meter dari lokasi Anda, 18 menit lalu
Pusatkan peta ke lokasi saat ini
Pilih rute Balanced, 24 menit, estimasi risiko 31
```

## 23.4 Dynamic Text

At larger text:

- allow cards to grow;
- stack side-by-side actions vertically;
- avoid fixed card heights;
- keep critical copy visible;
- allow bottom sheets to expand;
- do not clip button labels.

## 23.5 Map Pins

Map pins may be spatially dense. Provide equivalent list interaction and cluster selection.

## 23.6 Testing

Manually test with:

- Android TalkBack;
- iOS VoiceOver when available;
- Android Accessibility Scanner;
- larger text;
- high contrast;
- reduce motion;
- color-blind simulation;
- keyboard navigation on web.

---

# 24. Content Design and Microcopy

## 24.1 Language

User-facing language is Indonesian.

Use English only for:

- established product name;
- technical developer documentation;
- unavoidable platform terms.

## 24.2 Style

Copy must be:

- plain;
- concise;
- specific;
- neutral;
- actionable;
- nonjudgmental.

## 24.3 Terminology Dictionary

Use consistently:

| Concept | Preferred copy |
|---|---|
| Incident report | Laporan kejadian |
| Risk map | Peta risiko |
| Safer route | Rute dengan risiko lebih rendah |
| Safest candidate | Rute paling rendah risikonya |
| Verified | Terverifikasi |
| Pending | Menunggu verifikasi |
| Expired | Kedaluwarsa |
| Current position | Lokasi saat ini |
| Demo mode | Mode demonstrasi |
| Confidence | Tingkat keyakinan data, only in explanatory detail |
| Risk score | Estimasi risiko relatif |

Do not alternate randomly between `alert`, `warning`, `peringatan`, and `notifikasi`. Use `peringatan` for safety events and `notifikasi` for the general delivery setting.

## 24.4 Time

Preferred:

```text
18 menit lalu
Hari ini, 22.14
Kemarin, 23.10
12 Agustus 2026, 20.45
```

## 24.5 Permission Copy

Explain value before request.

Example:

> **Izinkan akses lokasi**  
> WERUH menggunakan lokasi saat ini untuk menampilkan laporan di sekitar Anda dan menghitung rute. Anda tetap dapat memilih lokasi secara manual.

Actions:

- `Izinkan lokasi`
- `Pilih manual`

## 24.6 Error Copy

Never expose:

- stack traces;
- HTTP status;
- provider names unless useful;
- database terminology;
- raw validation keys.

---

# 25. Trust, Privacy, and Ethical UX

## 25.1 No Dark Patterns

Do not:

- force location permission;
- make skip invisible;
- preselect consent;
- hide data deletion;
- make anonymous-report effect unclear;
- use fear to increase engagement;
- exaggerate risk;
- make destructive and safe actions visually similar.

## 25.2 Evidence Privacy

Before adding evidence, state:

- who can review it;
- whether it appears publicly;
- that sensitive information should be avoided;
- that the user may remove it before submission.

## 25.3 Exact Locations

Do not display exact sensitive locations to the public when generalization is required.

The UI should be ready to display:

```text
Lokasi diperkirakan dalam radius 150 meter untuk melindungi privasi.
```

## 25.4 Simulation Disclosure

When using frontend demo data:

```text
Mode demonstrasi
Data dan estimasi pada tampilan ini digunakan untuk simulasi prototipe.
```

This disclosure must be visible but not obstructive.

---

# 26. Responsive and Platform Behavior

## 26.1 Native First

Android and iOS are the product targets.

Use platform conventions for:

- back navigation;
- permission settings;
- date/time pickers;
- share sheets;
- image/video selection;
- keyboard behavior.

## 26.2 Web Preview

Web must remain functional for demos.

Requirements:

- responsive centered layouts;
- visible focus;
- pointer and keyboard support;
- map attribution;
- no mobile-only import failures;
- no hover-only essential action.

Web does not need to imitate every native gesture.

## 26.3 Orientation

Primary orientation: portrait.

Active navigation and maps may support landscape later, but portrait must remain complete and usable.

---

# 27. Screen Composition Standards

## 27.1 Authentication

Structure:

```text
Brand or title
Short value statement
Fields
Primary CTA
Secondary account action
Optional help
```

Avoid large decorative illustrations that push fields below the fold on small phones.

## 27.2 Home Map

Structure:

```text
Search
Filters
Map
Context sheet
Floating map controls
Bottom navigation
```

The current risk state must not permanently cover more than approximately one-third of the map in its collapsed state.

## 27.3 Route Comparison

Structure:

```text
Map preview
Origin/destination summary
Preference or recommendation context
Three route cards
Primary continue action
```

A route card selection must update the map immediately.

## 27.4 Report Flow

Structure:

```text
Back
Step progress
Title and instruction
Fields or map/evidence
Persistent bottom action
Draft status
```

## 27.5 Detail Screens

Structure:

```text
App bar
Status summary
Primary information
Evidence or map
Explanation
Contextual actions
Metadata
```

Place the action before long metadata unless metadata is essential to trust.

## 27.6 Settings

Use grouped lists with:

- clear section titles;
- current value;
- explanatory helper text for sensitive settings;
- standard switches;
- destructive actions in a separated final section.

---

# 28. Component State Matrix

Every reusable component must define relevant states.

| Component | Required states |
|---|---|
| Button | default, pressed, focused, disabled, loading |
| Text field | default, focused, filled, error, disabled |
| Card | default, pressed, selected, disabled |
| Chip | default, selected, pressed, disabled |
| Switch | on, off, disabled |
| Marker | default, selected, clustered, expired |
| Route line | selected, unselected, risk-affected |
| Alert | unread, read, expired, critical |
| Report | draft, pending, verified, rejected, expired |
| Upload | queued, uploading, success, failed |
| Permission | unknown, granted, denied, blocked |
| Data view | loading, success, empty, stale, offline, error |

Do not implement only the default visual state.

---

# 29. Design QA Checklist

Every screen must pass:

## Hierarchy

- Is the primary task obvious within three seconds?
- Is there only one dominant action?
- Is critical information above secondary metadata?

## Interaction

- Does every control work?
- Is there a visible pressed/loading state?
- Can users go back or recover?
- Are destructive actions confirmed?

## Content

- Is the wording direct and neutral?
- Does risk copy avoid certainty?
- Are time, source, and validation state clear?

## Accessibility

- Are targets at least `48 dp`?
- Does text pass contrast?
- Is meaning independent of color?
- Does text scale?
- Are controls labeled?

## Map

- Are roads and labels visible under overlays?
- Is the selected route unmistakable?
- Is there a list alternative?
- Does the sheet avoid hiding the selected point?

## States

- Loading?
- Empty?
- Error?
- Offline?
- Permission denied?
- Expired?
- Retry?

## Privacy

- Is sensitive collection explained?
- Is demo data disclosed?
- Is exact location exposure appropriate?

---

# 30. Usability Evaluation Plan

Heuristic review does not replace user research.

## 30.1 Heuristic Evaluation

Use three to five independent reviewers where possible.

Review against:

1. Visibility of system status.
2. Match with the real world.
3. User control and freedom.
4. Consistency and standards.
5. Error prevention.
6. Recognition rather than recall.
7. Flexibility and efficiency.
8. Aesthetic and minimalist design.
9. Error recognition and recovery.
10. Help and documentation.

Severity scale:

| Score | Meaning |
|---:|---|
| 0 | Not a usability issue |
| 1 | Cosmetic |
| 2 | Minor |
| 3 | Major |
| 4 | Critical; blocks or risks task completion |

Fix all severity `3–4` issues before competition submission.

## 30.2 Task-Based User Testing

Minimum target groups:

- student commuter;
- motorcycle rider;
- night worker;
- courier or driver;
- resident unfamiliar with an area.

Core tasks:

1. Find a route to a destination.
2. Compare Fastest, Balanced, and Safest.
3. Explain why one route is recommended.
4. Submit an incident report.
5. Find the status of the submitted report.
6. Respond to a route-risk alert.
7. Change alert radius and category preferences.
8. Complete a core task after denying location permission.

## 30.3 Metrics

Measure:

- task completion rate;
- time on task;
- mis-tap rate;
- form abandonment;
- route-choice comprehension;
- alert-action comprehension;
- error-recovery rate;
- SUS score;
- single ease question per task;
- trust calibration.

Do not optimize only for visual preference.

---

# 31. Anti-Patterns

The following are rejected designs:

- red primary CTA throughout the app;
- full-screen critical alert for every report;
- map covered by multiple large cards;
- risk communicated only by red/green;
- unlabeled icon-only navigation;
- placeholder used as the only field label;
- three bright route colors with equal visual weight;
- hidden or tiny permission skip action;
- disabled button with no reason;
- risk score without explanation;
- `Aman 100%`;
- automatic report publication;
- permanent pulsing markers;
- fake progress bars;
- straight-line route presented as road navigation;
- important snackbar that disappears before it can be read;
- drag-only location selection;
- UI that collapses at large font sizes;
- hardcoded colors outside semantic tokens;
- exact victim location exposed publicly;
- simulation shown as production data.

---

# 32. Research References

## Platform and Design Systems

1. Apple Human Interface Guidelines — Accessibility  
   `https://developer.apple.com/design/human-interface-guidelines/accessibility`

2. Apple Human Interface Guidelines — Layout  
   `https://developer.apple.com/design/human-interface-guidelines/layout`

3. Apple Human Interface Guidelines — Typography  
   `https://developer.apple.com/design/human-interface-guidelines/typography`

4. Apple Human Interface Guidelines — Motion  
   `https://developer.apple.com/design/human-interface-guidelines/motion`

5. Apple Human Interface Guidelines — Alerts  
   `https://developer.apple.com/design/human-interface-guidelines/alerts`

6. Apple Human Interface Guidelines — Writing  
   `https://developer.apple.com/design/human-interface-guidelines/writing`

7. Apple Human Interface Guidelines — Privacy  
   `https://developer.apple.com/design/human-interface-guidelines/privacy`

8. Material Design 3 — Navigation Bar  
   `https://m3.material.io/components/navigation-bar`

9. Material Design 3 — Bottom Sheets  
   `https://m3.material.io/components/bottom-sheets`

10. Material Design 3 — Snackbar  
    `https://m3.material.io/components/snackbar/guidelines`

11. Material Design 3 — Touch Targets  
    `https://m3.material.io/foundations/designing/structure`

12. Android Developers — Make Apps More Accessible  
    `https://developer.android.com/guide/topics/ui/accessibility/apps`

13. Android Developers — Test App Accessibility  
    `https://developer.android.com/guide/topics/ui/accessibility/testing`

## Accessibility

14. WCAG 2.2 Quick Reference  
    `https://www.w3.org/WAI/WCAG22/quickref/`

15. WCAG 2.2 — Contrast Minimum  
    `https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum`

16. WCAG 2.2 — Non-text Contrast  
    `https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast`

17. WCAG 2.2 — Target Size Minimum  
    `https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum`

18. WCAG 2.2 — Target Size Enhanced  
    `https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced`

19. WCAG 2.2 — Focus Appearance  
    `https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance`

20. WCAG 2.2 — Error Identification  
    `https://www.w3.org/WAI/WCAG22/Understanding/error-identification`

21. WCAG 2.2 — Labels or Instructions  
    `https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions`

22. WCAG 2.2 — Status Messages  
    `https://www.w3.org/WAI/WCAG22/Understanding/status-messages`

## Usability

23. Nielsen Norman Group — 10 Usability Heuristics for User Interface Design  
    `https://www.nngroup.com/articles/ten-usability-heuristics/`

24. Nielsen Norman Group — How to Conduct a Heuristic Evaluation  
    `https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/`

25. Nielsen Norman Group — Visibility of System Status  
    `https://www.nngroup.com/articles/visibility-system-status/`

26. Nielsen Norman Group — User Control and Freedom  
    `https://www.nngroup.com/articles/user-control-and-freedom/`

27. Nielsen Norman Group — Consistency and Standards  
    `https://www.nngroup.com/articles/consistency-and-standards/`

## WERUH Baseline

28. WERUH repository and current design references  
    `https://github.com/anandiooo/weruh-Gemastik2026`

---

# 33. Implementation Rules for Coding Agents

Before changing UI:

1. Read `FULLSPEC.md`.
2. Read this `DESIGN.md`.
3. Inspect `docs/design-reference`.
4. Audit existing semantic and hardcoded colors.
5. Audit touch-target size.
6. Audit dead controls.
7. Audit loading, empty, and error states.
8. Audit large-text behavior.
9. Audit map overlay collisions.

During implementation:

- create semantic tokens before screen-by-screen styling;
- migrate repeated patterns into reusable components;
- preserve working flows;
- do not redesign unrelated screens;
- document intentional deviations;
- use Indonesian copy;
- treat the map and active navigation as high-priority accessibility surfaces;
- label prototype data clearly.

At completion, create a design QA report containing:

```text
Screen
Primary action
Navigation verified
Touch targets verified
Contrast verified
Large text verified
Screen reader labels verified
Loading state
Empty state
Error state
Offline state
Permission state
Notes
```

---

# 34. Design Definition of Done

The frontend design is complete only when:

- the four-destination information architecture is stable;
- all 32 screens follow this design system;
- primary actions use semantic blue/navy rather than general danger red;
- red is reserved for critical, destructive, and error meaning;
- all interactive targets meet `48 × 48 dp`;
- contrast requirements are met;
- risk is not communicated by color alone;
- map, routes, and risk zones remain readable together;
- incident and route explanations are understandable;
- user-facing copy is neutral and Indonesian;
- report forms retain input and explain errors;
- every screen supports required system states;
- users can recover from permission denial and network failure;
- demo/simulated data is disclosed;
- key flows work with larger text;
- map flows have non-map alternatives;
- reduced motion is respected;
- destructive actions are confirmed;
- all critical controls have accessible names;
- heuristic review has no unresolved severity 3–4 issue;
- task-based user testing has been conducted and documented.

---

# 35. Final Design Statement

WERUH should not look like a permanent emergency screen.

It should look like a trustworthy navigation and civic-information product that becomes visually urgent only when the evidence and user context justify urgency.

The strongest WERUH interface is not the one with the most red zones, animations, or risk numbers. It is the one that enables a user to understand the situation, compare trade-offs, take an appropriate action, and remain aware of uncertainty without unnecessary fear.
