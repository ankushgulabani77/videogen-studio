import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';

// Import Modular Scenes
import { Scene0_The168HourMachine, SCENE_0_DURATION } from './scenes/Scene0_The168HourMachine';
import { Scene1_IndustrialBottleneck, SCENE_1_DURATION } from './scenes/Scene1_IndustrialBottleneck';
import { Scene2_GeneralistBrain, SCENE_2_DURATION } from './scenes/Scene2_GeneralistBrain';
import { Scene3_WholeBodyTorque, SCENE_3_DURATION } from './scenes/Scene3_WholeBodyTorque';
import { Scene4_DexterityLeap, SCENE_4_DURATION } from './scenes/Scene4_DexterityLeap';
import { Scene5_AutonomousSwarm, SCENE_5_DURATION } from './scenes/Scene5_AutonomousSwarm';
import { Scene6_TitanWar, SCENE_6_DURATION } from './scenes/Scene6_TitanWar';
import { Scene7_PhysicalVerdict, SCENE_7_DURATION } from './scenes/Scene7_PhysicalVerdict';


// Cumulative Frame Offsets
export const S0_START = 0;
export const S1_START = S0_START + SCENE_0_DURATION; // 3669 (2m 02.3s)
export const S2_START = S1_START + SCENE_1_DURATION; // 6609 (3m 40.3s)
export const S3_START = S2_START + SCENE_2_DURATION; // 9192 (5m 06.4s)
export const S4_START = S3_START + SCENE_3_DURATION; // 11443 (6m 21.4s)
export const S5_START = S4_START + SCENE_4_DURATION; // 13672 (7m 35.7s)
export const S6_START = S5_START + SCENE_5_DURATION; // 16131 (8m 57.7s)
export const S7_START = S6_START + SCENE_6_DURATION; // 18539 (10m 18.0s)

export const TOTAL_ROBOTICS_WAR_FRAMES = S7_START + SCENE_7_DURATION; // 20291 (11m 16.4s)

export const RoboticsWarVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          ACT 0: THE 168-HOUR MACHINE (0 -> 3644f | 121.5s)
          Gemini Hook (15s unmute) -> Title Slam -> 40h human vs 168h machine -> Demis Climax
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S0_START} durationInFrames={SCENE_0_DURATION} name="Act 0: The 168-Hour Machine">
        <Scene0_The168HourMachine />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 1: THE INDUSTRIAL BOTTLENECK (3644 -> 6485f | 94.7s)
          Moravec's Paradox -> Blind caged arms -> Teleoperation reality
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S1_START} durationInFrames={SCENE_1_DURATION} name="Act 1: The Industrial Bottleneck">
        <Scene1_IndustrialBottleneck />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 2: THE GENERALIST BRAIN (6485 -> 8780f | 76.5s)
          Gemini Robotics 2 -> ER 2 reasoning -> Unmuted Apollo Calendar Speech
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S2_START} durationInFrames={SCENE_2_DURATION} name="Act 2: The Generalist Brain">
        <Scene2_GeneralistBrain />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 3: WHOLE-BODY TORQUE & DYNAMIC EQUILIBRIUM (8780 -> 11031f | 75.0s)
          Deep squat -> Dynamic mass balancing -> Reactive failure recovery
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S3_START} durationInFrames={SCENE_3_DURATION} name="Act 3: Whole-Body Torque">
        <Scene3_WholeBodyTorque />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 4: THE 22-DoF MICRO-PRECISION LEAP (11031 -> 13260f | 74.3s)
          Unmuted Lead Scientist -> Spherical bulb -> Non-rigid trash bag knot
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S4_START} durationInFrames={SCENE_4_DURATION} name="Act 4: 22-DoF Micro-Precision">
        <Scene4_DexterityLeap />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 5: THE AUTONOMOUS FACTORY SWARM (13260 -> 15719f | 82.0s)
          Unmuted Apollo & Duo Dialogue -> Lights-Out multi-agent manufacturing
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S5_START} durationInFrames={SCENE_5_DURATION} name="Act 5: The Autonomous Swarm">
        <Scene5_AutonomousSwarm />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 6: THE TITAN WAR: TESLA VS GOOGLE (15719 -> 18127f | 80.3s)
          Unmuted Elon Musk $25T -> Apple closed model vs Android open ecosystem
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S6_START} durationInFrames={SCENE_6_DURATION} name="Act 6: The Titan War">
        <Scene6_TitanWar />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 7: THE PHYSICAL ECONOMY VERDICT (18127 -> 19879f | 58.4s)
          From Code to Steel -> The Age of Physical AI -> Dreams Untold Outro
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S7_START} durationInFrames={SCENE_7_DURATION} name="Act 7: Physical Economy Verdict">
        <Scene7_PhysicalVerdict />
      </Sequence>
    </AbsoluteFill>
  );
};
