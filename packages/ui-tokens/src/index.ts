// @bumpo/ui-tokens
// Shared Bumpo design tokens used by apps/web and apps/mobile.
// Web mirrors these values in apps/web/tailwind.config.ts and globals.css.

export const colors = {
  blue: {
    DEFAULT: '#1444F5',
    dark: '#0E34C4',
    50: '#E8EDFF',
    100: '#CFD9FF',
  },
  orange: {
    DEFAULT: '#FF5A1F',
    50: '#FFEDE5',
    100: '#FFD6C4',
    text: '#B83A08',
  },
  ink: {
    DEFAULT: '#0B1020',
    2: '#3A4256',
  },
  muted: '#5B6478',
  line: '#E3E6EE',
  background: '#F6F7FA',
  green: {
    DEFAULT: '#0E7A4F',
    50: '#E2F5EC',
  },
  surface: {
    soft: '#EEF0F6',
    field: '#E7EAF3',
  },
} as const;

export const spacing = {
  4: '4px',
  8: '8px',
  12: '12px',
  16: '16px',
  20: '20px',
  24: '24px',
  32: '32px',
  48: '48px',
  72: '72px',
  96: '96px',
} as const;

export const borderRadius = {
  sm: '12px',
  md: '14px',
  lg: '18px',
  xl: '24px',
  '2xl': '28px',
  full: '9999px',
} as const;

export const shadows = {
  card: '0 1px 2px rgba(11,16,32,.06), 0 8px 24px rgba(11,16,32,.06)',
  glass: '0 8px 32px rgba(20,68,245,.10)',
  seg: '0 1px 3px rgba(11,16,32,.14)',
  fab: '0 10px 24px rgba(255,90,31,.35)',
} as const;

export const glass = {
  light: {
    background: 'rgba(255,255,255,0.64)',
    backdropFilter: 'blur(20px) saturate(160%)',
    border: '1px solid rgba(255,255,255,0.8)',
    boxShadow: shadows.glass,
  },
  dark: {
    background: 'rgba(255,255,255,0.16)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255,255,255,0.36)',
  },
  ink: {
    background: 'rgba(11,16,32,0.58)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  scrim: {
    background: 'rgba(11,16,32,0.4)',
    backdropFilter: 'blur(8px)',
  },
} as const;

export const typography = {
  fontSans: [
    '"Plus Jakarta Sans"',
    'ui-sans-serif',
    'system-ui',
    '-apple-system',
    'sans-serif',
  ],
  fontEthiopic: ['"Noto Sans Ethiopic"', '"Noto Sans"', 'sans-serif'],
  sizes: {
    display: { fontSize: '60px', lineHeight: '62px', fontWeight: 800 },
    h2: { fontSize: '38px', lineHeight: '42px', fontWeight: 800 },
    h3: { fontSize: '24px', lineHeight: '29px', fontWeight: 800 },
    h4: { fontSize: '17px', lineHeight: '22px', fontWeight: 700 },
    lead: { fontSize: '19px', lineHeight: '29px', fontWeight: 500 },
    body: { fontSize: '15px', lineHeight: '22px', fontWeight: 500 },
    small: { fontSize: '13.5px', lineHeight: '20px', fontWeight: 500 },
    caption: { fontSize: '12px', lineHeight: '18px', fontWeight: 500 },
    eyebrow: { fontSize: '12px', lineHeight: '18px', fontWeight: 800 },
  },
} as const;

export type ColorScale = typeof colors;
export type SpacingScale = typeof spacing;
export type BorderRadiusScale = typeof borderRadius;
export type ShadowScale = typeof shadows;
export type GlassScale = typeof glass;
export type TypographyScale = typeof typography;
