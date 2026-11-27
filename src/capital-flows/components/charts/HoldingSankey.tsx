import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { COLORS } from '../../lib/constants';
import { formatUSD } from '../../lib/easing';

interface Flow {
  source: string;
  target: string;
  value:  number;
  type:   'buy' | 'sell' | 'hold';
}

interface Props {
  flows:  Flow[];
  width:  number;
  height: number;
}

// Simple manual Sankey without @visx dep — draws layered nodes + curved paths
export const HoldingSankey: React.FC<Props> = ({ flows, width, height }) => {
  const frame        = useCurrentFrame();
  const { fps }      = useVideoConfig();
  const pad          = 24;
  const nodeW        = 14;
  const colX         = { left: pad, right: width - pad - nodeW };

  // Collect unique nodes
  const sources = [...new Set(flows.map(f => f.source))];
  const targets = [...new Set(flows.map(f => f.target))];
  const total   = flows.reduce((s, f) => s + f.value, 0);

  const nodeH = (h: number) => Math.max(12, (h / total) * (height - pad * 2));

  // Compute vertical positions
  const srcPositions: Record<string, number> = {};
  let cy = pad;
  sources.forEach(s => {
    const h = nodeH(flows.filter(f => f.source === s).reduce((a, f) => a + f.value, 0));
    srcPositions[s] = cy;
    cy += h + 8;
  });

  const tgtPositions: Record<string, number> = {};
  cy = pad;
  targets.forEach(t => {
    const h = nodeH(flows.filter(f => f.target === t).reduce((a, f) => a + f.value, 0));
    tgtPositions[t] = cy;
    cy += h + 8;
  });

  const colorMap: Record<string, string> = { buy: COLORS.buy, sell: COLORS.sell, hold: COLORS.hold };

  return (
    <svg width={width} height={height} style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      {flows.map((flow, i) => {
        const progress = spring({ frame: frame - i * 5, fps, config: { damping: 20, stiffness: 80 } });
        const opacity  = interpolate(progress, [0, 1], [0, 0.6]);
        const strokeW  = interpolate(progress, [0, 1], [0, nodeH(flow.value)]);
        const sx = colX.left + nodeW;
        const tx = colX.right;
        const sy = (srcPositions[flow.source] ?? 0) + nodeH(flows.filter(f => f.source === flow.source).reduce((a, f) => a + f.value, 0)) / 2;
        const ty = (tgtPositions[flow.target] ?? 0) + nodeH(flows.filter(f => f.target === flow.target).reduce((a, f) => a + f.value, 0)) / 2;
        const mx = (sx + tx) / 2;
        return (
          <path
            key={i}
            d={`M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ty}, ${tx} ${ty}`}
            fill="none"
            stroke={colorMap[flow.type]}
            strokeWidth={Math.max(2, strokeW)}
            opacity={opacity}
          />
        );
      })}

      {/* Source nodes */}
      {sources.map((s, i) => {
        const h = nodeH(flows.filter(f => f.source === s).reduce((a, f) => a + f.value, 0));
        const p = spring({ frame: frame - i * 3, fps, config: { damping: 20, stiffness: 100 } });
        return (
          <g key={s}>
            <rect x={colX.left} y={srcPositions[s]} width={nodeW} height={h * p} rx={3} fill={COLORS.textMuted} opacity={0.9} />
            <text x={colX.left + nodeW + 6} y={(srcPositions[s] ?? 0) + h / 2 + 4} fill={COLORS.text} fontSize={10} opacity={p}>{s}</text>
          </g>
        );
      })}

      {/* Target nodes */}
      {targets.map((t, i) => {
        const h = nodeH(flows.filter(f => f.target === t).reduce((a, f) => a + f.value, 0));
        const val = flows.filter(f => f.target === t).reduce((a, f) => a + f.value, 0);
        const flowType = flows.find(f => f.target === t)?.type ?? 'hold';
        const p = spring({ frame: frame - i * 3 - 5, fps, config: { damping: 20, stiffness: 100 } });
        return (
          <g key={t}>
            <rect x={colX.right} y={tgtPositions[t]} width={nodeW} height={h * p} rx={3} fill={colorMap[flowType]} opacity={0.9} />
            <text x={colX.right - 6} y={(tgtPositions[t] ?? 0) + h / 2 + 4} fill={COLORS.text} fontSize={10} textAnchor="end" opacity={p}>{t}</text>
            <text x={colX.right + nodeW + 4} y={(tgtPositions[t] ?? 0) + h / 2 + 4} fill={colorMap[flowType]} fontSize={10} fontWeight="bold" opacity={p}>
              {formatUSD(val * 1000)}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
