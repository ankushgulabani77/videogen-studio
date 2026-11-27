// src/data/adapters/sectionTimingsAdapter.ts

// Define a minimal legacy shape locally so this compiles even if src/data/legacy/SectionTimings.ts is not created yet.
type LegacyEntry = {
  id: number;
  audioFile: string;
  startFrame: number;
  durationFrames: number;
  filename: string;
  startFrom?: number;
  chartType?: string;
  backgroundVideo?: string;
  text: string;
  clips?: Array<{ filename: string; startFrom: number }>;
};

import type { SectionEntry } from '../schema';

// Coerce the legacy SectionTimings into our SectionEntry shape without altering frames.
export const adaptSectionTimings = (legacy: LegacyEntry[]) => {
  const sections: SectionEntry[] = legacy.map((s) => ({
    id: s.id,
    audioFile: s.audioFile,
    startFrame: s.startFrame,
    durationFrames: s.durationFrames,
    filename: s.filename || undefined,
    startFrom: s.startFrom ?? 0,
    chartType: (s.chartType as any) || undefined,
    backgroundVideo: s.backgroundVideo || undefined,
    text: s.text,
    clips: s.clips?.map((c) => ({ filename: c.filename, startFrom: c.startFrom })) ?? undefined,
  }));
  const last = sections[sections.length - 1];
  const totalFrames = last ? last.startFrame + last.durationFrames : 0;
  return { sections, totalFrames };
};
