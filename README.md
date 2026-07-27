# WERUH Frontend Prototype

Mobile-first Expo React Native prototype for a community risk map, incident reporting, risk-aware route comparison, travel alerts, and report tracking.

## What is included

- Expo SDK 54 + React Native + TypeScript
- Expo Router file-based navigation
- Four-tab mobile shell: Home, Report, Alerts, Profile
- Reusable design tokens and components
- Seeded mock incidents, routes, alerts, and report status
- Frontend-only simulated map so the prototype runs without API keys
- Stateful report draft, selected route, and read/unread alerts with Zustand

## Run locally

```bash
npm install
npx expo install --fix
npm run start
```

Then open the QR code with Expo Go, or press:

```text
a  Android emulator
i  iOS simulator
w  Web preview
```

The project targets Expo SDK 54 because it remains the practical Expo Go baseline during the SDK 57 transition. Expo package compatibility changes over time, so `npx expo install --fix` is intentionally included after installation.

## Prototype entry

The app starts at:

```text
Splash → Onboarding → Login → Permissions → Home
```

Use any input values. Authentication is simulated.

## Implemented screens

### Authentication and onboarding

1. Splash
2. Three-state onboarding carousel
3. Login
4. Registration
5. Forgot password
6. Location permission
7. Notification permission

### Home and incidents

8. Home map
9. Incident preview through the nearest-report card
10. Incident detail

### Search and routing

11. Destination search
12. Starting-point selection
13. Route comparison
14. Route detail
15. Active navigation
16. Navigation risk alert
17. Rerouting
18. GPS error
19. Trip summary

### Reporting

20. Report step one
21. Report location picker
22. Report step two
23. Report preview
24. Report success
25. Upload error

### Alerts and profile

26. Alert center
27. Alert detail
28. Profile
29. My reports
30. My report detail
31. Notification settings
32. Privacy and security

## Important frontend limitation

`MapCanvas` is a deterministic visual simulation made from React Native views. It intentionally avoids Google Maps, Mapbox, MapLibre, Supabase, and external API keys so the UI prototype is immediately runnable.

Replace it later with:

```text
react-native-maps
→ Google Routes API through a server function
→ Supabase/PostGIS incident queries
```

## Suggested integration sequence

1. Replace simulated authentication with Supabase Auth.
2. Replace seeded incidents with Supabase queries.
3. Add Supabase Storage for evidence uploads.
4. Replace `MapCanvas` with `react-native-maps`.
5. Add an Edge Function for candidate-route retrieval and risk ranking.
6. Add in-app or Expo push notifications after the core flow is stable.

## Validation performed

All TypeScript and TSX files were syntax-transpiled successfully. Full dependency installation could not be completed in the generation environment, so run `npm install`, `npx expo install --fix`, and `npm run typecheck` locally before development.
