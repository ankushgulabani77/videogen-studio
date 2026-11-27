import React from 'react';
import { Audio, Sequence, staticFile, interpolate } from 'remotion';
import {
  Scene00_HookDemoBlitz,
  Scene01_ChromiumSpaghetti,
  Scene02_CornholeRobotSpatial,
  Scene03_Blender3DWorld,
  Scene04_MultiAgentLocalization,
  Scene05_PricingSecurityVerdict,
} from './scenes';
import { SCENE_DURATIONS, TOTAL_DOCUMENTARY_FRAMES } from './constants';

/**
 * GeminiArgonMaster
 * 
 * Master Composition: GeminiArgon-5Breakthroughs-Master (1920x1080 @ 30fps)
 * Total Duration: 28,535 frames (951.17s / ~15:51.17 mins)
 * 
 * ARCHETYPE: High-Retention Natural Human Spoken Documentary Architecture
 * Co-Explanation Review Architecture (Dave2D / MKBHD style).
 * 
 * 100% PURE GOOGLE DEEPMIND PRODUCTION:
 * - 6 Modular Scenes with 12 Real Unmuted Keynotes & Soundbites Interleaved:
 *   0. Scene 00: The 60-Second Demo Blitz & The Hook (3,459 frames / 115.30s)
 *      - Unmuted Airmail Beanbag Hook (0 - 225 frames / 7.50s)
 *      - Pagoda 3D reveal, Webcam synth, In-Video Subscribe Badge @ 18.0s
 *      - Relatability hook & Endurance reasoning engine announcement
 *   1. Scene 01: The Chromium Spaghetti Nightmare & 1M Token Decode Limit (4,993 frames / 166.43s)
 *      - Unmuted Chrome Engineer Intro (0 - 315 frames / 10.51s)
 *      - Unmuted Spaghetti Rope Demo (315 - 840 frames / 17.50s)
 *      - Chromium fear & 6M line legacy folder (840 - 2698 frames)
 *      - Unmuted 20 Changes Breakthrough (2698 - 3583 frames / 29.50s)
 *      - Direct Feature Showcase: 20 Parallel PRs & 1M Output Tokens (3583 - 4993 frames)
 *   2. Scene 02: The Robot That Learned Physics From Video (5,575 frames / 185.83s)
 *      - Unmuted Robotics Researcher Challenge (0 - 420 frames / 14.0s)
 *      - Digital prison of text models & MuJoCo simulation (420 - 2344 frames)
 *      - Unmuted Robot 4-Step Pipeline (2344 - 3619 frames / 42.50s)
 *      - Unmuted Researcher Wahoo Celebration (3619 - 3964 frames / 11.50s)
 *      - Embodied Reasoning (ERQA) 87% World Record benchmark (3964 - 5575 frames)
 *   3. Scene 03: Building a 3D World in Blender Without 5 Years of School (5,084 frames / 169.47s)
 *      - Unmuted George Creative Producer Intro (0 - 540 frames / 18.0s)
 *      - 10,000 buttons panic & headless CLI prompt (540 - 2185 frames)
 *      - Unmuted George Adversarial Loop Explanation (2185 - 3085 frames / 30.0s)
 *      - Adversarial critic loop, completed pagoda & real-time WebGL code (3085 - 5084 frames)
 *   4. Scene 04: Translating 100+ Pages Without Sounding Like a Broken Robot (4,538 frames / 151.27s)
 *      - Unmuted Nick Localization Intro (0 - 441 frames / 14.70s)
 *      - Localization wall & high agency costs (441 - 2188 frames)
 *      - Unmuted Nick Mexican Spanish Interview (2188 - 3118 frames / 31.00s)
 *      - Parallel worker & auditor swarms across 17 languages & Vals Index #1 (3118 - 4538 frames)
 *   5. Scene 05: The Honest Truth: Pricing, Security & The Final Verdict (4,886 frames / 162.87s)
 *      - Unmuted Scientific Computing Lead Intro (0 - 684 frames / 22.81s)
 *      - Google AI Studio console, Dave2D pricing card: $2/$10 + Context Caching 95% discount (684 - 2593 frames)
 *      - Gray Swan indirect prompt injection 0.7% defense & buying verdict (2593 - 4886 frames)
 *      - Master Outro End Card with Subscribe CTA & Official Brain Reel Emblem
 * 
 * MANDATORY PRODUCTION RULES ENFORCED:
 * - Anti-AI Design Doctrine: Zero neon glows, zero CSS blur on videos, zero generic dot grids, zero emojis in HUDs.
 * - Anti-Covering Law: All telemetry overlays occupy < 20% of screen area (docked at bottom: 35px or side-docked). Real 1080p footage remains 75%+ visible.
 * - Mobile Readability: Key metrics 44px–64px, labels >= 32px.
 * - Mathematical Headroom Law: For every <Sequence durationInFrames={Y}>, Y <= actual video clip duration (zero frozen frames).
 * - Zero Talking Heads Under VO: Pure screencasts, terminals, and 3D viewports during voiceover.
 * - Audio Mix: When unmuted soundbites play, VO is paused, ambient music ducks to 0.03, soundbite plays at volume={1.0}.
 */
export const GeminiArgonMaster: React.FC = () => {
  // Timeline Scene Boundaries (Exact Mathematical Sequence Positioning)
  const s0Start = 0;
  const s0Dur = SCENE_DURATIONS.scene00_hook_demo_blitz; // 3459
  const s0End = s0Start + s0Dur; // 3459

  const s1Start = s0End;
  const s1Dur = SCENE_DURATIONS.scene01_chromium_spaghetti; // 4993
  const s1End = s1Start + s1Dur; // 8452

  const s2Start = s1End;
  const s2Dur = SCENE_DURATIONS.scene02_cornhole_robot; // 5575
  const s2End = s2Start + s2Dur; // 14027

  const s3Start = s2End;
  const s3Dur = SCENE_DURATIONS.scene03_blender_3d_world; // 5084
  const s3End = s3Start + s3Dur; // 19111

  const s4Start = s3End;
  const s4Dur = SCENE_DURATIONS.scene04_multi_agent_localization; // 4538
  const s4End = s4Start + s4Dur; // 23649

  const s5Start = s4End;
  const s5Dur = SCENE_DURATIONS.scene05_pricing_security_verdict; // 4886
  const s5End = s5Start + s5Dur; // 28535

  // Exact Dynamic Unmuted Soundbite Zones for Soundtrack Ducking
  const z1Start = 0;
  const z1End = 225;

  const z2Start = s1Start;
  const z2End = s1Start + 840;

  const z3Start = s1Start + 315 + 525 + 1858; // s1Start + 2698
  const z3End = z3Start + 885; // s1Start + 3583

  const z4Start = s2Start;
  const z4End = s2Start + 420;

  const z5Start = s2Start + 420 + 1924; // s2Start + 2344
  const z5End = z5Start + 1275 + 345; // s2Start + 3964

  const z6Start = s3Start;
  const z6End = s3Start + 540;

  const z7Start = s3Start + 540 + 1645; // s3Start + 2185
  const z7End = z7Start + 900; // s3Start + 3085

  const z8Start = s4Start;
  const z8End = s4Start + 441;

  const z9Start = s4Start + 441 + 1747; // s4Start + 2188
  const z9End = z9Start + 930; // s4Start + 3118

  const z10Start = s5Start;
  const z10End = s5Start + 684;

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
          MASTER DOCUMENTARY AMBIENT SOUNDTRACK (Stereo Master with Dynamic Ducking)
          ========================================================================= */}
      <Audio
        src={staticFile('gemini_argon/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          // Soundbite Zone 1: Act 0 Airmail Hook (0 - 225)
          if (f >= z1Start && f <= z1End) {
            return interpolate(f, [z1Start, z1Start + 6, z1End - 6, z1End], [0.03, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 2: Act 1 Chrome Intro & Spaghetti (s1Start to s1Start + 840)
          if (f >= z2Start - 6 && f <= z2End + 6) {
            return interpolate(f, [z2Start - 6, z2Start, z2End, z2End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 3: Act 1 20 Changes (s1Start + 2698 to s1Start + 3583)
          if (f >= z3Start - 6 && f <= z3End + 6) {
            return interpolate(f, [z3Start - 6, z3Start, z3End, z3End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 4: Act 2 Robot Challenge (s2Start to s2Start + 420)
          if (f >= z4Start - 6 && f <= z4End + 6) {
            return interpolate(f, [z4Start - 6, z4Start, z4End, z4End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 5: Act 2 Robot 4 Steps & Wahoo (s2Start + 2344 to s2Start + 3964)
          if (f >= z5Start - 6 && f <= z5End + 6) {
            return interpolate(f, [z5Start - 6, z5Start, z5End, z5End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 6: Act 3 George Intro (s3Start to s3Start + 540)
          if (f >= z6Start - 6 && f <= z6End + 6) {
            return interpolate(f, [z6Start - 6, z6Start, z6End, z6End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 7: Act 3 George Adversarial Loop (s3Start + 2185 to s3Start + 3085)
          if (f >= z7Start - 6 && f <= z7End + 6) {
            return interpolate(f, [z7Start - 6, z7Start, z7End, z7End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 8: Act 4 Nick Intro (s4Start to s4Start + 441)
          if (f >= z8Start - 6 && f <= z8End + 6) {
            return interpolate(f, [z8Start - 6, z8Start, z8End, z8End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 9: Act 4 Nick Spanish (s4Start + 2188 to s4Start + 3118)
          if (f >= z9Start - 6 && f <= z9End + 6) {
            return interpolate(f, [z9Start - 6, z9Start, z9End, z9End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Soundbite Zone 10: Act 5 Scientific Computing Intro (s5Start to s5Start + 684)
          if (f >= z10Start - 6 && f <= z10End + 6) {
            return interpolate(f, [z10Start - 6, z10Start, z10End, z10End + 6], [0.15, 0.03, 0.03, 0.15], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Outro End Card Zone (Final 300 frames): Swell music to 0.22, then fade to 0
          if (f >= s5End - 300) {
            return interpolate(f, [s5End - 300, s5End - 240, s5End - 30, s5End], [0.15, 0.22, 0.22, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Default ambient bed during narration
          return 0.15;
        }}
      />

      {/* =========================================================================
          MODULAR SCENE COMPOSITIONS (Zero Frame Gaps / Zero Overlaps)
          ========================================================================= */}

      {/* Scene 00: The 60-Second Demo Blitz & The Hook (0 to 3459) */}
      <Sequence
        from={s0Start}
        durationInFrames={s0Dur}
        name="Scene 00: Hook Demo Blitz"
      >
        <Scene00_HookDemoBlitz
          airmailDurationFrames={225}
          voPart1DurationFrames={1466}
          voPart2DurationFrames={1768}
        />
      </Sequence>

      {/* Scene 01: The Chromium Spaghetti Nightmare & 1M Token Decode Limit (3459 to 8452) */}
      <Sequence
        from={s1Start}
        durationInFrames={s1Dur}
        name="Scene 01: Chromium Spaghetti"
      >
        <Scene01_ChromiumSpaghetti
          introDurationFrames={315}
          spaghettiDemoDurationFrames={525}
          voPart1DurationFrames={1858}
          changes20DurationFrames={885}
          voPart2DurationFrames={1410}
        />
      </Sequence>

      {/* Scene 02: The Robot That Learned Physics From Video (8452 to 14027) */}
      <Sequence
        from={s2Start}
        durationInFrames={s2Dur}
        name="Scene 02: Cornhole Robot Spatial"
      >
        <Scene02_CornholeRobotSpatial
          challengeDurationFrames={420}
          voPart1DurationFrames={1924}
          fourStepsDurationFrames={1275}
          wahooDurationFrames={345}
          voPart2DurationFrames={1611}
        />
      </Sequence>

      {/* Scene 03: Building a 3D World in Blender Without 5 Years of School (14027 to 19111) */}
      <Sequence
        from={s3Start}
        durationInFrames={s3Dur}
        name="Scene 03: Blender 3D World"
      >
        <Scene03_Blender3DWorld
          georgeIntroDurationFrames={540}
          voPart1DurationFrames={1645}
          adversarialLoopDurationFrames={900}
          voPart2DurationFrames={1999}
        />
      </Sequence>

      {/* Scene 04: Translating 100+ Pages Without Sounding Like a Broken Robot (19111 to 23649) */}
      <Sequence
        from={s4Start}
        durationInFrames={s4Dur}
        name="Scene 04: Multi-Agent Localization"
      >
        <Scene04_MultiAgentLocalization
          nickIntroDurationFrames={441}
          voPart1DurationFrames={1747}
          mexicanSpanishDurationFrames={930}
          voPart2DurationFrames={1420}
        />
      </Sequence>

      {/* Scene 05: The Honest Truth: Pricing, Security & The Final Verdict (23649 to 28535) */}
      <Sequence
        from={s5Start}
        durationInFrames={s5Dur}
        name="Scene 05: Pricing Security Verdict"
      >
        <Scene05_PricingSecurityVerdict
          scientificIntroDurationFrames={684}
          voPart1DurationFrames={1909}
          voPart2DurationFrames={2293}
        />
      </Sequence>
    </div>
  );
};
