// src/components/ActTitleCard.tsx
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';

export const ActTitleCard: React.FC<{
  actNumber: string;
  title: string;
  sectionDuration: number;
}> = ({ actNumber, title, sectionDuration }) => {
  const frame = useCurrentFrame();
  const IN   = 14;
  const OUT  = 18;
  const HOLD = Math.min(85, sectionDuration - (IN + OUT));

  const opacity = Math.min(
    interpolate(frame, [0, IN],             [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(frame, [HOLD, HOLD + OUT],  [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const y = interpolate(frame, [0, IN], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div style={{ textAlign: 'center', color: '#f0f4f8', fontFamily: FONT, textShadow: '0 4px 40px rgba(0,0,0,0.9)' }}>
        <div style={{ fontSize: 18, letterSpacing: 8, color: '#38d9c0', marginBottom: 10 }}>
          ACT {actNumber}
        </div>
        <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: 2 }}>
          {title}
        </div>
        <div
          style={{
            width: 160,
            height: 2,
            margin: '18px auto 0',
            background: 'linear-gradient(90deg, transparent, #38d9c0, transparent)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Section ID → act metadata (aligned to your 55-section schedule)
export const ACT_BREAKS: Record<number, { actNumber: string; title: string }> = {
  8:  { actNumber: 'I',   title: 'THE PROTEIN WALL'              },
  15: { actNumber: 'II',  title: 'THE ALPHAFOLD MIRACLE'         },
  22: { actNumber: 'III', title: "INDIA'S QUIET REVOLUTION"      },
  28: { actNumber: 'IV',  title: 'LIQUID BIOPSY — 3 YEARS EARLY' },
  36: { actNumber: 'V',   title: 'THE $52 BILLION QUESTION'      },
  42: { actNumber: 'VI',  title: 'THE GENERATIVE AI WALL'        },
};
