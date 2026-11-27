import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { SceneProps, SAFE_ZONES } from '../types';
import { PhysicalAiPipelineCard, OpenShellKernelSandboxHUD } from '../components';

/**
 * Scene 2: Autonomous Agents & Physical AI (Zero Dead-Air Tight-Sync Master)
 *
 * Total Frames: 5,934 @ 30fps (03:40.33 - 06:58.13)
 * Eliminated 816 frames (27.20s) of dead-air silence.
 *
 * Tight-Sync Sequence Architecture:
 * 1. [03:40.33 - 03:52.80 | frames 0000 - 0374 (0374f)]: NARRATION & B-ROLL: When Intelligence Steps Off the Screen
 *    - OffthreadVideo: broll_15_microduck_walking_stage_broll.mp4 (100% retina clarity)
 *    - Audio: act2_part1.mp3 (exact 374f / 12.46s)
 *    - Chapter 2 Title Badge & Lower-third callout
 *
 * 2. [03:52.80 - 04:30.20 | frames 0374 - 1496 (1122f)]: UNMUTED KEYNOTE: MicroDuck Robot Live on Stage
 *    - OffthreadVideo: 12_jensen_microduck_robot_live_stage.mp4 (exact 1122f file duration / 37.40s)
 *    - volume={1.0} unmuted primary keynote audio with "you're sold out" punchline
 *    - Zero dead broll padding
 *
 * 3. [04:30.20 - 05:08.13 | frames 1496 - 2634 (1138f)]: NARRATION & B-ROLL: Sim-to-Real Digital Twin Policy Flashing
 *    - [1496 - 2065 | 569f]: broll_14_microduck_isaac_sim_simulation.mp4 (100% brightness)
 *    - [2065 - 2634 | 569f]: broll_15_microduck_walking_stage_broll.mp4 (100% brightness)
 *    - Audio: act2_part2.mp3 (exact 1138f / 37.92s)
 *    - PhysicalAiPipelineCard overlay
 *
 * 4. [05:08.13 - 05:47.13 | frames 2634 - 3804 (1170f)]: UNMUTED KEYNOTE: OpenShell & Sentry ("Hope is Not Security")
 *    - OffthreadVideo: 09_openshell_sentry_hope_is_not_security.mp4 (exact 1170f <= 1365f)
 *    - OpenShellKernelSandboxHUD overlay
 *
 * 5. [05:47.13 - 06:27.13 | frames 3804 - 5004 (1200f)]: NARRATION & B-ROLL: Deterministic Linux Kernel Isolation
 *    - [3804 - 4404 | 600f]: broll_10_openshell_sentry_terminal_kernel_architecture.mp4 (100% brightness)
 *    - [4404 - 5004 | 600f]: broll_06_spectrum_x_cpo_silicon_photonics.mp4 (100% brightness)
 *    - Audio: act2_part3.mp3 (exact 1200f / 40.01s)
 *    - Lower-third Callout
 *
 * 6. [06:27.13 - 06:58.13 | frames 5004 - 5934 (0930f)]: UNMUTED KEYNOTE: The Era of Power Users
 *    - OffthreadVideo: 10_ai_not_end_of_software_power_users.mp4 (exact 930f <= 1113f)
 *    - Ecosystem Verdict Callout
 */
export const Scene2_IndustrialTollboothDsx: React.FC<SceneProps> = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#05070D' }}>
      {/* =========================================================================
          1. [03:40.33 - 03:52.80 | frames 0 - 374] NARRATION & B-ROLL: Intelligence Steps Off Screen
          ========================================================================= */}
      <Sequence from={0} durationInFrames={374}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_12_agile_one_humanoid_robot.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
        <Audio src={staticFile('gtc_berlin/assets/audio/act2_part1.mp3')} volume={1.0} />

        {/* Chapter 2 Title Badge */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '12px 24px',
            backgroundColor: 'rgba(10, 15, 25, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            borderRadius: 8,
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#76B900' }} />
          <span style={{ color: '#76B900', fontSize: 24, fontWeight: 800, letterSpacing: '0.1em' }}>
            CHAPTER 2: AUTONOMOUS AGENTS &amp; PHYSICAL AI
          </span>
          <span style={{ color: '#94A3B8', fontSize: 24, fontWeight: 500 }}>
            · Pollen MicroDuck &amp; OpenShell Security
          </span>
        </div>

        {/* Lower-third callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={30} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '24px 36px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #F59E0B',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#F59E0B', fontSize: 26, fontWeight: 800, textTransform: 'uppercase' }}>
              WHEN INTELLIGENCE STEPS OFF THE SCREEN
            </div>
            <div style={{ color: '#FFFFFF', fontSize: 40, fontWeight: 800, marginTop: 4 }}>
              Neural Motor Controllers Flashed from Isaac Sim Directly to Physical Jetson Silicon
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          2. [03:52.80 - 04:30.20 | frames 374 - 1496] UNMUTED KEYNOTE: MicroDuck Live on Stage
          ========================================================================= */}
      <Sequence from={374} durationInFrames={1122}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/12_jensen_microduck_robot_live_stage.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Lower-third telemetry badge (Lifespan: 135f / 4.5s) */}
        <Sequence from={45} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '16px 28px',
              borderRadius: 8,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #76B900',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <span style={{ color: '#76B900', fontSize: 26, fontWeight: 800 }}>LIVE DEMO: </span>
            <span style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 700 }}>
              POLLEN ROBOTICS MICRODUCK · CREATED ON RTX SPARK · TRAINED IN ISAAC SIM
            </span>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          3. [04:30.20 - 05:08.13 | frames 1496 - 2634] NARRATION & B-ROLL: Sim-to-Real Digital Twin (1138f)
          ========================================================================= */}
      <Sequence from={1496} durationInFrames={569}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_31_microduck_obstacle_avoidance_isaac_sim.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={2065} durationInFrames={569}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_26_microduck_stage_interaction_closeup.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={1496} durationInFrames={1138}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act2_part2.mp3')} volume={1.0} />

        {/* Native Cinetic 3-Computer Architecture Pipeline Card (Lifespan: 135f / 4.5s) */}
        <Sequence from={120} durationInFrames={135}>
          <PhysicalAiPipelineCard durationInFrames={135} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          4. [05:08.13 - 05:59.00 | frames 2634 - 4160] UNMUTED KEYNOTE: OpenShell & Sentry (1526f full duration)
          ========================================================================= */}
      <Sequence from={2634} durationInFrames={1526}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/09_openshell_sentry_hope_is_not_security.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Native Cinetic OpenShell Kernel Sandbox Card (Lifespan: 135f / 4.5s) */}
        <Sequence from={120} durationInFrames={135}>
          <OpenShellKernelSandboxHUD durationInFrames={135} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          5. [05:59.00 - 06:39.00 | frames 4160 - 5360] NARRATION & B-ROLL: Deterministic Linux Kernel (1200f)
          ========================================================================= */}
      <Sequence from={4160} durationInFrames={600}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_10_openshell_sentry_terminal_kernel_architecture.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={4760} durationInFrames={600}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_29_bluefield4_sentry_security_architecture.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={4160} durationInFrames={1200}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act2_part3.mp3')} volume={1.0} />

        {/* Lower-third callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={60} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '24px 36px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #EF4444',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#EF4444', fontSize: 24, fontWeight: 800 }}>DETERMINISTIC KERNEL ISOLATION</div>
            <div style={{ color: '#FFFFFF', fontSize: 38, fontWeight: 800, marginTop: 4 }}>
              System Call Interception at DPU Silicon · Prompt Injection Immunized
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          6. [06:39.00 - 07:18.17 | frames 5360 - 6535] UNMUTED KEYNOTE: AI Era of Power Users (1175f full duration)
          ========================================================================= */}
      <Sequence from={5360} durationInFrames={1175}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/10_ai_not_end_of_software_power_users.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Ecosystem Verdict Callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={45} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '16px 28px',
              borderRadius: 8,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #76B900',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <span style={{ color: '#76B900', fontSize: 26, fontWeight: 800 }}>ECOSYSTEM VERDICT: </span>
            <span style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 700 }}>
              EVERY SOFTWARE COMPANY BECOMES AN AGENTS COMPANY
            </span>
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
