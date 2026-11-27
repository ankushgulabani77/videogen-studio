// src/components/maps/FlowMap.tsx
import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { LatLng, arcPath, projectEquirect } from './GeoUtils';

type Flow = {
  from: LatLng;
  to: LatLng;
  color?: string;
  delay?: number;   // frames
  width?: number;   // stroke width
};

type Node = {
  at: LatLng;
  label?: string;
  color?: string;
};

export const FlowMap: React.FC<{
  width?: number;
  height?: number;
  flows: Flow[];
  nodes?: Node[];
  bg?: string;
  showGrid?: boolean;
}> = ({
  width = 1600,
  height = 800,
  flows,
  nodes,
  bg = 'radial-gradient(1000px 500px at 50% 50%, #0a1120 0%, #060810 100%)',
  showGrid = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', background: bg }}>
      <svg width={width} height={height} style={{ filter: 'drop-shadow(0 0 14px rgba(0,0,0,0.45))' }}>
        {/* Graticule grid */}
        {showGrid && (
          <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
        )}
        {showGrid && <rect width={width} height={height} fill="url(#grid)" />}

        {/* Animated arc flows */}
        {flows.map((f, i) => {
          const d = arcPath(f.from, f.to, width, height, 0.18);
          const base = Math.max(0, frame - (f.delay ?? i * Math.round(fps * 0.15)));
          const p = Math.min(1, base / Math.round(fps * 1.1));
          const dash = 1200;
          const dashOffset = interpolate(p, [0, 1], [dash, 0]);
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={f.color ?? '#38d9c0'}
              strokeOpacity={0.9}
              strokeWidth={f.width ?? 2.5}
              strokeDasharray={dash}
              strokeDashoffset={dashOffset}
            />
          );
        })}

        {/* City nodes */}
        {nodes?.map((n, i) => {
          const { x, y } = projectEquirect(n.at, width, height);
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle cx={0} cy={0} r={5} fill={n.color ?? '#38d9c0'} stroke="rgba(255,255,255,0.8)" strokeWidth={1} opacity={0.95} />
              {n.label && (
                <text x={10} y={-10} fontFamily="'Inter','Helvetica Neue','Segoe UI',Arial,sans-serif" fontSize={16} fill="#cfe3f1" opacity={0.9}>
                  {n.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
