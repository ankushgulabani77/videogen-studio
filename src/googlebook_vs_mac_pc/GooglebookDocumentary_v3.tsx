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
  Scene1Hook_v3,
  SCENE_1_FRAMES,
} from './scenes_v3/Scene1Hook_v3';
import {
  Scene2ScreenBuild_v3,
  SCENE_2_FRAMES,
} from './scenes_v3/Scene2ScreenBuild_v3';
import {
  Scene3BatterySpeed_v3,
  SCENE_3_FRAMES,
} from './scenes_v3/Scene3BatterySpeed_v3';
import {
  Scene4AndroidContinuity_v3,
  SCENE_4_FRAMES,
} from './scenes_v3/Scene4AndroidContinuity_v3';
import {
  Scene5LocalAI_v3,
  SCENE_5_FRAMES,
} from './scenes_v3/Scene5LocalAI_v3';
import {
  Scene6Limitations_v3,
  SCENE_6_FRAMES,
} from './scenes_v3/Scene6Limitations_v3';
import {
  Scene7Verdict_v3,
  SCENE_7_FRAMES,
} from './scenes_v3/Scene7Verdict_v3';
import { MasterDocumentaryEndCard } from './components_v3/MasterDocumentaryEndCard';

// Scene frame offsets (Cumulative) for the Reordered Flow:
// 1. Hook (Scene 1)
// 2. Local AI & Android Continuity (Features first! Scene 5 -> Scene 4)
// 3. Screen & Build Quality + Battery & Speed (Body & Engine second: Scene 2 -> Scene 3)
// 4. Limitations (Honest reality check third: Scene 6)
// 5. Head-to-Head MacBook Air Comparison & Final Verdict (Comparison last: Scene 7)
// 6. Master Outro End Card (Scene 8)
export const SCENE_OFFSETS_V3 = {
  scene1: 0,
  scene5: SCENE_1_FRAMES, // 1319
  scene4: SCENE_1_FRAMES + SCENE_5_FRAMES, // 3804
  scene2: SCENE_1_FRAMES + SCENE_5_FRAMES + SCENE_4_FRAMES, // 6363
  scene3: SCENE_1_FRAMES + SCENE_5_FRAMES + SCENE_4_FRAMES + SCENE_2_FRAMES, // 8411
  scene6: SCENE_1_FRAMES + SCENE_5_FRAMES + SCENE_4_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES, // 10624
  scene7: SCENE_1_FRAMES + SCENE_5_FRAMES + SCENE_4_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES + SCENE_6_FRAMES, // 12998
};

export const OUTRO_END_CARD_FRAMES = 150; // 5.0 seconds
export const TOTAL_FEATURE_FRAMES_V3 =
  SCENE_OFFSETS_V3.scene7 + SCENE_7_FRAMES + OUTRO_END_CARD_FRAMES; // 12998 + 2303 + 150 = 15451 frames (~8m 35.03s @ 30fps)

export const GooglebookDocumentary_v3: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic Soundbite Ducking Offsets
  const satyaStart = SCENE_OFFSETS_V3.scene4 + 594;
  const satyaEnd = SCENE_OFFSETS_V3.scene4 + 980;
  const music1End = satyaEnd + 80;
  const music2End = SCENE_OFFSETS_V3.scene6;

  // Soundtrack Volume Calculations: 3-Part Bed with Seamless Crossfading & Soundbite Ducking
  // Music Part 1: Frames 0 to music1End
  const getMusic1Volume = () => {
    // Soundbite ducking 1: Official Google Launch Keynote in Hook (frames 0 to 336)
    if (frame < 336) {
      return 0.05;
    }
    // Swell to full bed when narrator begins (frames 336 to 356)
    if (frame >= 336 && frame < 356) {
      return interpolate(frame, [336, 356], [0.05, 0.14], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Soundbite ducking 2: Satya Nadella official keynote in Scene 4
    if (frame >= satyaStart - 15 && frame < satyaStart) {
      return interpolate(frame, [satyaStart - 15, satyaStart], [0.14, 0.05], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    if (frame >= satyaStart && frame <= satyaEnd) {
      return 0.05;
    }
    if (frame > satyaEnd && frame <= satyaEnd + 15) {
      return interpolate(frame, [satyaEnd, satyaEnd + 15], [0.05, 0.14], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Crossfade out into Part 2
    if (frame >= music1End - 120) {
      return interpolate(frame, [music1End - 120, music1End], [0.14, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.14;
  };

  // Music Part 2: Frames music1End - 120 to music2End
  const getMusic2Volume = () => {
    // Crossfade in from Part 1
    if (frame < music1End) {
      return interpolate(frame, [music1End - 120, music1End], [0, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Crossfade out into Part 3 (aligned with Scene 6 start)
    if (frame >= music2End - 120) {
      return interpolate(frame, [music2End - 120, music2End], [0.15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  // Music Part 3: Frames music2End - 120 to TOTAL_FEATURE_FRAMES_V3
  const getMusic3Volume = () => {
    // Crossfade in from Part 2
    if (frame < music2End) {
      return interpolate(frame, [music2End - 120, music2End], [0, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Outro End Card swell (no narration speaking)
    const outroStart = SCENE_OFFSETS_V3.scene7 + SCENE_7_FRAMES;
    if (frame >= outroStart && frame < outroStart + 114) {
      return interpolate(frame, [outroStart, outroStart + 30], [0.15, 0.22], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Outro smooth fade out to silence (last 36 frames)
    if (frame >= TOTAL_FEATURE_FRAMES_V3 - 36) {
      return interpolate(frame, [TOTAL_FEATURE_FRAMES_V3 - 36, TOTAL_FEATURE_FRAMES_V3], [0.22, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      {/* ========================================================
          1. SCENE SEQUENCING (7 RAPID-CUT ANTI-FREEZE CHAPTERS)
             Reordered Narrative Flow:
             1. Hook (Scene 1)
             2. Local AI (Scene 5)
             3. Android Continuity (Scene 4)
             4. Screen & Build Quality (Scene 2)
             5. Battery & Speed (Scene 3)
             6. Limitations (Scene 6)
             7. Final Verdict & Mac Faceoff (Scene 7)
         ======================================================== */}
      {/* Chapter 1: The $899 Disruption Hook (13 rapid cuts) */}
      <Sequence from={SCENE_OFFSETS_V3.scene1} durationInFrames={SCENE_1_FRAMES}>
        <Scene1Hook_v3 />
      </Sequence>

      {/* Chapter 2: Local AI That Actually Helps (22 rapid cuts) */}
      <Sequence from={SCENE_OFFSETS_V3.scene5} durationInFrames={SCENE_5_FRAMES}>
        <Scene5LocalAI_v3 />
      </Sequence>

      {/* Chapter 3: The Android Superpower & Continuity (18 rapid cuts) */}
      <Sequence from={SCENE_OFFSETS_V3.scene4} durationInFrames={SCENE_4_FRAMES}>
        <Scene4AndroidContinuity_v3 />
      </Sequence>

      {/* Chapter 4: The Screen & Build Quality (18 rapid cuts) */}
      <Sequence from={SCENE_OFFSETS_V3.scene2} durationInFrames={SCENE_2_FRAMES}>
        <Scene2ScreenBuild_v3 />
      </Sequence>

      {/* Chapter 5: All-Day Battery & Silent Speed (20 rapid cuts) */}
      <Sequence from={SCENE_OFFSETS_V3.scene3} durationInFrames={SCENE_3_FRAMES}>
        <Scene3BatterySpeed_v3 />
      </Sequence>

      {/* Chapter 6: The Real Limitations & Creative Wall (20 rapid cuts) */}
      <Sequence from={SCENE_OFFSETS_V3.scene6} durationInFrames={SCENE_6_FRAMES}>
        <Scene6Limitations_v3 />
      </Sequence>

      {/* Chapter 7: The Final Verdict: Dollar-for-Dollar (13 rapid cuts) */}
      <Sequence from={SCENE_OFFSETS_V3.scene7} durationInFrames={SCENE_7_FRAMES}>
        <Scene7Verdict_v3 />
      </Sequence>

      {/* Chapter 8: Master Documentary Outro End Card (150 frames / 5.0s) */}
      <Sequence
        from={SCENE_OFFSETS_V3.scene7 + SCENE_7_FRAMES}
        durationInFrames={OUTRO_END_CARD_FRAMES}
      >
        <MasterDocumentaryEndCard durationInFrames={OUTRO_END_CARD_FRAMES} />
      </Sequence>

      {/* ========================================================
          2. MASTER 3-PART ENERGETIC TECH REVIEW SOUNDTRACK BED
         ======================================================== */}
      {/* Soundtrack Part 1 (120 BPM): Frames 0 to music1End */}
      <Sequence from={0} durationInFrames={music1End}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_1.mp3')}
          volume={getMusic1Volume}
        />
      </Sequence>

      {/* Soundtrack Part 2 (122 BPM): Frames (music1End - 120) to music2End */}
      <Sequence from={music1End - 120} durationInFrames={music2End - (music1End - 120)}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_2.mp3')}
          volume={getMusic2Volume}
          loop
        />
      </Sequence>

      {/* Soundtrack Part 3 (124 BPM): Frames (music2End - 120) to TOTAL_FEATURE_FRAMES_V3 */}
      <Sequence from={music2End - 120} durationInFrames={TOTAL_FEATURE_FRAMES_V3 - (music2End - 120)}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_3.mp3')}
          volume={getMusic3Volume}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
