import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS } from '../../lib/constants';

interface Props {
  ticker:   string;
  name:     string;
  change?:  number;
  sector?:  string;
  delay?:   number;
}

export const LowerThird: React.FC<Props> = ({ ticker, name, change, sector, delay = 0 }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p       = spring({ frame: frame - delay, fps, config: { damping: 22, stiffness: 90 } });
  const slideY  = interpolate(p, [0, 1], [30, 0]);

  const changeColor = change == null ? COLORS.text : change >= 0 ? COLORS.buy : COLORS.sell;
  const changeStr   = change == null ? '' : `${change >= 0 ? '▲' : '▼'} ${Math.abs(change).toFixed(2)}%`;

  return (
    <div style={{
      position: 'absolute', bottom: 80, left: 48,
      transform: `translateY(${slideY}px)`,
      opacity: p,
      display: 'flex', flexDirection: 'column', gap: 2,
    }}>
      {/* Accent bar */}
      <div style={{
        width: 3, height: 44, background: COLORS.accent,
        position: 'absolute', left: -12, top: 0, borderRadius: 2,
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Ticker */}
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 22, fontWeight: 800, color: COLORS.text, letterSpacing: '0.04em',
        }}>
          {ticker}
        </span>

        {/* Change badge */}
        {change != null && (
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 13, fontWeight: 700, color: changeColor,
            background: `${changeColor}18`,
            border: `1px solid ${changeColor}40`,
            borderRadius: 4, padding: '2px 8px',
          }}>
            {changeStr}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 12, color: COLORS.textMuted }}>
          {name}
        </span>
        {sector && (
          <>
            <span style={{ color: COLORS.border }}>·</span>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, color: COLORS.accent }}>
              {sector}
            </span>
          </>
        )}
      </div>
    </div>
  );
};
