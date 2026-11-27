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
import { YouTubeBellIcon, YouTubeLogo } from './BrandLogos';

export interface SubscribeButton12sProps {
  /**
   * The frame on the timeline when the subscribe callout triggers.
   * At 30fps, 12.0 seconds = Frame 360.
   * If wrapped inside a `<Sequence from={360}>`, set `startFrame={0}` or `forceActive={true}`.
   * Default: 360
   */
  startFrame?: number;
  /**
   * Total lifespan in frames.
   * Strictly 3.5 to 4.0 seconds (105-120 frames).
   * Default: 115 frames (~3.83 seconds @ 30fps).
   */
  durationInFrames?: number;
  /** Channel display name */
  channelName?: string;
  /** Subscribers count text */
  subCount?: string;
  /** Position docking */
  dockPosition?: 'bottom-dock' | 'top-right';
  /** If true, treats currentFrame directly as local frame (ignoring startFrame check) */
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
 * - High-conversion mouse cursor glide + realistic squash & stretch button click
 * - Transitions from high-energy RED 'SUBSCRIBE' to '✓ SUBSCRIBED'
 * - Notification bell ring with acoustic shockwave ripples
 * - Strictly clears bottom 160px YouTube CC safe zone (docked at bottom: 180px)
 */
export const SubscribeButton12s: React.FC<SubscribeButton12sProps> = ({
  startFrame = 360,
  durationInFrames = 115,
  channelName = 'DREAMS UNTOLD',
  subCount = '142K SUBSCRIBERS',
  dockPosition = 'bottom-dock',
  forceActive = false,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // If startFrame is specified and component is not forced active, verify window
  if (!forceActive && startFrame > 0) {
    if (currentFrame < startFrame || currentFrame >= startFrame + durationInFrames) {
      return null;
    }
  }

  // Calculate local progress (0 to durationInFrames)
  const localFrame = forceActive || startFrame === 0 ? currentFrame : currentFrame - startFrame;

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

  // 3. Subscribe Button Click State (triggers at local frame 32-35)
  const isSubscribed = localFrame >= 34;
  const subBtnSquash =
    localFrame >= 31 && localFrame <= 37
      ? interpolate(localFrame, [31, 34, 37], [1.0, 0.88, 1.0])
      : 1.0;

  // 4. Bell Click State (triggers at local frame 58-61)
  const isBellActive = localFrame >= 60;
  const bellSquash =
    localFrame >= 58 && localFrame <= 63
      ? interpolate(localFrame, [58, 60, 63], [1.0, 0.82, 1.0])
      : 1.0;

  // Bell oscillation physics on click
  const bellRingAngle =
    localFrame >= 60
      ? Math.sin((localFrame - 60) * 2.3) * 16 * Math.exp(-(localFrame - 60) * 0.11)
      : 0;

  // Soundwave ripple rings
  const waveProgress = localFrame >= 60 ? (localFrame - 60) / 24 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [16, 52], { extrapolateRight: 'clamp' });
  const waveOpacity = interpolate(waveProgress, [0, 0.25, 1], [0, 0.85, 0], { extrapolateRight: 'clamp' });

  // 5. Realistic Cursor Trajectory:
  // Starts off-card -> glides to SUBSCRIBE -> clicks -> glides to Bell -> clicks -> exits off-screen
  const cursorX = interpolate(
    localFrame,
    [4, 26, 34, 48, 58, 76],
    [320, 195, 195, 265, 265, 340],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );

  const cursorY = interpolate(
    localFrame,
    [4, 26, 34, 48, 58, 76],
    [90, 32, 32, 32, 32, 95],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );

  const cursorScale =
    (localFrame >= 31 && localFrame <= 36) || (localFrame >= 58 && localFrame <= 63)
      ? 0.82
      : 1.0;

  const cursorOpacity = interpolate(
    localFrame,
    [6, 18, 70, 80],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Docking positions
  const isTopRight = dockPosition === 'top-right';
  const positionStyles: React.CSSProperties = isTopRight
    ? { top: 60, right: 60 }
    : { bottom: 180, left: 0, right: 0, display: 'flex', justifyContent: 'center' };

  return (
    <div
      style={{
        position: 'absolute',
        ...positionStyles,
        pointerEvents: 'none',
        zIndex: 90,
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          opacity,
          transform: `scale(${enterScale}) translateY(${exitTranslateY}px)`,
          backgroundColor: 'rgba(8, 14, 26, 0.96)',
          backdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          borderLeft: '5px solid #FF0000',
          borderRadius: 9999,
          padding: '14px 28px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 24,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        }}
      >
        {/* Left Section: Authentic Dreams Untold Channel Logo + Channel Info (Zero Fake Sub Count) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.5)',
              flexShrink: 0,
              backgroundColor: '#0F172A',
            }}
          >
            <Img
              src={staticFile('rtx_spark/assets/images/channel_logo.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                  fontSize: 22,
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                {channelName}
              </span>
              {/* Verified Blue Badge */}
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                  fill="#38BDF8"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.55)',
                letterSpacing: '0.04em',
                marginTop: 2,
              }}
            >
              @dreamsuntold
            </span>
          </div>
        </div>

        {/* Center: Dynamic Subscribe Button */}
        <div
          style={{
            transform: `scale(${subBtnSquash})`,
            transition: 'transform 0.08s ease-out',
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#FF0000',
            border: isSubscribed ? '1px solid rgba(255, 255, 255, 0.25)' : 'none',
            borderRadius: 9999,
            padding: '10px 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: isSubscribed
              ? 'none'
              : '0 4px 16px rgba(255, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.4)',
          }}
        >
          {isSubscribed ? (
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={3}>
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : null}
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: '0.06em',
              color: isSubscribed ? '#E2E8F0' : '#FFFFFF',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
          </span>
        </div>

        {/* Right Section: Notification Bell Icon */}
        <div
          style={{
            position: 'relative',
            width: 44,
            height: 44,
            borderRadius: '50%',
            backgroundColor: isBellActive ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.08)',
            border: isBellActive
              ? '1.5px solid rgba(245, 158, 11, 0.7)'
              : '1.5px solid rgba(255, 255, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${bellSquash})`,
          }}
        >
          <YouTubeBellIcon size={24} active={isBellActive} angle={bellRingAngle} />

          {/* Soundwave Ripple Effect */}
          {localFrame >= 60 && (
            <div
              style={{
                position: 'absolute',
                width: waveRadius * 2,
                height: waveRadius * 2,
                borderRadius: '50%',
                border: '2px solid #F59E0B',
                opacity: waveOpacity,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Animated Mouse Cursor */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: `translate(${cursorX}px, ${cursorY}px) scale(${cursorScale})`,
            opacity: cursorOpacity,
            pointerEvents: 'none',
            zIndex: 99,
            filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.6))',
          }}
        >
          <svg width={26} height={32} viewBox="0 0 24 30" fill="none">
            <path
              d="M3 2L20 15L12 17L17 27L12 29L7 19L3 23V2Z"
              fill="#FFFFFF"
              stroke="#0A0F1D"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
