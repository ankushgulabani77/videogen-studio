// ============================================================================
// DREAMS UNTOLD — MASTER MOTION DESIGN SYSTEM & COLOR TOKENS
// Unified tokens for the 100 Top-Tier YouTube Motion Graphics Suite
// ============================================================================

export const MOTION_PALETTES = {
  // Palette B: Vox / Johnny Harris Dossier (Warm tactile archival)
  manilaBg: '#F5EFEB',
  paperCard: '#FCFBF9',
  paperDark: '#EFE8D8',
  charcoalText: '#181A1E',
  mutedText: '#64748B',
  highlighterYellow: '#FFE600',
  highlighterAmber: '#FACC15',
  stampRed: '#D32F2F',
  inkNavy: '#1E293B',
  tapeCyan: '#0284C7',

  // Palette A: FT / Wall Street (Editorial Authority)
  ftSalmon: '#FFF1E5',
  ftNavy: '#0A131F',
  ftCrimson: '#C0392B',
  goldAccent: '#F59E0B',

  // Palette C: Bloomberg Industrial / Geopolitics
  techSlate: '#0D1522',
  hazardOrange: '#FF6600',
  emeraldGlow: '#10B981',
  cyanNeon: '#00F0FF',
  blueprintGrid: 'rgba(2, 132, 199, 0.08)',
  darkCard: 'rgba(13, 21, 34, 0.85)',

  // Sci-Fi & Deep Tech (Apple / Kurzgesagt / 3Blue1Brown)
  deepSpace: '#05070D',
  violetPulse: '#8B5CF6',
  magentaShock: '#EC4899',
  pureWhite: '#FFFFFF',
  // Signature White & Peach Liquid Glass (Dreams Untold standard)
  peachHighlight: '#FF6B4A',
  peachAccent: '#FF8A65',
  glassWhite: 'rgba(255, 255, 255, 0.22)',
  glassBorder: 'rgba(255, 255, 255, 0.55)',
};

// Recommended spring configurations following the Disney & Lottie Principles
export const SPRING_PRESETS = {
  // Snappy responsive UI clicks & pops
  snappy: { stiffness: 380, damping: 22, mass: 0.6 },
  // Heavy impactful slams (stamps, gavels, big numbers)
  slam: { stiffness: 450, damping: 16, mass: 0.8 },
  // Smooth organic camera drifts and chart paths
  smooth: { stiffness: 180, damping: 24, mass: 1.0 },
  // Elastic bouncy overshoot (balls, badges, bells)
  bouncy: { stiffness: 320, damping: 12, mass: 0.5 },
  // Gentle ambient floating
  float: { stiffness: 80, damping: 20, mass: 1.2 },
};

// Standard props passed into all 100 motion graphics components
export interface MotionComponentProps {
  /** Frame relative to component start (0 to durationInFrames) */
  frame: number;
  /** Frame rate (default 30) */
  fps: number;
  /** Canvas width (default 1920) */
  width?: number;
  /** Canvas height (default 1080) */
  height?: number;
}
