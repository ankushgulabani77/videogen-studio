import React from 'react';
import { OffthreadVideo, Sequence, staticFile, Audio } from 'remotion';
import { Dave2DMinimalSpecTable, CleanroomMonopolyLoopHUD } from '../components';

export interface Act5IndustryVerdictProps {
  durationInFrames: number;
}

export const Act5IndustryVerdict: React.FC<Act5IndustryVerdictProps> = ({
  durationInFrames = 2335,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#020617',
        overflow: 'hidden',
      }}
    >
      {/* NARRATION AUDIO */}
      <Audio
        src={staticFile('nvidia_semiconductor/assets/audio/vo_act5_benchmark_verdict.mp3')}
        volume={1.0}
      />

      {/* =========================================================================
          B-ROLL CUT TIMELINE (FAST-DECODE OFFTHREAD VIDEO)
         ========================================================================= */}

      {/* Cut 1 (0 to 350 / 11.67s): Digital Twin Fab Overview */}
      <Sequence from={0} durationInFrames={350}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_39_nvidia_fab_digital_twin_overview.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2 (350 to 750 / 13.33s): Applied Materials Cleanroom Hardware Pan */}
      <Sequence from={350} durationInFrames={400}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_41_nvidia_applied_materials_cleanroom_pan.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3 (750 to 1100 / 11.67s): Robotic Arm Wafer Gripper */}
      <Sequence from={750} durationInFrames={350}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_42_nvidia_robot_arm_wafer_gripper.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4 (1100 to 1450 / 11.67s): Cleanroom Full Suite Engineers */}
      <Sequence from={1100} durationInFrames={350}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_43_nvidia_cleanroom_full_suite_engineers.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5 (1450 to 1800 / 11.67s): Industrial Ecosystem Partner Architecture */}
      <Sequence from={1450} durationInFrames={350}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_18_pegatron_robotic_arm_cleanroom.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6 (1800 to 2180 / 12.67s): ASML EXE:5000 Monolith Interior Optics Cutaway */}
      <Sequence from={1800} durationInFrames={380}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_44_asml_exe5000_monolith_cutaway.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 7 (2180 to 2335 / 5.17s): ASML Molten Tin Droplet EUV Laser Plasma */}
      <Sequence from={2180} durationInFrames={155}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_45_asml_molten_tin_droplet_plasma.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS HUD OVERLAYS
         ========================================================================= */}

      {/* Dave2D Minimal Value Comparison Spec Table (frames 360 to 495 / 135 frames) */}
      <Sequence from={360} durationInFrames={135}>
        <Dave2DMinimalSpecTable durationInFrames={135} />
      </Sequence>

      {/* Explainer: The Silicon Ouroboros Closed Loop (frames 1480 to 1600 / 120 frames) */}
      <Sequence from={1480} durationInFrames={120}>
        <CleanroomMonopolyLoopHUD durationInFrames={120} />
      </Sequence>
    </div>
  );
};
