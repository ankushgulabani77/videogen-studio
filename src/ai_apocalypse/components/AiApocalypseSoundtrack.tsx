import React from 'react';
import { useCurrentFrame, Audio, staticFile, interpolate } from 'remotion';

// ─────────────────────────────────────────────────────────────
// EXACT UNMUTED SPEECH ZONES (Frame-Accurate Ducking)
// ─────────────────────────────────────────────────────────────
export const UNMUTE_ZONES = [
  { from: 0, to: 110 },       // COLD OPEN: Altman ("If this technology goes wrong")
  { from: 1323, to: 1923 },   // UNMUTE 1: Altman Senate (Jobs claim)
  { from: 3733, to: 4093 },   // UNMUTE 2A: CNN Anchor reads Amodei essay
  { from: 4093, to: 4963 },   // UNMUTE 2B: David Sacks duopoly callout
  { from: 6820, to: 7570 },   // UNMUTE 3: Antitrust lawsuit breakdown
  { from: 8492, to: 9032 },   // UNMUTE 4A: Geoffrey Hinton 60 Minutes ("Does humanity know what it's doing? No.")
  { from: 9032, to: 9632 },   // UNMUTE 4B: OpenAI Hugging Face breach report
  { from: 11252, to: 11552 }, // UNMUTE 5: Yann LeCun LLM scaling limit statement
  { from: 14881, to: 15181 }, // UNMUTE 7: Geoffrey Hinton BBC emotional confession
];

const COLD_OPEN_BLACKOUT_FROM = 110;
const COLD_OPEN_BLACKOUT_TO = 125;
const TITLE_SLAM_FROM = 125;
const TITLE_SLAM_TO = 180;

const OUTRO_FROM = 15181;
const TOTAL_FRAMES = 15661;

/**
 * Returns smoothly automated, reduced music volume:
 * - Normal ambient baseline under VO: 0.16 (gentle, unobtrusive bed)
 * - Live broadcast speech: ducks to 0.05 (whisper level so live voices are 100% crisp)
 * - Title slam: gentle accent at 0.22 (smooth, zero harsh spike)
 * - Outro: subtle concluding lift at 0.22
 * - Smooth 15-frame eases throughout (zero sudden volume jumps)
 */
export function speechDuck(globalFrame: number, normalVol: number = 0.20): number {
  const DUCK_VOL = 0.08;
  const SLAM_VOL = 0.25;
  const OUTRO_VOL = 0.25;

  // Cold open blackout: smooth ease into silence
  if (globalFrame >= 100 && globalFrame < COLD_OPEN_BLACKOUT_FROM) {
    return interpolate(globalFrame, [100, COLD_OPEN_BLACKOUT_FROM], [DUCK_VOL, 0.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (globalFrame >= COLD_OPEN_BLACKOUT_FROM && globalFrame < COLD_OPEN_BLACKOUT_TO) {
    return 0.0;
  }

  // Title slam swell: smooth 15-frame rise to SLAM_VOL, then smooth 20-frame settle to normalVol
  if (globalFrame >= COLD_OPEN_BLACKOUT_TO && globalFrame < TITLE_SLAM_FROM + 15) {
    return interpolate(globalFrame, [COLD_OPEN_BLACKOUT_TO, TITLE_SLAM_FROM + 15], [0.0, SLAM_VOL], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (globalFrame >= TITLE_SLAM_FROM + 15 && globalFrame < TITLE_SLAM_TO) {
    return SLAM_VOL;
  }
  if (globalFrame >= TITLE_SLAM_TO && globalFrame < TITLE_SLAM_TO + 20) {
    return interpolate(globalFrame, [TITLE_SLAM_TO, TITLE_SLAM_TO + 20], [SLAM_VOL, normalVol], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Unmuted live speech zones: smooth 15-frame ease in to 0.05, hold, smooth 15-frame ease out
  for (const zone of UNMUTE_ZONES) {
    if (globalFrame >= zone.from && globalFrame <= zone.to) {
      return DUCK_VOL;
    }
    // 15-frame smooth ease-in before speech
    if (globalFrame >= zone.from - 15 && globalFrame < zone.from) {
      return interpolate(globalFrame, [zone.from - 15, zone.from], [normalVol, DUCK_VOL], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // 15-frame smooth ease-out after speech
    if (globalFrame > zone.to && globalFrame <= zone.to + 15) {
      return interpolate(globalFrame, [zone.to, zone.to + 15], [DUCK_VOL, normalVol], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
  }

  // Outro swell: smooth 35-frame gentle lift to OUTRO_VOL, hold, then smooth 35-frame fadeout
  if (globalFrame >= OUTRO_FROM) {
    return interpolate(
      globalFrame,
      [OUTRO_FROM, OUTRO_FROM + 35, TOTAL_FRAMES - 35, TOTAL_FRAMES],
      [normalVol, OUTRO_VOL, OUTRO_VOL, 0.0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }

  return normalVol;
}

export const AiApocalypseSoundtrack: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = speechDuck(frame, 0.20);

  return (
    <Audio
      src={staticFile('ai_apocalypse/assets/audio/ai_apocalypse_master_score.mp3')}
      volume={volume}
    />
  );
};
