import React from 'react';
import { Sequence, Audio, staticFile, interpolate } from 'remotion';

/**
 * MASTER DOCUMENTARY SOUNDTRACK
 * Sequenced 4-movement score generated with Gemini Music:
 * 1. Midnight Audit (Frames 0 - 3450 | 0:00 - 1:55) -> Cold Open & Act 1 (with speech ducking)
 * 2. The Analytical Ledger (Frames 3360 - 6960 | 1:52 - 3:52) -> Act 2 & Act 3 (AI Capex & Debt)
 * 3. The Unseen Ledger (Frames 6870 - 10470 | 3:49 - 5:49) -> Act 4 & Act 5 (Incentives & Panama)
 * 4. The Weight of Evidence (Frames 10380 - 13676 | 5:46 - 7:35.8) -> Act 6 & Act 7 (Verdict & Outro)
 */
export const DocumentarySoundtrack: React.FC = () => {
  return (
    <>
      {/* ──────────────────────────────────────────────────────────
          MOVEMENT 1: Midnight Audit (Frames 0 to 3450 | 0:00 - 1:55)
          Covers Cold Open and Act 1 (Origins & Scale).
          Ducks under Larry Fink's unmuted speech (frames 315 - 699).
          Volume lowered to 0.20 under narration to eliminate loud BGM between 1:00 and 1:47.
          ────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={3450}>
        <Audio
          src={staticFile('blackrock/audio/music/track_01_midnight_audit.mp3')}
          volume={(f) => {
            // Initial gentle fade-in
            if (f < 30) {
              return interpolate(f, [0, 30], [0.0, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            // Duck under Larry Fink's unmuted real speech (frames 315 to 699)
            if (f >= 300 && f <= 720) {
              return interpolate(f, [300, 320, 680, 715], [0.20, 0.08, 0.08, 0.20], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
            }
            // Crossfade out into Movement 2 over final 90 frames (frames 3360 to 3450)
            if (f >= 3360) {
              return interpolate(f, [3360, 3450], [0.20, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            return 0.20;
          }}
        />
      </Sequence>

      {/* ──────────────────────────────────────────────────────────
          MOVEMENT 2: The Analytical Ledger (Frames 3360 to 6960 | 1:52 - 3:52)
          Covers Act 2 (AI Partnership) & Act 3 (Record Earnings & Warning).
          ────────────────────────────────────────────────────────── */}
      <Sequence from={3360} durationInFrames={3600}>
        <Audio
          src={staticFile('blackrock/audio/music/track_02_analytical_ledger.mp3')}
          volume={(f) => {
            // Crossfade in from Movement 1
            if (f < 90) {
              return interpolate(f, [0, 90], [0.0, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            // Crossfade out into Movement 3 over final 90 frames (global 6870 to 6960)
            if (f >= 3510) {
              return interpolate(f, [3510, 3600], [0.20, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            return 0.20;
          }}
        />
      </Sequence>

      {/* ──────────────────────────────────────────────────────────
          MOVEMENT 3: The Unseen Ledger (Frames 6870 to 10470 | 3:49 - 5:49)
          Covers Act 4 (Why Both at Once) & Act 5 (Panama Canal & Geopolitics).
          Volume calibrated to 0.18 under narration to prevent audio competition between 4:00 and 5:00.
          ────────────────────────────────────────────────────────── */}
      <Sequence from={6870} durationInFrames={3600}>
        <Audio
          src={staticFile('blackrock/audio/music/track_03_unseen_ledger.mp3')}
          volume={(f) => {
            // Crossfade in from Movement 2
            if (f < 90) {
              return interpolate(f, [0, 90], [0.0, 0.18], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            // Crossfade out into Movement 4 over final 90 frames (global 10380 to 10470)
            if (f >= 3510) {
              return interpolate(f, [3510, 3600], [0.18, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            return 0.18;
          }}
        />
      </Sequence>

      {/* ──────────────────────────────────────────────────────────
          MOVEMENT 4: The Weight of Evidence (Frames 10380 to 13676 | 5:46 - 7:35.8)
          Covers Act 6 (Systemic Risk) & Act 7 (Final Verdict & Subscribe Card).
          ────────────────────────────────────────────────────────── */}
      <Sequence from={10380} durationInFrames={3296}>
        <Audio
          src={staticFile('blackrock/audio/music/track_04_weight_of_evidence.mp3')}
          volume={(f) => {
            // Crossfade in from Movement 3
            if (f < 90) {
              return interpolate(f, [0, 90], [0.0, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            // Swell slightly during the official channel outro / End Card (global 13200+ => local 2820+)
            if (f >= 2820 && f < 3230) {
              return interpolate(f, [2820, 2900], [0.20, 0.42], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            // Gentle final fade-out over the last 66 frames
            if (f >= 3230) {
              return interpolate(f, [3230, 3296], [0.42, 0.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            }
            return 0.20;
          }}
        />
      </Sequence>
    </>
  );
};
