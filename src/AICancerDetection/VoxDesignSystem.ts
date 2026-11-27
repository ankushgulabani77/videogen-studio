// VoxDesignSystem.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// VOX-STYLE LIGHT MODE DESIGN SYSTEM (v3.0)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const VOX = {
  // ── CANVAS & BACKGROUNDS (LIGHT MODE ONLY) ──
  colors: {
    bgPure:        '#FFFFFF',   // Pure White
    bgOff:         '#F4F4F4',   // Off-White section breaks
    bgBlue:        '#EEF2FF',   // Pale Blue-White data sections

    // VOX Signature Palette
    red:           '#E63329',   // Primary VOX Red
    blue:          '#1A6FE8',   // Data lines & links
    yellow:        '#F5C518',   // Underline callout highlights
    orange:        '#F47C20',   // Secondary data accent
    green:         '#2EAF6E',   // Positive survival data
    purple:        '#7B3FE4',   // AI / Tech elements

    // Typography
    textPrimary:   '#1A1A1A',   // Near-black
    textSecondary: '#444444',   // Dark grey
    textTertiary:  '#717171',   // Captions & citations

    // Borders & Grids
    borderLight:   '#E0E0E0',
    gridAxis:      '#CCCCCC',
    gridLine:      '#EEEEEE',
  },

  // ── TYPOGRAPHY ──────────────────────────────
  fonts: {
    display: '"Playfair Display", "Georgia", serif',
    headline: '"Lora", "Source Serif Pro", serif',
    body: '"Source Sans Pro", "Inter", sans-serif',
    mono: '"JetBrains Mono", "SF Mono", monospace',
  },

  fontSizes: {
    display: 84,
    headline: 56,
    subhead: 34,
    body: 28,
    caption: 18,
    statNum: 96,
  },

  // ── EASING CONFIGURATIONS ────────────────────
  easing: {
    standard: { damping: 22, stiffness: 250 },
    cardUp: { damping: 20, stiffness: 280 },
    chartDraw: { damping: 15, stiffness: 200 },
    underline: { damping: 18, stiffness: 320 },
  },

  // ── SHADOW PRESETS (FOR CARDS & IMAGES) ──────
  shadows: {
    card: '0 8px 24px rgba(0, 0, 0, 0.08)',
    hover: '0 14px 36px rgba(0, 0, 0, 0.12)',
    redGlow: '0 8px 24px rgba(230, 51, 41, 0.25)',
    greenGlow: '0 8px 24px rgba(46, 175, 110, 0.25)',
  },

  // ── TIMING RULES ─────────────────────────────
  timing: {
    maxCutSeconds: 5.0,
    minCutSeconds: 2.5,
    staggerFrames: 8,
    transitionFrames: 8,
  },
} as const;
