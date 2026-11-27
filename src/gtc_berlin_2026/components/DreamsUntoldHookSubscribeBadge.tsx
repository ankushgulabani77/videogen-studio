import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export interface DreamsUntoldHookSubscribeBadgeProps {
  durationInFrames?: number;
}

/**
 * DreamsUntoldHookSubscribeBadge — Broadcast Channel Logo & Animated Subscribe Request
 * Displayed during the launch hook thesis of the documentary.
 */
export const DreamsUntoldHookSubscribeBadge: React.FC<DreamsUntoldHookSubscribeBadgeProps> = ({
  durationInFrames = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring physics
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Exit interpolation (last 15 frames)
  const exitStart = Math.max(0, durationInFrames - 15);
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [-20, 0]) - exitProgress * 20;

  // Subscribe click state at frame 40
  const isSubscribed = frame >= 40;

  // Bell ring animation between frame 55 and 85
  const bellFrame = frame - 55;
  const isBellActive = frame >= 65;
  const bellRingAngle =
    bellFrame >= 0 && bellFrame <= 30
      ? Math.sin(bellFrame * 0.9) * Math.max(0, (30 - bellFrame) / 30) * 16
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 60,
        right: 80,
        pointerEvents: 'none',
        zIndex: 80,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          backgroundColor: 'rgba(8, 12, 22, 0.94)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRight: '4px solid #EF4444',
          borderRadius: 10,
          padding: '10px 20px',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.55)',
        }}
      >
        {/* Channel Official Logo */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(255, 255, 255, 0.25)',
            flexShrink: 0,
            backgroundColor: '#05070D',
          }}
        >
          <Img
            src={staticFile('logo.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Channel Name & Category */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: '0.04em',
              }}
            >
              DREAMS UNTOLD
            </span>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>
          <span style={{ color: '#94A3B8', fontSize: 14, fontWeight: 600 }}>
            INVESTIGATIVE AI DOCUMENTARIES
          </span>
        </div>

        {/* Subscribe Button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#EF4444',
            borderRadius: 6,
            marginLeft: 8,
            boxShadow: isSubscribed ? 'none' : '0 4px 14px rgba(239, 68, 68, 0.4)',
          }}
        >
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
          </span>

          {/* Bell Icon */}
          <div style={{ transform: `rotate(${bellRingAngle}deg)` }}>
            <svg
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill={isBellActive ? '#F59E0B' : 'none'}
              stroke={isBellActive ? '#F59E0B' : '#FFFFFF'}
              strokeWidth="2"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
