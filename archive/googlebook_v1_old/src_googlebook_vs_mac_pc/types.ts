export interface ClipInfo {
  file: string;
  duration: number;
  description: string;
}

export interface NarrationSegment {
  filename: string;
  duration: number;
  frames: number;
  words: number;
}

export const TOKENS = {
  // Signature brand accents
  CORAL: '#FF6B4A',
  NAVY: '#060C1A',
  CYAN: '#38BDF8',
  EMERALD: '#10B981',
  AMBER: '#F59E0B',
  SLATE: '#94A3B8',
  WHITE: '#FFFFFF',
  CREAM: '#EFE8D8',

  // FT / Bloomberg Editorial Palette (Anti-AI Standard)
  AGED_LINEN: '#FAF7F0',
  NEWSPRINT: 'rgba(15, 20, 28, 0.94)',
  OBSIDIAN_BASE: '#070B14',
  OXBLOOD_RED: '#991B1B',
  ANTIQUE_GOLD: '#D97706',
  GOOGLE_BLUE: '#1A73E8',

  // Flat broadcast styling tokens (Zero shadow law)
  DARK_CARD: 'rgba(15, 20, 28, 0.94)',
  BORDER: 'rgba(255, 255, 255, 0.18)',
  BORDER_SOLID: '1px solid rgba(255, 255, 255, 0.18)',
  BORDER_ACCENT: 'rgba(56, 189, 248, 0.35)',
};

