import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import {
  MUSIC_UNDER_VO,
  MUSIC_UNMUTED_DUCK,
  MUSIC_BLACKOUT_TENSION,
  MUSIC_OUTRO_SWELL,
  TIMINGS,
} from '../constants';

interface DocumentarySoundtrackProps {
  enabled?: boolean;
}

/**
 * Part 1: music_part1.mp3
 * Coverage: Acts 1 & 2 (Frames 0 to 2,836 / 0s to 94.5s)
 * Role: Atmospheric opening, cold open hook, and minds vs hands buildup.
 * Automation: Ducks during CNBC hook, plays under VO, and smoothly lowers volume
 * down to 0 over the final 4.0 seconds (frames 2716 to 2836) before Act 3 begins.
 */
const Part1Soundtrack: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 2836

  let volume = MUSIC_UNDER_VO;

  if (frame < TIMINGS.ACT1_UNMUTED_HOOK) {
    // Frames 0–220: Ducked during Katie Tarasov unmuted hook
    volume = interpolate(
      frame,
      [0, TIMINGS.ACT1_UNMUTED_HOOK - 15, TIMINGS.ACT1_UNMUTED_HOOK],
      [MUSIC_UNMUTED_DUCK, MUSIC_UNMUTED_DUCK, MUSIC_BLACKOUT_TENSION],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  } else if (frame < TIMINGS.ACT1_UNMUTED_HOOK + TIMINGS.ACT1_BLACKOUT_SILENCE) {
    // Frames 220–244: Blackout tension floor
    volume = MUSIC_BLACKOUT_TENSION;
  } else if (frame < 264) {
    // Frames 244–264: Ease-in to narration level
    volume = interpolate(
      frame,
      [244, 264],
      [MUSIC_BLACKOUT_TENSION, MUSIC_UNDER_VO],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  } else if (frame >= 2716) {
    // Frames 2716–2836 (Last 4.0 seconds): Smooth professional fade-down to 0
    volume = interpolate(
      frame,
      [2716, 2836],
      [MUSIC_UNDER_VO, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }

  return (
    <Audio
      src={staticFile('nvidia_vs_amd_agents/assets/audio/music_part1.mp3')}
      volume={volume}
    />
  );
};

/**
 * Part 3: music_part3.mp3
 * Coverage: Act 3 (Frames 2776 to 5,155 / 92.5s to 171.8s)
 * Role: Investigative tension, security nightmare, Tom's Hardware leak, Lisa Su's ambush.
 * Automation: Smooth 2-second ease-in at start, ducking during unmuted smoking gun,
 * and smooth fade-down to 0 over the final 4.0 seconds (frames 5035 to 5155).
 */
const Part3Soundtrack: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 2379 (relative to Sequence start 2776)
  const absFrame = frame + 2776;

  let volume = MUSIC_UNDER_VO;

  // 1. Smooth ease-in from 0 to MUSIC_UNDER_VO (frames 0 to 60)
  if (frame < 60) {
    volume = interpolate(
      frame,
      [0, 60],
      [0, MUSIC_UNDER_VO],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }
  // 2. Ducking during unmuted smoking gun breakout (absFrame 3593 to 4103)
  else if (absFrame >= 3573 && absFrame < 3593) {
    // 20-frame ease-down into smoking gun
    volume = interpolate(
      absFrame,
      [3573, 3593],
      [MUSIC_UNDER_VO, MUSIC_UNMUTED_DUCK],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  } else if (absFrame >= 3593 && absFrame < 4103) {
    // Unmuted soundbite active -> whisper quiet ducking
    volume = MUSIC_UNMUTED_DUCK;
  } else if (absFrame >= 4103 && absFrame < 4123) {
    // 20-frame ease-up out of smoking gun
    volume = interpolate(
      absFrame,
      [4103, 4123],
      [MUSIC_UNMUTED_DUCK, MUSIC_UNDER_VO],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }
  // 3. Smooth professional fade-down to 0 at the end of Act 3 (absFrame 5035 to 5155)
  else if (absFrame >= 5035) {
    volume = interpolate(
      absFrame,
      [5035, 5155],
      [MUSIC_UNDER_VO, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }

  return (
    <Audio
      src={staticFile('nvidia_vs_amd_agents/assets/audio/music_part3.mp3')}
      volume={volume}
    />
  );
};

/**
 * Part 2: music_part2.mp3
 * Coverage: Acts 4 & 5 & Outro (Frames 5,095 to 7,596 / 169.8s to 253.2s)
 * Role: Computex arena reveal, Santa Clara panic, Silicon Dynasty verdict & channel outro.
 * Automation: Smooth 2-second ease-in at start, steady low volume under VO,
 * and smooth cinematic outro fade-out down to silence across frames 7476 to 7596.
 */
const Part2Soundtrack: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 2501 (relative to Sequence start 5095)
  const absFrame = frame + 5095;

  let volume = MUSIC_UNDER_VO;

  // 1. Smooth ease-in from 0 to MUSIC_UNDER_VO (frames 0 to 60)
  if (frame < 60) {
    volume = interpolate(
      frame,
      [0, 60],
      [0, MUSIC_UNDER_VO],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }
  // 2. Outro swell into final cinematic fade-out (absFrame 7476 to 7596)
  else if (absFrame >= 7476) {
    volume = interpolate(
      absFrame,
      [7476, 7500, 7596],
      [MUSIC_OUTRO_SWELL * 0.8, MUSIC_OUTRO_SWELL, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }

  return (
    <Audio
      src={staticFile('nvidia_vs_amd_agents/assets/audio/music_part2.mp3')}
      volume={volume}
    />
  );
};

/**
 * Master Documentary Soundtrack:
 * Incorporates all three user-selected music tracks:
 * 1. music_part1.mp3 (Acts 1 & 2: 0 to 2836f)
 * 2. music_part3.mp3 (Act 3: 2776 to 5155f)
 * 3. music_part2.mp3 (Acts 4 & 5: 5095 to 7596f)
 *
 * Professional transitions: As each music track comes to an end, volume is lowered
 * smoothly with 4-second ease-out and 2-second ease-in overlap, eliminating any sudden
 * or jarring changes.
 */
export const DocumentarySoundtrack: React.FC<DocumentarySoundtrackProps> = ({
  enabled = true,
}) => {
  if (!enabled) return null;

  // Calculated Act boundaries
  const ACT1_2_END = TIMINGS.ACT1_TOTAL + TIMINGS.ACT2_TOTAL; // 2836
  const ACT3_END = ACT1_2_END + TIMINGS.ACT3_TOTAL; // 5155
  const TOTAL_FRAMES = TIMINGS.COMPOSITION_TOTAL; // 7596

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Track 1: music_part1.mp3 (Acts 1 & 2) */}
      <Sequence from={0} durationInFrames={ACT1_2_END} name="Soundtrack_Part1_Act1And2">
        <Part1Soundtrack />
      </Sequence>

      {/* Track 2: music_part3.mp3 (Act 3 Ambush & Security Nightmare) */}
      <Sequence
        from={ACT1_2_END - 60}
        durationInFrames={ACT3_END - (ACT1_2_END - 60)}
        name="Soundtrack_Part3_Act3Ambush"
      >
        <Part3Soundtrack />
      </Sequence>

      {/* Track 3: music_part2.mp3 (Acts 4 & 5 Panic & Silicon Dynasty Verdict) */}
      <Sequence
        from={ACT3_END - 60}
        durationInFrames={TOTAL_FRAMES - (ACT3_END - 60)}
        name="Soundtrack_Part2_Act4And5Dynasty"
      >
        <Part2Soundtrack />
      </Sequence>
    </AbsoluteFill>
  );
};

/**
 * Utility helper returning dynamic music volume for a given frame
 */
export const calculateMusicVolume = (frame: number): number => {
  if (frame < TIMINGS.ACT1_UNMUTED_HOOK) return MUSIC_UNMUTED_DUCK;
  if (frame < TIMINGS.ACT1_UNMUTED_HOOK + TIMINGS.ACT1_BLACKOUT_SILENCE) return MUSIC_BLACKOUT_TENSION;
  const ACT3_START = TIMINGS.ACT1_TOTAL + TIMINGS.ACT2_TOTAL;
  const SMOKING_GUN_START = ACT3_START + TIMINGS.ACT3_PART_A;
  const SMOKING_GUN_END = SMOKING_GUN_START + TIMINGS.ACT3_SMOKING_GUN;
  if (frame >= SMOKING_GUN_START && frame < SMOKING_GUN_END) return MUSIC_UNMUTED_DUCK;
  if (frame >= TIMINGS.COMPOSITION_TOTAL - 120) return MUSIC_OUTRO_SWELL;
  return MUSIC_UNDER_VO;
};
