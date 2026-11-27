// src/components/review/presets.ts
// Animation cadence presets for CountdownClock and StatCard.
// Import and spread into the component props for consistent VO timing.

export type CountdownPreset = {
  seconds: number;
  darken: boolean;
  fadeInFrames: number;
  fadeOutFrames: number;
  label?: string;
};

export type StatCardPreset = {
  width: number;
  align: 'left' | 'center' | 'right';
};

export const CountdownPresets: Record<string, CountdownPreset> = {
  // Full black drop: used for Apollo/1969 cold-open beat
  NETFLIX_PUNCH: { seconds: 2, darken: true,  fadeInFrames: 4,  fadeOutFrames: 6  },
  // Slow tension build: used for "The Wall", "The AI Wall" beats
  BBC_TENSION:   { seconds: 3, darken: true,  fadeInFrames: 8,  fadeOutFrames: 8, label: 'Stand by' },
  // Transparent: used over b-roll as an accent, not a full blackout
  SOFT_INTRO:    { seconds: 2, darken: false, fadeInFrames: 6,  fadeOutFrames: 10 },
};

export const StatCardPresets: Record<string, StatCardPreset> = {
  // Large center-screen hero moment: Apollo, Nobel, $52B
  HERO_BEAT:       { width: 1100, align: 'center' },
  // Bottom-left or bottom-right pop: works over b-roll without covering faces
  LOWER_THIRD_POP: { width: 860,  align: 'left'   },
  // Small info tile in a corner
  INFO_TILE:       { width: 680,  align: 'left'   },
};

// Usage example:
//   const p = CountdownPresets.NETFLIX_PUNCH;
//   <CountdownClock {...p} />
//
//   const s = StatCardPresets.HERO_BEAT;
//   <StatCard {...s} title="July 20, 1969" lines={['238,855 miles']} />
