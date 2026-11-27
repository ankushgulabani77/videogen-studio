// src/components/review/LockKeyDiagram.tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { EDITORIAL_SERIF, DOC_PALETTE } from './DocumentaryTexture';

interface PanelProps {
  title: string;
  color: string;
  children: React.ReactNode;
}

const Panel: React.FC<PanelProps> = ({ title, color, children }) => (
  <div
    style={{
      width: 500,
      maxWidth: '46vw',
      border: `1px solid ${color}66`,
      borderRadius: 4,
      padding: '20px 22px',
      background: 'rgba(13,12,10,0.85)',
      fontFamily: EDITORIAL_SERIF,
    }}
  >
    <div
      style={{
        color,
        fontSize: 16,
        letterSpacing: 2.5,
        textTransform: 'uppercase',
        fontWeight: 600,
        marginBottom: 14,
      }}
    >
      {title}
    </div>
    {children}
  </div>
);

export const LockKeyDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 80, stiffness: 100 } });

  const red  = DOC_PALETTE.crimsonBright;
  const teal = DOC_PALETTE.tealBright;

  return (
    <div style={{ display: 'flex', gap: 20, opacity: p }}>

      {/* Wrong key — chemotherapy */}
      <Panel title="❌  Wrong Key — Chemotherapy" color={red}>
        <svg width={456} height={190} style={{ overflow: 'visible' }}>
          {/* Lock body */}
          <rect x={40} y={55} width={100} height={80} rx={6}
            fill={`${red}18`} stroke={red} strokeWidth={1.5} />
          {/* Shackle */}
          <path d="M68,55 C68,15 148,15 148,55"
            stroke={red} strokeWidth={5} fill="none" />
          {/* Key shaft */}
          <rect x={192} y={88} width={110} height={15} rx={2}
            fill={red} opacity={0.85} />
          {/* Key bit */}
          <rect x={302} y={88} width={42} height={15} rx={2}
            fill={red} opacity={0.85} />
          {/* Skull */}
          <circle cx={80} cy={98} r={12} fill="none" stroke={red} strokeWidth={1.5} />
          <circle cx={76} cy={95} r={2.5} fill={red} />
          <circle cx={84} cy={95} r={2.5} fill={red} />
          <path d="M73,106 Q80,112 87,106" stroke={red} strokeWidth={1.5} fill="none" />
        </svg>
        <div style={{ fontSize: 13, color: DOC_PALETTE.paperDim, marginTop: 4 }}>
          Wrong target → collateral damage → side effects
        </div>
      </Panel>

      {/* Right key — targeted therapy */}
      <Panel title="✅  Right Key — Targeted Therapy" color={teal}>
        <svg width={456} height={190} style={{ overflow: 'visible' }}>
          {/* Lock body */}
          <rect x={40} y={55} width={100} height={80} rx={6}
            fill={`${teal}18`} stroke={teal} strokeWidth={1.5} />
          {/* Shackle */}
          <path d="M68,55 C68,15 148,15 148,55"
            stroke={teal} strokeWidth={5} fill="none" />
          {/* Key shaft */}
          <rect x={192} y={94} width={110} height={12} rx={2}
            fill={teal} opacity={0.90} />
          {/* Key bit */}
          <rect x={302} y={94} width={42} height={12} rx={2}
            fill={teal} opacity={0.90} />
          {/* Checkmark */}
          <path d="M71,100 L80,110 L96,88"
            stroke={teal} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </svg>
        <div style={{ fontSize: 13, color: DOC_PALETTE.paperDim, marginTop: 4 }}>
          Exact protein pocket → precise binding → no collateral
        </div>
      </Panel>
    </div>
  );
};
