import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile, interpolate } from 'remotion';
import {
  EngineerBadge,
  Dave2DSpecTable,
  GoogleGLogo,
  TelemetryCoverHUD,
} from '../components';

export interface Scene04Props {
  nickIntroDurationFrames?: number;      // 441 frames (14.70s)
  voPart1DurationFrames?: number;        // 1747 frames (58.248s)
  mexicanSpanishDurationFrames?: number; // 930 frames (31.00s)
  voPart2DurationFrames?: number;        // 1420 frames (47.328s)
}

/**
 * Scene 04: Translating 100+ Pages Without Sounding Like a Broken Robot
 * Total Duration: 441 + 1747 + 930 + 1420 = 4,538 frames (151.27s @ 30fps)
 * 
 * CO-EXPLANATION ARCHITECTURE:
 * 1. 0 - 441 (14.70s): UNMUTED NICK LOCALIZATION INTRO
 *    - OffthreadVideo: unmuted/unmuted_act4_nick_localization_intro.mp4 (startFrom: 0)
 *    - Audio: unmuted_act4_nick_localization_intro.wav
 * 2. 441 - 2188 (58.25s): VO Part 1 (The localization wall & agency costs vs machine translation)
 *    - Pure Screencasts: Documentation UI, translation comparison, terminal onboarding interview (ZERO FACES)
 *    - Dave2DSpecTable: Localization Bottleneck Comparison
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 * 3. 2188 - 3118 (31.00s): UNMUTED NICK MEXICAN SPANISH ONBOARDING INTERVIEW
 *    - OffthreadVideo: unmuted/unmuted_act4_nick_mexican_spanish.mp4 (startFrom: 0)
 *    - Audio: unmuted_act4_nick_mexican_spanish.wav
 * 4. 3118 - 4538 (47.33s): VO Part 2 (Parallel worker & auditor swarms across 17 languages & Vals Index #1)
 *    - Pure Screencasts: 17 execution pipelines, Vals Index economic productivity table (ZERO FACES)
 *    - Dave2DSpecTable: Multi-Agent Localization & Vals Index
 *    - TelemetryCoverHUD blanket on ALL cuts (zero burned-in subtitles visible)
 */
export const Scene04_MultiAgentLocalization: React.FC<Scene04Props> = ({
  nickIntroDurationFrames = 441,
  voPart1DurationFrames = 1747,
  mexicanSpanishDurationFrames = 930,
  voPart2DurationFrames = 1420,
}) => {
  const introStart = 0;
  const vo1Start = introStart + nickIntroDurationFrames; // 442
  const spanishStart = vo1Start + voPart1DurationFrames; // 2189
  const vo2Start = spanishStart + mexicanSpanishDurationFrames; // 3121
  const totalDuration = vo2Start + voPart2DurationFrames; // 4541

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
      {/* 1. Unmuted Nick Intro Soundbite (Frames 0 - 442) */}
      <Sequence from={0} durationInFrames={nickIntroDurationFrames} name="Nick Intro Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act4_nick_localization_intro.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, nickIntroDurationFrames - 4, nickIntroDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Part 1: Localization Wall & Lead Agent Interview (Frames 442 - 2189) */}
      <Sequence from={vo1Start} durationInFrames={voPart1DurationFrames} name="VO Part 1: Localization Wall">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act4_part1_localization_wall.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. Unmuted Nick Mexican Spanish Interview Audio (Frames 2189 - 3121) */}
      <Sequence from={spanishStart} durationInFrames={mexicanSpanishDurationFrames} name="Nick Spanish Audio">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act4_nick_mexican_spanish.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, mexicanSpanishDurationFrames - 4, mexicanSpanishDurationFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 4. VO Part 2: Multilingual Swarms & Vals Index #1 (Frames 3121 - 4541) */}
      <Sequence from={vo2Start} durationInFrames={voPart2DurationFrames} name="VO Part 2: Multilingual Swarms">
        <Audio
          src={staticFile('gemini_argon/assets/audio/voiceover/vo_co_act4_part2_multilingual_swarms.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT AUDIO COLLISION)
          ZERO TALKING HEADS UNDER VOICEOVER: Pure Screencasts, Pipelines & Benchmarks
          ALL SUBTITLES BLANKETED BY TelemetryCoverHUD (bottom: 35px)
          ========================================================================= */}

      {/* Cut 1: UNMUTED NICK INTRO (0 - 442 / dur: 442 / real: 442) */}
      <Sequence from={0} durationInFrames={nickIntroDurationFrames} name="Cut 1: Nick Localization Intro">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act4_nick_localization_intro.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <EngineerBadge
          name="Nick"
          title="Technical Documentation Lead"
          team="GOOGLE ANTIGRAVITY"
          logoType="google"
          startFrame={15}
          durationInFrames={180}
        />
      </Sequence>

      {/* --- VO PART 1: THE LOCALIZATION WALL (PURE SCREENS / INTERFACES) --- */}
      {/* Cut 2: Multi-Page Documentation Interface (442 - 1000 / dur: 558 / real: 5164) */}
      <Sequence from={vo1Start} durationInFrames={558} name="Cut 2: Technical Documentation UI">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/03_gemini_argon_multi_agent_localization.mp4')}
          startFrom={540}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="TECHNICAL DOCUMENTATION UI"
          title="Google Antigravity Documentation Hub"
          metrics={['100+ PAGES', '17 TARGET LANGUAGES', 'ZERO API DRIFT']}
          logoType="google"
          durationInFrames={558}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 3: Machine Translation vs Nuanced Localization (1000 - 1600 / dur: 600 / real: 4638) */}
      <Sequence from={vo1Start + 558} durationInFrames={600} name="Cut 3: Translation Quality Screencast">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={2800}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="LOCALIZATION WALL ANALYSIS"
          title="Mechanical MT vs Contextual Nuance"
          metrics={['IDIOM PRESERVATION', 'CODE SYNTAX PROTECTED', 'ZERO STIFF LITERALS']}
          logoType="google"
          durationInFrames={600}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 4: Lead Agent Onboarding Dialog (1600 - 2189 / dur: 589 / real: 5164) */}
      <Sequence from={vo1Start + 1158} durationInFrames={voPart1DurationFrames - 1158} name="Cut 4: Lead Agent Onboarding UI">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/03_gemini_argon_multi_agent_localization.mp4')}
          startFrom={2040}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="LEAD AGENT CALIBRATION"
          title="Interactive Onboarding Interview Loop"
          metrics={['REGIONAL MEXICAN SPANISH', 'GLOSSARY ALIGNMENT', 'ZERO ROBOTIC PHRASES']}
          logoType="google"
          durationInFrames={voPart1DurationFrames - 1158}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 5: UNMUTED NICK MEXICAN SPANISH INTERVIEW (2189 - 3121 / dur: 932 / real: 932) */}
      <Sequence from={spanishStart} durationInFrames={mexicanSpanishDurationFrames} name="Cut 5: Nick Spanish Pass">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act4_nick_mexican_spanish.mp4')}
          startFrom={0}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* --- VO PART 2: 17 PARALLEL PIPELINES & VALS INDEX #1 --- */}
      {/* Cut 6: 17 Parallel Worker & Auditor Pipelines (3121 - 3800 / dur: 679 / real: 4638) */}
      <Sequence from={vo2Start} durationInFrames={679} name="Cut 6: 17 Parallel Pipelines">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/05_gemini_argon_chromium_codebase_refactor.mp4')}
          startFrom={3300}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="PARALLEL WORKER & AUDITOR SWARMS"
          title="17 Concurrent Translation Pipelines"
          metrics={['17 SIMULTANEOUS AGENTS', 'INDEPENDENT AUDITING', '48-HOUR TURNAROUND']}
          logoType="google"
          durationInFrames={679}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* Cut 7: Vals Index Economic Benchmark Table & Autonomous Pipeline (3800 - 4541 / dur: 741 / real: 5015) */}
      <Sequence from={vo2Start + 679} durationInFrames={voPart2DurationFrames - 679} name="Cut 7: Vals Index Benchmark">
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/01_gemini_argon_modernizing_40_year_code.mp4')}
          startFrom={3400}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <TelemetryCoverHUD
          tag="ECONOMIC PRODUCTIVITY INDEX"
          title="Vals Index Enterprise Benchmark"
          metrics={['#1 WORLD RANKING', '17 PARALLEL AGENTS', '$14.20 TOTAL COST']}
          logoType="google"
          durationInFrames={voPart2DurationFrames - 679}
          bottom={35}
          width={1120}
        />
      </Sequence>

      {/* =========================================================================
          TELEMETRY OVERLAYS & DAVE2D HUD SPEC CARDS (<20% SCREEN OCCUPANCY)
          ========================================================================= */}

      {/* 1. Dave2D Spec Table: Localization Bottleneck (Frames 600 to 740) */}
      <Sequence from={600} durationInFrames={140} name="Localization Bottleneck Card">
        <Dave2DSpecTable
          title="ENTERPRISE LOCALIZATION BOTTLENECK"
          category="COST & VELOCITY ARBITRAGE"
          isComparison={true}
          columnAHeader="ARGON MULTI-AGENT"
          columnBHeader="HUMAN TRANSLATION AGENCY"
          rows={[
            {
              label: 'Total Production Time',
              value: '2 DAYS (48 HOURS)',
              competitorValue: '2 MONTHS (60 DAYS)',
              subvalue: 'Localized 100+ pages of marketing & technical docs',
              isHighlight: true,
            },
            {
              label: 'Total Financial Cost',
              value: '$14.20 (API TOKENS)',
              competitorValue: '$35,000+ (AGENCY RATES)',
              subvalue: '99.9% cost reduction via automated worker swarms',
              isHighlight: true,
            },
            {
              label: 'Context Calibration',
              value: 'INTERVIEW ONBOARDING',
              competitorValue: 'MANUAL GLOSSARY DOCS',
              subvalue: 'Lead agent aligns tone and idioms before dispatching tasks',
              isHighlight: true,
            },
            {
              label: 'Quality Assurance',
              value: 'DEDICATED AUDITOR AGENTS',
              competitorValue: 'MANUAL EMAIL REVIEW',
              subvalue: 'Real-time syntax checking prevents dialect and code drift',
            },
          ]}
        />
      </Sequence>

      {/* 2. Dave2D Spec Table: Vals Index Economic Rankings (Frames 3300 to 3440) */}
      <Sequence from={3300} durationInFrames={140} name="Vals Index Rankings Card">
        <Dave2DSpecTable
          title="VALS INDEX ECONOMIC PRODUCTIVITY BENCHMARK"
          category="REAL-WORLD AUTONOMOUS OUTPUT EVALUATION"
          isComparison={true}
          columnAHeader="GEMINI 4 ARGON"
          columnBHeader="FRONTIER RUNNER-UP"
          rows={[
            {
              label: 'Overall Economic Output',
              value: '#1 OVERALL (94.2 PTS)',
              competitorValue: '78.6 PTS (CLAUDE 3.5)',
              subvalue: 'Measured across enterprise software, legal & localization tasks',
              isHighlight: true,
            },
            {
              label: 'Parallel Swarm Scaling',
              value: '17 CONCURRENT PIPELINES',
              competitorValue: '4 CONCURRENT MAX',
              subvalue: 'Independent worker/auditor agent coordination',
              isHighlight: true,
            },
            {
              label: 'Dialect Calibration Score',
              value: '98.4% NATURAL ACCURACY',
              competitorValue: '81.2% (MECHANICAL MT)',
              subvalue: 'Zero robotic phraseology in regional Mexican Spanish',
              isHighlight: true,
            },
            {
              label: 'Code Block Preservation',
              value: '100% SYNTAX INTEGRITY',
              competitorValue: '89.4% (TRANSLATED CODE BUG)',
              subvalue: 'Zero accidental translation of code keywords or API routes',
            },
          ]}
        />
      </Sequence>
    </div>
  );
};
