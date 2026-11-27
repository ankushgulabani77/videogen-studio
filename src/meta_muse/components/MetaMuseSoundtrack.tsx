import React from 'react';
import { Sequence, Audio, staticFile, interpolate } from 'remotion';

/**
 * META MUSE DOCUMENTARY SOUNDTRACK
 * 3-movement score — full professional crossfade system
 *
 * Track durations:
 *   Part 1: 173.4s = 5202 frames  →  0:00 – 2:53  (Hook + Intro + Walkthrough)
 *   Part 2: 122.3s = 3669 frames  →  2:53 – 5:02  (Browser + Shopping + Risk)
 *   Part 3: 122.5s = 3675 frames  →  5:02 – 7:05  (Privacy + Verdict + Outro)
 *
 * Speech ducking schedule (music ducks to 0.08):
 *   UNMUTE1 Alex Cornell:    frames 3952  – 4212
 *   UNMUTE2 Bloomberg:       frames 7013  – 7495
 *   UNMUTE3 Zuckerberg:      frames 9861  – 10356
 *
 * Crossfade points (90-frame overlap = 3 seconds):
 *   Part 1 → Part 2:  Part 1 fades out 5010→5100, Part 2 fades in 5010→5100
 *   Part 2 → Part 3:  Part 2 fades out 8490→8580, Part 3 fades in 8490→8580
 *
 * Outro swell:  Part 3 swells from 0.20 → 0.42 at endcard (frame 12217+)
 * Final fade:   Part 3 fades to 0 over last 60 frames (12277–12337)
 */

// Crossfade points
const XF_1_2_START = 5010;
const XF_1_2_END   = 5100;
const XF_2_3_START = 8490;
const XF_2_3_END   = 8580;

// Unmuted speech zones (global frames)
const UNMUTE1_FROM = 3952;
const UNMUTE1_TO   = 4212;
const UNMUTE2_FROM = 7013;
const UNMUTE2_TO   = 7495;
const UNMUTE3_FROM = 9861;
const UNMUTE3_TO   = 10356;

// Outro
const OUTRO_FROM   = 12217;
const TOTAL_FRAMES = 12567;

/** Returns ducked volume when inside an unmuted speech window (global frame) */
function speechDuck(globalFrame: number, normalVol: number): number {
  const duck = (from: number, to: number) =>
    interpolate(
      globalFrame,
      [from - 15, from, to, to + 15],
      [normalVol, 0.08, 0.08, normalVol],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

  if (globalFrame >= UNMUTE1_FROM - 15 && globalFrame <= UNMUTE1_TO + 15) return duck(UNMUTE1_FROM, UNMUTE1_TO);
  if (globalFrame >= UNMUTE2_FROM - 15 && globalFrame <= UNMUTE2_TO + 15) return duck(UNMUTE2_FROM, UNMUTE2_TO);
  if (globalFrame >= UNMUTE3_FROM - 15 && globalFrame <= UNMUTE3_TO + 15) return duck(UNMUTE3_FROM, UNMUTE3_TO);
  return normalVol;
}

export const MetaMuseSoundtrack: React.FC = () => {
  return (
    <>
      {/* ──────────────────────────────────────────────────────────
          MOVEMENT 1: Hook + Wonder (frames 0 – 5100 | 0:00 – 2:50)
          Covers Act 1 (Intro) + Act 2 (Walkthrough) + Act 3 (Bridge) + UNMUTE1.
          — Gentle fade-in over first 30 frames
          — Ducks to 0.08 under Alex Cornell UNMUTE1 (3952–4212)
          — Crossfades OUT into Part 2 over final 90 frames (5010–5100)
          ────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={5100}>
        <Audio
          src={staticFile('meta_muse/assets/audio/track_part1.mp3')}
          volume={(f) => {
            // f = local frame (0-indexed within this Sequence)
            const globalF = f; // Sequence starts at 0 so local == global

            // Fade in
            if (f < 30) {
              return interpolate(f, [0, 30], [0.0, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }

            // Crossfade out into Part 2
            if (f >= XF_1_2_START) {
              const xfVol = interpolate(f, [XF_1_2_START, XF_1_2_END], [0.20, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return speechDuck(globalF, xfVol);
            }

            return speechDuck(globalF, 0.20);
          }}
        />
      </Sequence>

      {/* ──────────────────────────────────────────────────────────
          MOVEMENT 2: Discovery + Unease (frames 5010 – 8580 | 2:47 – 4:46)
          Covers Act 4 (Browser Exec) + Act 5 (Feed/Goals) + UNMUTE2 + Act 6 (Shopping).
          — Crossfades IN from Part 1 (first 90 frames: 5010→5100)
          — Ducks to 0.08 under Bloomberg UNMUTE2 (7013–7495)
          — Crossfades OUT into Part 3 (8490→8580)
          ────────────────────────────────────────────────────────── */}
      <Sequence from={XF_1_2_START} durationInFrames={XF_2_3_END - XF_1_2_START}>
        <Audio
          src={staticFile('meta_muse/assets/audio/track_part2.mp3')}
          volume={(f) => {
            const globalF = f + XF_1_2_START;

            // Crossfade IN from Part 1
            if (f < 90) {
              const fadeVol = interpolate(f, [0, 90], [0.0, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return speechDuck(globalF, fadeVol);
            }

            // Crossfade OUT into Part 3
            const localXfStart = XF_2_3_START - XF_1_2_START; // = 3480
            const localXfEnd   = XF_2_3_END   - XF_1_2_START; // = 3570
            if (f >= localXfStart) {
              const xfVol = interpolate(f, [localXfStart, localXfEnd], [0.20, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return speechDuck(globalF, xfVol);
            }

            return speechDuck(globalF, 0.20);
          }}
        />
      </Sequence>

      {/* ──────────────────────────────────────────────────────────
          MOVEMENT 3: Dread + Resolution (frames 8490 – 12337 | 4:43 – 6:51)
          Covers Act 7 (Risk) + UNMUTE3 + Act 8 (Privacy) + Act 9 (Verdict) + Outro.
          — Crossfades IN from Part 2 (first 90 frames: 8490→8580)
          — Ducks to 0.08 under Zuckerberg UNMUTE3 (9861–10356)
          — Swells 0.20 → 0.42 at the endcard (frame 12217+)
          — Final fade to 0 over last 60 frames (12277–12337)
          ────────────────────────────────────────────────────────── */}
      <Sequence from={XF_2_3_START} durationInFrames={TOTAL_FRAMES - XF_2_3_START}>
        <Audio
          src={staticFile('meta_muse/assets/audio/track_part3.mp3')}
          volume={(f) => {
            const globalF = f + XF_2_3_START;

            // Crossfade IN from Part 2
            if (f < 90) {
              const fadeVol = interpolate(f, [0, 90], [0.0, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return speechDuck(globalF, fadeVol);
            }

            // Outro with Subscribe VO (global 12217 = local 3727)
            const localOutro = OUTRO_FROM - XF_2_3_START; // = 3727
            const localEnd   = TOTAL_FRAMES - XF_2_3_START; // = 4077

            if (f >= localOutro) {
              // During Outro VO (first 315 frames of outro), keep music at 0.18 under voice
              if (f < localOutro + 315) {
                return 0.18;
              }
              // Swell to 0.38 for the final channel branding beat
              if (f < localEnd - 45) {
                return interpolate(f, [localOutro + 315, localOutro + 335], [0.18, 0.38], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              }
              // Final gentle fade to silence
              return interpolate(f, [localEnd - 45, localEnd], [0.38, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }

            return speechDuck(globalF, 0.20);
          }}
        />
      </Sequence>
    </>
  );
};
