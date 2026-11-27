// Design.ts — Research documentary design system
export const DESIGN = {
  colors: {
    void: '#000000',
    deepBlack: '#0A0C10',
    charcoal: '#1A1D23',
    slate: '#2D3139',
    warmGray: '#8E9199',
    paper: '#F5F5F7',
    doctorBlue: '#0066FF',
    aiOrange: '#FF6B35',
    successGreen: '#00D9A3',
    warningRed: '#FF4757',
    glassLight: 'rgba(255,255,255,0.08)',
    glassDark: 'rgba(10,12,16,0.92)',
    gridLine: 'rgba(255,255,255,0.06)',
  },
  fonts: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"SF Mono","Monaco","Inconsolata",monospace',
  },
  timing: { fast: 0.3, normal: 0.6, slow: 1.2, transitionFrames: 6 },
  layout: { width: 1920, height: 1080, safeMargin: 60 },
  animation: {
    spring: {
      fast:   { damping: 20, stiffness: 200 },
      smooth: { damping: 18, stiffness: 140 },
      bounce: { damping: 12, stiffness: 180 },
    },
  },
} as const;
