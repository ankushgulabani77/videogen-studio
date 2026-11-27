import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  Scene1Hook,
  SCENE_1_FRAMES,
} from './scenes_v2/Scene1Hook';
import {
  Scene2ScreenBuild,
  SCENE_2_FRAMES,
} from './scenes_v2/Scene2ScreenBuild';
import {
  Scene3BatterySpeed,
  SCENE_3_FRAMES,
} from './scenes_v2/Scene3BatterySpeed';
import {
  Scene4AndroidContinuity,
  SCENE_4_FRAMES,
} from './scenes_v2/Scene4AndroidContinuity';
import {
  Scene5LocalAI,
  SCENE_5_FRAMES,
} from './scenes_v2/Scene5LocalAI';
import {
  Scene6Limitations,
  SCENE_6_FRAMES,
} from './scenes_v2/Scene6Limitations';
import {
  Scene7Verdict,
  SCENE_7_FRAMES,
} from './scenes_v2/Scene7Verdict';

// Scene frame offsets (Cumulative)
export const SCENE_OFFSETS = {
  scene1: 0,
  scene2: SCENE_1_FRAMES, // 1319
  scene3: SCENE_1_FRAMES + SCENE_2_FRAMES, // 3367
  scene4: SCENE_1_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES, // 5580
  scene5: SCENE_1_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES + SCENE_4_FRAMES, // 7757
  scene6: SCENE_1_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES + SCENE_4_FRAMES + SCENE_5_FRAMES, // 10242
  scene7: SCENE_1_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES + SCENE_4_FRAMES + SCENE_5_FRAMES + SCENE_6_FRAMES, // 12616
};

export const TOTAL_FEATURE_FRAMES =
  SCENE_OFFSETS.scene7 + SCENE_7_FRAMES + 120; // 12616 + 2303 + 120 = 15039 frames (~8m 21.3s)

export const GooglebookDocumentary_v2: React.FC = () => {
  const frame = useCurrentFrame();

  // Soundtrack Volume Calculations: 3-Part Bed with Seamless Crossfading & Soundbite Ducking
  // Music Part 1: Frames 0 to 5200 (120 BPM energetic unboxing & hardware drive)
  const getMusic1Volume = () => {
    // Duck for unmuted Bloomberg soundbite at cold open (0 - 228 frames)
    if (frame <= 235) {
      return interpolate(frame, [0, 10, 220, 235], [0.05, 0.05, 0.05, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Crossfade out into Part 2: frames 5080 to 5200
    if (frame >= 5080) {
      return interpolate(frame, [5080, 5200], [0.15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  // Music Part 2: Frames 5080 to 10200 (122 BPM syncopated silicon & continuity drive)
  const getMusic2Volume = () => {
    // Crossfade in from Part 1
    if (frame < 5200) {
      return interpolate(frame, [5080, 5200], [0, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Crossfade out into Part 3: frames 10080 to 10200
    if (frame >= 10080) {
      return interpolate(frame, [10080, 10200], [0.15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  // Music Part 3: Frames 10080 to 15039 (124 BPM tech anthem & final verdict resolution)
  const getMusic3Volume = () => {
    // Crossfade in from Part 2
    if (frame < 10200) {
      return interpolate(frame, [10080, 10200], [0, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Outro smooth fade out to silence: frames 14920 to 15039
    if (frame >= 14920) {
      return interpolate(frame, [14920, 15039], [0.15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      {/* ========================================================
          1. SCENE SEQUENCING (7 HIGH-RETENTION CHAPTERS)
         ======================================================== */}
      {/* Chapter 1: The $899 Disruption Hook */}
      <Sequence from={SCENE_OFFSETS.scene1} durationInFrames={SCENE_1_FRAMES}>
        <Scene1Hook />
      </Sequence>

      {/* Chapter 2: The Screen & Build Quality */}
      <Sequence from={SCENE_OFFSETS.scene2} durationInFrames={SCENE_2_FRAMES}>
        <Scene2ScreenBuild />
      </Sequence>

      {/* Chapter 3: All-Day Battery & Silent Speed */}
      <Sequence from={SCENE_OFFSETS.scene3} durationInFrames={SCENE_3_FRAMES}>
        <Scene3BatterySpeed />
      </Sequence>

      {/* Chapter 4: The Android Superpower & Continuity */}
      <Sequence from={SCENE_OFFSETS.scene4} durationInFrames={SCENE_4_FRAMES}>
        <Scene4AndroidContinuity />
      </Sequence>

      {/* Chapter 5: Local AI That Actually Helps */}
      <Sequence from={SCENE_OFFSETS.scene5} durationInFrames={SCENE_5_FRAMES}>
        <Scene5LocalAI />
      </Sequence>

      {/* Chapter 6: The Real Limitations & Creative Wall */}
      <Sequence from={SCENE_OFFSETS.scene6} durationInFrames={SCENE_6_FRAMES}>
        <Scene6Limitations />
      </Sequence>

      {/* Chapter 7: The Final Verdict: Dollar-for-Dollar */}
      <Sequence from={SCENE_OFFSETS.scene7} durationInFrames={SCENE_7_FRAMES}>
        <Scene7Verdict />
      </Sequence>

      {/* ========================================================
          2. MASTER 3-PART ENERGETIC TECH REVIEW SOUNDTRACK BED
         ======================================================== */}
      {/* Soundtrack Part 1 (120 BPM): Frames 0 to 5200 */}
      <Sequence from={0} durationInFrames={5200}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_1.mp3')}
          volume={getMusic1Volume}
        />
      </Sequence>

      {/* Soundtrack Part 2 (122 BPM): Frames 5080 to 10200 */}
      <Sequence from={5080} durationInFrames={5120}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_2.mp3')}
          volume={getMusic2Volume}
        />
      </Sequence>

      {/* Soundtrack Part 3 (124 BPM): Frames 10080 to 15039 */}
      <Sequence from={10080} durationInFrames={4959}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_3.mp3')}
          volume={getMusic3Volume}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
