import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile, interpolate } from 'remotion';
import {
  EngineerBadge,
  Dave2DSpecTable,
  DeepMindSparkLogo,
  TelemetryCoverHUD,
} from '../components';

export interface Scene02Props {
  challengeDurationFrames?: number; // 420 frames (14.0s)
  voPart1DurationFrames?: number;   // 1924 frames (64.128s)
  fourStepsDurationFrames?: number; // 1275 frames (42.50s)
  wahooDurationFrames?: number;     // 345 frames (11.50s)
  voPart2DurationFrames?: number;   // 1611 frames (53.712s)
}

/**
 * Scene 02: The Robot That Learned Physics From Video
 * Total Duration: 420 + 1924 + 1275 + 345 + 1611 = 5,575 frames (185.83s @ 30fps)
 * 
 * CO-EXPLANATION ARCHITECTURE:
 * 1. 0 - 420 (14.0s): UNMUTED ROBOTICS RESEARCHER CHALLENGE
 *    - OffthreadVideo: unmuted/unmuted_act2_robot_challenge.mp4 (startFrom: 0)
 *    - Audio: unmuted_act2_robot_challenge.wav
 * 2. 420 - 2344 (64.13s): VO Part 1 (The digital prison of text models & MuJoCo simulation)
 *    - Pure Screencasts / Robot: Video tracking, MuJoCo twin, joint kinematics (ZERO FACES)
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 * 3. 2344 - 3619 (42.50s): UNMUTED ROBOT 4-STEP PIPELINE
 *    - OffthreadVideo: unmuted/unmuted_act2_robot_four_steps.mp4 (startFrom: 0)
 *    - Audio: unmuted_act2_robot_four_steps.wav
 *    - Dave2DSpecTable: 4-Step Embodied Reasoning Pipeline
 * 4. 3619 - 3964 (11.50s): UNMUTED RESEARCHER WAHOO CELEBRATION
 *    - OffthreadVideo: unmuted/unmuted_act2_researcher_wahoo.mp4 (startFrom: 0)
 *    - Audio: unmuted_act2_researcher_wahoo.wav
 * 5. 3964 - 5575 (53.71s): VO Part 2 (ERQA 87% World Record & physical AI future)
 *    - Pure Screencasts / Robot: Stance widening, 7 consecutive hits, workshop kinematics (ZERO FACES)
 *    - Dave2DSpecTable: ERQA 87% World Record benchmark
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 */
export const Scene02_CornholeRobotSpatial: React.FC<Scene02Props> = ({
  challengeDurationFrames = 420,
  voPart1DurationFrames = 1924,
  fourStepsDurationFrames = 1275,
  wahooDurationFrames = 345,
  voPart2DurationFrames = 1611,
}) => {
  const challengeStart = 0;
  const vo1Start = challengeStart + challengeDurationFrames; // 420
  const fourStepsStart = vo1Start + voPart1DurationFrames; // 2344
  const wahooStart = fourStepsStart + fourStepsDurationFrames; // 3620
  const vo2Start = wahooStart + wahooDurationFrames; // 3967
  const totalDuration = vo2Start + voPart2DurationFrames; // 5578

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#060B14',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* =========================================================================
          AUDIO LAYER: UNMUTED SOUNDBITES + DEDICATED VOICEOVER
          ========================================================================= */}
      {/* 1. Unmuted Robot Challenge Soundbite (Frames 0 - 420) */}
      <Sequence from={0} durationInFrames={challengeDurationFrames} name="Robot Challenge Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act2_robot_challenge.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, challengeDurationFrames - 4, challengeDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Part 1: Robot Digital Prison (Frames 420 - 2344) */}
      <Sequence from={vo1Start} durationInFrames={voPart1DurationFrames} name="VO Part 1: Digital Prison">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act2_part1_robot_digital_prison.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. Unmuted Robot 4-Step Pipeline Audio (Frames 2344 - 3620) */}
      <Sequence from={fourStepsStart} durationInFrames={fourStepsDurationFrames} name="Robot 4 Steps Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act2_robot_four_steps.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, fourStepsDurationFrames - 4, fourStepsDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 4. Unmuted Researcher Celebration Soundbite (Frames 3620 - 3967) */}
      <Sequence from={wahooStart} durationInFrames={wahooDurationFrames} name="Researcher Wahoo Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act2_researcher_wahoo.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, wahooDurationFrames - 4, wahooDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 5. VO Part 2: ERQA 87% & Future of Physical AI (Frames 3967 - 5578) */}
      <Sequence from={vo2Start} durationInFrames={voPart2DurationFrames} name="VO Part 2: ERQA Review">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act2_part2_robot_erqa_review.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT AUDIO COLLISION)
          ZERO TALKING HEADS UNDER VOICEOVER: Pure Screencasts, MuJoCo Sim & Robots
          ALL SUBTITLES BLANKETED BY TelemetryCoverHUD (bottom: 35px)
          ========================================================================= */}

      {/* Cut 1: UNMUTED ROBOT CHALLENGE (0 - 420 / dur: 420 / real: 420) */}
      <Sequence from={0} durationInFrames={challengeDurationFrames} name="Cut 1: Robotics Researcher Challenge">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act2_robot_challenge.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EngineerBadge
          name="DeepMind Robotics Research"
          title="Embodied AI Team"
          team="REAL-TO-SIM SPATIAL"
          logoType="deepmind"
          startFrame={15}
          durationInFrames={180}
        />
      </Sequence>

      {/* --- VO PART 1: DIGITAL PRISON & MUJOCO PHYSICS (PURE SCREENS / ROBOT) --- */}
      {/* Cut 2: Human Throwing Video Clip (420 - 1050 / dur: 630 / real: 3100) */}
      <Sequence from={vo1Start} durationInFrames={630} name="Cut 2: Human Throwing Video Analysis">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
          startFrom={300}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="HUMAN JOINT KINEMATICS"
          title="Real-Time Video Motion Capture"
          metrics={['VIDEO EMBODIED REASONING', 'ZERO MANUAL TRAJECTORIES', '60 FPS TRACKING']}
          logoType="deepmind"
          durationInFrames={630}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 3: MuJoCo Simulator Digital Twin (1050 - 1700 / dur: 650 / real: 3100) */}
      <Sequence from={vo1Start + 630} durationInFrames={650} name="Cut 3: MuJoCo Physics Twin">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
          startFrom={900}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="MUJOCO SIMULATION TWIN"
          title="In-Context Physical Dynamic Modeling"
          metrics={['COLLISION DETECTION', 'HIP CLEARANCE SIM', 'PARAMETRIC TORQUE']}
          logoType="deepmind"
          durationInFrames={650}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 4: Robot Joint Kinematics Mapping (1700 - 2344 / dur: 644 / real: 3100) */}
      <Sequence from={vo1Start + 1280} durationInFrames={voPart1DurationFrames - 1280} name="Cut 4: Kinematics Mapping">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
          startFrom={1350}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ROBOT JOINT ADAPTATION"
          title="Real-to-Sim Motor Transfer"
          metrics={['SHOULDER & ELBOW ACTUATION', 'RELEASE VELOCITY', '1.2MM PRECISION']}
          logoType="deepmind"
          durationInFrames={voPart1DurationFrames - 1280}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 5: UNMUTED ROBOT 4-STEP PIPELINE (2344 - 3620 / dur: 1276 / real: 1276) */}
      <Sequence from={fourStepsStart} durationInFrames={fourStepsDurationFrames} name="Cut 5: Robot 4 Steps Unmuted">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act2_robot_four_steps.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6: UNMUTED RESEARCHER WAHOO CELEBRATION (3620 - 3967 / dur: 347 / real: 347) */}
      <Sequence from={wahooStart} durationInFrames={wahooDurationFrames} name="Cut 6: Unmuted Celebration">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act2_researcher_wahoo.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* --- VO PART 2: ERQA 87% WORLD RECORD & PHYSICAL AI FUTURE --- */}
      {/* Cut 7: Real-to-Sim Stance Adjustment (3967 - 4500 / dur: 533 / real: 3100) */}
      <Sequence from={vo2Start} durationInFrames={533} name="Cut 7: Stance Auto-Adjustment">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
          startFrom={1650}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="STANCE AUTO-ADJUSTMENT"
          title="Autonomous Collision Self-Correction"
          metrics={['WIDENED FOOT BASE', 'TORQUE RE-CALIBRATION', 'ZERO DRIFT']}
          logoType="deepmind"
          durationInFrames={533}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 8: 7 Consecutive Sink Shots Telemetry (4500 - 5050 / dur: 550 / real: 3100) */}
      <Sequence from={vo2Start + 533} durationInFrames={550} name="Cut 8: 7 Consecutive Hits">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
          startFrom={1950}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="REAL-WORLD HARDWARE TEST"
          title="7 Consecutive Cornhole Sink Shots"
          metrics={['100% REPEATABILITY', 'ZERO RETRIES', 'EMBODIED CAUSALITY']}
          logoType="deepmind"
          durationInFrames={550}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 9: Humanoid Robot Calibration & Final Pitch (5050 - 5578 / dur: 528 / real: 3100) */}
      <Sequence from={vo2Start + 1083} durationInFrames={voPart2DurationFrames - 1083} name="Cut 9: Robot Calibration & Final Pitch">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
          startFrom={2100}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="EMBODIED SPATIAL SIMULATION"
          title="Real-Time Trajectory Physics Feed"
          metrics={['MUJOCO DIGITAL TWIN', 'STEREO DEPTH TELEMETRY', '87.4% ERQA ACCURACY']}
          logoType="deepmind"
          durationInFrames={voPart2DurationFrames - 1083}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* =========================================================================
          TELEMETRY OVERLAYS & DAVE2D HUD SPEC CARDS (<20% SCREEN OCCUPANCY)
          ========================================================================= */}

      {/* 1. 4-Step Spatial Architecture HUD Card (Frames 2500 to 2640) */}
      <Sequence from={2500} durationInFrames={140} name="4-Step Spatial Card">
        <Dave2DSpecTable
          title="EMBODIED REASONING PIPELINE"
          category="ZERO-TRAJECTORY MOTOR LEARNING"
          rows={[
            {
              label: '1. Human Joint Kinematics',
              value: 'MAPPED',
              subvalue: 'Shoulder, elbow, wrist release transferred to metal joints',
              isHighlight: true,
            },
            {
              label: '2. Dual-Eye 3D Triangulation',
              value: '1.2mm TOLERANCE',
              subvalue: 'Real-time depth coordinate mapping of board hole',
              isHighlight: true,
            },
            {
              label: '3. MuJoCo Physics Digital Twin',
              value: 'IN-CONTEXT SIM',
              subvalue: 'Discovered hip collision; widened stance automatically',
              isHighlight: true,
            },
            {
              label: '4. Physical Hardware Execution',
              value: '7 CONSECUTIVE HITS',
              subvalue: 'Sank 7 cornhole bags in a row on physical robot',
              isHighlight: true,
            },
          ]}
        />
      </Sequence>

      {/* 2. Dave2D Spec Table: ERQA Benchmark World Record (Frames 4100 to 4240) */}
      <Sequence from={4100} durationInFrames={140} name="ERQA Benchmark Card">
        <Dave2DSpecTable
          title="EMBODIED QUESTION & REASONING (ERQA)"
          category="PHYSICAL REASONING FRONTIER BENCHMARK"
          isComparison={true}
          columnAHeader="GEMINI 4 ARGON"
          columnBHeader="PREVIOUS FRONTIER"
          rows={[
            {
              label: 'Spatial Reasoning Accuracy',
              value: '87.0% (WORLD RECORD)',
              competitorValue: '62.4%',
              subvalue: 'Zero-shot physical causality and spatial reasoning',
              isHighlight: true,
            },
            {
              label: 'Collision Self-Correction',
              value: 'AUTONOMOUS',
              competitorValue: 'FAILED / STUCK',
              subvalue: 'Detected backswing hip brush and adapted stance in simulation',
              isHighlight: true,
            },
            {
              label: 'Training Paradigm',
              value: 'SINGLE VIDEO CLIP',
              competitorValue: 'WEEKS OF INVERSE KINEMATICS',
              subvalue: 'Zero hard-coded trajectories; learned directly from video',
              isHighlight: true,
            },
            {
              label: 'Real-World Transfer Rate',
              value: '100% SUCCESS',
              competitorValue: 'HIGH REALITY GAP',
              subvalue: 'Simulation trajectories mapped seamlessly to physical hardware',
            },
          ]}
        />
      </Sequence>
    </div>
  );
};
