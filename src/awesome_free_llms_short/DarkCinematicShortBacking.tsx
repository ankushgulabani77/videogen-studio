import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

interface DarkCinematicShortBackingProps {
  children?: React.ReactNode;
  topicBadge?: string;
  subBadge?: string;
  accentColor?: string;
}

export const DarkCinematicShortBacking: React.FC<DarkCinematicShortBackingProps> = ({
  children,
  topicBadge = 'OSS DEVELOPER DOSSIER',
  subBadge = 'ZERO API BILL · PERMANENT FREE TIERS',
  accentColor = '#10B981',
}) => {
  const frame = useCurrentFrame();

  // Subtle breathing radial glow
  const glowOpacity = 0.35 + Math.sin(frame * 0.05) * 0.08;
  const pulseScale = 1.0 + Math.sin(frame * 0.08) * 0.15;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070A10',
        backgroundImage: `
          radial-gradient(circle at 50% 28%, rgba(16, 185, 129, ${glowOpacity * 0.35}) 0%, rgba(7, 10, 16, 0.98) 75%),
          linear-gradient(180deg, #090E17 0%, #05070B 100%)
        `,
        overflow: 'hidden',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Precision Engineering Dot Grid */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.28,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="dark-dot-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#475569" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dark-dot-grid)" />
      </svg>

      {/* Decorative Technical Crosshairs */}
      <div style={{ position: 'absolute', top: 50, left: 40, opacity: 0.35, color: '#64748B', fontSize: 13, fontFamily: 'monospace' }}>
        + 001 // REPO.FORENSICS
      </div>
      <div style={{ position: 'absolute', top: 50, right: 40, opacity: 0.35, color: '#64748B', fontSize: 13, fontFamily: 'monospace' }}>
        FPS:30 // 1080x1920 +
      </div>

      {/* TOP HEADER: Channel Branding & Topic Pill */}
      <div
        style={{
          position: 'absolute',
          top: 75,
          left: 40,
          right: 40,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 50,
        }}
      >
        {/* Dreams Untold Brand Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 100,
            padding: '10px 20px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: accentColor,
              boxShadow: `0 0 14px ${accentColor}`,
              transform: `scale(${pulseScale})`,
            }}
          />
          <span
            style={{
              color: '#F8FAFC',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            DREAMS UNTOLD
          </span>
          <span style={{ color: 'rgba(255, 255, 255, 0.35)', fontSize: 18 }}>|</span>
          <span style={{ color: accentColor, fontSize: 18, fontWeight: 700, letterSpacing: '0.05em' }}>
            {topicBadge}
          </span>
        </div>

        {/* Sub Badge */}
        <div
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 100,
            padding: '8px 18px',
            color: '#94A3B8',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          {subBadge}
        </div>
      </div>

      {/* CONTENT CHILDREN */}
      {children}

      {/* BOTTOM FOOTER: Channel Signature */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 40,
          right: 40,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 24px',
          backgroundColor: 'rgba(11, 15, 25, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 16,
          backdropFilter: 'blur(10px)',
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ color: '#E2E8F0', fontSize: 20, fontWeight: 800, letterSpacing: '0.04em' }}>
            DREAMS UNTOLD
          </span>
          <span style={{ color: 'rgba(255, 255, 255, 0.3)', fontSize: 16 }}>•</span>
          <span style={{ color: '#94A3B8', fontSize: 18, fontWeight: 600 }}>
            No Sponsored Fluff · Pure Developer Engineering
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              color: accentColor,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.05em',
            }}
          >
            PINNED REPO LINK ↓
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
