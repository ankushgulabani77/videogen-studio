import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS } from '../../lib/constants';
import type { Holding } from '../../lib/schema';

interface Props {
  holdings: Holding[]; // top 6
  width:    number;
  height:   number;
}

export const ConvictionRadar: React.FC<Props> = ({ holdings, width, height }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cx      = width / 2;
  const cy      = height / 2;
  const maxR    = Math.min(cx, cy) - 40;
  const top     = holdings.slice(0, 6);
  const n       = top.length;

  const rings = [0.25, 0.5, 0.75, 1.0];

  const toXY = (angle: number, r: number) => ({
    x: cx + r * Math.cos(angle - Math.PI / 2),
    y: cy + r * Math.sin(angle - Math.PI / 2),
  });

  const maxConviction = Math.max(...top.map(h => h.conviction_pct));
  const progress = spring({ frame, fps, config: { damping: 25, stiffness: 60 } });

  const points = top.map((h, i) => {
    const angle = (2 * Math.PI * i) / n;
    const r     = interpolate(progress, [0, 1], [0, (h.conviction_pct / maxConviction) * maxR]);
    return { ...toXY(angle, r), angle, label: h.ticker || h.name.split(' ')[0], conviction: h.conviction_pct, chg: h.shares_chg_pct };
  });

  const polygon = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <svg width={width} height={height} style={{ fontFamily: 'JetBrains Mono, monospace', overflow: 'visible' }}>
      <defs>
        <filter id="radarGlow">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Background rings */}
      {rings.map((r, i) => (
        <circle key={i} cx={cx} cy={cy} r={maxR * r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
      ))}

      {/* Axis lines */}
      {top.map((_, i) => {
        const angle = (2 * Math.PI * i) / n;
        const end   = toXY(angle, maxR);
        return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="rgba(255,255,255,0.08)" strokeWidth={1} />;
      })}

      {/* Data polygon */}
      {progress > 0.02 && (
        <polygon points={polygon} fill={`${COLORS.accent}25`} stroke={COLORS.accent} strokeWidth={2} filter="url(#radarGlow)" />
      )}

      {/* Data points */}
      {points.map((p, i) => {
        const pr = spring({ frame: frame - i * 3, fps, config: { damping: 18, stiffness: 100 } });
        const color = p.chg > 0 ? COLORS.buy : p.chg < 0 ? COLORS.sell : COLORS.hold;
        return (
          <g key={i} opacity={pr}>
            <circle cx={p.x} cy={p.y} r={6} fill={color} stroke={COLORS.bgCard} strokeWidth={2} />

            {/* Axis labels */}
            {(() => {
              const labelPos = toXY(p.angle, maxR + 22);
              return (
                <text x={labelPos.x} y={labelPos.y + 4}
                  textAnchor="middle" fill={COLORS.text} fontSize={10} fontWeight={700}>
                  {p.label}
                </text>
              );
            })()}
          </g>
        );
      })}

      {/* Ring labels */}
      {rings.map((r, i) => (
        <text key={i} x={cx + 4} y={cy - maxR * r + 4} fill={COLORS.textMuted} fontSize={8}>
          {(r * maxConviction).toFixed(1)}%
        </text>
      ))}
    </svg>
  );
};
