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

export const CLAUDE_COLLAB_DEEPDIVE_DURATION = 9269; // 308.95s @ 30fps (5m 09s)

export const ClaudeCollabDeepDive5m30s: React.FC = () => {
  const frame = useCurrentFrame();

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

      {/* Top Editorial Header */}
      <TopEditorialHeader />

      {/* ========================================================
          ACT 1: THE VALUE LOCK & OPEN LOOP (Frames 0 to 1950 / 0:00 - 1:05)
          - 0 to 450 (0s - 15s): Live 4-cursor co-authoring video
          - 450 to 960 (15s - 32s): 3 Core Superpowers kinetic breakdown
          - 960 to 1950 (32s - 65s): Single-Player Silo vs Multiplayer OS + Opus Sneak Peek
          ======================================================== */}
      <Sequence from={0} durationInFrames={450}>
        <VideoWindow
          startFrom={0}
          badge="4 Active Team Cursors: Sylvia · Kyra · Josefina · Zoe"
          badgeColor="#EC4899"
        />
      </Sequence>

      <Sequence from={450} durationInFrames={510}>
        <ThreeSuperpowersOverview />
      </Sequence>

      <Sequence from={960} durationInFrames={990}>
        <SinglePlayerVsMultiplayerCard />
      </Sequence>

      {/* ========================================================
          ACT 2: SUPERPOWER 1 — MULTIPLAYER & THE CONTRIBUTOR TIER (Frames 1950 to 4020 / 1:05 - 2:14)
          - 1950 to 2820 (65s - 94s): Live keynote footage of modalities & adding teammates
          - 2820 to 3660 (94s - 122s): Live keynote footage of roles modal + Dave2D 5 Roles Spec Card
          - 3660 to 4020 (122s - 134s): Contributor Tier Deep Dive (locks code, permits data)
          ======================================================== */}
      <Sequence from={1950} durationInFrames={870}>
        <VideoWindow
          startFrom={540}
          badge="5 Modalities: Docs, Slides, Designs, Animations, Dashboards"
          badgeColor="#3B82F6"
        />
      </Sequence>

      <Sequence from={2820} durationInFrames={840}>
        <VideoWindow
          startFrom={2850}
          badge="The Contributor Tier: Shared Data Access · Zero Code Risk"
          badgeColor="#10B981"
          overlayComponent={<FiveRolesSpecOverlay />}
          zoomOrigin="65% 35%"
          zoomScale={1.15}
        />
      </Sequence>

      <Sequence from={3660} durationInFrames={360}>
        <ContributorTierCard />
      </Sequence>

      {/* ========================================================
          ACT 3: SUPERPOWER 2 — "SEND TO CLAUDE" INLINE EXECUTION (Frames 4020 to 5550 / 2:14 - 3:05)
          - 4020 to 4710 (134s - 157s): Live video of comment bubble & [x] Send to Claude
          - 4710 to 5550 (157s - 185s): Surgical React AST Rewrite Architecture Diagram
          ======================================================== */}
      <Sequence from={4020} durationInFrames={690}>
        <VideoWindow
          startFrom={3660}
          badge="[x] Send to Claude: Isolated React AST Rewrite"
          badgeColor="#D97757"
          overlayComponent={<SendToClaudeAstOverlay />}
          zoomOrigin="75% 65%"
          zoomScale={1.25}
        />
      </Sequence>

      <Sequence from={4710} durationInFrames={840}>
        <AstCodeRewriteDiagram />
      </Sequence>

      {/* ========================================================
          RETENTION ACTION PROMPT (Frames 5550 to 6090 / 3:05 - 3:23)
          "If you track high-velocity AI releases like this, subscribe to Dreams Untold..."
          ======================================================== */}
      <Sequence from={5550} durationInFrames={540}>
        <RetentionSubscribeScene />
      </Sequence>

      {/* ========================================================
          ACT 4: SUPERPOWER 3 — PERSISTENT STATE & CONNECTORS (Frames 6090 to 7800 / 3:23 - 4:20)
          - 6090 to 6900 (203s - 230s): Live checkboxes saving to persistent storage
          - 6900 to 7800 (230s - 260s): Slack & Google Drive Architecture Card
          ======================================================== */}
      <Sequence from={6090} durationInFrames={810}>
        <VideoWindow
          startFrom={1950}
          badge="Persistent Cloud Database: Checkboxes & Badges Auto-Save"
          badgeColor="#10B981"
          overlayComponent={<PersistentStorageCallout />}
        />
      </Sequence>

      <Sequence from={6900} durationInFrames={900}>
        <ConnectorsArchitectureScene />
      </Sequence>

      {/* ========================================================
          ACT 5: THE FORENSIC LEAK & COMPETITOR FACEOFF (Frames 7800 to 9269 / 4:20 - 5:08.95)
          - 7800 to 8520 (260s - 284s): Opus 5.5 zoom & sub-second multi-tool reasoning
          - 8520 to 9269 (284s - 308.95s): Competitor Matrix (Notion AI vs Google Docs vs Copilot)
          ======================================================== */}
      <Sequence from={7800} durationInFrames={720}>
        <VideoWindow
          startFrom={4050}
          badge="Opus 5.5 Confirmed: 'Thought for 1s, used 2 integrations'"
          badgeColor="#EF4444"
          overlayComponent={<OpusLeakInspectorOverlay />}
          zoomOrigin="85% 88%"
          zoomScale={1.35}
        />
      </Sequence>

      <Sequence from={8520} durationInFrames={749}>
        <CompetitorFaceoffMatrix />
      </Sequence>

      {/* Floating Tactical Footer with Dynamic Act Titles */}
      <DeepDiveFooter currentFrame={frame} />

      {/* Master Voiceover Audio (-14 LUFS Normalized) */}
      <Audio src={staticFile('claude_collab_long/audio/deepdive_5m30s_vo.mp3')} volume={1} />
    </AbsoluteFill>
  );
};

// =========================================================================
// REUSABLE VIDEO WINDOW CONTAINER (Dave2D Hardware Canvas)
// Uses master 1080p CFR keynote with zero frozen frames
// =========================================================================
const VideoWindow: React.FC<{
  startFrom: number;
  badge?: string;
  badgeColor?: string;
  zoomScale?: number;
  zoomOrigin?: string;
  overlayComponent?: React.ReactNode;
}> = ({
  startFrom,
  badge,
  badgeColor = '#FFFFFF',
  zoomScale = 1.0,
  zoomOrigin = '50% 50%',
  overlayComponent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  return (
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
          transform: `scale(${zoomScale})`,
          transformOrigin: zoomOrigin,
        }}
      >
        <OffthreadVideo
          src={staticFile('claude_collab_long/assets/footage/claude_collab_master_1080p.mp4')}
          startFrom={startFrom}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
          volume={0}
        />
      </div>

      {badge && (
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            left: 36,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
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
          <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: badgeColor }} />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 16,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
            }}
          >
            {badge}
          </span>
        </div>
      )}

      {overlayComponent}
    </div>
  );
};

// =========================================================================
// ACT 1 OVERVIEW: 3 CORE SUPERPOWERS KINETIC CARD
// =========================================================================
const ThreeSuperpowersOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 90 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 54,
        right: 54,
        bottom: 110,
        backgroundColor: '#12141A',
        borderRadius: 20,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '50px 70px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        opacity: entrance,
        zIndex: 10,
      }}
    >
      <div
        style={{
          fontSize: 14,
          fontWeight: 800,
          color: '#D97757',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        Anthropic Breakthrough Architecture
      </div>
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 48,
          fontWeight: 900,
          color: '#FFFFFF',
          letterSpacing: '-0.03em',
          marginBottom: 40,
        }}
      >
        The 3 Core Superpowers
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
        <SuperpowerCard
          number="01"
          title="Multiplayer State"
          desc="Live team cursors across Docs, Slides, and React Dashboards with zero latency."
          accent="#EC4899"
        />
        <SuperpowerCard
          number="02"
          title="The Contributor Role"
          desc="5 granular permission tiers. Teammates can enter data without breaking code."
          accent="#10B981"
        />
        <SuperpowerCard
          number="03"
          title="Inline Execution"
          desc="Check 'Send to Claude' in comment threads. Surgical AST code updates."
          accent="#D97757"
        />
      </div>
    </div>
  );
};

const SuperpowerCard: React.FC<{ number: string; title: string; desc: string; accent: string }> = ({
  number,
  title,
  desc,
  accent,
}) => {
  return (
    <div
      style={{
        padding: '28px 24px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: `1px solid rgba(255, 255, 255, 0.08)`,
        borderTop: `3px solid ${accent}`,
        borderRadius: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, color: accent, fontWeight: 700 }}>
        SUPERPOWER {number}
      </span>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 24, fontWeight: 800, color: '#FFFFFF' }}>
        {title}
      </span>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5 }}>
        {desc}
      </span>
    </div>
  );
};

// =========================================================================
// SINGLE-PLAYER VS MULTIPLAYER OS CARD
// =========================================================================
const SinglePlayerVsMultiplayerCard: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 54,
        right: 54,
        bottom: 110,
        backgroundColor: '#12141A',
        borderRadius: 20,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '50px 70px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 800, color: '#D97757', letterSpacing: '0.1em', marginBottom: 16 }}>
        Paradigm Shift
      </div>
      <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 36 }}>
        From Single-Player Silos to Multiplayer OS
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        <div
          style={{
            padding: '32px 30px',
            backgroundColor: 'rgba(239, 68, 68, 0.04)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            borderRadius: 14,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, color: '#EF4444', letterSpacing: '0.08em', marginBottom: 12 }}>
            THE OLD WAY (AI SILOS)
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <li style={{ fontSize: 16, color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ color: '#EF4444', fontWeight: 800 }}>✕</span>
              Manual copy-paste code to teammates
            </li>
            <li style={{ fontSize: 16, color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ color: '#EF4444', fontWeight: 800 }}>✕</span>
              Browser refresh wipes all state & variables
            </li>
            <li style={{ fontSize: 16, color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ color: '#EF4444', fontWeight: 800 }}>✕</span>
              Non-technical edits break underlying code
            </li>
          </ul>
        </div>

        <div
          style={{
            padding: '32px 30px',
            backgroundColor: 'rgba(16, 185, 129, 0.05)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: 14,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, color: '#10B981', letterSpacing: '0.08em', marginBottom: 12 }}>
            THE NEW STANDARD (ANTHROPIC CLAUDE)
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <li style={{ fontSize: 16, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600 }}>
              <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
              4+ Live simultaneous colored cursors
            </li>
            <li style={{ fontSize: 16, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600 }}>
              <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
              Persistent cloud storage for form fields & state
            </li>
            <li style={{ fontSize: 16, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600 }}>
              <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
              Contributor Tier: data entry without code risk
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 5 ROLES SPEC OVERLAY (Dave2D Minimalist Translucent Spec Table)
// =========================================================================
const FiveRolesSpecOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 100 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 36,
        left: 36,
        width: 460,
        backgroundColor: 'rgba(15, 17, 23, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        padding: '24px 28px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 20}px)`,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 800, color: '#10B981', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Security & Access Architecture
        </span>
      </div>

      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 24, fontWeight: 800, color: '#FFFFFF', marginBottom: 16 }}>
        5 Granular Permission Tiers
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <RoleRow name="Owner" desc="Full administrative rights, billing & sharing control" />
        <RoleRow name="Editor" desc="Can prompt Claude, edit layout, and modify code" />
        <RoleRow name="Contributor" desc="Can input data, check boxes · BLOCKED from code edits" highlight />
        <RoleRow name="Commenter" desc="Can leave sticky comments & triggers for Claude" />
        <RoleRow name="Viewer" desc="Read-only access to compiled artifact output" />
      </div>
    </div>
  );
};

const RoleRow: React.FC<{ name: string; desc: string; highlight?: boolean }> = ({ name, desc, highlight }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 12px',
        borderRadius: 8,
        backgroundColor: highlight ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
        border: highlight ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid transparent',
      }}
    >
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 800, color: highlight ? '#10B981' : '#FFFFFF' }}>
        {name}
      </span>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: 'rgba(255, 255, 255, 0.7)', textAlign: 'right', maxWidth: 280 }}>
        {desc}
      </span>
    </div>
  );
};

// =========================================================================
// CONTRIBUTOR TIER DEEP DIVE CARD (Zero Code Risk)
// =========================================================================
const ContributorTierCard: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 54,
        right: 54,
        bottom: 110,
        backgroundColor: '#12141A',
        borderRadius: 20,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '50px 70px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 800, color: '#10B981', letterSpacing: '0.1em', marginBottom: 16 }}>
        Enterprise Safety Barrier
      </div>
      <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 24 }}>
        The Contributor Tier: Turning AI Prototypes Into Safe Tools
      </div>

      <p style={{ fontSize: 18, color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6, maxWidth: 900, marginBottom: 36 }}>
        Anyone managing a team knows the risk of letting non-engineers touch code-backed AI dashboards. A single accidental bracket deletion crashes the entire app. Tier 3 locks code modification while enabling full operational use.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        <div style={{ padding: '24px 28px', backgroundColor: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#10B981', marginBottom: 8 }}>✓ ALLOWED ACTIONS</div>
          <div style={{ fontSize: 14, color: '#FFFFFF', lineHeight: 1.6 }}>
            Toggle status checkboxes, type values into inputs, interact with sliders, update shared database state.
          </div>
        </div>

        <div style={{ padding: '24px 28px', backgroundColor: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#EF4444', marginBottom: 8 }}>✕ PHYSICALLY RESTRICTED</div>
          <div style={{ fontSize: 14, color: '#FFFFFF', lineHeight: 1.6 }}>
            Cannot modify JSX tags, cannot edit backend functions, cannot reprompt Claude to restructure the layout.
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// SEND TO CLAUDE AST OVERLAY
// =========================================================================
const SendToClaudeAstOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 100 } });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 36,
        right: 36,
        maxWidth: 500,
        backgroundColor: 'rgba(15, 17, 23, 0.94)',
        border: '1px solid #D97757',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        padding: '24px 28px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.85)',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 20}px)`,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#D97757' }} />
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 800, color: '#D97757', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Surgical AST Diff Execution
        </span>
      </div>

      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 800, color: '#FFFFFF', marginBottom: 8 }}>
        [x] Send to Claude
      </div>

      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45, margin: 0 }}>
        Claude parses the targeted component directly from the comment bubble. It rewrites only the requested logic while keeping all assignees, dates, and checkmarks completely untouched.
      </p>
    </div>
  );
};

// =========================================================================
// AST CODE REWRITE DIAGRAM (Eliminates the freeze and shows code architecture)
// =========================================================================
const AstCodeRewriteDiagram: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 54,
        right: 54,
        bottom: 110,
        backgroundColor: '#12141A',
        borderRadius: 20,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '50px 70px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 800, color: '#D97757', letterSpacing: '0.1em', marginBottom: 16 }}>
        Under The Hood
      </div>
      <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 32 }}>
        Surgical AST Code Updates vs Full App Rewrites
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        <div style={{ padding: '28px 30px', backgroundColor: 'rgba(239, 68, 68, 0.04)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#EF4444', letterSpacing: '0.08em', marginBottom: 12 }}>
            TRADITIONAL LLM WORKFLOW
          </div>
          <div style={{ fontSize: 15, color: '#E2E8F0', lineHeight: 1.6 }}>
            1. Copy feedback from colleague.<br />
            2. Re-explain full context in chat prompt.<br />
            3. AI rewrites all 600 lines from scratch.<br />
            4. <b>Result:</b> Existing checkmarks & dates erased!
          </div>
        </div>

        <div style={{ padding: '28px 30px', backgroundColor: 'rgba(217, 119, 87, 0.08)', border: '1px solid rgba(217, 119, 87, 0.35)', borderRadius: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#D97757', letterSpacing: '0.08em', marginBottom: 12 }}>
            CLAUDE NATIVE COMMENT TRIGGERS
          </div>
          <div style={{ fontSize: 15, color: '#FFFFFF', lineHeight: 1.6 }}>
            1. Highlight overdue tag inside document.<br />
            2. Type feedback & check <code>[x] Send to Claude</code>.<br />
            3. Claude compiles AST diff for just that calculation.<br />
            4. <b>Result:</b> Every single date & assignee preserved.
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// RETENTION SUBSCRIBE SCENE (Minute 3:05 - 3:23)
// =========================================================================
const RetentionSubscribeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 100 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 54,
        right: 54,
        bottom: 110,
        backgroundColor: '#12141A',
        borderRadius: 20,
        border: '1px solid rgba(217, 119, 87, 0.3)',
        padding: '50px 70px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        opacity: entrance,
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 800, color: '#D97757', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>
        Dreams Untold Tech Intelligence
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 48, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 20, maxWidth: 850 }}>
        Follow High-Velocity AI Releases As They Break
      </div>
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: 'rgba(255, 255, 255, 0.7)', maxWidth: 680, lineHeight: 1.6, marginBottom: 36 }}>
        Subscribe so you don't miss our hands-on engineering breakdowns, stress tests, and benchmark verifications when new models drop.
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          backgroundColor: '#FFFFFF',
          color: '#000000',
          padding: '16px 36px',
          borderRadius: 99,
          fontFamily: 'Inter, sans-serif',
          fontSize: 18,
          fontWeight: 800,
          boxShadow: '0 10px 40px rgba(255, 255, 255, 0.2)',
        }}
      >
        <span>Subscribe to Dreams Untold</span>
        <span style={{ fontSize: 20 }}>→</span>
      </div>
    </div>
  );
};

// =========================================================================
// PERSISTENT STORAGE CALLOUT OVERLAY
// =========================================================================
const PersistentStorageCallout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 100 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 36,
        right: 36,
        maxWidth: 440,
        backgroundColor: 'rgba(15, 17, 23, 0.94)',
        border: '1px solid rgba(16, 185, 129, 0.4)',
        borderRadius: 14,
        backdropFilter: 'blur(20px)',
        padding: '20px 24px',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * -20}px)`,
        zIndex: 20,
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 800, color: '#10B981', letterSpacing: '0.08em', marginBottom: 8 }}>
        Memory & Persistence
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, color: '#FFFFFF', marginBottom: 8 }}>
        Persistent Cloud Database
      </div>
      <p style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.45, margin: 0 }}>
        Every checkbox toggle and status badge is written to cloud storage. Teammates returning on Friday see all tasks checked off on Thursday.
      </p>
    </div>
  );
};

// =========================================================================
// CONNECTORS ARCHITECTURE SCENE (Slack + Google Drive + Retro Audit)
// =========================================================================
const ConnectorsArchitectureScene: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 54,
        right: 54,
        bottom: 110,
        backgroundColor: '#12141A',
        borderRadius: 20,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '50px 70px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 800, color: '#10B981', letterSpacing: '0.1em', marginBottom: 16 }}>
        Enterprise Integrations
      </div>
      <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 32 }}>
        Slack + Google Drive Connectors & Auto-Retro
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
        <ConnectorBlock
          name="Slack #product-team"
          status="Connected"
          desc="Auto-resolves task owners and deadlines directly from discussion channels."
          accent="#EC4899"
        />
        <ConnectorBlock
          name="Google Drive"
          status="Synced"
          desc="Flags carried-over deliverables and references prior sprint documentation."
          accent="#3B82F6"
        />
        <ConnectorBlock
          name="Instant Sprint Retro"
          status="Auto-Audit"
          desc="Audits all checkmarks on Friday and formats full sprint completion reports."
          accent="#10B981"
        />
      </div>
    </div>
  );
};

const ConnectorBlock: React.FC<{ name: string; status: string; desc: string; accent: string }> = ({
  name,
  status,
  desc,
  accent,
}) => {
  return (
    <div
      style={{
        padding: '28px 24px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: `1px solid rgba(255, 255, 255, 0.08)`,
        borderTop: `3px solid ${accent}`,
        borderRadius: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 800, color: '#FFFFFF' }}>
          {name}
        </span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: accent, fontWeight: 700 }}>
          {status}
        </span>
      </div>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5 }}>
        {desc}
      </span>
    </div>
  );
};

// =========================================================================
// OPUS LEAK INSPECTOR OVERLAY
// =========================================================================
const OpusLeakInspectorOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 100 } });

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
        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444', boxShadow: '0 0 10px #EF4444' }} />
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 800, color: '#EF4444', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Forensic Model Indicator
        </span>
      </div>

      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 32, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 8 }}>
        OPUS 5.5 LEAKED
      </div>

      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, color: 'rgba(255, 255, 255, 0.8)', backgroundColor: 'rgba(0, 0, 0, 0.4)', padding: '8px 12px', borderRadius: 8, border: '1px solid rgba(255, 255, 255, 0.1)' }}>
        Telemetry: "Thought for 1s, used 2 integrations"
      </div>
    </div>
  );
};

// =========================================================================
// COMPETITOR FACEOFF MATRIX (Act 5 Climax)
// =========================================================================
const CompetitorFaceoffMatrix: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: 54,
        right: 54,
        bottom: 110,
        backgroundColor: '#12141A',
        borderRadius: 20,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '40px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 800, color: '#D97757', letterSpacing: '0.1em', marginBottom: 12 }}>
        Industry Impact & Faceoff
      </div>
      <div style={{ fontSize: 36, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 30 }}>
        Claude Multiplayer vs. The Competition
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 16 }}>
        <MatrixHeader text="Capability" />
        <MatrixHeader text="Claude Artifacts" highlight />
        <MatrixHeader text="Notion AI" />
        <MatrixHeader text="Google Docs AI" />

        <MatrixRow label="Multiplayer Cursors" claude="✓ 4+ Live" notion="✓ Shared Text" gdocs="✓ Shared Text" />
        <MatrixRow label="Code-Safe Roles" claude="✓ Contributor Tier" notion="✕ Edit or View" gdocs="✕ Edit or View" />
        <MatrixRow label="Inline Comment Execution" claude="✓ [x] Send to Claude" notion="✕ Chat Only" gdocs="✕ Sidebar Only" />
        <MatrixRow label="Persistent App State" claude="✓ Interactive React" notion="✕ Static Blocks" gdocs="✕ Static Docs" />
      </div>
    </div>
  );
};

const MatrixHeader: React.FC<{ text: string; highlight?: boolean }> = ({ text, highlight }) => {
  return (
    <div
      style={{
        padding: '12px 16px',
        backgroundColor: highlight ? 'rgba(217, 119, 87, 0.2)' : 'rgba(255, 255, 255, 0.05)',
        border: highlight ? '1px solid #D97757' : '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 8,
        fontFamily: 'Inter, sans-serif',
        fontSize: 15,
        fontWeight: 800,
        color: highlight ? '#D97757' : '#FFFFFF',
        textAlign: 'center',
      }}
    >
      {text}
    </div>
  );
};

const MatrixRow: React.FC<{ label: string; claude: string; notion: string; gdocs: string }> = ({
  label,
  claude,
  notion,
  gdocs,
}) => {
  return (
    <>
      <div style={{ padding: '10px 14px', fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center' }}>
        {label}
      </div>
      <div style={{ padding: '10px 14px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: 6, color: '#10B981', fontSize: 14, fontWeight: 800, textAlign: 'center' }}>
        {claude}
      </div>
      <div style={{ padding: '10px 14px', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: 6, color: 'rgba(255, 255, 255, 0.6)', fontSize: 13, textAlign: 'center' }}>
        {notion}
      </div>
      <div style={{ padding: '10px 14px', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: 6, color: 'rgba(255, 255, 255, 0.6)', fontSize: 13, textAlign: 'center' }}>
        {gdocs}
      </div>
    </>
  );
};

// =========================================================================
// FLOATING TACTICAL FOOTER WITH DYNAMIC CHAPTERS
// =========================================================================
const DeepDiveFooter: React.FC<{ currentFrame: number }> = ({ currentFrame }) => {
  let activeTag = 'THE VALUE LOCK & OPEN LOOP';
  let activeSubtitle = 'ANTHROPIC MULTIPLAYER ARTIFACTS LAUNCH';

  if (currentFrame >= 1950 && currentFrame < 4020) {
    activeTag = 'SUPERPOWER 1: MULTIPLAYER & CONTRIBUTOR TIER';
    activeSubtitle = 'ZERO CODE RISK · LIVE TEAM PRESENCE';
  } else if (currentFrame >= 4020 && currentFrame < 6090) {
    activeTag = 'SUPERPOWER 2: INLINE COMMENT EXECUTION';
    activeSubtitle = '[x] SEND TO CLAUDE · SURGICAL AST CODE UPDATES';
  } else if (currentFrame >= 6090 && currentFrame < 7800) {
    activeTag = 'SUPERPOWER 3: MEMORY & PERSISTENT STORAGE';
    activeSubtitle = 'SLACK & DRIVE CONNECTORS · AUTO RETRO';
  } else if (currentFrame >= 7800) {
    activeTag = 'FORENSIC LEAK: OPUS 5.5 IN THE WILD';
    activeSubtitle = 'SUB-SECOND MULTI-TOOL REASONING CONFIRMED';
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: 54,
        right: 54,
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 50,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 20,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {activeTag}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 12,
            fontWeight: 700,
            color: '#D97757',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {activeSubtitle}
        </span>
      </div>
    </div>
  );
};

// =========================================================================
// TOP EDITORIAL HEADER
// =========================================================================
const TopEditorialHeader: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 24,
        left: 54,
        right: 54,
        height: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        backgroundColor: 'rgba(18, 20, 26, 0.85)',
        borderRadius: 12,
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(16px)',
        zIndex: 50,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <ClaudeLogo size={24} color="#D97757" />
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 16,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.02em',
          }}
        >
          Anthropic Claude
        </span>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11,
            fontWeight: 700,
            color: '#D97757',
            backgroundColor: 'rgba(217, 119, 87, 0.15)',
            padding: '4px 8px',
            borderRadius: 6,
            border: '1px solid rgba(217, 119, 87, 0.3)',
          }}
        >
          MULTIPLAYER OS
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.7)',
            letterSpacing: '0.06em',
          }}
        >
          DREAMS UNTOLD FORENSIC REPORT
        </span>
      </div>
    </div>
  );
};
