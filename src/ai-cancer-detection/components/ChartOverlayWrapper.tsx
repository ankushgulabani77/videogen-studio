import React from 'react';
import { AbsoluteFill, Video, staticFile } from 'remotion';

// ═══════════════════════════════════════════════════════════════════════════
// ChartOverlayWrapper — composites data charts over LIVE blurred b-roll footage
//
// This is the #1 visual fix from the director's review:
// Real documentary (Formula 1, Inside Bill's Brain, The Social Dilemma) NEVER
// show a stat on a flat solid background. The number is ALWAYS composited over
// moving, blurred, darkened b-roll. Flat black = PowerPoint. Blurred footage = Netflix.
//
// Usage: wrap any chart component's return with this wrapper.
// ═══════════════════════════════════════════════════════════════════════════

interface ChartOverlayWrapperProps {
  backgroundVideo?: string; // path relative to /public, e.g. "footage_vault/broll_011_research.mp4"
  children: React.ReactNode;
}

export const ChartOverlayWrapper: React.FC<ChartOverlayWrapperProps> = ({
  backgroundVideo,
  children,
}) => (
  <AbsoluteFill>
    {/* ── BLURRED LIVE FOOTAGE BACKGROUND ──────────────────────────────── */}
    {backgroundVideo ? (
      <Video
        src={staticFile(backgroundVideo)}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          // blur(6px): removes sharpness so it reads as "atmosphere" not "clip"
          // brightness(0.42): dark enough that typography pops WITHOUT killing the image
          // saturate(1.1): slight color boost so background feels alive not dead
          filter: 'blur(6px) brightness(0.42) saturate(1.1)',
        }}
      />
    ) : (
      // Fallback: dark solid if no backgroundVideo provided
      <AbsoluteFill style={{ background: '#060a14' }} />
    )}

    {/* ── DARK SCRIM — ensures chart text always reads, regardless of footage ── */}
    <AbsoluteFill
      style={{
        background: backgroundVideo
          ? 'rgba(6, 8, 20, 0.38)'
          : 'transparent',
      }}
    />

    {/* ── CHART CONTENT — centered, sits above footage and scrim ─────────── */}
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);
