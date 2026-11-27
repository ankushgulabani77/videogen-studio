import React from 'react';
import {
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import {
  EngineerBadge,
  Dave2DSpecTable,
  SubscribeOverlay,
  DownArrowIcon,
  DeepMindSparkLogo,
  GoogleGLogo,
  TelemetryCoverHUD,
} from '../components';

export interface Scene05Props {
  scientificIntroDurationFrames?: number; // 684 frames (22.814s)
  voPart1DurationFrames?: number;         // 1909 frames (63.624s)
  voPart2DurationFrames?: number;         // 2293 frames (76.44s)
}

/**
 * Scene 05: The Honest Truth: Pricing, Security & The Final Verdict
 * Total Duration: 684 + 1909 + 2293 = 4,886 frames (162.87s @ 30fps)
 * 
 * CO-EXPLANATION ARCHITECTURE:
 * 1. 0 - 684 (22.81s): UNMUTED SCIENTIFIC COMPUTING LEAD INTRO
 *    - OffthreadVideo: unmuted/unmuted_act5_scientific_computing_intro.mp4 (startFrom: 0)
 *    - Audio: unmuted_act5_scientific_computing_intro.wav
 * 2. 684 - 2593 (63.62s): VO Part 1 (Pricing reality, thinking tokens cost & Context Caching 95% discount)
 *    - Pure Screencasts: Google AI Studio console, thinking token controls, context caching (ZERO FACES)
 *    - Dave2DSpecTable: Transparent Pricing Spec Card ($2 / $10 vs $0.10 Caching)
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 * 3. 2593 - 4886 (76.44s): VO Part 2 (Gray Swan 0.7% defense, buying verdict & master outro)
 *    - Pure Screencasts: Gray Swan prompt injection telemetry, workload decision matrix, master outro (ZERO FACES)
 *    - Dave2DSpecTable: Gray Swan Security Audit
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 *    - Master documentary outro end card: subscribe callout + Dreams Untold channel brand mark
 */
export const Scene05_PricingSecurityVerdict: React.FC<Scene05Props> = ({
  scientificIntroDurationFrames = 684,
  voPart1DurationFrames = 1909,
  voPart2DurationFrames = 2293,
}) => {
  const introStart = 0;
  const vo1Start = introStart + scientificIntroDurationFrames; // 684
  const vo2Start = vo1Start + voPart1DurationFrames; // 2593
  const totalDuration = vo2Start + voPart2DurationFrames; // 4886
  const outroStart = totalDuration - 300; // 4586

  const currentFrame = useCurrentFrame();
  const arrowBounce = Math.sin((currentFrame - outroStart) * 0.18) * 12;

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
      {/* 1. Unmuted Scientific Computing Lead Soundbite (Frames 0 - 684) */}
      <Sequence from={0} durationInFrames={scientificIntroDurationFrames} name="Scientific Lead Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act5_scientific_computing_intro.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, scientificIntroDurationFrames - 4, scientificIntroDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Part 1: Pricing Reality & Context Caching (Frames 684 - 2593) */}
      <Sequence from={vo1Start} durationInFrames={voPart1DurationFrames} name="VO Part 1: Pricing Reality">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act5_part1_pricing_reality.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. VO Part 2: Security & Outro Verdict (Frames 2593 - 4886) */}
      <Sequence from={vo2Start} durationInFrames={voPart2DurationFrames} name="VO Part 2: Security & Outro">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act5_part2_security_verdict_outro.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT AUDIO COLLISION)
          ZERO TALKING HEADS UNDER VOICEOVER: Pure Screencasts, Controls & Telemetry
          ALL SUBTITLES BLANKETED BY TelemetryCoverHUD (bottom: 35px)
          ========================================================================= */}

      {/* Cut 1: UNMUTED SCIENTIFIC COMPUTING LEAD (0 - 684 / dur: 684 / real: 684) */}
      <Sequence from={0} durationInFrames={scientificIntroDurationFrames} name="Cut 1: Scientific Computing Lead">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act5_scientific_computing_intro.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EngineerBadge
          name="Scientific Computing Lead"
          title="High-Performance Computing"
          team="FORTRAN MODERNIZATION"
          logoType="google"
          startFrame={15}
          durationInFrames={180}
        />
      </Sequence>

      {/* --- VO PART 1: PRICING REALITY & CONTEXT CACHING (PURE SCREENS / CONSOLES) --- */}
      {/* Cut 2: Google AI Studio Developer Console Interface (684 - 1300 / dur: 616 / real: 1517) */}
      <Sequence from={vo1Start} durationInFrames={616} name="Cut 2: AI Studio Console">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/08_gemini_argon_start_building_developer_api.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="GOOGLE AI STUDIO CONSOLE"
          title="Gemini 4 Argon Developer Access"
          metrics={['INPUT: $2 / 1M', 'CACHING: $0.10 / 1M', 'OUTPUT: $10 / 1M']}
          logoType="google"
          durationInFrames={616}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 3: Developer API Parameters & Autonomous Agent Loops (1300 - 1950 / dur: 650 / real: 1517) */}
      <Sequence from={vo1Start + 616} durationInFrames={650} name="Cut 3: Developer Code Execution">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/08_gemini_argon_start_building_developer_api.mp4')}
          startFrom={700}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="DEVELOPER API PARAMETERS"
          title="Thinking Token & Temperature Controls"
          metrics={['DYNAMIC BUDGET', 'EXTENDED REASONING', 'PARALLEL TOOL CALLS']}
          logoType="google"
          durationInFrames={650}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 4: Context Caching 95% Discount Controls (1950 - 2593 / dur: 643 / real: 4638) */}
      <Sequence from={vo1Start + 1266} durationInFrames={voPart1DurationFrames - 1266} name="Cut 4: Context Caching Controls">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={3600}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="CONTEXT CACHING ENGINE"
          title="95% Ingestion Cost Reduction"
          metrics={['1M TOKENS: $0.10', '1.2 QUERY PAYBACK', 'IN-MEMORY CACHE ACTIVE']}
          logoType="google"
          durationInFrames={voPart1DurationFrames - 1266}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* --- VO PART 2: SECURITY VERDICT & MASTER OUTRO --- */}
      {/* Cut 5: Planetary Orbital Astrophysics Simulation (2593 - 3300 / dur: 707 / real: 1517) */}
      <Sequence from={vo2Start} durationInFrames={707} name="Cut 5: Planetary Orbital Simulation">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/08_gemini_argon_start_building_developer_api.mp4')}
          startFrom={600}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ASTROPHYSICS SIMULATION"
          title="Multi-Agent Scientific Computing"
          metrics={['N-BODY SIMULATION', '0.7% INJECTION RATE', 'PRODUCTION READY']}
          logoType="google"
          durationInFrames={707}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 6: Workload Buying Decision Matrix (3300 - 4100 / dur: 800 / real: 5015) */}
      <Sequence from={vo2Start + 707} durationInFrames={800} name="Cut 6: Buying Decision Matrix">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/01_gemini_argon_modernizing_40_year_code.mp4')}
          startFrom={3300}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="WORKLOAD DECISION MATRIX"
          title="Autonomous Multi-Agent Production Verdict"
          metrics={['0.7% INJECTION RATE', 'PRODUCTION CERTIFIED', 'CONTEXT CACHING ENABLED']}
          logoType="google"
          durationInFrames={800}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 7: Master Documentary Outro & End Card (4100 - 4886 / dur: 786 / real: 1517) */}
      <Sequence from={vo2Start + 1507} durationInFrames={voPart2DurationFrames - 1507} name="Cut 7: Master Outro Backdrop">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/08_gemini_argon_start_building_developer_api.mp4')}
          startFrom={100}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          TELEMETRY OVERLAYS & DAVE2D HUD SPEC CARDS (<20% SCREEN OCCUPANCY)
          ========================================================================= */}

      {/* 1. Dave2D Spec Table: Transparent Pricing Breakdown (Frames 850 to 990) */}
      <Sequence from={850} durationInFrames={140} name="Transparent Pricing Card">
        <Dave2DSpecTable
          title="TRANSPARENT API PRICING SPECIFICATION"
          category="GOOGLE AI STUDIO RATES & CACHING ARBITRAGE"
          rows={[
            {
              label: 'Standard Input Tokens',
              value: '$2.00 / 1M TOKENS',
              subvalue: 'Raw prompt context ingestion rate',
            },
            {
              label: 'Context Caching Input Tokens',
              value: '$0.10 / 1M TOKENS',
              subvalue: '95% discount for cached codebases and system prompts',
              isHighlight: true,
            },
            {
              label: 'Output Generation Tokens',
              value: '$10.00 / 1M TOKENS',
              subvalue: 'Includes internal chain-of-thought reasoning tokens',
              isHighlight: true,
            },
            {
              label: 'Break-Even Threshold',
              value: '1.2 RECURSIVE QUERIES',
              subvalue: 'Context caching pays for itself on the second API call',
              isHighlight: true,
            },
          ]}
        />
      </Sequence>

      {/* 2. Dave2D Spec Table: Gray Swan Prompt Injection Security (Frames 2750 to 2890) */}
      <Sequence from={2750} durationInFrames={140} name="Security Audit Card">
        <Dave2DSpecTable
          title="GRAY SWAN ADVERSARIAL SECURITY AUDIT"
          category="INDIRECT PROMPT INJECTION DEFENSE"
          isComparison={true}
          columnAHeader="GEMINI 4 ARGON"
          columnBHeader="INDUSTRY AVERAGE"
          rows={[
            {
              label: 'Prompt Injection Exploit Rate',
              value: '0.7% (HARDENED)',
              competitorValue: '18.4% VULNERABLE',
              subvalue: 'Defends against malicious instructions hidden in code comments',
              isHighlight: true,
            },
            {
              label: 'Adversarial Jailbreak Resistance',
              value: '99.3% DEFENSE',
              competitorValue: '84.2% DEFENSE',
              subvalue: 'Tested across 15 multi-turn adversarial exploit vectors',
              isHighlight: true,
            },
            {
              label: 'Terminal Sandbox Isolation',
              value: 'CONTAINERIZED CLI',
              competitorValue: 'DIRECT HOST RISKS',
              subvalue: 'Strict execution sandboxing prevents unauthorized system access',
              isHighlight: true,
            },
            {
              label: 'Enterprise Verdict',
              value: 'PRODUCTION READY',
              competitorValue: 'EXPERIMENTAL ONLY',
              subvalue: 'Safe for autonomous multi-agent terminal execution',
            },
          ]}
        />
      </Sequence>

      {/* =========================================================================
          MASTER DOCUMENTARY OUTRO & SUBSCRIBE CALLOUT (Last 300 Frames: 4586 - 4886)
          ========================================================================= */}
      <Sequence from={outroStart} durationInFrames={300} name="Master Outro Card">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 60%, rgba(10, 16, 32, 0.85) 0%, rgba(6, 11, 20, 0.98) 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 60,
          }}
        >
          {/* Channel Brand Mark */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <Img
              src={staticFile('logo.png')}
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                marginRight: 16,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.6)',
              }}
            />
            <div
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.08em',
                fontFamily: 'Inter, -apple-system, sans-serif',
              }}
            >
              DREAMS UNTOLD
            </div>
          </div>

          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: 12,
              fontFamily: 'Inter, -apple-system, sans-serif',
            }}
          >
            SUBSCRIBE FOR INVESTIGATIVE TECH DEEP DIVES
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: '#94A3B8',
              letterSpacing: '0.02em',
              marginBottom: 36,
              fontFamily: 'Inter, -apple-system, sans-serif',
            }}
          >
            We investigate the engineering reality behind every major AI release.
          </div>

          {/* YouTube Subscribe & Bell Overlay */}
          <div style={{ marginBottom: 28 }}>
            <SubscribeOverlay
              startFrame={0}
              durationInFrames={300}
              dockPosition="bottom-center"
              style={{ position: 'relative', bottom: 'auto', left: 'auto', transform: 'none' }}
            />
          </div>

          {/* Bouncing Down Arrow & Link Hint */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              transform: `translateY(${arrowBounce}px)`,
              color: '#4285F4',
            }}
          >
            <DownArrowIcon size={28} color="#4285F4" style={{ marginRight: 12 }} />
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: '#8AB4F8',
                letterSpacing: '0.06em',
                fontFamily: 'Inter, -apple-system, sans-serif',
              }}
            >
              FULL BENCHMARK DATA IN DESCRIPTION BELOW
            </span>
            <DownArrowIcon size={28} color="#4285F4" style={{ marginLeft: 12 }} />
          </div>
        </div>
      </Sequence>
    </div>
  );
};
