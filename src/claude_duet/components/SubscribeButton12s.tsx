import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from 'remotion';
import { YouTubeBellIcon } from './BrandLogos';

export interface SubscribeButton12sProps {
  /**
   * Timeline frame when the callout triggers.
   * At 30fps, 12.0 seconds = Frame 360.
   */
  startFrame?: number;
  /**
   * Total lifespan in frames (105-120 frames).
   * Default: 115 frames (~3.83 seconds @ 30fps).
   */
  durationInFrames?: number;
  /** Channel display name */
  channelName?: string;
  /** Subscribers count text */
  subCount?: string;
  /** Position docking */
  dockPosition?: 'bottom-dock' | 'bottom-right' | 'top-right';
  /** If true, treats currentFrame directly as local frame */
  forceActive?: boolean;
  style?: React.CSSProperties;
}

/**
 * SubscribeButton12s
 * High-CTR, Mobile-Optimized Subscribe & Bell Animation.
 * Specifically engineered to trigger at 12.0 seconds (Frame 360 @ 30fps).
 * 
 * Features:
 * - Authentic vector YouTube logo & ringing notification bell
 * - High-conversion mouse cursor glide + realistic squash & stretch click
 * - Transitions from high-energy RED 'SUBSCRIBE' to '✓ SUBSCRIBED'
 * - Notification bell ring with acoustic shockwave ripples
 * - Strictly clears bottom 160px YouTube CC safe zone (docked at bottom: 180px)
 */
export const SubscribeButton12s: React.FC<SubscribeButton12sProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  channelName = 'DREAMS UNTOLD',
  subCount = 'SUBSCRIBE',
  dockPosition = 'bottom-dock',
  forceActive = true,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = forceActive || startFrame === 0 ? currentFrame : Math.max(0, currentFrame - startFrame);

  // 1. Entrance Spring (frames 0 to 20): Pop in with snappy overshoot
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  // 2. Exit Slide & Fade (last 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const enterScale = interpolate(enterSpring, [0, 1], [0.82, 1.0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 36]);
  const opacity = enterSpring * (1 - exitProgress);

  // 3. Subscribe Button Click State (triggers at local frame 34)
  const isSubscribed = localFrame >= 34;
  const subBtnSquash =
    localFrame >= 31 && localFrame <= 37
      ? interpolate(localFrame, [31, 34, 37], [1.0, 0.88, 1.0])
      : 1.0;

  // 4. Bell Click State (triggers at local frame 60)
  const isBellActive = localFrame >= 60;
  const bellSquash =
    localFrame >= 57 && localFrame <= 63
      ? interpolate(localFrame, [57, 60, 63], [1.0, 0.84, 1.0])
      : 1.0;

  // Bell ringing vibration (frames 60 to 86)
  let bellAngle = 0;
  if (localFrame >= 60 && localFrame < 88) {
    const ringT = localFrame - 60;
    const decay = Math.exp(-ringT * 0.12);
    bellAngle = Math.sin(ringT * 0.9) * 22 * decay;
  }

  // 5. Cursor Glide Path
  const cursorX = interpolate(
    localFrame,
    [10, 32, 38, 58, 64, 82],
    [320, 210, 210, 335, 335, 420],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    }
  );

  const cursorY = interpolate(
    localFrame,
    [10, 32, 38, 58, 64, 82],
    [90, 38, 38, 38, 38, 110],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    }
  );

  const cursorOpacity = interpolate(
    localFrame,
    [10, 18, 76, 84],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Position Docking Styles
  const dockStyles: React.CSSProperties =
    dockPosition === 'bottom-dock'
      ? {
          position: 'absolute',
          left: '50%',
          transform: `translateX(-50%) translateY(${exitTranslateY}px) scale(${enterScale})`,
          bottom: 180, // strictly clears bottom 160px CC zone
        }
      : dockPosition === 'bottom-right'
      ? {
          position: 'absolute',
          right: 80,
          transform: `translateY(${exitTranslateY}px) scale(${enterScale})`,
          bottom: 180,
        }
      : {
          position: 'absolute',
          right: 80,
          transform: `translateY(${exitTranslateY}px) scale(${enterScale})`,
          top: 80,
        };

  return (
    <div
      style={{
        ...dockStyles,
        opacity,
        zIndex: 90,
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 24px 12px 18px',
        background: 'rgba(12, 16, 28, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 50,
        boxShadow:
          '0 20px 50px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.1) inset',
        ...style,
      }}
    >
      {/* 1. Official Channel Avatar Emblem */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '2px solid rgba(217, 119, 87, 0.85)',
          boxShadow: '0 4px 14px rgba(217, 119, 87, 0.4)',
          flexShrink: 0,
          background: '#0D1117',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile('claude_duet/assets/images/channel_logo.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* 2. Channel Identity Lockup */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 140 }}>
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            lineHeight: 1.1,
          }}
        >
          {channelName}
        </span>
        <span
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: '#94A3B8',
            lineHeight: 1,
          }}
        >
          {subCount}
        </span>
      </div>

      {/* 3. High-CTR Interactive Subscribe Button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px 20px',
          borderRadius: 24,
          backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#FF0000',
          border: isSubscribed
            ? '1px solid rgba(255, 255, 255, 0.22)'
            : '1px solid rgba(255, 0, 0, 0.8)',
          transform: `scale(${subBtnSquash})`,
          transition: 'background-color 0.15s ease',
          boxShadow: isSubscribed
            ? 'none'
            : '0 4px 18px rgba(255, 0, 0, 0.45)',
        }}
      >
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.04em',
            color: isSubscribed ? '#CBD5E1' : '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          {isSubscribed ? '✓ Subscribed' : 'Subscribe'}
        </span>
      </div>

      {/* 4. Notification Bell Icon Button with Shockwave Ripples */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 38,
          height: 38,
          borderRadius: '50%',
          backgroundColor: isBellActive
            ? 'rgba(255, 215, 0, 0.18)'
            : 'rgba(255, 255, 255, 0.08)',
          border: isBellActive
            ? '1px solid rgba(255, 215, 0, 0.45)'
            : '1px solid rgba(255, 255, 255, 0.14)',
          transform: `scale(${bellSquash})`,
          transition: 'background-color 0.15s ease',
        }}
      >
        <YouTubeBellIcon size={20} active={isBellActive} angle={bellAngle} />

        {/* Acoustic Shockwave Ripple on Bell Click */}
        {localFrame >= 60 && localFrame < 84 && (
          <div
            style={{
              position: 'absolute',
              inset: -8,
              borderRadius: '50%',
              border: '2px solid rgba(255, 215, 0, 0.6)',
              transform: `scale(${interpolate(localFrame, [60, 84], [0.8, 1.8])})`,
              opacity: interpolate(localFrame, [60, 84], [0.8, 0]),
            }}
          />
        )}
      </div>

      {/* 5. Animated Mouse Pointer Arrow */}
      {cursorOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity,
            pointerEvents: 'none',
            zIndex: 100,
            transform: 'translate(-3px, -2px)',
          }}
        >
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.7))' }}
          >
            <path
              d="M3 3l7 18 3-7 7-3L3 3z"
              fill="#FFFFFF"
              stroke="#0A0E1A"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
