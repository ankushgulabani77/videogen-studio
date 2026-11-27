// src/components/review/DeathCounter.tsx
import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO, DOC_PALETTE } from './DocumentaryTexture';

export const DeathCounter: React.FC<{
  ratePerMinute?: number;
  label?: string;
  startFromSeconds?: number;
}> = ({
  ratePerMinute = 19,
  label = 'Cancer deaths worldwide since this video began',
  startFromSeconds = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = Math.max(0, frame / fps - startFromSeconds);
  const count   = Math.floor((ratePerMinute / 60) * elapsed);
  // Always at least 3 digits so the counter doesn't jump width
  const digits  = useMemo(() => count.toString().padStart(3, '0').split(''), [count]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 120,
        left: 110,
        background: 'rgba(12,10,10,0.88)',
        border: '1px solid rgba(143,46,46,0.40)',
        borderRadius: 3,
        padding: '12px 18px',
        color: DOC_PALETTE.paper,
        fontFamily: MONO,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: DOC_PALETTE.paperDim,
          marginBottom: 6,
          letterSpacing: 1.8,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
        {digits.map((d, idx) => (
          <div
            key={idx}
            style={{
              width: 32,
              height: 44,
              borderRadius: 2,
              background: 'rgba(143,46,46,0.12)',
              border: '1px solid rgba(143,46,46,0.32)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              fontWeight: 500,
              color: '#e8c9c4',
            }}
          >
            {d}
          </div>
        ))}
        <div
          style={{
            fontSize: 12,
            color: DOC_PALETTE.paperDim,
            marginLeft: 8,
            lineHeight: 1.4,
          }}
        >
          ≈19/min<br />worldwide
        </div>
      </div>
    </div>
  );
};
