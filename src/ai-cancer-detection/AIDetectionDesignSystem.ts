// AIDetectionDesignSystem.ts
// UPGRADED: Clinical urgency palette, life calendar specs, ticker system

export const AI_CANCER = {
  colors: {
    // Base
    void: '#000000',
    deepBlack: '#050709',
    charcoal: '#0F1115',
    slate: '#1A1D23',
    warmGray: '#8A8F98',
    paper: '#FAFAF7',
    
    // Urgency spectrum
    lifeGreen: '#00E5A0',
    safeZone: '#34D399',
    trustBlue: '#0066FF',
    electricBlue: '#3B82F6',
    warningAmber: '#FFB340',
    cautionZone: '#FBBF24',
    criticalRed: '#FF4757',
    dangerZone: '#EF4444',
    aiPurple: '#8B5CF6',
    
    // Glass/overlay
    glassBg: 'rgba(15,17,21,0.85)',
    glassBorder: 'rgba(255,255,255,0.12)',
    chartGrid: 'rgba(255,255,255,0.06)',
    chartLine: 'rgba(255,255,255,0.15)',
  },
  
  fonts: {
    display: '"Inter", "SF Pro Display", -apple-system, sans-serif',
    body: '"Inter", "Helvetica Neue", Arial, sans-serif',
    data: '"JetBrains Mono", "Courier New", monospace',
    humanist: '"Georgia", "Times New Roman", serif',
  },
  
  timing: {
    sceneTransitionFrames: 8,      // 0.27s at 30fps
    citationMinFrames: 60,          // 2s minimum display
    tickNormal: 30,                 // 1 tick/sec
    tickRising: 18,                 // faster
    tickCritical: 9,                // anxious rapid
    youtubeBeat: 0.8,
    statReveal: 0.6,
    textFade: 0.4,
    dataCount: 1.2,
    sceneTransition: 0.3,
    heartbeat: 0.9,
    chartDraw: 1.5,
  },
  
  animation: {
    fastSpring: { damping: 18, stiffness: 180 },
    smoothSpring: { damping: 14, stiffness: 120 },
    bounceSpring: { damping: 10, stiffness: 200 },
    easeOutExpo: [0.16, 1, 0.3, 1] as [number, number, number, number],
  },
  
  lifeCalendar: {
    cellSize: 16,
    gapSize: 3,
    normalColor: '#34D399',
    asymptomaticColor: '#FBBF24',
    diagnosedColor: '#EF4444',
    animationStagger: 2,  // frames between cell reveals
  },
  
  dataViz: {
    gridOpacity: 0.08,
    accentLineWidth: 2.5,
    glowIntensity: 0.5,
    pulseSpeed: 1.8,
    chartEasing: [0.25, 1, 0.5, 1] as [number, number, number, number],
  },
  
  hud: {
    cornerSize: 24,
    cornerStroke: 2,
    scanLineSpeed: 0.02,
    confidenceArcWidth: 6,
    dataRefreshRate: 8,
  },
  
  citation: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.65)',
    background: 'rgba(5,7,10,0.7)',
    position: 'bottom-left',
    minDisplayFrames: 60,
  },

  tick: {
    baseIntervalFrames: 30,
    accelerateMinFrames: 8,
    tickColor: '#00E5A0',
    dangerTickColor: '#FF4757',
  },
} as const;
