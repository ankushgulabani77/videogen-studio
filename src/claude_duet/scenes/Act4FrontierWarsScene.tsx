import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { Dave2DFloatingTelemetry } from '../components';

/**
 * Act 4: The 3 Claude Models (Why Opus is a $200 Trap vs Haiku)
 * Total Duration: 1,751 frames (58.36 seconds @ 30fps)
 * 
 * 50%+ RETENTION MANDATE:
 * - Demystifies the 3 running Claude models: Haiku vs Sonnet vs Opus.
 * - Exposes why paying $200 for Opus for coding is 5x more expensive and yields worse syntax.
 * - Shows where Claude 3.5 Haiku shines: $0.80/M input token backend pipelines.
 */
export const Act4FrontierWarsScene: React.FC = () => {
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
          AUDIO LAYER: MASTER NARRATOR VOICEOVER (0 - 1751 frames)
          ========================================================================= */}
      <Sequence from={0} durationInFrames={1751} name="Narrator VO Act 4">
        <Audio
          src={staticFile('claude_duet/assets/audio/vo_doc_act4.mp3')}
          volume={1}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT COLLISION)
          ========================================================================= */}
      {/* Cut 1: Spreadsheet Dense Data Processing (Frames 0 - 600 / dur: 600 / real: 660) */}
      <Sequence from={0} durationInFrames={600} name="Cut 1: Spreadsheet Read">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_10_operations_spreadsheet_read.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2: Complex Form Ingestion (Frames 600 - 1200 / dur: 600 / real: 902) */}
      <Sequence from={600} durationInFrames={600} name="Cut 2: Form Autofill Automation">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_12_operations_autofill_form.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3: Fast Portal Search & Extraction (Frames 1200 - 1751 / dur: 551 / real: 690) */}
      <Sequence from={1200} durationInFrames={551} name="Cut 3: Portal Search Pipeline">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_11_operations_portal_search.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS OVERLAYS (<15% SCREEN OCCUPANCY)
          ========================================================================= */}
      {/* 1. Opus Trap Telemetry (Frames 30 - 450 / 14 seconds) */}
      <Sequence from={30} durationInFrames={420} name="Telemetry: The Opus Trap">
        <Dave2DFloatingTelemetry
          title="THE $200 API TRAP"
          metric="OPUS COSTS 5X MORE"
          subtext="OPUS: $75/1M TOKENS · SONNET: $15/1M TOKENS · SONNET WINS BENCHMARKS"
          accentColor="#EF4444"
          bottom={180}
        />
      </Sequence>

      {/* 2. Haiku Backend Workhorse Telemetry (Frames 1200 - 1650 / 15 seconds) */}
      <Sequence from={1200} durationInFrames={450} name="Telemetry: Haiku Workhorse">
        <Dave2DFloatingTelemetry
          title="CLAUDE 3.5 HAIKU PIPELINE"
          metric="$0.80 / 1M TOKENS"
          subtext="CACHED INPUT $0.08 · INSTANT JSON PARSING & EXTRACTION"
          accentColor="#10B981"
          bottom={180}
        />
      </Sequence>
    </div>
  );
};
