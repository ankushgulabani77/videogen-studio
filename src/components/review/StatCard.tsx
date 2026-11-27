// src/components/review/StatCard.tsx
import React from 'react';
import { DocumentaryTexture, EDITORIAL_SERIF, DOC_PALETTE } from './DocumentaryTexture';

export const StatCard: React.FC<{
  title?: string;
  lines: Array<string>;
  align?: 'left' | 'center' | 'right';
  width?: number;
}> = ({ title, lines, align = 'center', width = 1100 }) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        maxWidth: '92vw',
        background: DOC_PALETTE.panelBg,
        border: `1px solid ${DOC_PALETTE.panelBorder}`,
        borderRadius: 3,
        padding: '26px 34px',
        color: DOC_PALETTE.paper,
        fontFamily: EDITORIAL_SERIF,
        textAlign: align,
        boxShadow:
          'inset 0 0 90px rgba(201,192,166,0.04), 0 18px 60px rgba(0,0,0,0.55)',
        overflow: 'hidden',
      }}
    >
      <DocumentaryTexture intensity={0.09} />
      {title && (
        <div
          style={{
            fontSize: 19,
            letterSpacing: 3.5,
            color: DOC_PALETTE.gold,
            marginBottom: 12,
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {title}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              fontSize: 34,
              fontWeight: 700,
              lineHeight: 1.35,
              letterSpacing: 0.3,
              textShadow: '0 2px 3px rgba(0,0,0,0.6)',
            }}
          >
            {l}
          </div>
        ))}
      </div>
      {/* thin rule line — editorial masthead style */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 24,
          right: 24,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${DOC_PALETTE.goldDim}, transparent)`,
        }}
      />
    </div>
  );
};
