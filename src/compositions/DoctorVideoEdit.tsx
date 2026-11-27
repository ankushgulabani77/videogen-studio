// src/compositions/DoctorVideoEdit.tsx
// "The Doctor Who Doesn't Exist Yet"
// Built on the exact same proven engine as PureVideoEdit.tsx
// Track 1: Continuous merged footage (no gaps, no black screens)
// Track 2: Subtitle overlays (added later)

import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Img,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { DOCTOR_SECTIONS, DOCTOR_TOTAL_FRAMES } from '../data/doctor_video';

// ── Merge adjacent identical filenames → eliminates micro-stutters ──────────
interface MergedScene {
  startFrame: number;
  durationFrames: number;
  filename: string;
  startFrom: number;
}

const MERGED_SCENES: MergedScene[] = [];
DOCTOR_SECTIONS.forEach((s) => {
  const prev = MERGED_SCENES[MERGED_SCENES.length - 1];
  if (prev && prev.filename === s.filename) {
    prev.durationFrames += s.durationFrames;
  } else {
    MERGED_SCENES.push({
      startFrame: s.startFrame,
      durationFrames: s.durationFrames,
      filename: s.filename,
      startFrom: s.startFrom,
    });
  }
});

// ── Main composition ─────────────────────────────────────────────────────────
export const DoctorVideoEdit: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>

      {/* ═══════════════════════════════════════════════
          TRACK 1 — CONTINUOUS B-ROLL FOOTAGE
          One unbroken stream. No black. No gaps.
          Merges adjacent clips to avoid restarts.
      ═══════════════════════════════════════════════ */}
      {MERGED_SCENES.map((sc, idx) => {
        const isImage = /\.(jpeg|jpg|png|webp)$/i.test(sc.filename);
        return (
          <Sequence
            key={`scene-${idx}`}
            from={sc.startFrame}
            durationInFrames={sc.durationFrames}
            layout="none"
          >
            <AbsoluteFill>
              {isImage ? (
                <Img
                  src={staticFile(sc.filename)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <Video
                  src={staticFile(sc.filename)}
                  startFrom={sc.startFrom}
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* ═══════════════════════════════════════════════
          TRACK 2 — MASTER VOICEOVER
      ═══════════════════════════════════════════════ */}
      <Audio src={staticFile("audio/doctor_master_vo.mp3")} />

      {/* ═══════════════════════════════════════════════
          TRACK 3 — SUBTITLE OVERLAYS
          Rendered on top of footage. Added once video
          pacing is approved. For now: empty.
      ═══════════════════════════════════════════════ */}
      {/* Subtitles go here — after footage is approved */}

    </AbsoluteFill>
  );
};

export const DOCTOR_TOTAL = DOCTOR_TOTAL_FRAMES;
