import React from 'react';
import { AbsoluteFill, Audio, Sequence, Video, staticFile, useCurrentFrame } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';

export const SCENE_3_DURATION = 2251; // 75.0s

export const Scene3_WholeBodyTorque: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: Calculated Risk BGM + Voiceover
          ───────────────────────────────────────────────────────────── */}
      <Audio src={staticFile('robotics_war/audio/music_calculated_risk.mp3')} volume={0.03} />
      
      <Sequence from={30} durationInFrames={2131}>
        <Audio src={staticFile('robotics_war/audio/vo_act3.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (0 -> 600f / 20s): Boston Dynamics Atlas RL Locomotion
          Dynamic whole-body balance, momentum management and torque control
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/atlas_rl_locomotion_agility.mp4')}
          startFrom={60}
          endAt={660}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="KINETIC EQUILIBRIUM"
          headline="FEET TO FINGERTIPS: 30 JOINTS SYNCHRONIZED UNDER A SINGLE POLICY"
          sourceTag="DYNAMIC REINFORCEMENT LEARNING · TORQUE BENCHMARK"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (600 -> 1200f / 20s): Agility Digit Autonomous Warehouse Logistics
          Bipedal humanoid navigating live logistics center and moving totes
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={600} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/agility_digit_gxo_logistics.mp4')}
          startFrom={300}
          endAt={900}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="TORQUE BALANCING LATENCY"
          headline="MOMENTUM COMPENSATION: DRIVING LEGS BACKWARDS IN <50ms"
          sourceTag="LIVE GXO LOGISTICS WAREHOUSE · AGILITY ROBOTICS"
          delay={30}
          duration={200}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (1200 -> 1800f / 20s): Figure 02 Autonomous Manipulation
          Precision object manipulation, handling payload without dropping
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1200} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/figure02_precision_manipulation.mp4')}
          startFrom={60}
          endAt={660}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="SPATIAL INTELLIGENCE LEAP"
          headline="REACTIVE FAILURE RECOVERY: PROCESSING RAW VIDEO FEED IN REAL TIME"
          sourceTag="CONTINUOUS STREAM INFERENCE · 50 Hz"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (1800 -> 2251f / 15s): Multi-Arm Autonomous Synthesis
          Executing complex cooperative workspace routines
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1800} durationInFrames={451}>
        <Video
          src={staticFile('robotics_war/assets/footage/one_x_neo_official_reveal.mp4')}
          startFrom={60}
          endAt={511}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE INDUSTRIAL DIVIDE"
          headline="THE DIFFERENCE BETWEEN A STAGED DEMO AND A FACTORY-GRADE MACHINE"
          sourceTag="COMMERCIAL WORKPLACE READINESS"
          delay={30}
          duration={200}
          accentColor="#B91C1C"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
