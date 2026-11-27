import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  spring,
  useCurrentFrame,
  useVideoConfig,
  OffthreadVideo,
} from 'remotion';

import { ClaudeLogo } from '../claude_mcp_short/BrandLogos';

export const CLAUDE_COLLAB_DIRECT_DURATION = 4752; // 158.40s @ 30fps (2m 38.4s) — Continuous raw keynote cut

export const ClaudeCollabDirect2m38s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dynamic Camera Transform to follow on-screen action
  // 0 - 2730 (0s - 91s): Overview of chat, doc creation, and tracker
  // 2730 - 3450 (91s - 115s): Zoom in on the Share modal & 5 Roles dropdown
  // 3450 - 4080 (115s - 136s): Zoom in on the comment thread & "[x] Send to Claude"
  // 4080 - 4752 (136s - 158.4s): Zoom in on the bottom-right model picker ("Opus 5.5")
  let targetScale = 1.0;
  let targetOriginX = '50%';
  let targetOriginY = '50%';

  if (frame >= 2730 && frame < 3450) {
    // Zoom toward Share modal & Roles dropdown (center-right)
    targetScale = 1.15;
    targetOriginX = '65%';
    targetOriginY = '35%';
  } else if (frame >= 3450 && frame < 4080) {
    // Zoom toward Comment bubble & [x] Send to Claude (lower-right)
    targetScale = 1.25;
    targetOriginX = '75%';
    targetOriginY = '65%';
  } else if (frame >= 4080) {
    // Zoom toward Opus 5.5 model picker & telemetry (bottom-right)
    targetScale = 1.35;
    targetOriginX = '85%';
    targetOriginY = '88%';
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#0D0E11', overflow: 'hidden', color: '#F7F6F3' }}>
      {/* Background Ambience / Subtle Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 40%, rgba(217, 119, 87, 0.05) 0%, rgba(13, 14, 17, 0.95) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Persistent Top Bar with Brand & Model Status */}
      <TopEditorialHeader />

      {/* ========================================================
          CONTINUOUS 1080P MASTER VIDEO (ZERO FROZEN FRAMES)
          Plays the complete authentic keynote footage from 0 to 158.4s
          ======================================================== */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 54,
          right: 54,
          bottom: 110,
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.9), 0 1px 1px rgba(255, 255, 255, 0.1) inset',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          zIndex: 5,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: `scale(${targetScale})`,
            transformOrigin: `${targetOriginX} ${targetOriginY}`,
            transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <OffthreadVideo
            src={staticFile('claude_collab_long/assets/footage/claude_collab_master_1080p.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
            volume={0}
          />
        </div>

        {/* ========================================================
            SYNCHRONIZED EDITORIAL OVERLAYS (Exact Whisper Timing)
            ======================================================== */}

        {/* OVERLAY 1 (0.0s - 19.5s / Frames 0 to 585): 4 Active Team Cursors */}
        <Sequence from={0} durationInFrames={585}>
          <CursorPresenceBadge />
        </Sequence>

        {/* OVERLAY 2 (19.5s - 47.0s / Frames 585 to 1410): 5 Modalities + Slack & Drive Connectors */}
        <Sequence from={585} durationInFrames={825}>
          <ConnectorsOverlay />
        </Sequence>

        {/* OVERLAY 3 (47.0s - 91.0s / Frames 1410 to 2730): Persistent Cloud State Checkboxes */}
        <Sequence from={1410} durationInFrames={1320}>
          <PersistentStateOverlay />
        </Sequence>

        {/* OVERLAY 4 (91.0s - 115.0s / Frames 2730 to 3450): 5 Roles & Contributor Tier */}
        <Sequence from={2730} durationInFrames={720}>
          <RolesSpecOverlay />
        </Sequence>

        {/* OVERLAY 5 (115.0s - 136.0s / Frames 3450 to 4080): [x] Send to Claude Inline Execution */}
        <Sequence from={3450} durationInFrames={630}>
          <InlineExecutionOverlay />
        </Sequence>

        {/* OVERLAY 6 (136.0s - 158.4s / Frames 4080 to 672): Opus 5.5 Forensic Magnifier */}
        <Sequence from={4080} durationInFrames={672}>
          <OpusForensicOverlay />
        </Sequence>
      </div>

      {/* Floating Tactical Footer with Dynamic Act Titles */}
      <TacticalFooter currentFrame={frame} />

      {/* Master Voiceover Audio (-14 LUFS Normalized) */}
      <Audio src={staticFile('claude_collab_long/audio/direct_2m38s_vo.mp3')} volume={1} />
    </AbsoluteFill>
  );
};

// =========================================================================
// TOP EDITORIAL HEADER (Dave2D / Apple Keynote Style)
// =========================================================================
const TopEditorialHeader: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 24,
        left: 54,
        right: 54,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 50,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <ClaudeLogo size={32} />
        <span
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
          }}
        >
          Anthropic Claude
        </span>
        <span
          style={{
            padding: '3px 10px',
            backgroundColor: 'rgba(217, 119, 87, 0.15)',
            border: '1px solid rgba(217, 119, 87, 0.35)',
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 700,
            color: '#D97757',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          Multiplayer OS
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '6px 14px',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 20,
          backdropFilter: 'blur(10px)',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#10B981',
            boxShadow: '0 0 10px #10B981',
          }}
        />
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 13,
            color: 'rgba(255, 255, 255, 0.8)',
            fontWeight: 600,
          }}
        >
          DREAMS UNTOLD FORENSIC REPORT
        </span>
      </div>
    </div>
  );
};

// =========================================================================
// OVERLAY 1: LIVE CURSORS BADGE
// =========================================================================
const CursorPresenceBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 30,
        left: 36,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 20px',
        backgroundColor: 'rgba(15, 17, 23, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: 12,
        backdropFilter: 'blur(16px)',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 20}px)`,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', gap: 6 }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EC4899' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#8B5CF6' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
      </div>
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 16,
          fontWeight: 700,
          color: '#FFFFFF',
          letterSpacing: '0.02em',
        }}
      >
        4 Active Team Cursors: Sylvia · Kyra · Josefina · Zoe
      </span>
    </div>
  );
};

// =========================================================================
// OVERLAY 2: CONNECTORS OVERLAY
// =========================================================================
const ConnectorsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 30,
        left: 36,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 20px',
        backgroundColor: 'rgba(15, 17, 23, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: 12,
        backdropFilter: 'blur(16px)',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 20}px)`,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', gap: 8 }}>
        <span
          style={{
            padding: '3px 8px',
            backgroundColor: 'rgba(236, 72, 153, 0.18)',
            border: '1px solid rgba(236, 72, 153, 0.35)',
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 700,
            color: '#EC4899',
          }}
        >
          #SLACK: #product-team
        </span>
        <span
          style={{
            padding: '3px 8px',
            backgroundColor: 'rgba(59, 130, 246, 0.18)',
            border: '1px solid rgba(59, 130, 246, 0.35)',
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 700,
            color: '#3B82F6',
          }}
        >
          GOOGLE DRIVE
        </span>
      </div>
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 15,
          fontWeight: 700,
          color: '#FFFFFF',
        }}
      >
        Syncs owners & deliverables directly into doc
      </span>
    </div>
  );
};

// =========================================================================
// OVERLAY 3: PERSISTENT STATE OVERLAY
// =========================================================================
const PersistentStateOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 30,
        left: 36,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 20px',
        backgroundColor: 'rgba(15, 17, 23, 0.92)',
        border: '1px solid rgba(16, 185, 129, 0.4)',
        borderRadius: 12,
        backdropFilter: 'blur(16px)',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 20}px)`,
        zIndex: 20,
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: 4,
          backgroundColor: '#10B981',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFF',
          fontSize: 13,
          fontWeight: 900,
        }}
      >
        ✓
      </span>
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 16,
          fontWeight: 700,
          color: '#FFFFFF',
        }}
      >
        Persistent Cloud Storage: Checkmarks Stay Saved Across Tab Closes
      </span>
    </div>
  );
};

// =========================================================================
// OVERLAY 4: 5 PERMISSION TIERS & CONTRIBUTOR SPEC OVERLAY
// =========================================================================
const RolesSpecOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 36,
        left: 36,
        width: 440,
        backgroundColor: 'rgba(15, 17, 23, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        padding: '22px 26px',
        opacity: entrance,
        transform: `translateX(${(1 - entrance) * -30}px)`,
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontSize: 12,
          fontWeight: 800,
          color: '#D97757',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: 10,
        }}
      >
        Access Control Architecture
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginBottom: 16 }}>
        5 Granular Permission Roles
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <RoleRowItem name="Owner" desc="Full edit access & manages team permissions" />
        <RoleRowItem name="Editor" desc="Full modification of code, layout & files" />
        <RoleRowItem
          name="Contributor"
          desc="Can enter data & check tasks, not the artifact code"
          highlight
        />
        <RoleRowItem name="Commenter" desc="Can leave feedback threads & prompts" />
        <RoleRowItem name="Viewer" desc="Read-only live visibility with zero edits" />
      </div>
    </div>
  );
};

const RoleRowItem: React.FC<{ name: string; desc: string; highlight?: boolean }> = ({
  name,
  desc,
  highlight,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        padding: highlight ? '8px 12px' : '2px 0',
        backgroundColor: highlight ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
        border: highlight ? '1px solid rgba(16, 185, 129, 0.35)' : 'none',
        borderRadius: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 15,
            fontWeight: 700,
            color: highlight ? '#10B981' : '#FFFFFF',
          }}
        >
          {name}
        </span>
        {highlight && (
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              color: '#10B981',
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              padding: '1px 6px',
              borderRadius: 4,
              letterSpacing: '0.04em',
            }}
          >
            SAFE FOR TEAMS
          </span>
        )}
      </div>
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 11,
          color: highlight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.6)',
          lineHeight: 1.3,
        }}
      >
        {desc}
      </span>
    </div>
  );
};

// =========================================================================
// OVERLAY 5: [X] SEND TO CLAUDE INLINE EXECUTION
// =========================================================================
const InlineExecutionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 95 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 36,
        left: 36,
        maxWidth: 480,
        backgroundColor: 'rgba(15, 17, 23, 0.94)',
        border: '1px solid rgba(217, 119, 87, 0.4)',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        padding: '20px 24px',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * -20}px)`,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: 4,
            backgroundColor: '#D97757',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFF',
            fontSize: 12,
            fontWeight: 900,
          }}
        >
          ✓
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            fontWeight: 800,
            color: '#FFFFFF',
          }}
        >
          [x] Send to Claude
        </span>
      </div>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 13,
          color: 'rgba(255, 255, 255, 0.85)',
          lineHeight: 1.45,
          margin: 0,
        }}
      >
        Rewrites the targeted calculation code directly from the comment bubble. Leaves every checked box and assignee completely untouched.
      </p>
    </div>
  );
};

// =========================================================================
// OVERLAY 6: OPUS 5.5 FORENSIC MAGNIFIER
// =========================================================================
const OpusForensicOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 36,
        left: 36,
        width: 440,
        backgroundColor: 'rgba(15, 17, 23, 0.94)',
        border: '2px solid #EF4444',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        padding: '22px 26px',
        boxShadow: '0 20px 60px rgba(239, 68, 68, 0.3)',
        opacity: entrance,
        transform: `scale(${entrance})`,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: '#EF4444',
            boxShadow: '0 0 10px #EF4444',
          }}
        />
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 12,
            fontWeight: 800,
            color: '#EF4444',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          Forensic Model Indicator
        </span>
      </div>

      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 32,
          fontWeight: 900,
          color: '#FFFFFF',
          letterSpacing: '-0.02em',
          marginBottom: 8,
        }}
      >
        OPUS 5.5 LEAKED
      </div>

      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 14,
          color: 'rgba(255, 255, 255, 0.8)',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          padding: '8px 12px',
          borderRadius: 8,
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        Telemetry: "Thought for 1s, used 2 integrations"
      </div>
    </div>
  );
};

// =========================================================================
// TACTICAL FOOTER WITH DYNAMIC SCENE TITLES
// =========================================================================
const TacticalFooter: React.FC<{ currentFrame: number }> = ({ currentFrame }) => {
  let actTitle = 'ACT 1: REAL-TIME CO-AUTHORING';
  let actAccent = '#FFFFFF';

  if (currentFrame >= 585 && currentFrame < 1410) {
    actTitle = 'ACT 2: WORKSPACE CONNECTORS (SLACK & DRIVE)';
    actAccent = '#3B82F6';
  } else if (currentFrame >= 1410 && currentFrame < 2730) {
    actTitle = 'ACT 3: PERSISTENT CLOUD STATE CHECKBOXES';
    actAccent = '#10B981';
  } else if (currentFrame >= 2730 && currentFrame < 3450) {
    actTitle = 'ACT 4: 5 GRANULAR ROLES & THE CONTRIBUTOR TIER';
    actAccent = '#10B981';
  } else if (currentFrame >= 3450 && currentFrame < 4080) {
    actTitle = 'ACT 5: [x] SEND TO CLAUDE INLINE EXECUTION';
    actAccent = '#D97757';
  } else if (currentFrame >= 4080) {
    actTitle = 'ACT 6: OPUS 5.5 FORENSIC LEAK & VERDICT';
    actAccent = '#EF4444';
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 36,
        left: 54,
        right: 54,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 50,
      }}
    >
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 22,
          fontWeight: 800,
          color: '#FFFFFF',
          letterSpacing: '-0.02em',
        }}
      >
        LIVE INSIDE ANTHROPIC CLAUDE
      </span>
      <span
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 16,
          color: actAccent,
          fontWeight: 700,
        }}
      >
        {actTitle}
      </span>
    </div>
  );
};
