import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { AppleLogo } from './BrandLogos';

export interface ApplePriceBadgeProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * ApplePriceBadge
 * 
 * Clean, official Apple Keynote starting price badge for Act 1.
 * - Exact claim match: "Starts at $2,899"
 * - Docked at bottom: 180px
 * - Screen occupancy < 15% (920px x 120px)
 */
export const ApplePriceBadge: React.FC<ApplePriceBadgeProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Entrance spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // Exit transition
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const translateY = interpolate(enterSpring, [0, 1], [30, 0]) + exitProgress * 20;
  const opacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.8, 1]) * (1 - exitProgress);

  const appleFont = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", sans-serif';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        width: 920,
        height: 120,
        backgroundColor: 'rgba(18, 18, 24, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 22,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.1) inset',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 36px',
        zIndex: 30,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Brand Anchor */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <AppleLogo size={36} color="#FFFFFF" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 18, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            MacBook Pro 14"
          </span>
          <span style={{ fontFamily: appleFont, fontWeight: 500, fontSize: 12, color: '#86868B', letterSpacing: '-0.01em' }}>
            PROLED XDR TOUCH DISPLAY
          </span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 44, backgroundColor: 'rgba(255, 255, 255, 0.12)' }} />

      {/* Starting Price Metric */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontFamily: appleFont, fontWeight: 500, fontSize: 14, color: '#86868B', letterSpacing: '0.04em' }}>
          STARTS AT
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 46, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
          $2,899
        </span>
      </div>
    </div>
  );
};
