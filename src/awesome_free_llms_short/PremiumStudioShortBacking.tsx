import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

interface PremiumStudioShortBackingProps {
  children?: React.ReactNode;
  accentColor?: string;
  watermarkSvg?: React.ReactNode;
  watermarkText?: string;
}

export const PremiumStudioShortBacking: React.FC<PremiumStudioShortBackingProps> = ({
  children,
  accentColor = '#059669', // Emerald
  watermarkSvg,
  watermarkText = 'dreamsuntold.media',
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F6F6F4', // Warm Editorial Off-White per Argon spec
        backgroundImage: `
          radial-gradient(ellipse at 50% 36%, #FFFFFF 0%, #F6F6F4 55%, #ECECE8 100%)
        `,
        overflow: 'hidden',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Background Watermark (e.g. GitHub Octocat or Claude Starburst) */}
      {watermarkSvg && (
        <div
          style={{
            position: 'absolute',
            top: 320,
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: 0.045,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {watermarkSvg}
        </div>
      )}

      {/* Subtle Coordinate Grid (opacity: 0.15) */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.18,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <defs>
          <pattern id="studio-dashed-grid" width="120" height="120" patternUnits="userSpaceOnUse">
            <path
              d="M 120 0 L 0 0 0 120"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle cx="0" cy="0" r="2.5" fill="#94A3B8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#studio-dashed-grid)" />

        {/* Concentric Subtle Rings in Corners */}
        <circle cx="980" cy="1800" r="200" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="980" cy="1800" r="300" fill="none" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="100" cy="120" r="160" fill="none" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 6" />
      </svg>

      {/* Subtle Center Ambient Radial Bloom */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 920,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}15 0%, transparent 70%)`,
          filter: 'blur(90px)',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />

      {/* MAIN CONTENT AREA */}
      <div style={{ position: 'relative', zIndex: 20, width: '100%', height: '100%' }}>
        {children}
      </div>

      {/* ========================================================
          PERSISTENT EDITORIAL FOOTER (Argon Spec: Y 1740px, #6E6E73)
          ======================================================== */}
      <div
        style={{
          position: 'absolute',
          top: 1740,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 50,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            color: '#6E6E73',
            fontSize: 36,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            fontFamily: "'Inter', sans-serif",
            opacity: 0.75,
          }}
        >
          {watermarkText}
        </span>
      </div>
    </AbsoluteFill>
  );
};
