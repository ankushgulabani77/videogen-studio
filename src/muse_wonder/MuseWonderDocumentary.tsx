import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2ActiveMemory } from "./scenes/Scene2ActiveMemory";
import { Scene3ActiveFocus } from "./scenes/Scene3ActiveFocus";
import { Scene4MuseCodeSecurity } from "./scenes/Scene4MuseCodeSecurity";
import { Scene5Verdict } from "./scenes/Scene5Verdict";

// Exact Frame durations for the 5 scenes
export const SCENE_DURATIONS = {
  scene1: 2117, // 0..2117 (Act 1: The Disruption Hook)
  scene2: 4434, // 2117..6551 (Act 2: Active Memory)
  scene3: 3335, // 6551..9886 (Act 3: Active Focus)
  scene4: 4305, // 9886..14191 (Act 4: Muse Code & Security)
  scene5: 4249, // 14191..18440 (Act 5: Benchmarks & Verdict)
};

export const TOTAL_DOCUMENTARY_FRAMES = 18440; // 10m 14.67s @ 30fps

export const MuseWonderDocumentary: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic soundtrack volume interpolation curve
  // Normal VO: 0.14
  // Unmuted keynotes: ducked smoothly to 0.05
  // Outro: 0.20
  const getMusicVolume = (f: number): number => {
    // Unmuted intervals in global timeline:
    // S1: 0 .. 357 (Alexandr Wang Intro)
    // S2: 2117 .. 2351 (Kavya Kopparapu)
    // S2: 5819 .. 6167 (Alex Cornell Background Tasks)
    // S3: 6551 .. 6863 (Quentin Wellens Active Focus)
    // S4: 12241 .. 12721 (Tarek Sheasha Secure VM)
    // S5: 17208 .. 17658 (Alexandr Wang Closing)
    const isUnmuted =
      (f >= 0 && f <= 357) ||
      (f >= 2117 && f <= 2351) ||
      (f >= 5819 && f <= 6167) ||
      (f >= 6551 && f <= 6863) ||
      (f >= 12241 && f <= 12721) ||
      (f >= 17208 && f <= 17658);

    if (isUnmuted) {
      return 0.05; // Ducked under authentic executive speech
    }

    // Outro swell in final seconds
    if (f >= 18100) {
      return interpolate(f, [18100, 18440], [0.14, 0.20], { extrapolateRight: "clamp" });
    }

    return 0.14; // Clean, atmospheric documentary background
  };

  const currentVol = getMusicVolume(frame);

  // Dynamic 3-Part Soundtrack Crossfade Boundaries
  // Track 1: 0 .. 6671 frames (Acts 1 & 2)
  // Track 2: 6551 .. 14311 frames (Acts 3 & 4) (120f crossfade: 6551..6671)
  // Track 3: 14191 .. 18440 frames (Act 5 & Outro) (120f crossfade: 14191..14311)
  const track1End = 6671;
  const track2Start = 6551;
  const track2End = 14311;
  const track3Start = 14191;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      {/* =================================================== */}
      {/* DYNAMIC 3-PART AMBIENT SOUNDTRACK ARCHITECTURE       */}
      {/* =================================================== */}
      {/* Track 1: Atmospheric Superintelligence Intro (Acts 1 & 2) */}
      <Sequence from={0} durationInFrames={track1End} name="Music Part 1">
        <Audio
          src={staticFile("muse_wonder/assets/audio/music_part_1.mp3")}
          volume={(f) => {
            const baseVol = currentVol;
            // Crossfade out in final 120 frames
            if (f >= track1End - 120) {
              return interpolate(f, [track1End - 120, track1End], [baseVol, 0], {
                extrapolateRight: "clamp",
              });
            }
            return baseVol;
          }}
        />
      </Sequence>

      {/* Track 2: Focused Agentic Momentum (Acts 3 & 4) */}
      <Sequence from={track2Start} durationInFrames={track2End - track2Start} name="Music Part 2">
        <Audio
          src={staticFile("muse_wonder/assets/audio/music_part_2.mp3")}
          volume={(f) => {
            const baseVol = currentVol;
            // Crossfade in during first 120 frames
            if (f < 120) {
              return interpolate(f, [0, 120], [0, baseVol], {
                extrapolateLeft: "clamp",
              });
            }
            // Crossfade out in final 120 frames
            if (f >= track2End - track2Start - 120) {
              return interpolate(
                f,
                [track2End - track2Start - 120, track2End - track2Start],
                [baseVol, 0],
                { extrapolateRight: "clamp" }
              );
            }
            return baseVol;
          }}
        />
      </Sequence>

      {/* Track 3: Frontier Climactic Resolution & Outro (Act 5) */}
      <Sequence from={track3Start} durationInFrames={TOTAL_DOCUMENTARY_FRAMES - track3Start} name="Music Part 3">
        <Audio
          src={staticFile("muse_wonder/assets/audio/music_part_3.mp3")}
          volume={(f) => {
            const baseVol = currentVol;
            // Crossfade in during first 120 frames
            if (f < 120) {
              return interpolate(f, [0, 120], [0, baseVol], {
                extrapolateLeft: "clamp",
              });
            }
            return baseVol;
          }}
        />
      </Sequence>

      {/* =================================================== */}
      {/* 5-ACT FORENSIC NARRATIVE TIMELINE (ZERO OVERLAPS)   */}
      {/* =================================================== */}
      {/* Act 1: The Disruption Hook (0..2117f / 70.57s) */}
      <Sequence from={0} durationInFrames={SCENE_DURATIONS.scene1} name="Act 1: The Disruption Hook">
        <Scene1Hook />
      </Sequence>

      {/* Act 2: Killer Breakthrough 1 - Active Memory (2117..6551f / 147.80s) */}
      <Sequence
        from={SCENE_DURATIONS.scene1}
        durationInFrames={SCENE_DURATIONS.scene2}
        name="Act 2: Active Memory"
      >
        <Scene2ActiveMemory />
      </Sequence>

      {/* Act 3: Killer Breakthrough 2 - Active Focus (6551..9886f / 111.17s) */}
      <Sequence
        from={SCENE_DURATIONS.scene1 + SCENE_DURATIONS.scene2}
        durationInFrames={SCENE_DURATIONS.scene3}
        name="Act 3: Active Focus"
      >
        <Scene3ActiveFocus />
      </Sequence>

      {/* Act 4: Killer Breakthrough 3 - 64-Agent Muse Code & Security Sentinel (9886..14191f / 143.50s) */}
      <Sequence
        from={SCENE_DURATIONS.scene1 + SCENE_DURATIONS.scene2 + SCENE_DURATIONS.scene3}
        durationInFrames={SCENE_DURATIONS.scene4}
        name="Act 4: Muse Code & Security Sentinel"
      >
        <Scene4MuseCodeSecurity />
      </Sequence>

      {/* Act 5: Frontier Benchmarks & Buying Verdict (14191..18440f / 141.63s) */}
      <Sequence
        from={
          SCENE_DURATIONS.scene1 +
          SCENE_DURATIONS.scene2 +
          SCENE_DURATIONS.scene3 +
          SCENE_DURATIONS.scene4
        }
        durationInFrames={SCENE_DURATIONS.scene5}
        name="Act 5: Frontier Benchmarks & Buying Verdict"
      >
        <Scene5Verdict />
      </Sequence>
    </AbsoluteFill>
  );
};
