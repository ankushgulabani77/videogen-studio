import React from 'react';
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { VerifiedBadgeIcon, YouTubeBellIcon } from './BrandLogos';

export interface SubscribeOverlayProps {
  startFrame?: number;
  durationInFrames?: number;
  channelName?: string;
  subText?: string;
  dockPosition?: 'bottom-center' | 'bottom-right';
  style?: React.CSSProperties;
}

/**
 * SubscribeOverlay
 * Channel-branded YouTube Subscribe & Notification Bell Callout.
 * Adheres to Dreams Untold high-CTR standards, mobile legibility, and YouTube safe zones.
 */
export const SubscribeOverlay: React.FC<SubscribeOverlayProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  channelName = 'DREAMS UNTOLD',
  subText = 'DEEP INVESTIGATIVE TECH',
  dockPosition = 'bottom-center',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance spring: crisp pop in
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  // 2. Exit slide & fade
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const opacity = enterSpring * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // 3. Button Click State (triggers at local frame 34)
  const isSubscribed = localFrame >= 34;
  const subBtnSquash =
    localFrame >= 31 && localFrame <= 37
      ? interpolate(localFrame, [31, 34, 37], [1.0, 0.88, 1.0])
      : 1.0;

  // 4. Bell Click State (triggers at local frame 62)
  const isBellActive = localFrame >= 62;
  const bellSquash =
    localFrame >= 59 && localFrame <= 65
      ? interpolate(localFrame, [59, 62, 65], [1.0, 0.85, 1.0])
      : 1.0;

  // Bell ringing vibration (frames 62 to 92)
  let bellAngle = 0;
  if (localFrame >= 62 && localFrame < 94) {
    const ringT = localFrame - 62;
    const decay = Math.exp(-ringT * 0.12);
    bellAngle = Math.sin(ringT * 0.9) * 22 * decay;
  }

  // Mouse cursor path: enters, clicks subscribe at 34, moves to bell, clicks bell at 62, leaves
  const cursorOpacity = interpolate(
    localFrame,
    [10, 16, 75, 85],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cursorX = interpolate(
    localFrame,
    [14, 32, 45, 60],
    [160, 90, 90, 200],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.25, 0.1, 0.25, 1) }
  );

  const cursorY = interpolate(
    localFrame,
    [14, 32, 45, 60],
    [80, 20, 20, 20],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.25, 0.1, 0.25, 1) }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: dockPosition === 'bottom-center' ? '50%' : undefined,
        right: dockPosition === 'bottom-right' ? 80 : undefined,
        transform: dockPosition === 'bottom-center'
          ? `translateX(-50%) translateY(${translateY}px)`
          : `translateY(${translateY}px)`,
        zIndex: 60,
        opacity,
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(8, 12, 22, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        borderRadius: 20,
        padding: '14px 24px',
        backdropFilter: 'blur(16px)',
        pointerEvents: 'none',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Official Channel Avatar */}
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          backgroundColor: '#0F172A',
          border: '2px solid rgba(255, 255, 255, 0.25)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 16,
          flexShrink: 0,
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.5)',
        }}
      >
        <Img
          src={staticFile('logo.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Channel Info */}
      <div style={{ display: 'flex', flexDirection: 'column', marginRight: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
            }}
          >
            {channelName}
          </span>
          <VerifiedBadgeIcon size={18} />
        </div>
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: '#94A3B8',
            letterSpacing: '0.04em',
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
          position: 'relative',
        }}
      >
        <div
          style={{
            padding: '10px 22px',
            borderRadius: 30,
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#EA4335',
            color: isSubscribed ? '#E2E8F0' : '#FFFFFF',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.02em',
            transform: `scale(${subBtnSquash})`,
            transition: 'background-color 0.15s ease',
            marginRight: 12,
            boxShadow: isSubscribed ? 'none' : '0 4px 16px rgba(234, 67, 53, 0.35)',
          }}
        >
          {isSubscribed ? '✓ SUBSCRIBED' : 'SUBSCRIBE'}
        </div>

        {/* Bell Icon */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            backgroundColor: isBellActive ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${bellSquash})`,
            color: isBellActive ? '#FBBC05' : '#94A3B8',
          }}
        >
          <div style={{ transform: `rotate(${bellAngle}deg)` }}>
            <YouTubeBellIcon size={22} color={isBellActive ? '#FBBC05' : '#94A3B8'} />
          </div>
        </div>

        {/* Animated Mouse Cursor */}
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity,
            pointerEvents: 'none',
            zIndex: 100,
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z"
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
