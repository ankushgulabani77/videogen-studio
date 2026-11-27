import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { VerifiedBadgeIcon, YouTubeBellIcon } from './BrandLogos';

export interface SubscribePillProps {
  startFrame?: number;
  durationInFrames?: number;
  channelName?: string;
  subText?: string;
  style?: React.CSSProperties;
}

/**
 * SubscribePill
 * 
 * 3-second animated channel subscribe pill triggered at Scene 1.2 (01:15).
 * - Docked at bottom: 180px, strictly clearing the 160px YouTube Closed Caption zone.
 * - Screen occupancy < 5% (compact pill 620px x 68px).
 * - Dynamic button click squash & bell vibration physics.
 * - Authentic Dreams Untold branding with verified badge.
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

  // 1. Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // 2. Exit slide & fade (final 14 frames)
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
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
        background: 'rgba(8, 12, 22, 0.92)',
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
            src={staticFile('gpt_6_1_terra/assets/images/channel_logo.png')}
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
                  d="M5 13l4 4L19 7"
                  stroke="#10B981"
                  strokeWidth="3"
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

        {/* Bell Button */}
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            backgroundColor: isBellActive ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.08)',
            border: isBellActive
              ? '1px solid rgba(255, 255, 255, 0.3)'
              : '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${bellSquash})`,
            transformOrigin: 'center center',
          }}
        >
          <YouTubeBellIcon size={20} active={isBellActive} angle={bellAngle} />
        </div>
      </div>
    </div>
  );
};
