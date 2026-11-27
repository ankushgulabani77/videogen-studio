import React, { useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS } from '../../lib/constants';

interface Props {
  width:  number;
  height: number;
  density?: number; // grid cols
}

// Animated terminal grid background rendered via canvas-style SVG
export const TerminalGrid: React.FC<Props> = ({ width, height, density = 24 }) => {
  const frame = useCurrentFrame();
  const cols  = density;
  const rows  = Math.round(density * (height / width));
  const cw    = width  / cols;
  const ch    = height / rows;

  // Animated "pulse" cells
  const pulseData = React.useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      col: Math.floor(Math.random() * cols),
      row: Math.floor(Math.random() * rows),
      speed: 0.03 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
    }));
  }, [cols, rows]);

  return (
    <svg width={width} height={height} style={{ position: 'absolute', top: 0, left: 0 }}>
      <defs>
        <radialGradient id="gridFade" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="100%" stopColor={COLORS.bg} />
        </radialGradient>
      </defs>

      {/* Grid lines */}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`v${i}`} x1={i * cw} y1={0} x2={i * cw} y2={height}
          stroke="rgba(99,102,241,0.04)" strokeWidth={0.5} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`h${i}`} x1={0} y1={i * ch} x2={width} y2={i * ch}
          stroke="rgba(99,102,241,0.04)" strokeWidth={0.5} />
      ))}

      {/* Pulse cells */}
      {pulseData.map((p, i) => {
        const opacity = (Math.sin(frame * p.speed + p.phase) + 1) / 2 * 0.15;
        return (
          <rect key={i}
            x={p.col * cw + 0.5} y={p.row * ch + 0.5}
            width={cw - 1} height={ch - 1}
            fill={COLORS.accent} opacity={opacity} rx={1}
          />
        );
      })}

      {/* Vignette */}
      <rect x={0} y={0} width={width} height={height} fill="url(#gridFade)" />
    </svg>
  );
};
