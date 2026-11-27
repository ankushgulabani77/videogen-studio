import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface EndScreenBridgePortalProps {
  /** Title of the chained next video */
  nextVideoTitle?: string;
  /** Estimated duration of next video (e.g. "12:45" or "14:18") */
  nextVideoDuration?: string;
  /** Topic/Category badge (e.g. "DEEP DIVE INVESTIGATION", "HARDWARE BENCHMARK") */
  nextVideoCategory?: string;
  /** High-stakes bridge hook explaining why the viewer must watch this next */
  bridgeDescription?: string;
  /** Custom preview thumbnail URL or gradient fallback */
  thumbnailUrl?: string;
  /** Eyebrow kicker label */
  kicker?: string;
  /** Countdown duration in seconds (default 5) */
  countdownSeconds?: number;
  /** Channel name branding */
  channelName?: string;
  /** Total lifespan in frames (default 150 = 5s @ 30fps) */
  durationInFrames?: number;
  /** Theme selection */
  theme?: MotionTheme;
}

export const EndScreenBridgePortal: React.FC<EndScreenBridgePortalProps> = ({
  nextVideoTitle = "Inside TSMC's 2nm Cleanroom: Why Silicon Is Hitting the Heat Wall",
  nextVideoDuration = '14:22',
  nextVideoCategory = 'ARCHITECTURAL DEEP DIVE',
  bridgeDescription = 'We spent 3 weeks auditing the unreleased thermal dissipation telemetry. Here is the engineering reality nobody is talking about.',
  thumbnailUrl,
  kicker = 'UP NEXT IN THE INVESTIGATION',
  countdownSeconds = 5,
  channelName = 'Dreams Untold',
  durationInFrames = 150,
  theme = THEMES.anthropicObsidian,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // 1. ENTRANCE SPRING
  const entrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 140, mass: 0.9 },
  });

  const entranceScale = interpolate(entrance, [0, 1], [0.94, 1.0]);
  const entranceOpacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]);
  const entranceY = interpolate(entrance, [0, 1], [40, 0]);

  // 2. CONTINUOUS CINEMATIC CAMERA PUSH (Zero Static Holds Rule)
  // Subtle forward creep ensures the viewer never sees a frozen video player
  const cameraDriftScale = interpolate(frame, [0, durationInFrames], [1.0, 1.025]);
  const thumbnailDrift = interpolate(frame, [0, durationInFrames], [1.0, 1.06]);

  // 3. COUNTDOWN PROGRESS
  const totalFrames = durationInFrames;
  const countdownProgress = Math.min(1, Math.max(0, frame / totalFrames));
  const remainingSeconds = Math.max(1, Math.ceil(countdownSeconds * (1 - countdownProgress)));

  // SVG Circular countdown calculation
  const circleRadius = 24;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference * countdownProgress;

  // Pulsing Play Button
  const playPulse = Math.sin((frame / 10) * Math.PI) * 0.08 + 1.0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 80px',
        pointerEvents: 'none',
        zIndex: 50,
        transform: `translateY(${entranceY}px) scale(${entranceScale * cameraDriftScale})`,
        opacity: entranceOpacity,
      }}
    >
      {/* Background cinematic vignette backing */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: theme.isLight
            ? 'radial-gradient(ellipse at 50% 50%, rgba(245, 245, 247, 0.92) 0%, rgba(230, 230, 235, 0.6) 80%, rgba(200, 200, 210, 0.8) 100%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(10, 12, 16, 0.92) 0%, rgba(6, 8, 12, 0.85) 75%, rgba(0, 0, 0, 0.95) 100%)',
          zIndex: -1,
        }}
      />

      {/* LUXURY DUAL-PANE BRIDGE CARD */}
      <div
        style={{
          width: '100%',
          maxWidth: 1380,
          borderRadius: 24,
          backgroundColor: theme.isLight
            ? 'rgba(255, 255, 255, 0.95)'
            : 'rgba(15, 18, 26, 0.90)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: theme.cardBorder,
          boxShadow: theme.cardShadow,
          padding: '40px 48px',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.9fr',
          gap: 48,
          alignItems: 'center',
        }}
      >
        {/* LEFT COLUMN: TITLE, HOOK & COUNTDOWN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* TOP EYEBROW + COUNTDOWN BADGE */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 9999,
                backgroundColor: theme.pillBg,
                border: theme.pillBorder,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: theme.accent,
                  boxShadow: `0 0 10px ${theme.accentGlow}`,
                }}
              />
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: theme.accent,
                }}
              >
                {kicker}
              </span>
            </div>

            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 13,
                fontWeight: 600,
                color: theme.textMuted,
                letterSpacing: '0.06em',
              }}
            >
              {channelName}
            </div>
          </div>

          {/* NEXT VIDEO HEADLINE */}
          <div
            style={{
              fontFamily: theme.fontSans,
              fontSize: 44,
              fontWeight: 900,
              color: theme.textPrimary,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
            }}
          >
            {nextVideoTitle}
          </div>

          {/* HOOK DESCRIPTION */}
          <div
            style={{
              fontFamily: theme.fontSans,
              fontSize: 18,
              color: theme.textSecondary,
              lineHeight: 1.45,
              fontWeight: 500,
            }}
          >
            {bridgeDescription}
          </div>

          {/* ANIMATED COUNTDOWN TIMER & AUTOPLAY CTA */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              paddingTop: 12,
              borderTop: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
            }}
          >
            {/* Circular Countdown Gauge */}
            <div style={{ position: 'relative', width: 60, height: 60 }}>
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle
                  cx="30"
                  cy="30"
                  r={circleRadius}
                  fill="none"
                  stroke={theme.isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}
                  strokeWidth="4"
                />
                <circle
                  cx="30"
                  cy="30"
                  r={circleRadius}
                  fill="none"
                  stroke={theme.accent}
                  strokeWidth="4"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  transform="rotate(-90 30 30)"
                />
              </svg>

              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: theme.fontMono,
                  fontSize: 18,
                  fontWeight: 900,
                  color: theme.textPrimary,
                }}
              >
                {remainingSeconds}s
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: theme.fontSans,
                  fontSize: 16,
                  fontWeight: 700,
                  color: theme.textPrimary,
                }}
              >
                Autoplay Bridge Active
              </span>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 12,
                  color: theme.textMuted,
                  letterSpacing: '0.04em',
                }}
              >
                Click preview to launch immediately
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 16:9 PREVIEW FRAME CARD */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 18,
            overflow: 'hidden',
            border: `1.5px solid ${theme.isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.14)'}`,
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#090B10',
          }}
        >
          {/* PREVIEW THUMBNAIL BACKGROUND OR PROCEDURAL VISUALIZER */}
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt={nextVideoTitle}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${thumbnailDrift})`,
              }}
            />
          ) : (
            // Procedural Architectural Cleanroom Visualizer
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 60% 40%, ${theme.accentGlow} 0%, rgba(10, 14, 22, 0.95) 70%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${thumbnailDrift})`,
              }}
            >
              {/* Subtle silicon circuit architecture silhouette */}
              <svg width="220" height="140" viewBox="0 0 220 140" fill="none" opacity="0.35">
                <rect x="20" y="20" width="180" height="100" rx="6" stroke={theme.accent} strokeWidth="1.5" />
                <rect x="40" y="40" width="60" height="60" rx="4" fill={theme.accent} fillOpacity="0.2" />
                <rect x="120" y="40" width="60" height="26" rx="4" fill={theme.accent} fillOpacity="0.15" />
                <rect x="120" y="74" width="60" height="26" rx="4" fill={theme.accent} fillOpacity="0.15" />
                <path d="M100 50H120M100 85H120" stroke={theme.accent} strokeWidth="1.5" />
              </svg>
            </div>
          )}

          {/* CATEGORY PILL (TOP-LEFT) */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: 14,
              padding: '5px 12px',
              borderRadius: 6,
              backgroundColor: 'rgba(0, 0, 0, 0.78)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              fontFamily: theme.fontMono,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: theme.accent,
              textTransform: 'uppercase',
            }}
          >
            {nextVideoCategory}
          </div>

          {/* DURATION BADGE (BOTTOM-RIGHT) */}
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              right: 14,
              padding: '4px 10px',
              borderRadius: 6,
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              fontFamily: theme.fontMono,
              fontSize: 13,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            {nextVideoDuration}
          </div>

          {/* CENTER PLAY BUTTON */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              backgroundColor: theme.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 28px ${theme.accentGlow}, 0 8px 24px rgba(0,0,0,0.6)`,
              transform: `scale(${playPulse})`,
              zIndex: 2,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <polygon points="7,4 20,12 7,20" fill={theme.isLight ? '#FFFFFF' : '#0B0D12'} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
