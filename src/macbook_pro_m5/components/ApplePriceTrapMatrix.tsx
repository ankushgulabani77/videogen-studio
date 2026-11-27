import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { AppleLogo } from './BrandLogos';

export interface ApplePriceTrapMatrixProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * ApplePriceTrapMatrix
 * 
 * 100% Official Apple Newsroom (October 2026) Price Matrix:
 * - 14" M5 Pro: $2,899
 * - 16" M5 Pro: $3,399
 * - 14" M5 Max: $4,499
 * - 16" M5 Max: $4,799
 * - Font: SF Pro Display (-apple-system, BlinkMacSystemFont)
 * - Docked at bottom: 180px
 * - Screen occupancy < 18% (1220px x 146px)
 * - Pure Apple frosted titanium aesthetic, zero fake web cards, zero emojis
 */
export const ApplePriceTrapMatrix: React.FC<ApplePriceTrapMatrixProps> = ({
  startFrame = 0,
  durationInFrames = 130,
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

  // Exit transition (last 16 frames)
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
        width: 1220,
        height: 146,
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
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: 28 }}>
        <AppleLogo size={38} color="#FFFFFF" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 19, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            MacBook Pro
          </span>
          <span style={{ fontFamily: appleFont, fontWeight: 500, fontSize: 13, color: '#86868B', letterSpacing: '-0.01em' }}>
            PROLED XDR TIERS
          </span>
        </div>
      </div>

      {/* Tier 1: 14" M5 Pro */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 44, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
          $2,899
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#2997FF', letterSpacing: '0.04em' }}>
          14" M5 PRO (STARTS AT)
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 50, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Tier 2: 16" M5 Pro */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 44, color: '#34D399', letterSpacing: '-0.03em' }}>
          $3,399
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#34D399', letterSpacing: '0.04em' }}>
          16" M5 PRO (STARTS AT)
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 50, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Tier 3: 14" M5 Max */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 44, color: '#F59E0B', letterSpacing: '-0.03em' }}>
          $4,499
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#F59E0B', letterSpacing: '0.04em' }}>
          14" M5 MAX
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 50, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Tier 4: 16" M5 Max */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 44, color: '#EF4444', letterSpacing: '-0.03em' }}>
          $4,799
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#EF4444', letterSpacing: '0.04em' }}>
          16" M5 MAX
        </span>
      </div>
    </div>
  );
};
