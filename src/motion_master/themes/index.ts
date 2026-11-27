// D:\videogen-studio\src\motion_master\themes\index.ts
// Master Theme System for Dreams Untold — 10 Production Archetypes

export interface MotionTheme {
  id: string;
  name: string;
  isLight: boolean;
  bg: string;
  bgGradient: string;
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSecondary: string;
  accentGlow: string;
  fontSans: string;
  fontMono: string;
  pillBg: string;
  pillBorder: string;
  trafficLights: {
    close: string;
    minimize: string;
    maximize: string;
  };
}

export const THEMES: Record<string, MotionTheme> = {
  // 1. APPLE KEYNOTE CLEAN (White / Porcelain)
  appleKeynote: {
    id: 'appleKeynote',
    name: 'Apple Keynote Clean',
    isLight: true,
    bg: '#F5F5F7',
    bgGradient: 'radial-gradient(circle at 50% 30%, #FFFFFF 0%, #E8E8ED 100%)',
    cardBg: 'rgba(255, 255, 255, 0.88)',
    cardBorder: '1px solid rgba(0, 0, 0, 0.08)',
    cardShadow: '0 24px 60px rgba(0, 0, 0, 0.07), 0 1px 1px rgba(255, 255, 255, 0.8) inset',
    textPrimary: '#1D1D1F',
    textSecondary: '#515154',
    textMuted: '#86868B',
    accent: '#0071E3', // Apple Blue
    accentSecondary: '#2997FF',
    accentGlow: 'rgba(0, 113, 227, 0.20)',
    fontSans: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif',
    fontMono: '"SF Mono", Menlo, monospace',
    pillBg: 'rgba(0, 0, 0, 0.05)',
    pillBorder: '1px solid rgba(0, 0, 0, 0.1)',
    trafficLights: { close: '#FF5F56', minimize: '#FFBD2E', maximize: '#27C93F' },
  },

  // 2. ANTHROPIC OBSIDIAN TERRA
  anthropicObsidian: {
    id: 'anthropicObsidian',
    name: 'Anthropic Obsidian Terra',
    isLight: false,
    bg: '#0D0D12',
    bgGradient: 'radial-gradient(circle at 50% 40%, rgba(217, 119, 87, 0.15) 0%, rgba(13, 13, 18, 0) 75%)',
    cardBg: 'rgba(22, 22, 30, 0.88)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.12)',
    cardShadow: '0 32px 80px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.15) inset',
    textPrimary: '#FBF7F0',
    textSecondary: '#D0C8B8',
    textMuted: '#8C8474',
    accent: '#D97757', // Claude Terracotta
    accentSecondary: '#F39C74',
    accentGlow: 'rgba(217, 119, 87, 0.28)',
    fontSans: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    fontMono: '"JetBrains Mono", monospace',
    pillBg: 'rgba(217, 119, 87, 0.12)',
    pillBorder: '1px solid rgba(217, 119, 87, 0.35)',
    trafficLights: { close: '#EF4444', minimize: '#F59E0B', maximize: '#10B981' },
  },

  // 3. OPENAI CYBER SLATE
  openaiSlate: {
    id: 'openaiSlate',
    name: 'OpenAI Cyber Slate',
    isLight: false,
    bg: '#08090C',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(16, 163, 127, 0.14) 0%, rgba(8, 9, 12, 0) 75%)',
    cardBg: 'rgba(17, 20, 26, 0.90)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.10)',
    cardShadow: '0 30px 80px rgba(0, 0, 0, 0.90), 0 1px 1px rgba(255, 255, 255, 0.12) inset',
    textPrimary: '#FFFFFF',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    accent: '#10A37F', // OpenAI Emerald
    accentSecondary: '#2DD4BF',
    accentGlow: 'rgba(16, 163, 127, 0.30)',
    fontSans: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    fontMono: '"Fira Code", monospace',
    pillBg: 'rgba(16, 163, 127, 0.14)',
    pillBorder: '1px solid rgba(16, 163, 127, 0.40)',
    trafficLights: { close: '#EF4444', minimize: '#F59E0B', maximize: '#10B981' },
  },

  // 4. NVIDIA FOUNDRY CARBON
  nvidiaFoundry: {
    id: 'nvidiaFoundry',
    name: 'NVIDIA Foundry Carbon',
    isLight: false,
    bg: '#090B09',
    bgGradient: 'radial-gradient(circle at 50% 45%, rgba(118, 185, 0, 0.16) 0%, rgba(9, 11, 9, 0) 75%)',
    cardBg: 'rgba(16, 20, 16, 0.92)',
    cardBorder: '1px solid rgba(118, 185, 0, 0.25)',
    cardShadow: '0 32px 80px rgba(0, 0, 0, 0.95), 0 0 40px rgba(118, 185, 0, 0.15)',
    textPrimary: '#FFFFFF',
    textSecondary: '#D4E2D4',
    textMuted: '#788C78',
    accent: '#76B900', // NVIDIA Green
    accentSecondary: '#9FE018',
    accentGlow: 'rgba(118, 185, 0, 0.32)',
    fontSans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontMono: '"JetBrains Mono", monospace',
    pillBg: 'rgba(118, 185, 0, 0.14)',
    pillBorder: '1px solid rgba(118, 185, 0, 0.45)',
    trafficLights: { close: '#FF4D4D', minimize: '#FFB800', maximize: '#76B900' },
  },

  // 5. GOOGLE DEEPMIND QUANTUM
  googleQuantum: {
    id: 'googleQuantum',
    name: 'Google DeepMind Quantum',
    isLight: false,
    bg: '#070A12',
    bgGradient: 'radial-gradient(circle at 40% 40%, rgba(66, 133, 244, 0.16) 0%, rgba(52, 168, 83, 0.08) 50%, rgba(7, 10, 18, 0) 80%)',
    cardBg: 'rgba(15, 23, 42, 0.90)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.14)',
    cardShadow: '0 32px 80px rgba(0, 0, 0, 0.90), 0 0 45px rgba(66, 133, 244, 0.20)',
    textPrimary: '#FFFFFF',
    textSecondary: '#E2E8F0',
    textMuted: '#94A3B8',
    accent: '#4285F4', // Google Blue
    accentSecondary: '#34A853', // Google Green
    accentGlow: 'rgba(66, 133, 244, 0.30)',
    fontSans: '"Google Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    fontMono: '"Roboto Mono", monospace',
    pillBg: 'rgba(66, 133, 244, 0.14)',
    pillBorder: '1px solid rgba(66, 133, 244, 0.40)',
    trafficLights: { close: '#EA4335', minimize: '#FBBC05', maximize: '#34A853' },
  },

  // 6. BLOOMBERG FINANCIAL NAVY
  bloombergNavy: {
    id: 'bloombergNavy',
    name: 'Bloomberg Financial Navy',
    isLight: false,
    bg: '#0A1124',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.10) 0%, rgba(10, 17, 36, 0) 80%)',
    cardBg: 'rgba(16, 26, 52, 0.92)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.12)',
    cardShadow: '0 28px 75px rgba(0, 0, 0, 0.92), 0 1px 1px rgba(255, 255, 255, 0.15) inset',
    textPrimary: '#FFFFFF',
    textSecondary: '#E2E8F0',
    textMuted: '#8194B8',
    accent: '#F59E0B', // Financial Terminal Amber
    accentSecondary: '#38BDF8',
    accentGlow: 'rgba(245, 158, 11, 0.30)',
    fontSans: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif',
    fontMono: '"JetBrains Mono", monospace',
    pillBg: 'rgba(245, 158, 11, 0.15)',
    pillBorder: '1px solid rgba(245, 158, 11, 0.45)',
    trafficLights: { close: '#EF4444', minimize: '#F59E0B', maximize: '#10B981' },
  },

  // 7. DEVELOPER TERMINAL RETRO
  devTerminal: {
    id: 'devTerminal',
    name: 'Developer Terminal Retro',
    isLight: false,
    bg: '#04070D',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.12) 0%, rgba(4, 7, 13, 0) 80%)',
    cardBg: 'rgba(9, 14, 24, 0.95)',
    cardBorder: '1px solid rgba(34, 197, 94, 0.30)',
    cardShadow: '0 32px 85px rgba(0, 0, 0, 0.95), 0 0 35px rgba(34, 197, 94, 0.15)',
    textPrimary: '#F0FDF4',
    textSecondary: '#86EFAC',
    textMuted: '#4ADE80',
    accent: '#22C55E', // Phosphor Green
    accentSecondary: '#38BDF8',
    accentGlow: 'rgba(34, 197, 94, 0.35)',
    fontSans: '"JetBrains Mono", monospace',
    fontMono: '"JetBrains Mono", monospace',
    pillBg: 'rgba(34, 197, 94, 0.12)',
    pillBorder: '1px solid rgba(34, 197, 94, 0.40)',
    trafficLights: { close: '#EF4444', minimize: '#F59E0B', maximize: '#22C55E' },
  },

  // 8. TSMC SILICON LITHOGRAPHY
  tsmcLithography: {
    id: 'tsmcLithography',
    name: 'TSMC Silicon Lithography',
    isLight: false,
    bg: '#0C0E14',
    bgGradient: 'radial-gradient(circle at 50% 45%, rgba(217, 119, 6, 0.14) 0%, rgba(12, 14, 20, 0) 80%)',
    cardBg: 'rgba(20, 24, 34, 0.92)',
    cardBorder: '1px solid rgba(217, 119, 6, 0.28)',
    cardShadow: '0 32px 80px rgba(0, 0, 0, 0.92), 0 0 35px rgba(217, 119, 6, 0.18)',
    textPrimary: '#FFFFFF',
    textSecondary: '#FDE68A',
    textMuted: '#B45309',
    accent: '#D97706', // Copper Wafer
    accentSecondary: '#F59E0B',
    accentGlow: 'rgba(217, 119, 6, 0.30)',
    fontSans: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif',
    fontMono: '"Fira Code", monospace',
    pillBg: 'rgba(217, 119, 6, 0.14)',
    pillBorder: '1px solid rgba(217, 119, 6, 0.45)',
    trafficLights: { close: '#EF4444', minimize: '#F59E0B', maximize: '#10B981' },
  },

  // 9. VOX INVESTIGATIVE DOSSIER
  voxDossier: {
    id: 'voxDossier',
    name: 'Vox Investigative Dossier',
    isLight: false,
    bg: '#14161B',
    bgGradient: 'radial-gradient(circle at 50% 40%, rgba(250, 204, 21, 0.10) 0%, rgba(20, 22, 27, 0) 80%)',
    cardBg: 'rgba(26, 30, 38, 0.94)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.14)',
    cardShadow: '0 28px 70px rgba(0, 0, 0, 0.90), 0 1px 1px rgba(255, 255, 255, 0.12) inset',
    textPrimary: '#FFFFFF',
    textSecondary: '#E2E8F0',
    textMuted: '#94A3B8',
    accent: '#FACC15', // Investigative Highlighter Yellow
    accentSecondary: '#EF4444', // Redacted Red
    accentGlow: 'rgba(250, 204, 21, 0.28)',
    fontSans: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    fontMono: '"Courier Prime", Courier, monospace',
    pillBg: 'rgba(250, 204, 21, 0.15)',
    pillBorder: '1px solid rgba(250, 204, 21, 0.45)',
    trafficLights: { close: '#EF4444', minimize: '#F59E0B', maximize: '#10B981' },
  },

  // 10. MINIMALIST DAVE2D MATTE
  dave2dMatte: {
    id: 'dave2dMatte',
    name: 'Minimalist Dave2D Matte',
    isLight: false,
    bg: '#121316',
    bgGradient: 'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.08) 0%, rgba(18, 19, 22, 0) 80%)',
    cardBg: 'rgba(24, 26, 32, 0.85)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.12)',
    cardShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.10) inset',
    textPrimary: '#FFFFFF',
    textSecondary: '#E4E4E7',
    textMuted: '#A1A1AA',
    accent: '#06B6D4', // Dave2D Cyan
    accentSecondary: '#38BDF8',
    accentGlow: 'rgba(6, 182, 212, 0.25)',
    fontSans: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif',
    fontMono: '"JetBrains Mono", monospace',
    pillBg: 'rgba(6, 182, 212, 0.12)',
    pillBorder: '1px solid rgba(6, 182, 212, 0.35)',
    trafficLights: { close: '#EF4444', minimize: '#F59E0B', maximize: '#10B981' },
  },
};
