import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { VerifiedBadgeIcon } from './BrandLogos';

export interface WatermarkBugProps {
  startFrame?: number;
  position?: 'top-right' | 'top-left';
  channelName?: string;
  style?: React.CSSProperties;
}

/**
 * WatermarkBug — Official Broadcast Bug Watermark for Dreams Untold
 * - Subtle corner placement: top: 44px, right: 56px (or left: 56px)
 * - Translucent frosted backing (rgba(7, 11, 20, 0.75)) with 1px hairline border
 * - Circular channel emblem with verified badge
 * - Enters smoothly after opening hook and persists across the film
 * - Zero center-action obstruction
 */
export const WatermarkBug: React.FC<WatermarkBugProps> = ({
  startFrame = 180,
  position = 'top-right',
  channelName = 'DREAMS UNTOLD',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (currentFrame < startFrame) {
    return null;
  }

  const localFrame = currentFrame - startFrame;

  // Smooth entrance spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 140, damping: 20, mass: 0.8 },
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 0.90], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enterSpring, [0, 1], [-16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isRight = position === 'top-right';

  return (
    <div
      style={{
        position: 'absolute',
        top: 44,
        ...(isRight ? { right: 56 } : { left: 56 }),
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '6px 14px 6px 8px',
        borderRadius: 24,
        backgroundColor: 'rgba(7, 11, 20, 0.75)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: 'none',
        zIndex: 90,
        ...style,
      }}
    >
      {/* Channel Avatar Emblem */}
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0A0F1D',
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile('gpt_image_26/assets/images/channel_logo.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            // Fallback to generic logo if path fails
            (e.currentTarget as HTMLImageElement).src = staticFile('logo.png');
          }}
        />
      </div>

      {/* Channel Name Typography */}
      <span
        style={{
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '1.4px',
          color: '#FFFFFF',
          textTransform: 'uppercase',
        }}
      >
        {channelName}
      </span>

      {/* Verified Badge Icon */}
      <VerifiedBadgeIcon size={14} color="#38BDF8" />
    </div>
  );
};
