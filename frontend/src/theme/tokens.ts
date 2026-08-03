/** Semantic light-theme tokens. Screens should consume roles, never raw values. */
export const lightColors = {
  brandLogo: "#E60012",
  brandLogoSoft: "#FFF1F2",
  brandNavy: "#17233D",

  actionPrimary: "#E60012",
  actionPrimaryPressed: "#C70010",
  actionPrimarySoft: "#FFF1F2",
  actionDisabled: "#D0D5DD",
  focus: "#E60012",

  textPrimary: "#151A23",
  textSecondary: "#667085",
  textTertiary: "#667085",
  textDisabled: "#667085",
  textInverse: "#FFFFFF",

  page: "#F7F8FA",
  surface: "#FFFFFF",
  surfaceMuted: "#F1F3F5",
  surfaceRaised: "#FFFFFF",
  overlay: "rgba(21, 26, 35, 0.48)",
  transparent: "transparent",

  border: "#E4E7EC",
  borderStrong: "#667085",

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

  riskLow: "#067647",
  riskLowSoft: "#ECFDF3",
  riskCaution: "#B54708",
  riskCautionSoft: "#FFFAEB",
  riskHigh: "#B42318",
  riskHighSoft: "#FEF3F2",
  riskCritical: "#7A271A",
  riskUnknown: "#667085",
  riskUnknownSoft: "#F2F4F7",

  mapLand: "#EEF2EE",
  mapRoad: "#D8DED9",
  mapWater: "#DCECF7",
  routeSelected: "#155EEF",
  routeUnselected: "#667085",
  routeUnselectedSoft: "#98A2B3",
  routeOutline: "#FFFFFF",
  currentLocation: "#155EEF",
  mapOrigin: "#067647",
  mapDestination: "#17233D",
} as const;

/**
 * Compatibility aliases keep the Phase F0 screens stable while assigning every
 * legacy role a correct semantic meaning. Brand and standard action roles share
 * the red identity used throughout the design references.
 */
export const colors = {
  ...lightColors,
  brand: lightColors.actionPrimary,
  brandDark: lightColors.actionPrimaryPressed,
  brandSoft: lightColors.actionPrimarySoft,
  white: lightColors.textInverse,
  text: lightColors.textPrimary,
  green: lightColors.success,
  greenSoft: lightColors.successSoft,
  amber: lightColors.warning,
  amberSoft: lightColors.warningSoft,
  red: lightColors.danger,
  redSoft: lightColors.dangerSoft,
  blue: lightColors.info,
  blueSoft: lightColors.infoSoft,
  navy: lightColors.brandNavy,
  map: lightColors.mapLand,
  road: lightColors.mapRoad,
} as const;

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

export const spacing = {
  xs: space[1],
  sm: space[2],
  md: space[3],
  lg: space[4],
  xl: space[6],
  xxl: space[8],
} as const;

export const typography = {
  display: { fontSize: 32, lineHeight: 40, fontWeight: "700" as const },
  heading1: { fontSize: 28, lineHeight: 34, fontWeight: "700" as const },
  heading2: { fontSize: 24, lineHeight: 30, fontWeight: "700" as const },
  heading3: { fontSize: 20, lineHeight: 26, fontWeight: "600" as const },
  title: { fontSize: 18, lineHeight: 24, fontWeight: "600" as const },
  body: { fontSize: 16, lineHeight: 24, fontWeight: "400" as const },
  bodySmall: { fontSize: 14, lineHeight: 20, fontWeight: "400" as const },
  label: { fontSize: 14, lineHeight: 18, fontWeight: "600" as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "400" as const },
} as const;

export const radius = { xs: 6, sm: 8, md: 12, lg: 16, xl: 24, full: 999 } as const;

export const border = {
  width: 1,
  focusWidth: 2,
  color: lightColors.border,
  strongColor: lightColors.borderStrong,
} as const;

export const elevation = {
  0: {},
  1: { shadowColor: "#101828", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 1 },
  2: { shadowColor: "#101828", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  3: { shadowColor: "#101828", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 6 },
  4: { shadowColor: "#101828", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.16, shadowRadius: 20, elevation: 10 },
} as const;

export const motion = {
  press: 100,
  small: 160,
  sheet: 250,
  mapCamera: 400,
} as const;

export const iconSize = { compact: 20, standard: 24, prominent: 48 } as const;
export const touchTarget = { minimum: 48, comfortable: 56 } as const;
export const zIndex = { base: 0, raised: 10, mapControl: 20, sheet: 30, overlay: 50, modal: 60 } as const;

export const sizes = {
  touch: touchTarget.minimum,
  mapCompact: 220,
  mapDefault: 390,
  formMaxWidth: 480,
  contentMaxWidth: 720,
} as const;

export const shadow = { card: elevation[1], floating: elevation[2], sheet: elevation[3], modal: elevation[4] } as const;
