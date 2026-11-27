import React from 'react';
import { Sequence } from 'remotion';
import {
  Scene0_TheDeathOfTheApp,
  SCENE_0_DURATION,
} from './scenes/Scene0_TheDeathOfTheApp';
import {
  Scene1_PrisonOfTheScreen,
  SCENE_1_DURATION,
} from './scenes/Scene1_PrisonOfTheScreen';
import {
  Scene2_MeetTheDots,
  SCENE_2_DURATION,
} from './scenes/Scene2_MeetTheDots';
import {
  Scene3_The4000AppMesh,
  SCENE_3_DURATION,
} from './scenes/Scene3_The4000AppMesh';
import {
  Scene4_The80MsReflex,
  SCENE_4_DURATION,
} from './scenes/Scene4_The80MsReflex';
import {
  Scene5_SpeedOfThought,
  SCENE_5_DURATION,
} from './scenes/Scene5_SpeedOfThought';
import {
  Scene6_BeyondTheScreen,
  SCENE_6_DURATION,
} from './scenes/Scene6_BeyondTheScreen';
import {
  Scene7_AutonomousVerdict,
  SCENE_7_DURATION,
} from './scenes/Scene7_AutonomousVerdict';

export const OPENAI_DOTS_TOTAL_FRAMES =
  SCENE_0_DURATION +
  SCENE_1_DURATION +
  SCENE_2_DURATION +
  SCENE_3_DURATION +
  SCENE_4_DURATION +
  SCENE_5_DURATION +
  SCENE_6_DURATION +
  SCENE_7_DURATION; // 17,008 frames (9m 26.93s @ 30fps)

export const OpenAiDotsVideo: React.FC = () => {
  // Compute cumulative frame offsets
  const scene0Start = 0;
  const scene1Start = scene0Start + SCENE_0_DURATION;
  const scene2Start = scene1Start + SCENE_1_DURATION;
  const scene3Start = scene2Start + SCENE_2_DURATION;
  const scene4Start = scene3Start + SCENE_3_DURATION;
  const scene5Start = scene4Start + SCENE_4_DURATION;
  const scene6Start = scene5Start + SCENE_5_DURATION;
  const scene7Start = scene6Start + SCENE_6_DURATION;

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#060C1A',
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* SCENE 0: Act 0 - The Death of Software (Cold Open & Keynote Declaration) */}
      <Sequence from={scene0Start} durationInFrames={SCENE_0_DURATION}>
        <Scene0_TheDeathOfTheApp />
      </Sequence>

      {/* SCENE 1: Act 1 - The 25-Year Prison of the Screen (Human Router Paradox) */}
      <Sequence from={scene1Start} durationInFrames={SCENE_1_DURATION}>
        <Scene1_PrisonOfTheScreen />
      </Sequence>

      {/* SCENE 2: Act 2 - Meet The Dots (Persistent Agents & Unmuted Live Phone Call Demo) */}
      <Sequence from={scene2Start} durationInFrames={SCENE_2_DURATION}>
        <Scene2_MeetTheDots />
      </Sequence>

      {/* SCENE 3: Act 3 - The 4,000-App Mesh & ChatGPT Space (Multiplayer Canvas) */}
      <Sequence from={scene3Start} durationInFrames={SCENE_3_DURATION}>
        <Scene3_The4000AppMesh />
      </Sequence>

      {/* SCENE 4: Act 4 - The 80ms Reflex: Decisions API & Luna (Unmuted Speed Demo) */}
      <Sequence from={scene4Start} durationInFrames={SCENE_4_DURATION}>
        <Scene4_The80MsReflex />
      </Sequence>

      {/* SCENE 5: Act 5 - The Engine: GPT-6.1 Sol & UltraFast Rocket Benchmark */}
      <Sequence from={scene5Start} durationInFrames={SCENE_5_DURATION}>
        <Scene5_SpeedOfThought />
      </Sequence>

      {/* SCENE 6: Act 6 - Beyond the Screen: Codex 3D Worlds & Lavender Robotics Demo */}
      <Sequence from={scene6Start} durationInFrames={SCENE_6_DURATION}>
        <Scene6_BeyondTheScreen />
      </Sequence>

      {/* SCENE 7: Act 7 - The Autonomous Verdict & Outro (Marketplace & Keynote Conclusion) */}
      <Sequence from={scene7Start} durationInFrames={SCENE_7_DURATION}>
        <Scene7_AutonomousVerdict />
      </Sequence>
    </div>
  );
};
