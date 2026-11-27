import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  staticFile,
  interpolate,
  useCurrentFrame,
} from 'remotion';

import { Scene1Hook, SCENE_1_DURATION } from './scenes/Scene1Hook';
import { Scene2TireParadoxAndSuction, SCENE_2_DURATION } from './scenes/Scene2TireParadoxAndSuction';
import { Scene3RocketThrustAndMachDiamonds, SCENE_3_DURATION } from './scenes/Scene3RocketThrustAndMachDiamonds';
import { Scene4AerospaceChassisAndAvionics, SCENE_4_DURATION } from './scenes/Scene4AerospaceChassisAndAvionics';
import { Scene5PriceDisruptionAndVerdict, SCENE_5_DURATION } from './scenes/Scene5PriceDisruptionAndVerdict';

export const SCENE_DURATIONS = {
  scene1: SCENE_1_DURATION, // 2100 frames (70.0s)
  scene2: SCENE_2_DURATION, // 3436 frames (114.5s)
  scene3: SCENE_3_DURATION, // 3486 frames (116.2s)
  scene4: SCENE_4_DURATION, // 2800 frames (93.3s)
  scene5: SCENE_5_DURATION, // 4440 frames (148.0s)
};

export const TOTAL_DOCUMENTARY_FRAMES =
  SCENE_DURATIONS.scene1 +
  SCENE_DURATIONS.scene2 +
  SCENE_DURATIONS.scene3 +
  SCENE_DURATIONS.scene4 +
  SCENE_DURATIONS.scene5; // 16,262 frames (9 minutes 2 seconds @ 30fps)

// Scene Start Offsets
const scene1Start = 0;
const scene2Start = scene1Start + SCENE_DURATIONS.scene1; // 2100
const scene3Start = scene2Start + SCENE_DURATIONS.scene2; // 5536
const scene4Start = scene3Start + SCENE_DURATIONS.scene3; // 9022
const scene5Start = scene4Start + SCENE_DURATIONS.scene4; // 11822

export const TeslaRoadsterDocumentary: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic soundtrack volume calculation with soundbite ducking (Rule 11)
  // 5 Unmuted primary keynote soundbite regions in master timeline:
  // Soundbite 1: 120 to 915 (Elon Peter Thiel launch hook)
  // Soundbite 2: 2100 + 1350 = 3450 to 4276 (Lead engineer fan suction)
  // Soundbite 3: 5536 + 2270 = 7806 to 9022 (Elon 0.81s record announcement)
  // Soundbite 4: 9022 + 1780 = 10802 to 11822 (Franz & engineer steer-by-wire & diffuser)
  // Soundbite 5: 11822 + 1400 = 13222 to 14722 (Elon Mach 0.5 & 2028 target)
  const isSoundbite1 = frame >= 120 && frame <= 915;
  const isSoundbite2 = frame >= 3450 && frame <= 4276;
  const isSoundbite3 = frame >= 7806 && frame <= 9022;
  const isSoundbite4 = frame >= 10802 && frame <= 11822;
  const isSoundbite5 = frame >= 13222 && frame <= 14722;

  const isAnySoundbite =
    isSoundbite1 || isSoundbite2 || isSoundbite3 || isSoundbite4 || isSoundbite5;
  const baseMusicVol = isAnySoundbite ? 0.05 : 0.12;

  // Crossfade boundaries
  const music1Duration = scene3Start + 60; // 5596 frames
  const music2Start = scene3Start - 60; // 5476 frames
  const music2Duration = scene5Start - music2Start + 60; // 6406 frames
  const music3Start = scene5Start - 60; // 11762 frames
  const music3Duration = TOTAL_DOCUMENTARY_FRAMES - music3Start; // 4750 frames

  // Track 1 Volume Envelope
  const track1Vol = interpolate(
    frame,
    [0, 60, scene3Start - 60, scene3Start],
    [0, baseMusicVol, baseMusicVol, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Track 2 Volume Envelope
  const track2Vol = interpolate(
    frame,
    [music2Start, music2Start + 60, scene5Start - 60, scene5Start],
    [0, baseMusicVol, baseMusicVol, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Track 3 Volume Envelope
  const track3Vol = interpolate(
    frame,
    [music3Start, music3Start + 60, TOTAL_DOCUMENTARY_FRAMES - 60, TOTAL_DOCUMENTARY_FRAMES],
    [0, baseMusicVol, baseMusicVol, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#090A0C' }}>
      {/* ========================================================
          BACKGROUND SOUNDTRACK (DYNAMIC 3-TRACK CROSSFADE)
         ======================================================== */}
      {/* Track 1: Acts 1 & 2 */}
      <Sequence from={0} durationInFrames={music1Duration}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/music_part_1.mp3')}
          volume={track1Vol}
        />
      </Sequence>

      {/* Track 2: Acts 3 & 4 */}
      <Sequence from={music2Start} durationInFrames={music2Duration}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/music_part_2.mp3')}
          volume={track2Vol}
        />
      </Sequence>

      {/* Track 3: Act 5 & Outro */}
      <Sequence from={music3Start} durationInFrames={music3Duration}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/music_part_3.mp3')}
          volume={track3Vol}
        />
      </Sequence>

      {/* ========================================================
          SCENE SEQUENCES
         ======================================================== */}
      {/* 1. The Launch Hook & 0.81s Record */}
      <Sequence from={scene1Start} durationInFrames={SCENE_DURATIONS.scene1}>
        <Scene1Hook />
      </Sequence>

      {/* 2. The Tire Friction Paradox & 2G Fan Suction */}
      <Sequence from={scene2Start} durationInFrames={SCENE_DURATIONS.scene2}>
        <Scene2TireParadoxAndSuction />
      </Sequence>

      {/* 3. 80 kN SpaceX Rocket Thrust & Mach Diamonds */}
      <Sequence from={scene3Start} durationInFrames={SCENE_DURATIONS.scene3}>
        <Scene3RocketThrustAndMachDiamonds />
      </Sequence>

      {/* 4. SR-71 Aerodynamics & Steer-by-Wire Avionics (With Franz von Holzhausen Soundbite) */}
      <Sequence from={scene4Start} durationInFrames={SCENE_DURATIONS.scene4}>
        <Scene4AerospaceChassisAndAvionics />
      </Sequence>

      {/* 5. Pricing Disruption, Supercar Benchmark & 2028 Reality Check (With Elon Mach 0.5 Soundbite) */}
      <Sequence from={scene5Start} durationInFrames={SCENE_DURATIONS.scene5}>
        <Scene5PriceDisruptionAndVerdict />
      </Sequence>
    </AbsoluteFill>
  );
};
