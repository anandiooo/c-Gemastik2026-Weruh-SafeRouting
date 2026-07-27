export const colors = {
  brand: '#E60012',
  brandDark: '#B8000E',
  brandSoft: '#FFF1F2',
  white: '#FFFFFF',
  page: '#F7F8FA',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F3F5',
  text: '#151A23',
  textSecondary: '#667085',
  textTertiary: '#98A2B3',
  border: '#E4E7EC',
  borderStrong: '#D0D5DD',
  green: '#0F9D58',
  greenSoft: '#EAF8F0',
  amber: '#F79009',
  amberSoft: '#FFF6E5',
  red: '#D92D20',
  redSoft: '#FEF3F2',
  blue: '#1570EF',
  blueSoft: '#EFF8FF',
  navy: '#17233D',
  map: '#EEF2EE',
  road: '#D8DED9',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 999 } as const;
export const shadow = {
  card: { shadowColor: '#101828', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.09, shadowRadius: 10, elevation: 3 },
} as const;
