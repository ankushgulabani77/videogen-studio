import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

// ═══════════════════════════════════════════════════════════════════════════
// ACT TITLE CARD — Overlay on first 72 frames of each Act's opening section
// Style: BBC/Netflix chapter break — minimal typographic card on black
// Applied as an OVERLAY — video and audio play underneath
// ═══════════════════════════════════════════════════════════════════════════

interface ActTitleCardProps {
  actNumber: string;   // e.g. "ACT I"
  title: string;       // e.g. "THE PROTEIN WALL"
  sectionDuration: number; // total durationFrames of parent section
}

const FONT = '"Inter", "Helvetica Neue", "Segoe UI", Arial, sans-serif';
const TEAL = '#38d9c0';

export const ActTitleCard: React.FC<ActTitleCardProps> = ({ actNumber, title, sectionDuration }) => {
  const frame = useCurrentFrame();

  // Appear: fade in over 0→12 frames
  // Hold: 12→60 frames
  // Disappear: 60→75 frames (dissolves to reveal video underneath)
  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [60, 75], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  // Subtle upward drift of the text as card fades in
  const translateY = interpolate(frame, [0, 20], [12, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  if (frame >= 80) return null; // Completely gone after 80 frames

  return (
    <AbsoluteFill
      style={{
        background: 'rgba(0, 0, 0, 0.92)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 80,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          transform: `translateY(${translateY}px)`,
        }}
      >
        {/* Act number — small, teal, letter-spaced */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 22,
            fontWeight: 500,
            color: TEAL,
            letterSpacing: 10,
            textTransform: 'uppercase' as const,
            marginBottom: 20,
          }}
        >
          {actNumber}
        </div>

        {/* Thin gold separator line */}
        <div
          style={{
            width: 80,
            height: 2,
            background: TEAL,
            margin: '0 auto 24px',
            opacity: 0.6,
          }}
        />

        {/* Act title — large, white, bold */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 62,
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: 3,
            textTransform: 'uppercase' as const,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── ACT BREAK REGISTRY ──────────────────────────────────────────────────────
// Maps section ID → act label. These overlay the first 80 frames of the section.
export const ACT_BREAKS: Record<number, { actNumber: string; title: string }> = {
  8:  { actNumber: 'ACT I',   title: 'The Protein Wall' },
  15: { actNumber: 'ACT II',  title: 'The AlphaFold Miracle' },
  22: { actNumber: 'ACT III', title: "India's Quiet Revolution" },
  28: { actNumber: 'ACT IV',  title: 'Three Years Early' },
  36: { actNumber: 'ACT V',   title: 'The $52 Billion Question' },
  42: { actNumber: 'ACT VI',  title: 'The Generative AI Wall' },
};
