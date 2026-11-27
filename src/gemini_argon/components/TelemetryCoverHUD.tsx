import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { GoogleGLogo, DeepMindSparkLogo, ChromiumLogo, RustLogo } from './BrandLogos';

export interface TelemetryCoverHUDProps {
  tag: string;
  title: string;
  metrics: string[];
  logoType?: 'google' | 'deepmind' | 'chromium' | 'rust';
  durationInFrames?: number;
  bottom?: number;
  width?: number;
  height?: number;
}

/**
 * TelemetryCoverHUD
 * 
 * Production-grade lower-third technical telemetry HUD designed under the
 * Dreams Untold Anti-AI Motion Design Standard (Dave2D / MKBHD aesthetic).
 * 
 * Strategic Purpose:
 * 1. Cleanly covers and conceals burned-in raw YouTube subtitles from source B-roll footage.
 * 2. Delivers high-density authentic engineering telemetry and feature specifications.
 * 3. Enforces the Anti-Covering Law: Docked at bottom: 35px (<20% screen area), fully blanketing burned-in subtitles.
 * 4. Zero neon glow, zero emojis, solid frosted dark backing, crisp typography.
 */
export const TelemetryCoverHUD: React.FC<TelemetryCoverHUDProps> = ({
  tag,
  title,
  metrics,
  logoType = 'deepmind',
  durationInFrames = 300,
  bottom = 35,
  width = 1120,
  height = 145,
}) => {
  const frame = useCurrentFrame();

  // Natural smooth 10-frame fade in and out
  const opacity = interpolate(
    frame,
    [0, 10, durationInFrames - 10, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(
    frame,
    [0, 12, durationInFrames - 10, durationInFrames],
    [15, 0, 0, -5],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width,
        height,
        opacity,
        zIndex: 50,
        backgroundColor: 'rgba(8, 14, 24, 0.98)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 14,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        alignItems: 'center',
        padding: '0 32px',
        gap: 24,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Authentic Brand Emblem Anchor */}
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 10,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {logoType === 'google' && <GoogleGLogo size={32} />}
        {logoType === 'deepmind' && <DeepMindSparkLogo size={32} />}
        {logoType === 'chromium' && <ChromiumLogo size={32} />}
        {logoType === 'rust' && <RustLogo size={32} />}
      </div>

      {/* Telemetry Core Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
        {/* Eyebrow Tag */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            color: '#94A3B8',
          }}
        >
          {tag}
        </div>

        {/* Primary Headline Title */}
        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: '-0.5px',
            color: '#FFFFFF',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </div>

        {/* Metrics Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginTop: 2,
          }}
        >
          {metrics.map((metric, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.3)',
                  }}
                />
              )}
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: '0.8px',
                  color: '#CBD5E1',
                }}
              >
                {metric}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
