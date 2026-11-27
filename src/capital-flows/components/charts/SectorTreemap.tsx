import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS } from '../../lib/constants';
import { formatUSD } from '../../lib/easing';

interface TreeNode {
  name:    string;
  value:   number;
  sector?: string;
  color?:  string;
}

interface Props {
  nodes:  TreeNode[];
  width:  number;
  height: number;
}

// Sector color palette
const SECTOR_COLORS: Record<string, string> = {
  'Technology':            '#6366f1',
  'Financial Services':    '#34d399',
  'Consumer Cyclical':     '#fbbf24',
  'Energy':                '#f87171',
  'Healthcare':            '#60a5fa',
  'Communication Services':'#a78bfa',
  'Consumer Defensive':    '#fb923c',
  'Industrials':           '#2dd4bf',
  'Basic Materials':       '#e879f9',
  'Real Estate':           '#f472b6',
  'Utilities':             '#94a3b8',
};

// Simple squarified treemap layout (greedy)
function squarify(nodes: TreeNode[], x: number, y: number, w: number, h: number) {
  const total = nodes.reduce((s, n) => s + n.value, 0);
  const rects: Array<{ x: number; y: number; w: number; h: number; node: TreeNode }> = [];
  let cx = x, cy = y, cw = w, ch = h;
  let remaining = [...nodes].sort((a, b) => b.value - a.value);

  while (remaining.length > 0) {
    const item = remaining.shift()!;
    const frac = item.value / total;
    if (cw >= ch) {
      const iw = cw * frac * nodes.length / Math.max(1, rects.length + 1);
      rects.push({ x: cx, y: cy, w: Math.max(4, cw * frac * (nodes.length / nodes.length)), h: ch, node: item });
      cx += cw * frac;
    } else {
      rects.push({ x: cx, y: cy, w: cw, h: Math.max(4, ch * frac * (nodes.length / nodes.length)), node: item });
      cy += ch * frac;
    }
  }
  return rects;
}

function computeTreemap(nodes: TreeNode[], width: number, height: number) {
  const total = nodes.reduce((s, n) => s + n.value, 0);
  const sorted = [...nodes].sort((a, b) => b.value - a.value);
  const rects: Array<{ x: number; y: number; w: number; h: number; node: TreeNode }> = [];
  
  let x = 0, y = 0, remainW = width, remainH = height;
  let remTotal = total;

  for (let i = 0; i < sorted.length; i++) {
    const node = sorted[i];
    const frac = node.value / remTotal;
    if (remainW > remainH) {
      const w = Math.round(remainW * frac * (sorted.length - i));
      rects.push({ x, y, w: Math.min(w, remainW), h: remainH, node });
      x += Math.min(w, remainW);
      remainW -= Math.min(w, remainW);
    } else {
      const h = Math.round(remainH * frac * (sorted.length - i));
      rects.push({ x, y, w: remainW, h: Math.min(h, remainH), node });
      y += Math.min(h, remainH);
      remainH -= Math.min(h, remainH);
    }
    remTotal -= node.value;
  }
  return rects;
}

export const SectorTreemap: React.FC<Props> = ({ nodes, width, height }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rects   = computeTreemap(nodes, width, height);

  return (
    <svg width={width} height={height} style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      {rects.map(({ x, y, w, h, node }, i) => {
        const p = spring({ frame: frame - i * 3, fps, config: { damping: 20, stiffness: 90 } });
        const sc = interpolate(p, [0, 1], [0.6, 1]);
        const color = node.color ?? SECTOR_COLORS[node.sector ?? node.name] ?? COLORS.accent;
        const showLabel = w > 50 && h > 30;

        return (
          <g key={i} transform={`translate(${x + w/2},${y + h/2}) scale(${sc}) translate(${-(w/2)},${-(h/2)})`} opacity={p}>
            <rect x={0} y={0} width={Math.max(0, w - 2)} height={Math.max(0, h - 2)}
              rx={4} fill={`${color}33`} stroke={color} strokeWidth={1} />
            {showLabel && (
              <>
                <text x={(w - 2) / 2} y={(h - 2) / 2 - (h > 50 ? 8 : 0)}
                  textAnchor="middle" fill={color} fontSize={Math.min(12, w / 8)} fontWeight={700}>
                  {node.name.length > 12 ? node.name.slice(0, 12) + '…' : node.name}
                </text>
                {h > 50 && (
                  <text x={(w - 2) / 2} y={(h - 2) / 2 + 12}
                    textAnchor="middle" fill={COLORS.textMuted} fontSize={9}>
                    {formatUSD(node.value * 1000)}
                  </text>
                )}
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};
