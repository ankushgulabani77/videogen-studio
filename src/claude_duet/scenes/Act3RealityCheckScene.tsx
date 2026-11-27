import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { Dave2DFloatingTelemetry } from '../components';

/**
 * Act 3: The $20 vs $200 Dilemma & The 5-Hour Lockout Truth
 * Total Duration: 1,569 frames (52.31 seconds @ 30fps)
 * 
 * 50%+ RETENTION MANDATE:
 * - Solves the #1 frustration of Claude users: hitting rate limits on the $20 Pro plan.
 * - Demystifies context window accumulation (re-reading conversation history).
 * - Delivers the actionable 5-second fix: Projects + modular component chats.
 */
export const Act3RealityCheckScene: React.FC = () => {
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
          AUDIO LAYER: MASTER NARRATOR VOICEOVER (0 - 1569 frames)
          ========================================================================= */}
      <Sequence from={0} durationInFrames={1569} name="Narrator VO Act 3">
        <Audio
          src={staticFile('claude_duet/assets/audio/vo_doc_act3.mp3')}
          volume={1}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT COLLISION)
          ========================================================================= */}
      {/* Cut 1: Lockout Gate & Permission Screen (Frames 0 - 300 / dur: 300 / real: 300) */}
      <Sequence from={0} durationInFrames={300} name="Cut 1: Rate Limit Lockout Gate">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_06_permission_gate_buttons.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2: Multi-File Context Bloat (Frames 300 - 900 / dur: 600 / real: 900) */}
      <Sequence from={300} durationInFrames={600} name="Cut 2: Project Files Context Bloat">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_21_coding_vscode_file_dialog.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3: Terminal Modular Workflow (Frames 900 - 1569 / dur: 669 / real: 902) */}
      <Sequence from={900} durationInFrames={669} name="Cut 3: Modular Project Execution">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_23_coding_terminal_execution.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS OVERLAYS (<15% SCREEN OCCUPANCY)
          ========================================================================= */}
      {/* 1. Rate Limit Warning Telemetry (Frames 30 - 330 / 10 seconds) */}
      <Sequence from={30} durationInFrames={300} name="Telemetry: Rate Limit Truth">
        <Dave2DFloatingTelemetry
          title="THE 5-HOUR LOCKOUT SCREEN"
          metric="CONTEXT TOKEN BLOAT"
          subtext="NOT MESSAGE COUNT · RE-SUBMITTING 100K+ CONVERSATION HISTORY"
          accentColor="#EF4444"
          bottom={180}
        />
      </Sequence>

      {/* 2. The 5-Second Fix Telemetry (Frames 900 - 1400 / 16.6 seconds) */}
      <Sequence from={900} durationInFrames={500} name="Telemetry: 4X Coding Capacity">
        <Dave2DFloatingTelemetry
          title="THE 5-SECOND CHAT FIX"
          metric="4X CODING CAPACITY"
          subtext="CLAUDE PROJECTS · MODULAR COMPONENT THREADS · ZERO LOCKOUTS"
          accentColor="#10B981"
          bottom={180}
        />
      </Sequence>
    </div>
  );
};
