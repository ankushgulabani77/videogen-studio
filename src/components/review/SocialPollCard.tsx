// src/components/review/SocialPollCard.tsx
import React from 'react';
import { EDITORIAL_SERIF, MONO, DOC_PALETTE, DocumentaryTexture } from './DocumentaryTexture';

interface PollBarProps {
  label: string;
  percent: number;
  color: string;
}

const PollBar: React.FC<PollBarProps> = ({ label, percent, color }) => (
  <div>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 15,
        marginBottom: 6,
        fontFamily: MONO,
      }}
    >
      <span style={{ color: DOC_PALETTE.paperDim }}>{label}</span>
      <span style={{ color: DOC_PALETTE.paper }}>{percent}%</span>
    </div>
    <div
      style={{
        width: '100%',
        height: 10,
        background: 'rgba(255,255,255,0.05)',
        borderRadius: 2,
        overflow: 'hidden',
        border: '1px solid rgba(201,192,166,0.08)',
      }}
    >
      <div
        style={{ width: `${percent}%`, height: '100%', background: color }}
      />
    </div>
  </div>
);

export const SocialPollCard: React.FC<{
  question: string;
  yesPercent: number;
  noPercent: number;
  handle?: string;
  platform?: 'X' | 'Poll';
  votes?: string;
}> = ({
  question,
  yesPercent,
  noPercent,
  handle = '@yourhandle',
  platform = 'X',
  votes = '12,438 votes · Final results',
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width: 780,
        maxWidth: '92vw',
        background: DOC_PALETTE.panelBg,
        border: `1px solid ${DOC_PALETTE.panelBorder}`,
        borderRadius: 4,
        padding: '18px 22px',
        color: DOC_PALETTE.paper,
        fontFamily: EDITORIAL_SERIF,
        boxShadow: '0 18px 60px rgba(0,0,0,0.52)',
        overflow: 'hidden',
      }}
    >
      <DocumentaryTexture intensity={0.07} />

      {/* Handle row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: DOC_PALETTE.goldDim,
          }}
        />
        <div style={{ fontSize: 13, color: DOC_PALETTE.paperDim, fontFamily: MONO, letterSpacing: 0.5 }}>
          {handle} · {platform} Poll
        </div>
      </div>

      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          lineHeight: 1.4,
          marginBottom: 16,
        }}
      >
        {question}
      </div>

      <PollBar label="Yes" percent={yesPercent} color={DOC_PALETTE.tealBright} />
      <div style={{ height: 8 }} />
      <PollBar label="No"  percent={noPercent}  color={DOC_PALETTE.crimsonBright} />

      <div
        style={{
          marginTop: 12,
          fontSize: 12,
          color: DOC_PALETTE.paperDim,
          fontFamily: MONO,
          letterSpacing: 0.5,
        }}
      >
        {votes}
      </div>
    </div>
  );
};
