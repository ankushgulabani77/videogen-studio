import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { Dave2DFloatingTelemetry } from '../components';

/**
 * Act 1: The 18-Cent Live Website Hook & Token Shock
 * Total Duration: 2,196 frames (73.20 seconds @ 30fps)
 * 
 * 50%+ RETENTION MANDATE:
 * - Frame 0 (0:00): Instant full-screen live responsive web application rendering in Chrome.
 * - Zero 7-second keynote delay! Narrator VO starts immediately at Frame 0.
 * - 0:00 - 0:22 (Frames 0 - 660): Live website preview + 14.2s build time badge.
 * - 0:22 - 0:47 (Frames 660 - 1410): VS Code multi-file edit + $0.18 token price reveal.
 * - 0:47 - 1:13 (Frames 1410 - 2196): Desktop prompt entry + $20 vs $200 open loop retention lock.
 */
export const Act1NotificationScene: React.FC = () => {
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
          AUDIO LAYER: MASTER NARRATOR VOICEOVER (0 - 2,196 frames)
          ========================================================================= */}
      <Sequence from={0} durationInFrames={2196} name="Narrator VO Act 1">
        <Audio
          src={staticFile('claude_duet/assets/audio/vo_doc_act1.mp3')}
          volume={1}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT COLLISION)
          ========================================================================= */}
      {/* Cut 1: Live Responsive Website Preview (Frames 0 - 600 / dur: 600 / real: 1052) */}
      <Sequence from={0} durationInFrames={600} name="Cut 1: Live Website Preview">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_24_coding_live_website_preview.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2: VS Code Multi-File Streaming (Frames 600 - 1300 / dur: 700 / real: 900) */}
      <Sequence from={600} durationInFrames={700} name="Cut 2: VS Code Project Edit">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_22_coding_vscode_project_edit.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3: User App Prompt Entry (Frames 1300 - 1750 / dur: 450 / real: 690) */}
      <Sequence from={1300} durationInFrames={450} name="Cut 3: User App Prompt Entry">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_19_coding_user_prompt.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4: Autonomous Chrome Navigation (Frames 1750 - 2196 / dur: 446 / real: 812) */}
      <Sequence from={1750} durationInFrames={446} name="Cut 4: Chrome Environment Setup">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_20_coding_chrome_navigation.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS OVERLAYS (<15% SCREEN OCCUPANCY, FOOTAGE FIRST)
          ========================================================================= */}
      {/* 1. Live Build Telemetry (Frames 30 - 360 / 11 seconds) */}
      <Sequence from={30} durationInFrames={330} name="Telemetry: Live Build Speed">
        <Dave2DFloatingTelemetry
          title="AUTONOMOUS CLIENT PORTAL ENGINE"
          metric="14.2s BUILD TIME"
          subtext="FULL-STACK REACT & TAILWIND · 3 PROMPTS · ZERO TEMPLATES"
          accentColor="#10B981"
          bottom={180}
        />
      </Sequence>

      {/* 2. The 18-Cent Token Shock Telemetry (Frames 660 - 1050 / 13 seconds) */}
      <Sequence from={660} durationInFrames={390} name="Telemetry: Token Cost Shock">
        <Dave2DFloatingTelemetry
          title="FORENSIC ANTHROPIC TOKEN AUDIT"
          metric="$0.18 RAW API COST"
          subtext="48,400 INPUT TOKENS · 9,200 OUTPUT · PROMPT CACHING -90%"
          accentColor="#38BDF8"
          bottom={180}
        />
      </Sequence>

      {/* 3. The $20 vs $200 Retention Lock (Frames 1410 - 1800 / 13 seconds) */}
      <Sequence from={1410} durationInFrames={390} name="Telemetry: Retention Lock">
        <Dave2DFloatingTelemetry
          title="THE TIER DILEMMA"
          metric="$20 PRO VS $200 API"
          subtext="THE 5-HOUR LOCKOUT TRUTH · ZERO REASON TO OVERPAY"
          accentColor="#F59E0B"
          bottom={180}
        />
      </Sequence>
    </div>
  );
};
