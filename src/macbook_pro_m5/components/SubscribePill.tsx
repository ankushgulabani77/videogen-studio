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
 * 3.5-second animated channel subscribe pill triggered at 00:42 and near the end.
 * - Docked at bottom: 180px, strictly clearing the 160px YouTube Closed Caption zone.
 * - Screen occupancy < 5% (compact pill 640px x 68px).
 * - Dynamic button click squash & bell vibration physics.
 * - Authentic Dreams Untold branding with verified badge.
 */
export const SubscribePill: React.FC<SubscribePillProps> = ({
  startFrame = 0,
  durationInFrames = 105,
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

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]) + exitProgress * 30;
  const opacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.8, 1]) * (1 - exitProgress);

  // 3. Button Click Animation (at frame 42)
  const clickFrame = 42;
  const isClicked = localFrame >= clickFrame;
  const clickSquash = spring({
    frame: localFrame - clickFrame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.6 },
  });
  const buttonScale = isClicked
    ? interpolate(clickSquash, [0, 0.5, 1], [1, 0.92, 1], { extrapolateRight: 'clamp' })
    : 1;

  // 4. Bell Vibration (frames 44 to 68)
  const bellFrame = localFrame - (clickFrame + 2);
  const bellShake =
    bellFrame > 0 && bellFrame < 24
      ? Math.sin(bellFrame * 1.4) * Math.exp(-bellFrame * 0.12) * 16
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '10px 22px 10px 14px',
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 44,
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.04) inset',
        backdropFilter: 'blur(16px)',
        zIndex: 50,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Channel Avatar */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '1.5px solid rgba(56, 189, 248, 0.8)',
          boxShadow: '0 0 16px rgba(56, 189, 248, 0.3)',
          flexShrink: 0,
          backgroundColor: '#0F172A',
        }}
      >
        <Img
          src={staticFile('macbook_pro_m5/assets/images/channel_logo.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Channel Name & Subtext */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginRight: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: 18,
              color: '#FFFFFF',
              letterSpacing: 0.5,
            }}
          >
            {channelName}
          </span>
          <VerifiedBadgeIcon size={16} />
        </div>
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 600,
            fontSize: 11,
            color: '#94A3B8',
            letterSpacing: 1.2,
            textTransform: 'uppercase',
          }}
        >
          {subText}
        </span>
      </div>

      {/* Subscribe Button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 18px',
          borderRadius: 24,
          backgroundColor: isClicked ? 'rgba(30, 41, 59, 0.9)' : '#DC2626',
          border: isClicked ? '1px solid rgba(255, 255, 255, 0.16)' : '1px solid rgba(239, 68, 68, 0.5)',
          transform: `scale(${buttonScale})`,
          transition: 'background-color 0.2s ease',
          boxShadow: isClicked ? 'none' : '0 4px 14px rgba(220, 38, 38, 0.4)',
        }}
      >
        <div style={{ transform: `rotate(${bellShake}deg)`, transformOrigin: 'top center' }}>
          <YouTubeBellIcon size={18} color={isClicked ? '#94A3B8' : '#FFFFFF'} />
        </div>
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            fontSize: 13,
            color: isClicked ? '#E2E8F0' : '#FFFFFF',
            letterSpacing: 0.8,
            textTransform: 'uppercase',
          }}
        >
          {isClicked ? 'SUBSCRIBED' : 'SUBSCRIBE'}
        </span>
      </div>
    </div>
  );
};
