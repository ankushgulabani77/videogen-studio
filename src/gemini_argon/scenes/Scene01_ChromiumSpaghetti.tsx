import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile, interpolate } from 'remotion';
import {
  EngineerBadge,
  Dave2DSpecTable,
  OdometerCounter,
  ChromiumLogo,
  GoogleGLogo,
  TelemetryCoverHUD,
} from '../components';

export interface Scene01Props {
  introDurationFrames?: number;          // 315 frames (10.51s)
  spaghettiDemoDurationFrames?: number;  // 525 frames (17.50s)
  voPart1DurationFrames?: number;        // 1858 frames (61.944s)
  changes20DurationFrames?: number;      // 885 frames (29.50s)
  voPart2DurationFrames?: number;        // 1410 frames (47.00s)
}

/**
 * Scene 01: The Chromium Spaghetti Nightmare & 1M Token Decode Limit
 * Total Duration: 315 + 525 + 1858 + 885 + 1410 = 4,993 frames (166.43s / ~2m 46.4s @ 30fps)
 * 
 * STREAMLINED CO-EXPLANATION ARCHITECTURE (High Retention, Zero Dry Fortran Theory):
 * 1. 0 - 315 (10.51s): UNMUTED CHROME ENGINEER INTRO
 *    - OffthreadVideo: unmuted/unmuted_act1_chrome_intro.mp4 (startFrom: 0)
 *    - Audio: unmuted_act1_chrome_intro.wav
 * 2. 315 - 840 (17.50s): UNMUTED SPAGHETTI ROPE MODEL DEMO
 *    - OffthreadVideo: unmuted/unmuted_act1_chrome_spaghetti_demo.mp4 (startFrom: 0)
 *    - Audio: unmuted_act1_chrome_spaghetti_demo.wav
 * 3. 840 - 2698 (61.94s): VO Part 1 (Chromium 40M lines & 6M line legacy folder fear)
 *    - Pure Screencasts: Dependency graph, code diffs, CI test runner (ZERO FACES)
 *    - Odometer HUD: 40,000,000 Lines of Code
 * 4. 2698 - 3583 (29.50s): UNMUTED 20 CHANGES BREAKTHROUGH
 *    - OffthreadVideo: unmuted/unmuted_act1_chrome_20_changes.mp4 (startFrom: 0)
 *    - Audio: unmuted_act1_chrome_20_changes.wav
 * 5. 3583 - 4993 (47.00s): VO Part 2 (Direct Feature Showcase: 20 Parallel PRs & 1M Output Tokens)
 *    - Pure Screencasts: Animated PR pipeline, Gemini 4 Argon live file editing, 100% CI parity verification
 *    - Dave2DSpecTable: Claude 8k vs GPT 16k vs Argon 1,000,000 Output Tokens
 *    - TelemetryCoverHUD: Autonomous Code Synthesis Engine
 */
export const Scene01_ChromiumSpaghetti: React.FC<Scene01Props> = ({
  introDurationFrames = 315,
  spaghettiDemoDurationFrames = 525,
  voPart1DurationFrames = 1858,
  changes20DurationFrames = 885,
  voPart2DurationFrames = 1410,
}) => {
  const introStart = 0;
  const spaghettiStart = introStart + introDurationFrames; // 315
  const vo1Start = spaghettiStart + spaghettiDemoDurationFrames; // 840
  const changes20Start = vo1Start + voPart1DurationFrames; // 2698
  const vo2Start = changes20Start + changes20DurationFrames; // 3583
  const totalDuration = vo2Start + voPart2DurationFrames; // 4993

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
      {/* 1. Unmuted Chrome Engineer Intro (Frames 0 - 315) */}
      <Sequence from={0} durationInFrames={introDurationFrames} name="Chrome Intro Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act1_chrome_intro.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, introDurationFrames - 4, introDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. Unmuted Spaghetti Rope Demo (Frames 315 - 840) */}
      <Sequence from={spaghettiStart} durationInFrames={spaghettiDemoDurationFrames} name="Spaghetti Demo Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act1_chrome_spaghetti_demo.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, spaghettiDemoDurationFrames - 4, spaghettiDemoDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 3. VO Part 1: Chromium Fear Review (Frames 840 - 2698) */}
      <Sequence from={vo1Start} durationInFrames={voPart1DurationFrames} name="VO Part 1: Chromium Fear">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act1_part1_chromium_fear.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 4. Unmuted 20 Changes Breakthrough (Frames 2698 - 3583) */}
      <Sequence from={changes20Start} durationInFrames={changes20DurationFrames} name="20 Changes Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act1_chrome_20_changes.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, changes20DurationFrames - 4, changes20DurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 5. VO Part 2: 1M Token Decode Limit (Frames 3583 - 4993) */}
      <Sequence from={vo2Start} durationInFrames={voPart2DurationFrames} name="VO Part 2: 1M Token Decode">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act1_part2_decode_breakthrough.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT AUDIO COLLISION)
          ZERO TALKING HEADS UNDER VOICEOVER: Pure Screencasts, Terminals & Code Diffs
          ========================================================================= */}

      {/* Cut 1: UNMUTED CHROME ENGINEER INTRO (0 - 315 / dur: 315 / real: 315) */}
      <Sequence from={0} durationInFrames={introDurationFrames} name="Cut 1: Chrome Engineer Intro">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act1_chrome_intro.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EngineerBadge
          name="Chrome Core Engineer"
          title="Web Platform Architecture"
          team="CHROMIUM REFACTOR"
          logoType="google"
          startFrame={15}
          durationInFrames={180}
        />
      </Sequence>

      {/* Cut 2: UNMUTED SPAGHETTI DEMO (315 - 840 / dur: 525 / real: 526) */}
      <Sequence from={spaghettiStart} durationInFrames={spaghettiDemoDurationFrames} name="Cut 2: Spaghetti Demo">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act1_chrome_spaghetti_demo.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* --- VO PART 1: CHROMIUM FEAR (PURE SCREENS / CODE DIFFS) --- */}
      {/* Cut 3: Chromium Dependency Spaghetti Diagram (840 - 1440 / dur: 600 / real: 4640) */}
      <Sequence from={vo1Start} durationInFrames={600} name="Cut 3: Chromium Dependency Graph">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={2150}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4: Ripple Bugs Code Diff Screencast (1440 - 2040 / dur: 600 / real: 4640) */}
      <Sequence from={vo1Start + 600} durationInFrames={600} name="Cut 4: Ripple Bug Code Diff">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={2550}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5: Legacy 6M Line Folder Screencast (2040 - 2698 / dur: 658 / real: 4640) */}
      <Sequence from={vo1Start + 1200} durationInFrames={voPart1DurationFrames - 1200} name="Cut 5: Legacy 6M Line Codebase">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={3450}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6: UNMUTED 20 CHANGES BREAKTHROUGH (2698 - 3583 / dur: 885 / real: 887) */}
      <Sequence from={changes20Start} durationInFrames={changes20DurationFrames} name="Cut 6: 20 Changes Soundbite">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act1_chrome_20_changes.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* --- VO PART 2: DIRECT FEATURE SHOWCASE (20 PRs & 1M OUTPUT LIMIT) --- */}
      {/* Cut 7: 20 Parallel PRs Architecture Pipeline (3583 - 4053 / dur: 470 / real: 4640) */}
      <Sequence from={vo2Start} durationInFrames={470} name="Cut 7: 20 Parallel PRs Pipeline">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={2700}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 8: Gemini 4 Argon Live Multi-File Editing (4053 - 4523 / dur: 470 / real: 5016) */}
      <Sequence from={vo2Start + 470} durationInFrames={470} name="Cut 8: Gemini Argon Live Multi-File Code">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/01_gemini_argon_modernizing_40_year_code.mp4')}
          startFrom={2340}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 9: Verified Output Telemetry & Architecture Parity (4523 - 4993 / dur: 470 / real: 5016) */}
      <Sequence from={vo2Start + 940} durationInFrames={470} name="Cut 9: Verified Output Telemetry">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/01_gemini_argon_modernizing_40_year_code.mp4')}
          startFrom={4200}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="AUTONOMOUS CODE SYNTHESIS"
          title="Single-Prompt Full Architecture Generation"
          metrics={['1M OUTPUT LIMIT', '20 CONCURRENT PRS', '100% TESTS PASSED']}
          logoType="google"
          durationInFrames={450}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* =========================================================================
          TELEMETRY OVERLAYS & DAVE2D HUD SPEC CARDS (<20% SCREEN OCCUPANCY)
          ========================================================================= */}

      {/* 1. Odometer HUD: 40M Lines of Code (Frames 1000 to 1140) */}
      <Sequence from={1000} durationInFrames={140} name="Odometer 40M Lines">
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
            <ChromiumLogo size={44} />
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

      {/* 2. Dave2D Spec Table: Decode Limits Comparison (Frames 4100 to 4240) */}
      <Sequence from={4100} durationInFrames={140} name="Decode Comparison Card">
        <Dave2DSpecTable
          title="AUTONOMOUS OUTPUT DECODE CAPACITY"
          category="THE REAL BOTTLENECK OF AGENTIC CODING"
          isComparison={true}
          columnAHeader="GEMINI 4 ARGON"
          columnBHeader="LEGACY STANDARD"
          rows={[
            {
              label: 'Output Token Ceiling',
              value: '1,000,000 TOKENS',
              competitorValue: '8K - 16K TOKENS',
              subvalue: 'Claude 3.5 Sonnet: 8k | GPT-4o: 16k tokens',
              isHighlight: true,
            },
            {
              label: 'Architectural Scope',
              value: 'FULL SUBSYSTEM REWRITE',
              competitorValue: 'SINGLE FUNCTION SNIPPETS',
              subvalue: 'Argon handles 20 interconnected files without stopping',
              isHighlight: true,
            },
            {
              label: 'Parallel PR Verification',
              value: '20 VERIFIED PRs',
              competitorValue: 'MANUAL HANDHOLDING',
              subvalue: 'Delivered an entire month of senior output in minutes',
            },
            {
              label: 'Test Suite Execution',
              value: '100% CI PASS RATE',
              competitorValue: 'RUNTIME IMPORT FAILURES',
              subvalue: 'Passed all automated unit tests cleanly',
              isHighlight: true,
            },
          ]}
        />
      </Sequence>
    </div>
  );
};
