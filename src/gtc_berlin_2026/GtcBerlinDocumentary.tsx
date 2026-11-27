import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { SCENE_DURATIONS, TOTAL_DOCUMENTARY_FRAMES } from './types';
import {
  Scene0_PrologueAndHook,
  Scene1_SiliconWallRubin,
  Scene2_IndustrialTollboothDsx,
  Scene3_HandheldSupercomputerOpenShell,
  Scene4_PhysicalAiAndVerdict,
} from './scenes';

/**
 * Master Timeline Ranges (in absolute frames @ 30fps) where unmuted keynote soundbites play at volume={1.0}.
 * During these intervals, the ambient background music bed ducks from 0.02 (~ -34 dBFS)
 * down to 0.006 (~ -44 dBFS) with a 20-frame smooth linear crossfade.
 */
const KEYNOTE_SOUNDBITE_RANGES: [number, number][] = [
  // Scene 0: Soundbite 11 (RTX Spark Reveal) [0 to 735]
  [0, 735],

  // Scene 1: Soundbite 11b (DGX Station for Windows) [1741 + 2339 = 4080 to 1741 + 3520 = 5261]
  [4080, 5261],

  // Scene 2: Soundbite 12 (MicroDuck on stage) [6239 + 374 = 6613 to 6239 + 1496 = 7735]
  [6613, 7735],

  // Scene 2: Soundbite 09 (OpenShell "Hope is Not Security" Full Soundbite) [6239 + 2634 = 8873 to 6239 + 4160 = 10399]
  [8873, 10399],

  // Scene 2: Soundbite 10 (Era of Power Users Full Soundbite) [6239 + 5360 = 11599 to 6239 + 6535 = 12774]
  [11599, 12774],

  // Scene 3: Soundbites 02 + 03 (Vera Rubin Blade Pull & Assembly Duel Full Soundbite)
  // [12774 + 387 = 13161 to 12774 + 2378 = 15152]
  [13161, 15152],

  // Scene 3: Soundbite 04 (NVLink 6 Switch Tray Full Soundbite) [12774 + 3445 = 16219 to 12774 + 4452 = 17226]
  [16219, 17226],

  // Scene 3: Soundbites 05 + 06 (Spectrum-X CPO & 30X Tokens Per Dollar Full Soundbite)
  // [12774 + 5399 = 18173 to 12774 + 6424 = 19198]
  [18173, 19198],

  // Scene 4: Soundbites 07 + 08 (DSX Pod 28.5t Container & $50B Delay Anxiety)
  // [19198 + 595 = 19793 to 19198 + 2731 = 21929]
  [19793, 21929],
];

/**
 * Calculates ducked background music volume with a 20-frame smooth linear ramp.
 * - Normal narration: 0.02 (~ -34 dBFS) - Low, clean, professional ambient bed
 * - Keynote soundbites: 0.006 (~ -44 dBFS) - Ducked to allow Jensen's voice to dominate cleanly
 */
export const getDuckedMusicVolume = (masterFrame: number): number => {
  const NORMAL_VOL = 0.02;
  const DUCKED_VOL = 0.006;
  const FADE_FRAMES = 20;

  for (const [start, end] of KEYNOTE_SOUNDBITE_RANGES) {
    // Lead-in fade: smoothly ramp down from NORMAL_VOL to DUCKED_VOL
    if (masterFrame >= start - FADE_FRAMES && masterFrame < start) {
      const progress = (masterFrame - (start - FADE_FRAMES)) / FADE_FRAMES;
      return NORMAL_VOL - progress * (NORMAL_VOL - DUCKED_VOL);
    }
    // Inside unmuted soundbite: keep music ducked
    if (masterFrame >= start && masterFrame <= end) {
      return DUCKED_VOL;
    }
    // Lead-out fade: smoothly ramp back up from DUCKED_VOL to NORMAL_VOL
    if (masterFrame > end && masterFrame <= end + FADE_FRAMES) {
      const progress = (masterFrame - end) / FADE_FRAMES;
      return DUCKED_VOL + progress * (NORMAL_VOL - DUCKED_VOL);
    }
  }

  return NORMAL_VOL;
};

/**
 * Master Investigative Documentary: How NVIDIA Just Locked Down the Next Decade of AI
 * NVIDIA GTC Berlin 2026 Keynote Breakdown (Zero Dead-Air Tight-Sync Master Edition)
 *
 * Total Frames: 26,496 @ 30.00 fps (14:43.20 Retina Master)
 * Pacing: Broadcast Keynote Breakdown (Generous keynote moments, zero rapid cuts, zero dead air)
 * Voice: en-US-AndrewMultilingualNeural (-14 LUFS)
 * Audio Architecture: Single 15-minute continuous ambient bed (zero looping jumps) + Dynamic Ducking (0.02 -> 0.006)
 */
export const GtcBerlinDocumentary: React.FC = () => {
  const s0From = 0;
  const s1From = s0From + SCENE_DURATIONS.SCENE_0_PROLOGUE; // 1741
  const s2From = s1From + SCENE_DURATIONS.SCENE_1_RTX_SPARK; // 1741 + 4498 = 6239
  const s3From = s2From + SCENE_DURATIONS.SCENE_2_PHYSICAL_AI_AGENTS; // 6239 + 6535 = 12774
  const s4From = s3From + SCENE_DURATIONS.SCENE_3_RUBIN_SILICON; // 12774 + 6424 = 19198

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070D' }}>
      {/* Continuous 15-Minute Master Ambient Documentary Music Bed (Low & subtle: 0.02, ducked to 0.006 during keynote) */}
      <Sequence from={0} durationInFrames={TOTAL_DOCUMENTARY_FRAMES}>
        <Audio
          src={staticFile('gtc_berlin/assets/audio/master_ambient_bed.mp3')}
          volume={(f) => getDuckedMusicVolume(f)}
        />
      </Sequence>

      {/* 5 Master Documentary Acts (Zero Dead-Air Tight-Sync Master Edition) */}
      {/* Act 0: Prologue & Hook: A Petaflop in Your Hand (00:00 - 00:58.03 | 1,741 frames) */}
      <Sequence from={s0From} durationInFrames={SCENE_DURATIONS.SCENE_0_PROLOGUE}>
        <Scene0_PrologueAndHook />
      </Sequence>

      {/* Act 1: The Revolution in Your Hands: NVIDIA RTX Spark (00:58.03 - 03:27.97 | 4,498 frames) */}
      <Sequence from={s1From} durationInFrames={SCENE_DURATIONS.SCENE_1_RTX_SPARK}>
        <Scene1_SiliconWallRubin />
      </Sequence>

      {/* Act 2: Autonomous Agents & Physical AI: MicroDuck & OpenShell (03:27.97 - 07:05.80 | 6,535 frames) */}
      <Sequence from={s2From} durationInFrames={SCENE_DURATIONS.SCENE_2_PHYSICAL_AI_AGENTS}>
        <Scene2_IndustrialTollboothDsx />
      </Sequence>

      {/* Act 3: Breaking the Silicon Wall: Vera Rubin NVL72 (07:05.80 - 10:39.93 | 6,424 frames) */}
      <Sequence from={s3From} durationInFrames={SCENE_DURATIONS.SCENE_3_RUBIN_SILICON}>
        <Scene3_HandheldSupercomputerOpenShell />
      </Sequence>

      {/* Act 4 & 5: The $50B Industrial Tollbooth & The Final Verdict (10:39.93 - 14:43.20 | 7,298 frames) */}
      <Sequence from={s4From} durationInFrames={SCENE_DURATIONS.SCENE_4_TOLLBOOTH_VERDICT}>
        <Scene4_PhysicalAiAndVerdict />
      </Sequence>
    </AbsoluteFill>
  );
};
