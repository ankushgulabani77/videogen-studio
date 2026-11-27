// ============================================================================
// DREAMS UNTOLD — WHY BILL GATES SAID AI MAKES NUCLEAR WEAPONS OBSOLETE
// Editorial Theme & Types (Human Documentary Standard)
// ============================================================================

export interface TimelineItem {
  type: 'vo' | 'pause' | 'speech';
  id: string;
  dur: number;
  start: number;
  end: number;
  file?: string;
}

export interface TimelineAct {
  name: string;
  start: number;
  end: number;
  dur: number;
  items: TimelineItem[];
}

export interface TimelineData {
  total_frames: number;
  total_seconds: number;
  acts: TimelineAct[];
}

// Documentary Editorial Colors (Anti-AI Human Standard)
export const GATES_THEME = {
  bg: '#0A131F', // Deep FT Navy Slate
  manila: '#F5EEDB', // Warm Manila Journal
  cream: '#FAF6EE', // Editorial Cream
  navy: '#0A131F', // Deep Navy
  charcoal: '#1C1F24', // Dossier Charcoal
  peach: '#FF6B4A', // Signature Peach Accent
  crimson: '#C0392B', // Threat Crimson
  amber: '#FACC15', // Highlighter Yellow
  white: '#FFFFFF',
  cyan: '#38BDF8',
  emerald: '#10B981',

  // White & Peach Liquid Glass Styling (Top YouTuber Anti-AI Standard)
  glass: {
    bg: 'rgba(255, 255, 255, 0.22)',
    border: '1.5px solid rgba(255, 255, 255, 0.55)',
    borderLeftPeach: '6px solid #FF6B4A',
    backdropFilter: 'blur(30px) saturate(190%)',
    WebkitBackdropFilter: 'blur(30px) saturate(190%)',
    boxShadow: 'none',
  },

  // Typography tokens
  fonts: {
    editorialSerif: '"Playfair Display", Georgia, "Times New Roman", serif',
    powerGrotesque: '"Bebas Neue", "Impact", "Oswald", sans-serif',
    cleanSans: '"Cabinet Grotesk", "Inter", -apple-system, sans-serif',
    monoData: '"Space Mono", "Courier New", monospace',
  },
};
