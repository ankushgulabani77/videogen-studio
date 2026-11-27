import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import {
  Dave2DFloatingTelemetry,
  Dave2DDuetPricingScorecard,
  MasterDocumentaryEndCard,
} from '../components';

/**
 * Act 5: The Final Dave2D Decision Matrix & Outro
 * Total Duration: 2,284 frames (76.13 seconds @ 30fps)
 * 
 * 50%+ RETENTION MANDATE:
 * - Direct, high-density decision matrix: who needs $20 Pro vs who needs Sonnet API.
 * - Claude Code CLI in the terminal + Prompt Caching 90% discount.
 * - Outro debate callout: ChatGPT vs Claude Sonnet dev stacks.
 */
export const Act5BuyingVerdictScene: React.FC = () => {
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
          AUDIO LAYER: MASTER NARRATOR VOICEOVER (0 - 2,104 frames)
          ========================================================================= */}
      <Sequence from={0} durationInFrames={2104} name="Narrator VO Act 5">
        <Audio
          src={staticFile('claude_duet/assets/audio/vo_doc_act5.mp3')}
          volume={1}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT COLLISION)
          ========================================================================= */}
      {/* Cut 1: Claude Code CLI in Terminal (Frames 0 - 360 / dur: 360 / real: 362) */}
      <Sequence from={0} durationInFrames={360} name="Cut 1: Claude Code CLI">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/broll_05_claude_code_terminal.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2: Browser Setup & Live Execution (Frames 360 - 810 / dur: 450 / real: 453) */}
      <Sequence from={360} durationInFrames={450} name="Cut 2: Browser Setup">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_30_coding_browser_setup.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3: VS Code Real Development Edit (Frames 810 - 1460 / dur: 650 / real: 900) */}
      <Sequence from={810} durationInFrames={650} name="Cut 3: VS Code Development">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_22_coding_vscode_project_edit.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4: Live Responsive Portal Verification (Frames 1460 - 2104 / dur: 644 / real: 1052) */}
      <Sequence from={1460} durationInFrames={644} name="Cut 4: Portal Verification">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_24_coding_live_website_preview.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5: Title Lockup & Outro End Card (Frames 2104 - 2284 / dur: 180 / real: 165 + fade) */}
      <Sequence from={2104} durationInFrames={180} name="Cut 5: Title Lockup & End Card">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_03_duet_title_lockup.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <MasterDocumentaryEndCard />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS OVERLAYS (<15% SCREEN OCCUPANCY)
          ========================================================================= */}
      {/* 1. Claude Code CLI Telemetry (Frames 30 - 360 / 11 seconds) */}
      <Sequence from={30} durationInFrames={330} name="Telemetry: Claude Code CLI">
        <Dave2DFloatingTelemetry
          title="DEVELOPER WORKFLOW ENGINE"
          metric="CLAUDE CODE CLI"
          subtext="PROMPT CACHING -90% · DIRECT TERMINAL & BASH EXECUTION"
          accentColor="#10B981"
          bottom={180}
        />
      </Sequence>

      {/* 2. Dave2D Final Decision Matrix (Frames 810 - 1350 / 18 seconds) */}
      <Sequence from={810} durationInFrames={540} name="Telemetry: Final Decision Scorecard">
        <Dave2DDuetPricingScorecard />
      </Sequence>
    </div>
  );
};
