import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { VerifiedBadgeIcon } from './BrandLogos';

export interface ChannelWatermarkBugProps {
  startFrame?: number;
  style?: React.CSSProperties;
}

/**
 * ChannelWatermarkBug
 * 
 * Official broadcast watermark bug for Dreams Untold investigative documentaries.
 * - Docked at top-right (top: 44px, right: 56px) — zero obstruction of center action.
 * - Subtle frosted backing (rgba(7, 11, 20, 0.72)) with 1px hairline border.
 * - High-res Dreams Untold circular avatar emblem with verified badge.
 * - Enters smoothly after opening launch hook (frame 195) and persists across the film.
 */
export const ChannelWatermarkBug: React.FC<ChannelWatermarkBugProps> = ({
  startFrame = 195,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (currentFrame < startFrame) {
    return null;
  }

  const localFrame = currentFrame - startFrame;

  // Smooth entrance spring (Cinetic SPR.calm: crisp settle, no overshoot)
  const enterProgress = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  const opacity = interpolate(enterProgress, [0, 1], [0, 0.88], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enterProgress, [0, 1], [-16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 44,
        right: 56,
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
          src={staticFile('gpt_6_1_terra/assets/images/channel_logo.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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
          lineHeight: 1,
        }}
      >
        DREAMS UNTOLD
      </span>

      {/* Verified Partner Badge */}
      <VerifiedBadgeIcon size={14} color="#60A5FA" />
    </div>
  );
};
