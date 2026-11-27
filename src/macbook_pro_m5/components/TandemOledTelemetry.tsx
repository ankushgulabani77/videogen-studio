import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { AppleLogo } from './BrandLogos';

export interface TandemOledTelemetryProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * TandemOledTelemetry
 * 
 * 100% Authentic Apple Keynote PROLED XDR Display Telemetry:
 * - Font: SF Pro Display (-apple-system, BlinkMacSystemFont)
 * - Exact Match: 2,000 Nits Peak HDR | 10,000,000:1 Contrast | Tandem Dual-Stack | 0 Blooming Halos
 * - Docked at bottom: 180px
 * - Screen occupancy < 18% (1200px x 140px)
 */
export const TandemOledTelemetry: React.FC<TandemOledTelemetryProps> = ({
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
        width: 1200,
        height: 140,
        backgroundColor: 'rgba(18, 18, 24, 0.88)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 22,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.1) inset',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        zIndex: 30,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Brand Anchor */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: 32 }}>
        <AppleLogo size={38} color="#FFFFFF" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 19, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            PROLED XDR
          </span>
          <span style={{ fontFamily: appleFont, fontWeight: 500, fontSize: 13, color: '#86868B', letterSpacing: '-0.01em' }}>
            TANDEM OLED PANEL
          </span>
        </div>
      </div>

      {/* Metric 1: 2,000 Nits Peak HDR */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 44, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
          2,000 Nits
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#86868B', letterSpacing: '0.04em' }}>
          PEAK HDR BRIGHTNESS
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 48, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Metric 2: Tandem Architecture */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 44, color: '#2997FF', letterSpacing: '-0.03em' }}>
          Dual Stack
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#2997FF', letterSpacing: '0.04em' }}>
          ORGANIC EMITTER LAYERS
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 48, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Metric 3: Zero Blooming Halos */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 44, color: '#34D399', letterSpacing: '-0.03em' }}>
          0 Blooming
        </span>
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#34D399', letterSpacing: '0.04em' }}>
          TRUE PITCH BLACKS
        </span>
      </div>
    </div>
  );
};
