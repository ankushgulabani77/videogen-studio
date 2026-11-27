import React from 'react';
import { useCurrentFrame, Audio, staticFile, interpolate, Sequence } from 'remotion';

// ─────────────────────────────────────────────────────────────
// SOUNDTRACK DUCKING & DYNAMIC MIXING (Dreams Untold Standard)
// 6 Unmuted Broadcast Moments across the documentary
// Music ducks to 0.08 during all live speech so voices cut through
// ─────────────────────────────────────────────────────────────

export const HOOK_SPEECH_FROM = 0;
export const HOOK_SPEECH_TO = 315; // Bloomberg Anchor on AI Inflation

export const TITLE_SLAM_FROM = 480;
export const TITLE_SLAM_TO = 600;

// Act 2 Unmuted Smoking Gun: Micron Consumer Memory Cutoff (6618 - 6858)
export const ACT2_UNMUTE_FROM = 6618;
export const ACT2_UNMUTE_TO = 6858;

// Act 4 Unmuted Grid Crunch: CNBC Energy Crisis (11458 - 11698)
export const ACT4_UNMUTE_FROM = 11458;
export const ACT4_UNMUTE_TO = 11698;

// Act 5 Unmuted Smoking Gun: Governor Kathy Hochul Moratorium (14386 - 14578)
export const ACT5_UNMUTE_FROM = 14386;
export const ACT5_UNMUTE_TO = 14578;

// Act 7 Unmuted Reflection: Mint Closing Analysis (18758 - 18938)
export const ACT7_UNMUTE_FROM = 18758;
export const ACT7_UNMUTE_TO = 18938;

export const OUTRO_FROM = 19000;
export const TOTAL_DOCUMENTARY_FRAMES = 19818;

export function speechDuck(globalFrame: number, normalVol: number = 0.20): number {
  const DUCK_VOL = 0.04;
  const UNMUTE_DUCK_VOL = 0.08;
  const SLAM_VOL = 0.32;
  const OUTRO_VOL = 0.28;

  // 1. Hook unmuted speech: keep soundtrack virtually silent/faint
  if (globalFrame >= HOOK_SPEECH_FROM && globalFrame <= HOOK_SPEECH_TO) {
    return DUCK_VOL;
  }
  // Smooth transition after hook speech to title slam
  if (globalFrame > HOOK_SPEECH_TO && globalFrame < TITLE_SLAM_FROM) {
    return interpolate(globalFrame, [HOOK_SPEECH_TO, TITLE_SLAM_FROM], [DUCK_VOL, normalVol], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // 2. Title slam swell: explosive cinematic surge
  if (globalFrame >= TITLE_SLAM_FROM && globalFrame < TITLE_SLAM_FROM + 15) {
    return interpolate(globalFrame, [TITLE_SLAM_FROM, TITLE_SLAM_FROM + 15], [normalVol, SLAM_VOL], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (globalFrame >= TITLE_SLAM_FROM + 15 && globalFrame < TITLE_SLAM_TO) {
    return SLAM_VOL;
  }
  if (globalFrame >= TITLE_SLAM_TO && globalFrame < TITLE_SLAM_TO + 30) {
    return interpolate(globalFrame, [TITLE_SLAM_TO, TITLE_SLAM_TO + 30], [SLAM_VOL, normalVol], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // 3. Act 2 Unmuted (Micron Cutoff): Duck music to 0.08
  if (globalFrame >= ACT2_UNMUTE_FROM - 15 && globalFrame < ACT2_UNMUTE_FROM) {
    return interpolate(globalFrame, [ACT2_UNMUTE_FROM - 15, ACT2_UNMUTE_FROM], [normalVol, UNMUTE_DUCK_VOL], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (globalFrame >= ACT2_UNMUTE_FROM && globalFrame <= ACT2_UNMUTE_TO) {
    return UNMUTE_DUCK_VOL;
  }
  if (globalFrame > ACT2_UNMUTE_TO && globalFrame <= ACT2_UNMUTE_TO + 20) {
    return interpolate(globalFrame, [ACT2_UNMUTE_TO, ACT2_UNMUTE_TO + 20], [UNMUTE_DUCK_VOL, normalVol], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // 4. Act 4 Unmuted (CNBC Energy Crisis): Duck music to 0.08
  if (globalFrame >= ACT4_UNMUTE_FROM - 15 && globalFrame < ACT4_UNMUTE_FROM) {
    return interpolate(globalFrame, [ACT4_UNMUTE_FROM - 15, ACT4_UNMUTE_FROM], [normalVol, UNMUTE_DUCK_VOL], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (globalFrame >= ACT4_UNMUTE_FROM && globalFrame <= ACT4_UNMUTE_TO) {
    return UNMUTE_DUCK_VOL;
  }
  if (globalFrame > ACT4_UNMUTE_TO && globalFrame <= ACT4_UNMUTE_TO + 20) {
    return interpolate(globalFrame, [ACT4_UNMUTE_TO, ACT4_UNMUTE_TO + 20], [UNMUTE_DUCK_VOL, normalVol], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // 5. Act 5 Unmuted (Governor Hochul): Duck music to 0.08
  if (globalFrame >= ACT5_UNMUTE_FROM - 15 && globalFrame < ACT5_UNMUTE_FROM) {
    return interpolate(globalFrame, [ACT5_UNMUTE_FROM - 15, ACT5_UNMUTE_FROM], [normalVol, UNMUTE_DUCK_VOL], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (globalFrame >= ACT5_UNMUTE_FROM && globalFrame <= ACT5_UNMUTE_TO) {
    return UNMUTE_DUCK_VOL;
  }
  if (globalFrame > ACT5_UNMUTE_TO && globalFrame <= ACT5_UNMUTE_TO + 20) {
    return interpolate(globalFrame, [ACT5_UNMUTE_TO, ACT5_UNMUTE_TO + 20], [UNMUTE_DUCK_VOL, normalVol], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // 6. Act 7 Unmuted (Mint Closing Reflection): Duck music to 0.08
  if (globalFrame >= ACT7_UNMUTE_FROM - 15 && globalFrame < ACT7_UNMUTE_FROM) {
    return interpolate(globalFrame, [ACT7_UNMUTE_FROM - 15, ACT7_UNMUTE_FROM], [normalVol, UNMUTE_DUCK_VOL], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (globalFrame >= ACT7_UNMUTE_FROM && globalFrame <= ACT7_UNMUTE_TO) {
    return UNMUTE_DUCK_VOL;
  }
  if (globalFrame > ACT7_UNMUTE_TO && globalFrame <= ACT7_UNMUTE_TO + 20) {
    return interpolate(globalFrame, [ACT7_UNMUTE_TO, ACT7_UNMUTE_TO + 20], [UNMUTE_DUCK_VOL, normalVol], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // 7. Outro swell and smooth fade to silence
  if (globalFrame >= OUTRO_FROM) {
    return interpolate(
      globalFrame,
      [OUTRO_FROM, OUTRO_FROM + 40, TOTAL_DOCUMENTARY_FRAMES - 45, TOTAL_DOCUMENTARY_FRAMES],
      [normalVol, OUTRO_VOL, OUTRO_VOL, 0.0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }

  return normalVol;
}

export const AiTaxSoundtrack: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = speechDuck(frame, 0.20);

  return (
    <>
      {/* Track 1: Cold Open & Act 1 (0 to 3758) */}
      <Sequence from={0} durationInFrames={3758}>
        <Audio src={staticFile('ai_tax/audio/music_calculated_risk.mp3')} volume={volume} />
      </Sequence>

      {/* Track 2: Act 2 The Wafer That Runs The World (3758 to 6858) */}
      <Sequence from={3758} durationInFrames={3100}>
        <Audio src={staticFile('ai_tax/audio/music_pm_exit.mp3')} volume={volume} />
      </Sequence>

      {/* Track 3: Act 3 The Smoking Gun (6858 to 9898) */}
      <Sequence from={6858} durationInFrames={3040}>
        <Audio src={staticFile('ai_tax/audio/music_architecture.mp3')} volume={volume} />
      </Sequence>

      {/* Track 4: Act 4 The Trillion Dollar Math (9898 to 12318) */}
      <Sequence from={9898} durationInFrames={2420}>
        <Audio src={staticFile('ai_tax/audio/music_unseen_ledger.mp3')} volume={volume} />
      </Sequence>

      {/* Track 5: Act 5 142 Protests. One Moratorium (12318 to 14578) */}
      <Sequence from={12318} durationInFrames={2260}>
        <Audio src={staticFile('ai_tax/audio/music_calculated_risk.mp3')} volume={volume} />
      </Sequence>

      {/* Track 6: Act 6 Where Does The Money Go (14578 to 17658) */}
      <Sequence from={14578} durationInFrames={3080}>
        <Audio src={staticFile('ai_tax/audio/music_pm_exit.mp3')} volume={volume} />
      </Sequence>

      {/* Track 7: Act 7 & Outro (17658 to 19818) */}
      <Sequence from={17658} durationInFrames={2160}>
        <Audio src={staticFile('ai_tax/audio/music_architecture.mp3')} volume={volume} />
      </Sequence>
    </>
  );
};
