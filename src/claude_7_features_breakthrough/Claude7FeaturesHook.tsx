import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { ChyronBadge } from './ChyronBadge';
import { ClaudeRoadmapFlat } from './ClaudeRoadmapFlat';

export const CLAUDE_7_HOOK_TOTAL_FRAMES = 1540; // 51.33s @ 30fps

export const Claude7FeaturesHook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          AUDIO LAYERS: -14 LUFS Voiceover + Ducked Bed
          ======================================================== */}
      <Audio
        src={staticFile('claude_7_features/assets/audio/hook_voiceover.wav')}
        volume={1.0}
      />

      {/* ========================================================
          CUT 01: CLAUDE MOTION & DASHBOARDS (Frames 0 -> 270 / 9.0s)
          Spoken: "Claude is no longer just a chatbot. Over the last 60 days,
          Anthropic quietly crossed the line into an entirely new operating system."
          Screen: 100% Native Claude Dashboards & Motion UI (Zero Faces)
          ======================================================== */}
      <Sequence from={0} durationInFrames={270}>
        <Cut01MotionScreen />
      </Sequence>

      {/* ========================================================
          CUT 02: CLAUDE DUET BACKGROUND AGENT (Frames 270 -> 595 / 10.83s)
          Spoken: "Most people are still using it like an expensive search bar.
          But under the hood, Anthropic rolled out seven major capabilities
          that take over entire workflows autonomously."
          Screen: 100% Native Claude Duet Background UI (Zero Faces)
          ======================================================== */}
      <Sequence from={270} durationInFrames={325}>
        <Cut02DuetScreen />
      </Sequence>

      {/* ========================================================
          CUT 03: CLAUDE CODE MODS (Frames 595 -> 855 / 8.67s)
          Spoken: "From generating keyframed motion graphics directly from raw data,
          to letting developers hack its terminal engine with custom TypeScript code mods..."
          Screen: 100% Native Claude Code Terminal Editing (Zero Faces)
          ======================================================== */}
      <Sequence from={595} durationInFrames={260}>
        <Cut03ModsScreen />
      </Sequence>

      {/* ========================================================
          CUT 04: CLAUDE CODE PROJECTS (Frames 855 -> 1125 / 9.0s)
          Spoken: "to coordinating multi-threaded engineering teams that write tests
          and open verified GitHub pull requests without you typing a single line."
          Screen: 100% Native Git Commit & Autonomous PR Summary (Zero Faces)
          ======================================================== */}
      <Sequence from={855} durationInFrames={270}>
        <Cut04ProjectsScreen />
      </Sequence>

      {/* ========================================================
          CUT 05: FLAT CLAUDE ROADMAP REVEAL (Frames 1125 -> 1540 / 13.83s)
          Spoken: "If you haven't seen these updates, you are competing against developers
          and creators who are already ten times faster. Today, we are doing a forensic
          breakdown of all seven breakthroughs with raw screen proof.
          Feature number one starts right now."
          Screen: 100% Flat Anthropic Claude OS Roadmap (Zero 3D Tilts, Zero Shadows)
          ======================================================== */}
      <Sequence from={1125} durationInFrames={415}>
        <Cut05RoadmapScreen />
      </Sequence>

      {/* Persistent Channel Header (Top Right — Flat Matte, Zero Shadows) */}
      <div
        style={{
          position: 'absolute',
          top: 36,
          right: 50,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 18px',
          borderRadius: 8,
          backgroundColor: '#181816',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          zIndex: 60,
        }}
      >
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 800,
            color: '#CC5A2B',
            letterSpacing: '0.12em',
          }}
        >
          ✻ DREAMS UNTOLD
        </span>
        <span style={{ color: 'rgba(255, 255, 255, 0.2)', fontSize: 13 }}>|</span>
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 14,
            fontWeight: 600,
            color: '#9E9E96',
          }}
        >
          FORENSIC TECH AUDIT
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ========================================================
// FLAT SUB-SCREENS (ZERO SHADOWS, PURE SCREEN RECORDINGS)
// ========================================================

const Cut01MotionScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 270], [1.0, 1.03], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <div style={{ width: '100%', height: '100%', transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <OffthreadVideo
          src={staticFile('claude_7_features/assets/footage/cut_01_motion_hook.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <ChyronBadge
        category="CRITICAL SYSTEM UPGRADE"
        headline="NOT A CHATBOT // CLAUDE OS"
        subline="Quietly Shipped Across 60 Days · Full Architecture Shift"
        delayFrames={10}
      />
    </AbsoluteFill>
  );
};

const Cut02DuetScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 325], [1.0, 1.03], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <div style={{ width: '100%', height: '100%', transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <OffthreadVideo
          src={staticFile('claude_7_features/assets/footage/cut_02_duet_hook.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <ChyronBadge
        category="FEATURE 2 PREVIEW"
        headline="CLAUDE DUET: BACKGROUND AGENT"
        subline="Executes While Phone Is Locked · Zero Manual Prompts"
        delayFrames={10}
      />
    </AbsoluteFill>
  );
};

const Cut03ModsScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 260], [1.0, 1.03], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <div style={{ width: '100%', height: '100%', transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <OffthreadVideo
          src={staticFile('claude_7_features/assets/footage/cut_03_mods_hook.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <ChyronBadge
        category="FEATURE 3 PREVIEW"
        headline="TERMINAL CODE MODS"
        subline="Custom TypeScript Plugins · Real-Time AST & Memory Hooks"
        delayFrames={10}
      />
    </AbsoluteFill>
  );
};

const Cut04ProjectsScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 270], [1.0, 1.03], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <div style={{ width: '100%', height: '100%', transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <OffthreadVideo
          src={staticFile('claude_7_features/assets/footage/cut_04_projects_hook.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <ChyronBadge
        category="FEATURE 4 PREVIEW"
        headline="PARALLEL AGENT SWARMS"
        subline="Coordinating Multi-File Engineering · Autonomous Verified PRs"
        delayFrames={10}
      />
    </AbsoluteFill>
  );
};

const Cut05RoadmapScreen: React.FC = () => {
  return (
    <AbsoluteFill>
      <ClaudeRoadmapFlat />

      <ChyronBadge
        category="FULL ROADMAP AUDIT"
        headline="ALL 7 REVOLUTIONARY CAPABILITIES"
        subline="Screen Proof · Forensic Economics · Zero Metaphorical B-Roll"
        delayFrames={15}
      />
    </AbsoluteFill>
  );
};
