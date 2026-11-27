import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TESLA_TOKENS, TESLA_SPRINGS } from '../types';

export interface DreamsUntoldSubscribeHookBadgeProps {
  durationInFrames?: number;
}

/**
 * DreamsUntoldSubscribeHookBadge — Channel Logo & Animated Subscribe Request
 * Displayed during the launch hook of the video.
 * Features:
 * - Dreams Untold authentic brand emblem with custom vector icon.
 * - Bold channel title & investigative category pill.
 * - Dynamic red "SUBSCRIBE" button with animated bell chime wiggle.
 * - Snappy spring entrance and smooth exit.
 */
export const DreamsUntoldSubscribeHookBadge: React.FC<DreamsUntoldSubscribeHookBadgeProps> = ({
  durationInFrames = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (from top-right)
  const enterSpring = spring({
    frame,
    fps,
    config: TESLA_SPRINGS.snappy,
  });

  // Exit interpolation
  const exitStart = Math.max(0, durationInFrames - 15);
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [-25, 0]) - exitProgress * 25;

  // Bell chime wiggle animation (frames 30 to 60)
  const bellFrame = frame - 30;
  const bellWiggle =
    bellFrame >= 0 && bellFrame <= 30
      ? Math.sin(bellFrame * 0.8) * Math.max(0, (30 - bellFrame) / 30) * 14
      : 0;

  // Subscribe button pulse
  const subPulse = Math.sin(frame * 0.15) * 0.03 + 1.0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 60,
        right: 70,
        pointerEvents: 'none',
        zIndex: 65,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          backgroundColor: 'rgba(11, 14, 20, 0.88)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRight: `4px solid ${TESLA_TOKENS.TESLA_RED}`,
          borderRadius: 8,
          padding: '12px 20px',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Channel Emblem / Logo */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            backgroundColor: TESLA_TOKENS.TESLA_RED,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 16px ${TESLA_TOKENS.TESLA_RED}`,
            flexShrink: 0,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {/* Play/Documentary Hexagon Monogram */}
            <path
              d="M12 2L21 7V17L12 22L3 17V7L12 2Z"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="10 8 16 12 10 16" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Channel Wordmark & Identity */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: '0.08em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              DREAMS UNTOLD
            </span>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: TESLA_TOKENS.TELEMETRY_CYAN,
                boxShadow: `0 0 6px ${TESLA_TOKENS.TELEMETRY_CYAN}`,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'rgba(255, 255, 255, 0.55)',
              textTransform: 'uppercase',
            }}
          >
            INVESTIGATIVE DEEP DIVES
          </span>
        </div>

        {/* Animated Subscribe Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: TESLA_TOKENS.TESLA_RED,
            padding: '8px 16px',
            borderRadius: 6,
            boxShadow: `0 4px 14px rgba(232, 33, 39, 0.5)`,
            transform: `scale(${subPulse})`,
          }}
        >
          {/* Bell Icon with wiggle */}
          <span
            style={{
              display: 'inline-block',
              transform: `rotate(${bellWiggle}deg)`,
              transformOrigin: 'top center',
              fontSize: 14,
            }}
          >
            🔔
          </span>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: '0.12em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            SUBSCRIBE
          </span>
        </div>
      </div>
    </div>
  );
};
