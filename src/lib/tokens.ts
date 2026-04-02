export const tokens = {
  color: {
    ink: '#0c1425',
    inkStrong: '#03070e',
    surface: '#ffffff',
    surfaceRaised: '#f0f3f8',
    panelSoft: '#e5eaf4',
    accent: '#10b981',
    accentSecondary: '#06b6d4',
    navBg: 'rgba(12, 20, 37, 0.92)',
    footerBg: '#0c1425',
    footerInk: '#94a3b8',
    line: '#dde4ef',
    lineStrong: '#b8c5d6',
    muted: '#64748b',
    mutedStrong: '#475569',
  },
  font: {
    sans: '"Geist", system-ui, sans-serif',
    mono: '"Geist Mono", ui-monospace, monospace',
  },
  radius: {
    sm: '8px',
    md: '10px',
    lg: '16px',
    full: '9999px',
  },
  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
    16: '64px',
    20: '80px',
    24: '96px',
  },
  breakpoint: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
} as const

export const spacing = tokens.spacing
export const breakpoints = tokens.breakpoint

export const mq = {
  sm: `@media (min-width: ${tokens.breakpoint.sm})`,
  md: `@media (min-width: ${tokens.breakpoint.md})`,
  lg: `@media (min-width: ${tokens.breakpoint.lg})`,
  xl: `@media (min-width: ${tokens.breakpoint.xl})`,
} as const

export type TokenKeys = keyof typeof tokens.color | keyof typeof tokens.font | keyof typeof tokens.radius | keyof typeof tokens.spacing