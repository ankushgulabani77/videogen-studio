export const TESLA_TOKENS = {
  // Brand Colors (UPPERCASE & camelCase aliases)
  TESLA_RED: '#E82127',
  red: '#E82127',

  STEALTH_CARBON: '#0B0E14',
  bgDark: '#0B0E14',

  DEEP_SLATE: '#161B22',
  bgCard: '#161B22',

  PURE_WHITE: '#FFFFFF',
  WHITE: '#FFFFFF',
  white: '#FFFFFF',

  TELEMETRY_CYAN: '#00F0FF',
  cyan: '#00F0FF',

  MACH_AMBER: '#FF9500',
  amber: '#FF9500',

  METALLIC_SILVER: '#E2E8F0',
  silver: '#E2E8F0',

  MUTED_GRAY: '#8B949E',
  muted: '#8B949E',

  NITROGEN_COLD: '#A5F3FC',

  // Alpha borders & washes
  CARBON_WASH: 'rgba(11, 14, 20, 0.94)',
  CARBON_OVERLAY: 'rgba(11, 14, 20, 0.88)',
  SLATE_CARD: 'rgba(22, 27, 34, 0.92)',
  HAIRLINE_BORDER: 'rgba(255, 255, 255, 0.15)',
  borderAlpha: 'rgba(255, 255, 255, 0.15)',
  RED_BORDER: 'rgba(232, 33, 39, 0.45)',
  CYAN_BORDER: 'rgba(0, 240, 255, 0.35)',

  // Typography Systems
  FONTS: {
    TITLE: "'Bebas Neue', Impact, 'Segoe UI', -apple-system, sans-serif",
    TELEMETRY: "'Space Mono', 'Consolas', 'Courier New', monospace",
    BODY: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
} as const;

export const TESLA_SPRINGS = {
  snappy: { damping: 18, stiffness: 220, mass: 0.8 },
  impact: { damping: 15, stiffness: 260, mass: 0.9 },
  smooth: { damping: 22, stiffness: 160, mass: 1.0 },
  staggerDelay: 5,
} as const;

// Re-export vector brand logos
export { TeslaLogo, SpaceXLogo, TeslaWordmark } from './TeslaLogos';
