import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { THEMES } from '../themes';

// Group A: Hardware (Patterns 1–5)
import {
  AppleHardwareHeroTurnaround,
  Dave2DSpecsTable,
  HardwareTeardownExplodedView,
  PortAndConnectivityHUD,
  ThermalsAndFanAcoustics,
} from '../patterns/hardware';

// Group B: Workflows (Patterns 6–10)
import {
  TactileMacWindow,
  CinematicTerminal3D,
  InteractiveCursorFlyover,
  ParallaxToolOrbit,
  WorkflowAssemblyLine,
} from '../patterns/workflows';

// Group C: Benchmarks (Patterns 11–15)
import {
  RivalrySplitScreenFaceoff,
  BenchmarkLeaderboardBarChart,
  PricingSaaSKillerMatrix,
  TokenContextVisualizer,
  SpeedAndThroughputTachometer,
} from '../patterns/benchmarks';

// Group D: Architecture (Patterns 16–20)
import {
  DocumentHighlighter3D,
  SiliconFloorplanLithography,
  DualBrainNeuralFlow,
  RedactedEvidenceStamp,
  TimelineMilestoneScroller,
} from '../patterns/architecture';

// Group E: Conversion (Patterns 21–25)
import {
  KineticWordPunchSlam,
  NaturalActionPromptBar,
  BroadcastTelemetryHUD,
  DecisionVerdictMatrix,
  EndScreenBridgePortal,
} from '../patterns/conversion';

export const MASTER_SHOWCASE_25_DURATION = 1500; // 50 seconds @ 30fps (60 frames / 2.0s per pattern)

export const MasterMotionShowcase25: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070A10' }}>
      {/* ────────────────────────────────────────────────
          GROUP A: HARDWARE & PRODUCT HANDS-ON (0 - 300f)
          ──────────────────────────────────────────────── */}
      {/* 1. Apple Hardware Hero Turnaround (Apple Keynote White) */}
      <Sequence from={0} durationInFrames={60}>
        <AppleHardwareHeroTurnaround theme={THEMES.appleKeynote} />
      </Sequence>

      {/* 2. Dave2D Transparent Spec Table */}
      <Sequence from={60} durationInFrames={60}>
        <Dave2DSpecsTable theme={THEMES.dave2dMatte} />
      </Sequence>

      {/* 3. Hardware Teardown Exploded View */}
      <Sequence from={120} durationInFrames={60}>
        <HardwareTeardownExplodedView theme={THEMES.appleKeynote} />
      </Sequence>

      {/* 4. Port & Connectivity HUD */}
      <Sequence from={180} durationInFrames={60}>
        <PortAndConnectivityHUD theme={THEMES.appleKeynote} />
      </Sequence>

      {/* 5. Thermals & Fan Acoustics */}
      <Sequence from={240} durationInFrames={60}>
        <ThermalsAndFanAcoustics theme={THEMES.dave2dMatte} />
      </Sequence>

      {/* ────────────────────────────────────────────────
          GROUP B: SOFTWARE, AGENTS & WORKFLOWS (300 - 600f)
          ──────────────────────────────────────────────── */}
      {/* 6. Tactile macOS Window (Anthropic Obsidian) */}
      <Sequence from={300} durationInFrames={60}>
        <TactileMacWindow theme={THEMES.anthropicObsidian} />
      </Sequence>

      {/* 7. Cinematic 3D Terminal (Developer Terminal Retro) */}
      <Sequence from={360} durationInFrames={60}>
        <CinematicTerminal3D theme={THEMES.devTerminal} />
      </Sequence>

      {/* 8. Interactive Cursor Flyover */}
      <Sequence from={420} durationInFrames={60}>
        <InteractiveCursorFlyover theme={THEMES.anthropicObsidian} />
      </Sequence>

      {/* 9. Parallax Tool Orbit */}
      <Sequence from={480} durationInFrames={60}>
        <ParallaxToolOrbit theme={THEMES.googleQuantum} />
      </Sequence>

      {/* 10. Workflow Assembly Line */}
      <Sequence from={540} durationInFrames={60}>
        <WorkflowAssemblyLine theme={THEMES.anthropicObsidian} />
      </Sequence>

      {/* ────────────────────────────────────────────────
          GROUP C: BENCHMARKS & FACEOFFS (600 - 900f)
          ──────────────────────────────────────────────── */}
      {/* 11. Rivalry Split Screen Faceoff */}
      <Sequence from={600} durationInFrames={60}>
        <RivalrySplitScreenFaceoff theme={THEMES.openaiSlate} />
      </Sequence>

      {/* 12. Benchmark Leaderboard Bar Chart */}
      <Sequence from={660} durationInFrames={60}>
        <BenchmarkLeaderboardBarChart theme={THEMES.bloombergNavy} />
      </Sequence>

      {/* 13. Pricing SaaS Killer Matrix */}
      <Sequence from={720} durationInFrames={60}>
        <PricingSaaSKillerMatrix theme={THEMES.openaiSlate} />
      </Sequence>

      {/* 14. Token Context Visualizer */}
      <Sequence from={780} durationInFrames={60}>
        <TokenContextVisualizer theme={THEMES.googleQuantum} />
      </Sequence>

      {/* 15. Speed & Throughput Tachometer */}
      <Sequence from={840} durationInFrames={60}>
        <SpeedAndThroughputTachometer theme={THEMES.bloombergNavy} />
      </Sequence>

      {/* ────────────────────────────────────────────────
          GROUP D: ARCHITECTURE & INVESTIGATIVE (900 - 1200f)
          ──────────────────────────────────────────────── */}
      {/* 16. Document Highlighter 3D (Vox Dossier) */}
      <Sequence from={900} durationInFrames={60}>
        <DocumentHighlighter3D theme={THEMES.voxDossier} />
      </Sequence>

      {/* 17. Silicon Floorplan Lithography (TSMC) */}
      <Sequence from={960} durationInFrames={60}>
        <SiliconFloorplanLithography theme={THEMES.tsmcLithography} />
      </Sequence>

      {/* 18. Dual Brain Neural Flow (NVIDIA Foundry) */}
      <Sequence from={1020} durationInFrames={60}>
        <DualBrainNeuralFlow theme={THEMES.nvidiaFoundry} />
      </Sequence>

      {/* 19. Redacted Evidence Stamp */}
      <Sequence from={1080} durationInFrames={60}>
        <RedactedEvidenceStamp theme={THEMES.voxDossier} />
      </Sequence>

      {/* 20. Timeline Milestone Scroller */}
      <Sequence from={1140} durationInFrames={60}>
        <TimelineMilestoneScroller theme={THEMES.bloombergNavy} />
      </Sequence>

      {/* ────────────────────────────────────────────────
          GROUP E: CONVERSION & VIDEO UTILITY (1200 - 1500f)
          ──────────────────────────────────────────────── */}
      {/* 21. Kinetic Word Punch Slam */}
      <Sequence from={1200} durationInFrames={60}>
        <KineticWordPunchSlam theme={THEMES.appleKeynote} />
      </Sequence>

      {/* 22. Natural Action Prompt Bar */}
      <Sequence from={1260} durationInFrames={60}>
        <NaturalActionPromptBar theme={THEMES.anthropicObsidian} />
      </Sequence>

      {/* 23. Broadcast Telemetry HUD */}
      <Sequence from={1320} durationInFrames={60}>
        <BroadcastTelemetryHUD theme={THEMES.nvidiaFoundry} />
      </Sequence>

      {/* 24. Decision Verdict Matrix */}
      <Sequence from={1380} durationInFrames={60}>
        <DecisionVerdictMatrix theme={THEMES.dave2dMatte} />
      </Sequence>

      {/* 25. End Screen Bridge Portal */}
      <Sequence from={1440} durationInFrames={60}>
        <EndScreenBridgePortal theme={THEMES.anthropicObsidian} />
      </Sequence>
    </AbsoluteFill>
  );
};
