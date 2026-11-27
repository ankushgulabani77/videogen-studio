import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile, interpolate } from 'remotion';
import {
  EngineerBadge,
  SubscribeOverlay,
  Dave2DSpecTable,
  OdometerCounter,
  GoogleGLogo,
  DeepMindSparkLogo,
  TelemetryCoverHUD,
} from '../components';

export interface Scene00Props {
  airmailDurationFrames?: number; // 225 frames (7.50s)
  voPart1DurationFrames?: number; // 1466 frames (48.864s)
  voPart2DurationFrames?: number; // 1768 frames (58.944s)
}

/**
 * Scene 00: The 60-Second Demo Blitz & The Hook
 * Total Duration: 225 + 1466 + 1768 = 3,459 frames (~115.30 seconds @ 30fps)
 * 
 * CO-EXPLANATION ARCHITECTURE:
 * 1. 0 - 225: UNMUTED AIRMAIL HOOK — Physical Robot Sinks Beanbag
 *    - OffthreadVideo: unmuted/unmuted_act0_robot_airmail.mp4 (startFrom: 0)
 *    - Soundbite Audio: unmuted_act0_robot_airmail.wav (volume={1.0} with micro-fades)
 *    - Lower-third: DeepMind Robotics Lab • PHYSICAL AI CORNHOLE
 * 2. 225 - 1691: Co-Explanation Hook Review: Robot Airmail Reaction & 5 Superpowers (VO Part 1)
 *    - Blender Pagoda 3D compound reveal
 *    - Webcam interactive synthesizer
 *    - Pure procedural WebGL code animation
 *    - 40-year scientific code terminal
 *    - In-Video Subscribe Badge @ 18.0s
 *    - Dave2DSpecTable: 5 CORE SUPERPOWERS
 * 3. 1691 - 3459: The Blitz Review: Hype Fatigue vs Endurance Reasoning Engine (VO Part 2)
 *    - Chromium 40M-line codebase screencast
 *    - Multi-agent localization pipelines
 *    - MuJoCo digital twin physics
 *    - Google AI Studio developer console
 *    - Odometer HUD: 40,000,000 Lines of Code
 */
export const Scene00_HookDemoBlitz: React.FC<Scene00Props> = ({
  airmailDurationFrames = 225,
  voPart1DurationFrames = 1466,
  voPart2DurationFrames = 1768,
}) => {
  const vo1Start = airmailDurationFrames; // 226
  const vo2Start = vo1Start + voPart1DurationFrames; // 1692
  const totalDuration = vo2Start + voPart2DurationFrames; // 3460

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
          AUDIO LAYER: UNMUTED SOUNDBITE + DEDICATED VOICEOVER (ZERO OVERLAP)
          ========================================================================= */}
      {/* 1. Unmuted Airmail Robot Soundbite (Frames 0 - 226) */}
      <Sequence from={0} durationInFrames={airmailDurationFrames} name="Robot Airmail Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act0_robot_airmail.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, airmailDurationFrames - 4, airmailDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. Voiceover Part 1: Hook Review & 5 Superpowers (Frames 226 - 1692) */}
      <Sequence from={vo1Start} durationInFrames={voPart1DurationFrames} name="VO Part 1: Hook Review">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act0_part1_hook_review.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. Voiceover Part 2: Blitz Review & Endurance Reasoning (Frames 1692 - 3460) */}
      <Sequence from={vo2Start} durationInFrames={voPart2DurationFrames} name="VO Part 2: Blitz Review">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act0_part2_blitz_review.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT AUDIO COLLISION)
          ZERO TALKING HEADS UNDER VOICEOVER: Pure Screencasts, 3D Viewports & Robots
          ========================================================================= */}

      {/* --- ACT 0.1: UNMUTED AIRMAIL HOOK --- */}
      {/* Cut 1: Cornhole Robot Airmail (0 - 226 / dur: 226 / real: 226) */}
      <Sequence from={0} durationInFrames={airmailDurationFrames} name="Cut 1: Robot Airmail Sink">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act0_robot_airmail.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EngineerBadge
          name="Robotics Research Team"
          title="Embodied AI Division"
          team="PHYSICAL AI CORNHOLE"
          logoType="deepmind"
          startFrame={10}
          durationInFrames={200}
        />
      </Sequence>

      {/* --- ACT 0.2: TRIPLE LIVE PROOF BLITZ (VO PART 1) --- */}
      {/* Cut 2: Blender 3D Pagoda Compound Reveal (226 - 600 / dur: 374 / real: 4972) */}
      <Sequence from={vo1Start} durationInFrames={374} name="Cut 2: Blender Pagoda Reveal">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
          startFrom={2400}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3: Real-Time Webcam Synthesizer (600 - 960 / dur: 360 / real: 1072) */}
      <Sequence from={vo1Start + 374} durationInFrames={360} name="Cut 3: Webcam Synthesizer">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/07_gemini_argon_webcam_synthesizer.mp4')}
          startFrom={150}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4: Pure Procedural Code Animation (960 - 1320 / dur: 360 / real: 4086) */}
      <Sequence from={vo1Start + 734} durationInFrames={360} name="Cut 4: Procedural Code Animation">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/06_gemini_argon_real_time_animation.mp4')}
          startFrom={200}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ARGON REAL-TIME GRAPHICS ENGINE"
          title="Zero-Asset Procedural Canvas Rendering"
          metrics={['60 FPS RUNTIME', 'NATURAL STROKE INTERPOLATION', 'ZERO PRESET ASSETS']}
          logoType="deepmind"
          durationInFrames={360}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 5: 40-Year Scientific Code Terminal (1320 - 1692 / dur: 372 / real: 5016) */}
      <Sequence from={vo1Start + 1094} durationInFrames={voPart1DurationFrames - 1094} name="Cut 5: 40-Year Fortran Code">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/01_gemini_argon_modernizing_40_year_code.mp4')}
          startFrom={2250}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* --- ACT 0.3: RELATABILITY HOOK & ENDURANCE REASONING (VO PART 2) --- */}
      {/* Cut 6: Chromium 40M-Line Codebase Screencast (1692 - 2100 / dur: 408 / real: 4640) */}
      <Sequence from={vo2Start} durationInFrames={408} name="Cut 6: Chromium 40M Lines">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={1950}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 7: Multi-Agent Localization Pipelines (2100 - 2550 / dur: 450 / real: 5164) */}
      <Sequence from={vo2Start + 408} durationInFrames={450} name="Cut 7: Multi-Agent Localization">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/03_gemini_argon_multi_agent_localization.mp4')}
          startFrom={2100}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 8: MuJoCo Digital Twin Physics (2550 - 3000 / dur: 450 / real: 3100) */}
      <Sequence from={vo2Start + 858} durationInFrames={450} name="Cut 8: MuJoCo Physics Sim">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
          startFrom={1650}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 9: Google AI Studio Developer API Console (3000 - 3460 / dur: 460 / real: 1517) */}
      <Sequence from={vo2Start + 1308} durationInFrames={voPart2DurationFrames - 1308} name="Cut 9: AI Studio Developer API">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/08_gemini_argon_start_building_developer_api.mp4')}
          startFrom={60}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          TELEMETRY OVERLAYS & DAVE2D HUD SPEC CARDS (<20% SCREEN OCCUPANCY)
          ========================================================================= */}

      {/* 1. 5 Core Superpowers Dave2D Spec Table (Frames 350 to 490) */}
      <Sequence from={350} durationInFrames={140} name="5 Core Superpowers HUD">
        <Dave2DSpecTable
          title="GEMINI 4 ARGON SUPERPOWERS"
          category="FRONTIER CAPABILITIES OVERVIEW"
          rows={[
            {
              label: '1. Autonomous Code Modernization',
              value: '1,000,000 TOKENS',
              subvalue: '20 parallel PRs in 40M-line Chromium codebase',
              isHighlight: true,
            },
            {
              label: '2. Real-to-Sim Embodied Robotics',
              value: '87% ERQA SCORE',
              subvalue: 'Learns zero-shot physics from human video & MuJoCo',
              isHighlight: true,
            },
            {
              label: '3. Headless 3D World Synthesis',
              value: 'PURE PYTHON CLI',
              subvalue: 'Procedural photorealistic Blender pagoda compound',
            },
            {
              label: '4. Autonomous Multilingual Swarms',
              value: '17 LANGUAGES / 2 DAYS',
              subvalue: 'Ranked #1 on Vals Index for economic output',
            },
            {
              label: '5. Context Caching Cost Arbitrage',
              value: '$0.10 / 1M TOKENS',
              subvalue: '95% discount drops persistent agent cost ceiling',
              isHighlight: true,
            },
          ]}
        />
      </Sequence>

      {/* 2. In-Video YouTube Subscribe CTA Badge @ 18.0s (Frames 540 to 660) */}
      <Sequence from={540} durationInFrames={120} name="In-Video Subscribe Badge">
        <SubscribeOverlay
          startFrame={0}
          durationInFrames={120}
          dockPosition="bottom-center"
        />
      </Sequence>

      {/* 3. Odometer HUD: 40,000,000 Lines of Code (Frames 1800 to 1940) */}
      <Sequence from={1800} durationInFrames={140} name="Odometer 40M Lines">
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            left: 100,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(8, 12, 22, 0.90)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 14,
            padding: '16px 28px',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.75), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
            backdropFilter: 'blur(16px)',
          }}
        >
          <div style={{ marginRight: 20 }}>
            <DeepMindSparkLogo size={42} />
          </div>
          <OdometerCounter
            value={40000000}
            label="LINES OF CODE IN CHROMIUM"
            sublabel="Ingested by Argon unified context window"
            unit=""
            durationInFrames={80}
            startFrame={10}
          />
        </div>
      </Sequence>

      {/* 4. Dave2D Minimalist Lower Third: Hero Branding (Frames 2700 to 2840) */}
      <Sequence from={2700} durationInFrames={140} name="Hero Branding Badge">
        <div
          style={{
            position: 'absolute',
            bottom: 190,
            left: 100,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(8, 12, 22, 0.88)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 12,
            padding: '12px 24px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <GoogleGLogo size={36} style={{ marginRight: 16 }} />
          <div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                fontFamily: 'Inter, -apple-system, sans-serif',
              }}
            >
              GEMINI 4 ARGON
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: '#8AB4F8',
                letterSpacing: '0.08em',
                fontFamily: 'Inter, -apple-system, sans-serif',
              }}
            >
              GOOGLE DEEPMIND • AUTONOMOUS ENDURANCE ENGINE
            </div>
          </div>
        </div>
      </Sequence>
    </div>
  );
};
