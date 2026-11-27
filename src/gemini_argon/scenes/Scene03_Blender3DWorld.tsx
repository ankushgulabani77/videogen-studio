import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile, interpolate } from 'remotion';
import {
  EngineerBadge,
  Dave2DSpecTable,
  DeepMindSparkLogo,
  TelemetryCoverHUD,
} from '../components';

export interface Scene03Props {
  georgeIntroDurationFrames?: number;     // 540 frames (18.0s)
  voPart1DurationFrames?: number;         // 1645 frames (54.84s)
  adversarialLoopDurationFrames?: number; // 900 frames (30.0s)
  voPart2DurationFrames?: number;         // 1999 frames (66.648s)
}

/**
 * Scene 03: Building a 3D World in Blender Without 5 Years of School
 * Total Duration: 540 + 1645 + 900 + 1999 = 5,084 frames (169.47s @ 30fps)
 * 
 * CO-EXPLANATION ARCHITECTURE:
 * 1. 0 - 540 (18.0s): UNMUTED GEORGE DEEPMIND CREATIVE PRODUCER INTRO
 *    - OffthreadVideo: unmuted/unmuted_act3_george_blender_intro.mp4 (startFrom: 0)
 *    - Audio: unmuted_act3_george_blender_intro.wav
 * 2. 540 - 2185 (54.84s): VO Part 1 (The 10,000 buttons panic & headless Blender CLI setup)
 *    - Pure Screencasts: Blender viewport, Python vertices generation, blueprints (ZERO FACES / ZERO MUTED TALKING)
 *    - Dave2DSpecTable: 3D Workflow Revolution
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 * 3. 2185 - 3085 (30.0s): UNMUTED GEORGE HEADLESS CLI & ADVERSARIAL LOOP EXPLANATION
 *    - OffthreadVideo: unmuted/unmuted_act3_george_adversarial_loop.mp4 (startFrom: 0)
 *    - Audio: unmuted_act3_george_adversarial_loop.wav
 * 4. 3085 - 5084 (66.65s): VO Part 2 (Adversarial critic loop, completed pagoda & real-time WebGL code)
 *    - Pure Screencasts: Photorealistic pagoda render, real-time animation, WebGL synthesis (ZERO FACES)
 *    - Dave2DSpecTable: Adversarial Multi-Agent Procedural Loop
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 */
export const Scene03_Blender3DWorld: React.FC<Scene03Props> = ({
  georgeIntroDurationFrames = 540,
  voPart1DurationFrames = 1645,
  adversarialLoopDurationFrames = 900,
  voPart2DurationFrames = 1999,
}) => {
  const introStart = 0;
  const vo1Start = introStart + georgeIntroDurationFrames; // 540
  const loopStart = vo1Start + voPart1DurationFrames; // 2185
  const vo2Start = loopStart + adversarialLoopDurationFrames; // 3085
  const totalDuration = vo2Start + voPart2DurationFrames; // 5084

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
          AUDIO LAYER: UNMUTED SOUNDBITES + DEDICATED VOICEOVER TRACKS
          ========================================================================= */}
      {/* 1. Unmuted George Intro Soundbite (Frames 0 - 540) */}
      <Sequence from={0} durationInFrames={georgeIntroDurationFrames} name="George Intro Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act3_george_blender_intro.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, georgeIntroDurationFrames - 4, georgeIntroDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Part 1: Blender Frustration & Headless CLI (Frames 540 - 2185) */}
      <Sequence from={vo1Start} durationInFrames={voPart1DurationFrames} name="VO Part 1: Blender Frustration">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act3_part1_blender_frustration.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. Unmuted George Adversarial Loop Audio (Frames 2185 - 3085) */}
      <Sequence from={loopStart} durationInFrames={adversarialLoopDurationFrames} name="George Adversarial Loop Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act3_george_adversarial_loop.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, adversarialLoopDurationFrames - 4, adversarialLoopDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 4. VO Part 2: Adversarial Loop & Pure Code Synthesis (Frames 3085 - 5084) */}
      <Sequence from={vo2Start} durationInFrames={voPart2DurationFrames} name="VO Part 2: Adversarial Loop Review">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act3_part2_blender_loop_review.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT AUDIO COLLISION)
          ZERO TALKING HEADS UNDER VOICEOVER: Pure Screencasts, Viewports & Wireframes
          ALL SUBTITLES BLANKETED BY TelemetryCoverHUD (bottom: 35px)
          ========================================================================= */}

      {/* Cut 1: UNMUTED GEORGE INTRO (0 - 540 / dur: 540 / real: 540) */}
      <Sequence from={0} durationInFrames={georgeIntroDurationFrames} name="Cut 1: George Intro">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act3_george_blender_intro.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EngineerBadge
          name="George & Prototyping Team"
          title="Creative AI Prototyping"
          team="HEADLESS BLENDER CLI"
          logoType="deepmind"
          startFrame={15}
          durationInFrames={180}
        />
      </Sequence>

      {/* --- VO PART 1: BLENDER FRUSTRATION & HEADLESS CLI (PURE SCREENS / VIEWPORTS) --- */}
      {/* Cut 2: Pure Procedural Shader & Viewport Controls (540 - 1100 / dur: 560 / real: 4084) */}
      <Sequence from={vo1Start} durationInFrames={560} name="Cut 2: Headless Shader Synthesis">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/06_gemini_argon_real_time_animation.mp4')}
          startFrom={2300}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="HEADLESS 3D COMPILER"
          title="Procedural Mesh & Geometry Generation"
          metrics={['BLENDER 5.2 HEADLESS', 'ZERO MANUAL VERTICES', 'IN-MEMORY BMESH']}
          logoType="deepmind"
          durationInFrames={560}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 3A: Multi-Agent Orchestrator Architecture Dashboard (1100 - 1375 / dur: 275 / real: 4970) */}
      <Sequence from={vo1Start + 560} durationInFrames={275} name="Cut 3A: Orchestrator Architecture">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
          startFrom={3360}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ORCHESTRATOR ARCHITECTURE"
          title="Autonomous Multi-Agent Task Dispatch"
          metrics={['LEAD AGENT DISPATCH', 'MULTI-FILE CONTEXT', 'REAL-TIME COMPILE']}
          logoType="deepmind"
          durationInFrames={275}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 3B: 3-Way Pagoda Model Coherence Comparison (1375 - 1650 / dur: 275 / real: 4970) */}
      <Sequence from={vo1Start + 835} durationInFrames={275} name="Cut 3B: Model Coherence Comparison">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
          startFrom={1320}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="MODEL COHERENCE COMPARISON"
          title="Single-Prompt Geometric Coherence"
          metrics={['GEMINI 4 ARGON', 'ZERO GEOMETRIC DRIFT', 'HIGH-POLY TOPOLOGY']}
          logoType="deepmind"
          durationInFrames={275}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 4A: Architectural Blueprints & Parametric Schematics (1650 - 1790 / dur: 140 / real: 4970) */}
      <Sequence from={vo1Start + 1110} durationInFrames={140} name="Cut 4A: Blueprints & Schematics">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
          startFrom={2400}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ARCHITECTURAL BLUEPRINTS"
          title="Antigravity Skill Coherent Generation"
          metrics={['TRADITIONAL PAGODA', 'PARAMETRIC CONSTRAINTS', 'VECTOR SCHEMATICS']}
          logoType="deepmind"
          durationInFrames={140}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 4B: Terminal Subagent Orchestration & WebGL Shaders (1790 - 2185 / dur: 395 / real: 4084) */}
      <Sequence from={vo1Start + 1250} durationInFrames={voPart1DurationFrames - 1250} name="Cut 4B: In-Memory Bmesh Compilation">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/06_gemini_argon_real_time_animation.mp4')}
          startFrom={3120}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="PROCEDURAL CODE SYNTHESIS"
          title="Autonomous In-Memory Bmesh Compilation"
          metrics={['PROCEDURAL SHADERS', 'ZERO EXTERNAL ASSETS', 'WEBGL COMPLIANT']}
          logoType="deepmind"
          durationInFrames={voPart1DurationFrames - 1250}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 5: UNMUTED GEORGE ADVERSARIAL LOOP EXPLANATION (2185 - 3085 / dur: 900 / real: 900) */}
      <Sequence from={loopStart} durationInFrames={adversarialLoopDurationFrames} name="Cut 5: George Adversarial Loop">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act3_george_adversarial_loop.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* --- VO PART 2: ADVERSARIAL LOOP & VOLUMETRIC RENDERING --- */}
      {/* Cut 6A: Adversarial Critic Quality Verification (3085 - 3450 / dur: 365 / real: 4084) */}
      <Sequence from={vo2Start} durationInFrames={365} name="Cut 6A: Critic Quality Verification">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/06_gemini_argon_real_time_animation.mp4')}
          startFrom={2450}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ADVERSARIAL CRITIC LOOP"
          title="Multi-Agent Visual Quality Verification"
          metrics={['4-TILE GAUNTLET', 'CRITIC AUDITOR ACTIVE', 'PHOTOREALISTIC PBR']}
          logoType="deepmind"
          durationInFrames={365}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 6B: Volumetric Fog & Atmospheric Eevee Lighting (3450 - 3750 / dur: 300 / real: 4970) */}
      <Sequence from={vo2Start + 365} durationInFrames={300} name="Cut 6B: Volumetric Lighting">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
          startFrom={3510}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="VOLUMETRIC LIGHTING ENGINE"
          title="Physical Atmospheric Scattering & Rays"
          metrics={['EEVEE NEXT COMPLIANT', 'SUB-SURFACE SCATTER', 'DYNAMIC SHADOWS']}
          logoType="deepmind"
          durationInFrames={300}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 7A: Real-Time Shader Synthesis Engine (3750 - 4100 / dur: 350 / real: 4084) */}
      <Sequence from={vo2Start + 665} durationInFrames={350} name="Cut 7A: Real-Time Shader Engine">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/06_gemini_argon_real_time_animation.mp4')}
          startFrom={2280}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="PROCEDURAL 3D SHADER SYNTHESIS"
          title="Autonomous Multi-Agent Loop In Blender"
          metrics={['HEADLESS CLI', 'ZERO MANUAL VERTICES', 'PHOTOREALISTIC TEXTURES']}
          logoType="deepmind"
          durationInFrames={350}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 7B: Parametric Roof Eaves & Wireframes (4100 - 4400 / dur: 300 / real: 4970) */}
      <Sequence from={vo2Start + 1015} durationInFrames={300} name="Cut 7B: Parametric Wireframe Geometry">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
          startFrom={1020}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="PARAMETRIC ROOF EAVES"
          title="Traditional Japanese Structural Rules"
          metrics={['5-TIER PAGODA', 'MATHEMATICAL CURVES', 'ZERO MANIFOLD ERRORS']}
          logoType="deepmind"
          durationInFrames={300}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 8A: Zero-Asset Code Synthesis & WebGPU Shaders (4400 - 4750 / dur: 350 / real: 4084) */}
      <Sequence from={vo2Start + 1315} durationInFrames={350} name="Cut 8A: WebGPU Shaders & Dynamics">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/06_gemini_argon_real_time_animation.mp4')}
          startFrom={3250}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ZERO-ASSET CODE GENERATION"
          title="Real-Time WebGPU Shaders & Particle Dynamics"
          metrics={['SINGLE PROMPT', '100% PROCEDURAL', 'BROWSER COMPLIANT']}
          logoType="deepmind"
          durationInFrames={350}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 8B: Headless Production Finish & Build Pass (4750 - 5084 / dur: 334 / real: 5015) */}
      <Sequence from={vo2Start + 1665} durationInFrames={voPart2DurationFrames - 1665} name="Cut 8B: Headless Build Complete">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/01_gemini_argon_modernizing_40_year_code.mp4')}
          startFrom={3600}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="HEADLESS PRODUCTION FINISH"
          title="Autonomous Multi-Agent Build Complete"
          metrics={['ZERO WARNINGS', '100% PASS RATE', 'READY FOR EXPORT']}
          logoType="deepmind"
          durationInFrames={voPart2DurationFrames - 1665}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* =========================================================================
          TELEMETRY OVERLAYS & DAVE2D HUD SPEC CARDS (<20% SCREEN OCCUPANCY)
          ========================================================================= */}

      {/* 1. Dave2D Spec Table: 3D Workflow Revolution (Frames 700 to 840) */}
      <Sequence from={700} durationInFrames={140} name="3D Workflow Spec Card">
        <Dave2DSpecTable
          title="3D WORLD SYNTHESIS PIPELINE"
          category="PROCEDURAL ASSET ARCHITECTURE"
          isComparison={true}
          columnAHeader="ARGON HEADLESS CLI"
          columnBHeader="MANUAL MODELING"
          rows={[
            {
              label: 'Execution Interface',
              value: 'HEADLESS PYTHON CLI',
              competitorValue: '10,000 UI BUTTONS',
              subvalue: 'Bypasses nested modifier menus and complex shader nodes',
              isHighlight: true,
            },
            {
              label: 'Geometry Synthesis',
              value: 'PROCEDURAL CODE',
              competitorValue: 'MANUAL VERTEX DRAGGING',
              subvalue: 'Generates polygonal meshes, UVs, and volumetric fog from code',
              isHighlight: true,
            },
            {
              label: 'Production Turnaround',
              value: 'OVERNIGHT AUTONOMOUS',
              competitorValue: 'WEEKS OF STUDIO LABOR',
              subvalue: 'Built entire Japanese pagoda compound while team slept',
              isHighlight: true,
            },
            {
              label: 'Asset Storage',
              value: 'ZERO MEDIA FILES',
              competitorValue: 'GIGABYTES OF TEXTURES',
              subvalue: 'Pure mathematical rendering without external PNGs or WAVs',
            },
          ]}
        />
      </Sequence>

      {/* 2. Dave2D Spec Table: Adversarial Multi-Agent Loop (Frames 3200 to 3340) */}
      <Sequence from={3200} durationInFrames={140} name="Adversarial Loop Spec Card">
        <Dave2DSpecTable
          title="ADVERSARIAL MULTI-AGENT LOOP"
          category="AUTONOMOUS QUALITY CONTROL"
          rows={[
            {
              label: '1. Generator Agent',
              value: 'PROCEDURAL PYTHON',
              subvalue: 'Writes code to place structural woodwork, tiles, and foliage',
              isHighlight: true,
            },
            {
              label: '2. Adversarial Critic Agent',
              value: 'IMAGE AUDIT LOOP',
              subvalue: 'Renders test frames and flags unrealistic roof eaves or curves',
              isHighlight: true,
            },
            {
              label: '3. Architectural Blueprints',
              value: 'ANTIGRAVITY SKILL',
              subvalue: 'Follows traditional Japanese pagoda structural rules',
            },
            {
              label: '4. Dynamic Lighting',
              value: 'VOLUMETRIC RAYTRACING',
              subvalue: 'Calculates physical atmospheric scattering and god rays',
              isHighlight: true,
            },
          ]}
        />
      </Sequence>
    </div>
  );
};
