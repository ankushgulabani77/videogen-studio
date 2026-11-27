import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

export const OutroEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: TOKENS.OBSIDIAN_BASE,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        opacity,
        zIndex: 60,
      }}
    >
      {/* Subtle radial ambient warmth */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          left: '25%',
          width: '50%',
          height: '50%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 74, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Production Kicker */}
      <div
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: 16,
          letterSpacing: '0.22em',
          color: TOKENS.CORAL,
          textTransform: 'uppercase',
          fontWeight: 700,
        }}
      >
        AN INVESTIGATIVE PRODUCTION BY
      </div>

      {/* Channel Title */}
      <div
        style={{
          fontFamily: 'Bebas Neue, Impact, sans-serif',
          fontSize: 76,
          letterSpacing: '0.08em',
          color: TOKENS.AGED_LINEN,
          transform: `scale(${scale})`,
          lineHeight: 1.0,
        }}
      >
        DREAMS UNTOLD
      </div>

      {/* Accent Hairline */}
      <div
        style={{
          width: 80,
          height: 3,
          backgroundColor: TOKENS.CORAL,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: 25,
          color: TOKENS.SLATE,
          fontStyle: 'italic',
        }}
      >
        The truth behind the machines shaping tomorrow.
      </div>

      {/* Call to Action Button */}
      <div
        style={{
          marginTop: 16,
          padding: '14px 32px',
          backgroundColor: TOKENS.CORAL,
          border: '1px solid rgba(255, 255, 255, 0.25)',
          borderRadius: 4,
          fontFamily: 'Space Mono, monospace',
          fontSize: 16,
          fontWeight: 700,
          color: TOKENS.WHITE,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        SUBSCRIBE FOR DEEP TECH INVESTIGATIONS
      </div>

      {/* Fair Use Editorial Attribution */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          fontFamily: 'Space Mono, monospace',
          fontSize: 12,
          letterSpacing: '0.10em',
          color: 'rgba(255, 255, 255, 0.35)',
          textTransform: 'uppercase',
          textAlign: 'center',
          maxWidth: 900,
        }}
      >
        Broadcast footage utilized under fair use (17 U.S.C. § 107) for news reporting and educational criticism.
      </div>
    </div>
  );
};
