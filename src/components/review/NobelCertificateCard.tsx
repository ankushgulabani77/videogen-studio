// src/components/review/NobelCertificateCard.tsx
// Redesigned as a broadcast-style LOWER THIRD — not a floating card.
// Inspired by BBC News, Al Jazeera, and PBS documentary lower-third design.
// Pure code — zero image dependencies. Always renders perfectly.
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { MONO, DOC_PALETTE } from './DocumentaryTexture';

const SERIF = '"Playfair Display", "Times New Roman", Georgia, serif';

// The Nobel medal SVG — hand-drawn style
const NobelMedalSVG: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 72 72" fill="none">
    {/* Outer ring */}
    <circle cx={36} cy={36} r={33} stroke={DOC_PALETTE.gold} strokeWidth={2.5} />
    {/* Inner ring */}
    <circle cx={36} cy={36} r={27} stroke={DOC_PALETTE.goldDim} strokeWidth={1} />
    {/* Alfred Nobel profile — simplified silhouette */}
    <ellipse cx={36} cy={28} rx={9} ry={11} fill={DOC_PALETTE.gold} opacity={0.25} />
    <ellipse cx={36} cy={27} rx={7} ry={9} fill={DOC_PALETTE.gold} opacity={0.4} />
    {/* Collar/neck */}
    <rect x={30} y={36} width={12} height={6} rx={2} fill={DOC_PALETTE.gold} opacity={0.3} />
    {/* MDCCCXXXIII text ring */}
    <text
      textAnchor="middle"
      x={36}
      y={60}
      fontFamily={MONO}
      fontSize={6}
      fill={DOC_PALETTE.goldDim}
      letterSpacing={1.5}
    >
      MDCCCXXXIII
    </text>
  </svg>
);

export const NobelCertificateCard: React.FC<{
  imagePath?: string; // kept for API compat but not used — pure code render
}> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bar slides up from below
  const slideY = interpolate(frame, [0, 22], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const globalOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Medal spring-scales in
  const medalScale = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 70, stiffness: 140, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        // Positioned as a true lower-third — bottom of frame
        bottom: 160,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        paddingLeft: 110,
        opacity: globalOpacity,
        transform: `translateY(${slideY}px)`,
        pointerEvents: 'none',
      }}
    >
      {/* ── Top accent line — BBC style ── */}
      <div
        style={{
          width: 860,
          height: 2,
          background: `linear-gradient(90deg, ${DOC_PALETTE.gold}, ${DOC_PALETTE.goldDim}80, transparent)`,
          marginBottom: 0,
        }}
      />

      {/* ── Main lower-third panel ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          width: 860,
          background: 'rgba(10,9,8,0.88)',
          borderLeft: `4px solid ${DOC_PALETTE.gold}`,
        }}
      >
        {/* Medal column */}
        <div
          style={{
            width: 88,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRight: `1px solid ${DOC_PALETTE.goldDim}44`,
            padding: '14px 0',
            transform: `scale(${medalScale})`,
          }}
        >
          <NobelMedalSVG size={60} />
        </div>

        {/* Text column */}
        <div style={{ flex: 1, padding: '14px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Institution label — small caps style */}
          <div
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: 3.5,
              color: DOC_PALETTE.gold,
              textTransform: 'uppercase',
              marginBottom: 5,
            }}
          >
            Nobel Prize in Chemistry · 2024
          </div>

          {/* Laureate names — editorial serif headline */}
          <div
            style={{
              fontFamily: SERIF,
              fontSize: 28,
              fontWeight: 700,
              color: DOC_PALETTE.paper,
              letterSpacing: 0.5,
              lineHeight: 1.2,
              marginBottom: 5,
            }}
          >
            Demis Hassabis &amp; John M. Jumper
          </div>

          {/* Source attribution — monospace small */}
          <div
            style={{
              fontFamily: MONO,
              fontSize: 12,
              color: DOC_PALETTE.paperDim,
              letterSpacing: 1,
            }}
          >
            Royal Swedish Academy of Sciences · October 9, 2024
          </div>
        </div>

        {/* Right badge — DeepMind */}
        <div
          style={{
            width: 110,
            borderLeft: `1px solid ${DOC_PALETTE.goldDim}44`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 10px',
          }}
        >
          <div
            style={{
              fontFamily: SERIF,
              fontSize: 11,
              color: DOC_PALETTE.gold,
              textAlign: 'center',
              letterSpacing: 1,
              lineHeight: 1.4,
            }}
          >
            Google<br />DeepMind
          </div>
          <div
            style={{
              marginTop: 6,
              width: 28,
              height: 1,
              background: DOC_PALETTE.goldDim,
            }}
          />
          <div
            style={{
              fontFamily: MONO,
              fontSize: 9,
              color: DOC_PALETTE.paperDim,
              textAlign: 'center',
              marginTop: 6,
              letterSpacing: 0.8,
            }}
          >
            AlphaFold
          </div>
        </div>
      </div>

      {/* ── Bottom accent line ── */}
      <div
        style={{
          width: 860,
          height: 1,
          background: `linear-gradient(90deg, ${DOC_PALETTE.goldDim}, transparent)`,
        }}
      />
    </div>
  );
};
