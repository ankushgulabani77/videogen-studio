// GlobalDesignSystem.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// THE GLOBAL EDITING TOOLKIT — Source of Truth
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const GDS = {

  // ── COLORS ─────────────────────────────────
  colors: {
    black:        '#000000',
    deepSlate:    '#111111',
    charcoal:     '#0D0D0D',
    darkPanel:    '#1A1A2E',

    // Accents
    cyan:         '#00F5FF',
    magenta:      '#FF00FF',
    red:          '#FF2D2D',
    green:        '#39FF14',
    white:        '#FFFFFF',
    grey:         '#AAAAAA',

    // Semantic
    positive:     '#00F5FF',
    danger:       '#FF2D2D',
    hype:         '#39FF14',
    emphasis:     '#FF00FF',

    // Glass
    gridLine:     'rgba(255,255,255,0.15)',
    glassDark:    'rgba(13,13,13,0.92)',
    glassLight:   'rgba(255,255,255,0.08)',
  },

  // ── TYPOGRAPHY ─────────────────────────────
  fonts: {
    headline: '"Inter", "Neue Haas Grotesk", "Helvetica Neue", sans-serif',
    data:     '"Bebas Neue", "DIN Condensed", "Arial Narrow", sans-serif',
    body:     '"Inter", "Segoe UI", sans-serif',
    mono:     '"JetBrains Mono", "SF Mono", monospace',
  },

  fontSizes: {
    headline: 92,
    subLabel: 44,
    dataNum:  110,
    body:     30,
  },

  letterSpacing: {
    broadcast: '0.04em',   // +40 tracking
    tight:     '-0.02em',
    normal:    '0em',
  },

  // ── EASING ─────────────────────────────────
  // Rule: ZERO linear keyframes. Ever.
  easing: {
    // Standard: snap in fast, decelerate smoothly
    standard: { damping: 22, stiffness: 250 },
    // Bar chart burst: explosive upward, gentle settle
    chartBurst: { damping: 14, stiffness: 300 },
    // Text slide: hits 70% in first 5 frames
    textSlide: { damping: 18, stiffness: 320 },
    // Camera: smooth breath
    camera: { damping: 30, stiffness: 100 },
    // Punch-in: ultra-fast
    punchIn: { damping: 20, stiffness: 500 },
    // Bounce
    bounce: { damping: 8, stiffness: 200 },
  },

  // ── TIMING ─────────────────────────────────
  timing: {
    maxStaticHoldSeconds: 4,
    punchInPerThirtySeconds: 3,
    patternInterruptEverySeconds: 20,
    punchInFrames: 4,        // 100→118% in 4 frames
    punchOutFrames: 6,
    punchInScale: 1.18,
    transitionFrames: 12,    // most transitions
    lumaMatteFrames: 20,
    rgbSplitGlitchFrames: 4,
    cameraShakeDecay: 1.0,   // seconds
    barStaggerFrames: 12,    // each bar starts 12fr after previous
  },

  // ── BAR GRAPH ──────────────────────────────
  barColors: {
    bar1: '#00F5FF',
    bar2: '#00CFFF',
    bar3: '#00BFFF',
    bar4: '#FF2D2D',   // RED — aggressive contrast for final reveal
  },

  // ── GLOW PRESETS ───────────────────────────
  glow: {
    cyan:    '0 0 25px #00F5FF, 0 0 50px #00F5FF80',
    magenta: '0 0 25px #FF00FF, 0 0 50px #FF00FF80',
    red:     '0 0 25px #FF2D2D, 0 0 50px #FF2D2D80',
    green:   '0 0 25px #39FF14, 0 0 50px #39FF1480',
    white:   '0 0 20px rgba(255,255,255,0.6)',
  },

  // ── AUDIO TRIGGER MAP ──────────────────────
  // Use data-sfx attributes in JSX — editor/post maps these
  audio: {
    showHeadline:     'whoosh_hi',
    showCrashLine:    'boom_slam',
    counterStart:     'riser_loop',
    counterEnd:       'impact_boom',
    colorFlipToRed:   'reverse_whoosh',
    punchIn:          'tick_sharp',
    glitchTransition: 'zap_sfx',
    silenceDrop:      'DUCK_MUSIC',
    patternInterrupt: 'whomp_low',
  },

} as const;
