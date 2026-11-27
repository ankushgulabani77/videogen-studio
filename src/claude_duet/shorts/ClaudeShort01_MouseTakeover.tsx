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
import { ShortsHeader, ShortsTelemetryCard, ShortsCaption } from '../../shared/shorts/ShortsUI';
import { ShortsStartSubscribeBadge } from '../../robotics_war/components/ShortsSubscribeAndWatchFull';

/**
 * Claude Duet — Short #1: Claude Just Took Over My Mouse
 * Resolution: 1080x1920 @ 30fps
 * Total Duration: 853 frames (28.43s)
 *
 * Flow:
 * - 0:00 - 0:05.0 (0 - 150): UNMUTED Alex Albert: "Watch what happens to my mouse right now... I'm not touching anything."
 * - 0:05.0 - 0:23.3 (150 - 698): VO (Vision perception loop, multi-step PDF form filling, Slack sync)
 * - 0:23.3 - 0:28.43 (698 - 853): VO Loop Outro ("Terrifying the first time you see it... watch this")
 * - Infinite retention loop directly back to frame 0!
 */
export const CLAUDE_SHORT_01_DURATION = 853;

export const ClaudeShort01_MouseTakeover: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A080C', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* =========================================================================
          AMBIENT LAYER: Dynamic Blurred Backdrop
          ========================================================================= */}
      <AbsoluteFill style={{ filter: 'blur(28px) brightness(0.55)', transform: 'scale(1.2)' }}>
        {frame < 150 ? (
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/unmuted_01_alex_laptop_hook.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : frame < 540 ? (
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_04_health_permit_drafting.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : (
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_07_slack_sync_soundbite.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        )}
      </AbsoluteFill>

      {/* Radial vignette scrim */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,8,12,0.3) 0%, rgba(10,8,12,0.92) 80%)',
          pointerEvents: 'none',
        }}
      />

      {/* =========================================================================
          CENTER VIDEO VIEWPORT (Native 16:9 in 9:16 Sweet Spot)
          Docked from y=360 to y=1160 (height: 800px) with sleek border
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '94%',
          maxWidth: 960,
          height: 800,
          borderRadius: 20,
          overflow: 'hidden',
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.95), 0 0 40px rgba(249, 115, 22, 0.18)',
          backgroundColor: '#000000',
          zIndex: 40,
        }}
      >
        {/* Cut 1: Alex Albert Hook (0 - 150 / 5.0s) */}
        <Sequence from={0} durationInFrames={150} name="Alex Albert Hands-Free">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/unmuted_01_alex_laptop_hook.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 2: Health Permit Drafting in Safari (150 - 390 / 8.0s) */}
        <Sequence from={150} durationInFrames={240} name="Claude Autofill Workflow">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_04_health_permit_drafting.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 3: Security Permission Gate (390 - 540 / 5.0s) */}
        <Sequence from={390} durationInFrames={150} name="Permission Gate">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/broll_04_phone_permission_gate.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 4: Slack Auto-Sync (540 - 698 / 5.27s) */}
        <Sequence from={540} durationInFrames={158} name="Slack Auto Sync">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_07_slack_sync_soundbite.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 5: Alex Trackpad Macro Close-Up (698 - 853 / 5.18s) */}
        <Sequence from={698} durationInFrames={155} name="Hands Off Trackpad">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/unmuted_01_alex_laptop_hook.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={10}
            muted
          />
        </Sequence>
      </div>

      {/* =========================================================================
          AUDIO ORCHESTRATION
          ========================================================================= */}
      {/* 1. Alex Albert Unmuted Hook */}
      <Sequence from={0} durationInFrames={150} name="Audio: Alex Albert Hook">
        <Audio
          src={staticFile('claude_duet/assets/audio/unmuted_01_alex_laptop_hook.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, 146, 150], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Body (Vision perception loop & bureaucratic autonomy) */}
      <Sequence from={150} durationInFrames={548} name="Audio: VO Claude Mouse">
        <Audio
          src={staticFile('claude_duet/assets/audio/shorts/vo_short01_mouse.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. VO Loop Outro */}
      <Sequence from={698} durationInFrames={155} name="Audio: VO Loop Outro">
        <Audio
          src={staticFile('claude_duet/assets/audio/shorts/vo_short01_mouse_loop.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* Ambient background score */}
      <Audio
        src={staticFile('claude_duet/assets/audio/master_documentary_soundtrack.mp3')}
        volume={0.12}
      />

      {/* =========================================================================
          TOP HEADER HOOK (Sticky at top: 240px)
          ========================================================================= */}
      <ShortsHeader
        category="ANTHROPIC // CLAUDE DUET"
        title="AI Just Took Over My Laptop"
        accentColor="#F97316"
      />

      {/* Channel Subscribe Badge (Frames 30 - 180) */}
      <ShortsStartSubscribeBadge />

      {/* =========================================================================
          DYNAMIC CAPTIONS (bottom: 740px)
          ========================================================================= */}
      {frame < 150 && (
        <ShortsCaption
          text="Watch my mouse... I'm not touching anything"
          highlightWord="not touching"
          accentColor="#F97316"
        />
      )}
      {frame >= 150 && frame < 330 && (
        <ShortsCaption
          text="Claude is no longer trapped in a browser chat"
          highlightWord="no longer"
          accentColor="#38BDF8"
        />
      )}
      {frame >= 330 && frame < 520 && (
        <ShortsCaption
          text="Reads screen coordinates and fills 30-min forms"
          highlightWord="30-min forms"
          accentColor="#22C55E"
        />
      )}
      {frame >= 520 && frame < 698 && (
        <ShortsCaption
          text="Syncs updates directly to Slack while you sleep"
          highlightWord="Slack"
          accentColor="#FACC15"
        />
      )}
      {frame >= 698 && (
        <ShortsCaption
          text="Terrifying the first time you see it... watch this"
          highlightWord="Terrifying"
          accentColor="#EF4444"
        />
      )}

      {/* =========================================================================
          LOWER-THIRD TELEMETRY CARDS (bottom: 500px)
          ========================================================================= */}
      {/* Card 0: Frame 0 Hook */}
      <ShortsTelemetryCard
        fromFrame={10}
        durationFrames={135}
        tag="ANTHROPIC COMPUTER USE"
        headline="Hands-Free Laptop Control"
        accentColor="#F97316"
        metrics={[
          { label: 'COORDINATE TRACKING', value: 'PIXEL EXACT', sub: 'Native macOS' },
          { label: 'HUMAN INTERACTION', value: '0 CLICKS', sub: 'Hands in the Air', highlight: true },
        ]}
      />

      {/* Card 1: Vision Perception Loop */}
      <ShortsTelemetryCard
        fromFrame={150}
        durationFrames={300}
        tag="COMPUTER USE 2.0"
        headline="Vision Perception Loop"
        accentColor="#F97316"
        metrics={[
          { label: 'COORDINATE TRACKING', value: 'PIXEL EXACT', sub: 'Native macOS' },
          { label: 'HUMAN INTERACTION', value: '0 CLICKS', sub: 'Fully Hands-Free', highlight: true },
        ]}
      />

      {/* Card 2: Cross-Application Sync */}
      <ShortsTelemetryCard
        fromFrame={460}
        durationFrames={230}
        tag="AUTONOMOUS ORCHESTRATION"
        headline="Cross-App Verification"
        accentColor="#22C55E"
        metrics={[
          { label: 'WORKFLOW', value: 'HEALTH PERMIT', sub: '3-Page Government Form' },
          { label: 'NOTIFICATION', value: 'SLACK BOT', sub: 'Auto-Dispatched', highlight: true },
        ]}
      />

      {/* Card 3: Retention Loop Bridge */}
      <ShortsTelemetryCard
        fromFrame={700}
        durationFrames={150}
        tag="ANTHROPIC FRONTIER"
        headline="Autonomous Agents"
        accentColor="#EF4444"
        metrics={[
          { label: 'PERCEPTION', value: '60 FPS', sub: 'Screen Capture' },
          { label: 'STATUS', value: 'ACTIVE', sub: 'Background Daemon', highlight: true },
        ]}
      />
    </AbsoluteFill>
  );
};
