// src/data/schedules/index.ts
import { SECTIONS as LEAN, TOTAL_FRAMES as LEAN_TOTAL, FPS as LEAN_FPS } from '../sections';

let SECTIONS = LEAN;
let TOTAL_FRAMES = LEAN_TOTAL;
let FPS = LEAN_FPS;
let USING = 'lean';

try {
  // Dynamically require the legacy schedule if present (55 sections).
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const legacy = require('../legacy/SectionTimings');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const adapter = require('../adapters/sectionTimingsAdapter') as typeof import('../adapters/sectionTimingsAdapter');
  const { sections, totalFrames } = adapter.adaptSectionTimings(legacy.SECTIONS as any);
  SECTIONS = sections as any;
  TOTAL_FRAMES = totalFrames;
  FPS = 30; // lock to legacy fps
  USING = 'full-legacy';
  // eslint-disable-next-line no-empty
} catch (e) {
  // Fallback to lean schedule silently
}

export { SECTIONS, TOTAL_FRAMES, FPS, USING };
