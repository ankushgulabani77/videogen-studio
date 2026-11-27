import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS } from '../../lib/constants';
import type { MacroPoint } from '../../lib/schema';

interface Props {
  series: Array<{ data: MacroPoint[]; label: string; color?: string }>;
  title:  string;
  unit?:  string;
  width:  number;
  height: number;
}

export const MacroChart: React.FC<Props> = ({ series, title, unit = '%', width, height }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const padL = 54, padR = 16, padT = 40, padB = 36;
  const cw   = width - padL - padR;
  const ch   = height - padT - padB;

  const allValues = series.flatMap(s => s.data.map(d => d.value));
  const minVal    = Math.min(...allValues) - Math.abs(Math.min(...allValues)) * 0.05;
  const maxVal    = Math.max(...allValues) + Math.abs(Math.max(...allValues)) * 0.05;

  const toX = (i: number, len: number) => padL + (i / (len - 1)) * cw;
  const toY = (v: number)              => padT + ch - ((v - minVal) / (maxVal - minVal)) * ch;

  const progress = spring({ frame, fps, config: { damping: 30, stiffness: 50 } });
  const clipW    = interpolate(progress, [0, 1], [0, width]);

  const defaultColors = [COLORS.accent, COLORS.buy, COLORS.gold, COLORS.sell];

  return (
    <svg width={width} height={height} style={{ fontFamily: 'JetBrains Mono, monospace', overflow: 'visible' }}>
      <defs>
        <clipPath id="macroClip">
          <rect x={0} y={0} width={clipW} height={height} />
        </clipPath>
        {series.map((s, si) => {
          const color = s.color ?? defaultColors[si % defaultColors.length];
          return (
            <linearGradient key={si} id={`macroFill${si}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          );
        })}
      </defs>

      {/* Title */}
      <text x={padL} y={22} fill={COLORS.text} fontSize={13} fontWeight={700}>{title}</text>

      {/* Y-axis grid + labels */}
      {[0, 0.25, 0.5, 0.75, 1].map(t => {
        const v = minVal + t * (maxVal - minVal);
        const y = toY(v);
        return (
          <g key={t}>
            <line x1={padL} y1={y} x2={padL + cw} y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
            <text x={padL - 4} y={y + 4} textAnchor="end" fill={COLORS.textMuted} fontSize={9}>
              {v.toFixed(v < 1 && v > -1 ? 2 : 1)}{unit}
            </text>
          </g>
        );
      })}

      {/* X-axis dates */}
      {series[0]?.data.filter((_, i) => i % 3 === 0).map((d, i, arr) => {
        const fullI = i * 3;
        return (
          <text key={i} x={toX(fullI, series[0].data.length)} y={height - 6}
            textAnchor="middle" fill={COLORS.textMuted} fontSize={8}>
            {d.date.slice(0, 7)}
          </text>
        );
      })}

      {/* Series */}
      {series.map((s, si) => {
        const color = s.color ?? defaultColors[si % defaultColors.length];
        const pts   = s.data;
        const linePath = pts.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i, pts.length)} ${toY(d.value)}`).join(' ');
        const areaPath = linePath + ` L ${toX(pts.length - 1, pts.length)} ${toY(minVal)} L ${toX(0, pts.length)} ${toY(minVal)} Z`;

        return (
          <g key={si} clipPath="url(#macroClip)">
            <path d={areaPath} fill={`url(#macroFill${si})`} />
            <path d={linePath} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            {/* Last point dot */}
            <circle cx={toX(pts.length - 1, pts.length)} cy={toY(pts[pts.length - 1]?.value ?? 0)} r={4}
              fill={color} opacity={progress} />
          </g>
        );
      })}

      {/* Legend */}
      {series.map((s, si) => {
        const color = s.color ?? defaultColors[si % defaultColors.length];
        return (
          <g key={si} transform={`translate(${padL + si * 120}, ${padT - 12})`} opacity={progress}>
            <rect width={20} height={3} y={-1} rx={1} fill={color} />
            <text x={26} y={4} fill={COLORS.textMuted} fontSize={9}>{s.label}</text>
          </g>
        );
      })}
    </svg>
  );
};
