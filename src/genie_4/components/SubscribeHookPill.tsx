import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { VerifiedBadgeIcon, YouTubeBellIcon } from './BrandLogos';

export interface SubscribeHookPillProps {
  startFrame?: number;
  durationInFrames?: number;
  channelName?: string;
  subText?: string;
  style?: React.CSSProperties;
}

/**
 * SubscribeHookPill
 * 
 * 4-second animated Dreams Untold subscribe pill:
 * - Docked at bottom: 180px, strictly clearing the 160px YouTube Closed Caption zone.
 * - Screen occupancy < 5% (compact pill 640px x 68px).
 * - Animated with Cinetic SPR.calm spring entrance and smooth quad exit.
 * - Dynamic button click squash & bell vibration physics.
 * - Official Dreams Untold channel avatar and verified badge.
 */
export const SubscribeHookPill: React.FC<SubscribeHookPillProps> = ({
  startFrame = 0,
  durationInFrames = 120, // 4 seconds @ 30fps
  channelName = 'DREAMS UNTOLD',
  subText = 'DEEP INVESTIGATIVE TECH',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // 2. Exit slide & fade (final 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const opacity = enterSpring * (1 - exitProgress);
  const translateY =
    interpolate(enterSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // 3. Subscribe Button Click Squash (frames 36 to 46)
  const isSubscribed = localFrame >= 42;
  const subBtnSquash =
    localFrame >= 36 && localFrame <= 48
      ? interpolate(localFrame, [36, 42, 48], [1.0, 0.88, 1.0])
      : 1.0;

  // 4. Bell State (Clean solid state, ZERO wobble or shaking)
  const isBellActive = localFrame >= 70;
  const bellAngle = 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 640,
        height: 68,
        zIndex: 60,
        pointerEvents: 'none',
        opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(10, 15, 25, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 34,
        padding: '8px 18px 8px 16px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Left: Channel Avatar & Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0A0F1D',
            boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
            flexShrink: 0,
          }}
        >
          <Img
            src={staticFile('genie4/assets/images/channel_logo.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
                lineHeight: 1,
              }}
            >
              {channelName}
            </span>
            <VerifiedBadgeIcon size={18} color="#38BDF8" />
          </div>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.55)',
              letterSpacing: '0.06em',
            }}
          >
            {subText}
          </span>
        </div>
      </div>

      {/* Right: Subscribe Button + Notification Bell */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Subscribe Button */}
        <div
          style={{
            transform: `scale(${subBtnSquash})`,
            transformOrigin: 'center center',
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#EF4444',
            color: isSubscribed ? '#E2E8F0' : '#FFFFFF',
            border: isSubscribed
              ? '1px solid rgba(255, 255, 255, 0.2)'
              : '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: 20,
            padding: '8px 18px',
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.06em',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            transition: 'background-color 0.2s ease',
          }}
        >
          {isSubscribed ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 6L9 17L4 12"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>SUBSCRIBED</span>
            </>
          ) : (
            <span>SUBSCRIBE</span>
          )}
        </div>

        {/* Bell Icon with dynamic rotation */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: isBellActive ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255, 255, 255, 0.08)',
            border: isBellActive
              ? '1px solid rgba(56, 189, 248, 0.4)'
              : '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `rotate(${bellAngle}deg)`,
            transformOrigin: 'top center',
          }}
        >
          <YouTubeBellIcon
            size={18}
            color={isBellActive ? '#38BDF8' : 'rgba(255, 255, 255, 0.7)'}
          />
        </div>
      </div>
    </div>
  );
};
