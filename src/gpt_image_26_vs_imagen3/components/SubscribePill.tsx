import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VerifiedBadgeIcon, YouTubeBellIcon, YouTubeLogo } from './BrandLogos';

export interface SubscribePillProps {
  startFrame?: number;
  durationInFrames?: number;
  channelName?: string;
  subText?: string;
  style?: React.CSSProperties;
}

/**
 * SubscribePill — Unobtrusive YouTube Subscription Reminder Pill
 * - Triggered at strategic retention window (~min 4:15, after major breakthrough)
 * - Docked at bottom: 180px (strictly clearing 160px CC safe zone)
 * - Screen occupancy < 5% (compact 640px x 68px)
 * - Dynamic button click squash & bell ringing physics
 * - Translucent frosted backing (rgba(8, 12, 22, 0.92)) with 1px hairline border
 */
export const SubscribePill: React.FC<SubscribePillProps> = ({
  startFrame = 0,
  durationInFrames = 90,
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

  // 1. Entrance Spring (critically damped, no overshoot)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 180, damping: 20, mass: 0.8 },
  });

  // 2. Exit slide & fade in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = enterSpring * (1 - exitProgress);
  const translateY =
    interpolate(enterSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // 3. Subscribe Button Click Squash (frames 26 to 34)
  const isSubscribed = localFrame >= 30;
  const subBtnSquash =
    localFrame >= 26 && localFrame <= 34
      ? interpolate(localFrame, [26, 30, 34], [1.0, 0.88, 1.0])
      : 1.0;

  // 4. Bell Click & Ring Physics (frames 48 to 78)
  const isBellActive = localFrame >= 52;
  const bellSquash =
    localFrame >= 48 && localFrame <= 56
      ? interpolate(localFrame, [48, 52, 56], [1.0, 0.85, 1.0])
      : 1.0;

  let bellAngle = 0;
  if (localFrame >= 52 && localFrame < 80) {
    const ringT = localFrame - 52;
    const decay = Math.exp(-ringT * 0.12);
    bellAngle = Math.sin(ringT * 0.9) * 22 * decay;
  }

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
        backgroundColor: 'rgba(8, 12, 22, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 34,
        padding: '8px 18px 8px 16px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        backdropFilter: 'blur(16px)',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Left: YouTube Icon & Channel Lockup */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <YouTubeLogo size={28} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: '0.04em',
                color: '#FFFFFF',
              }}
            >
              {channelName}
            </span>
            <VerifiedBadgeIcon size={14} color="#38BDF8" />
          </div>
          <span
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.55)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {subText}
          </span>
        </div>
      </div>

      {/* Right: Animated Subscribe Button & Bell Icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Subscribe Button */}
        <div
          style={{
            transform: `scale(${subBtnSquash})`,
            padding: '8px 16px',
            borderRadius: 20,
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#FFFFFF',
            border: isSubscribed ? '1px solid rgba(255, 255, 255, 0.20)' : 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            transition: 'background-color 0.2s ease',
          }}
        >
          {isSubscribed && (
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13L9 17L19 7"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: isSubscribed ? '#FFFFFF' : '#000000',
              textTransform: 'uppercase',
            }}
          >
            {isSubscribed ? 'Subscribed' : 'Subscribe'}
          </span>
        </div>

        {/* Bell Icon with Squash & Ring Physics */}
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            backgroundColor: isBellActive ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${bellSquash}) rotate(${bellAngle}deg)`,
            transformOrigin: 'top center',
          }}
        >
          <YouTubeBellIcon
            size={18}
            color={isBellActive ? '#FFCC00' : 'rgba(255, 255, 255, 0.75)'}
          />
        </div>
      </div>
    </div>
  );
};
