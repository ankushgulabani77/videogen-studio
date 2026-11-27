import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { LatLng, arcPath } from './GeoUtils';

type Flow = {
  from: LatLng;
  to: LatLng;
  color?: string;
  delay?: number; // frames to delay reveal
};

export const WorldFlowMap: React.FC<{
  width?: number;
  height?: number;
  flows: Flow[];
  bg?: string; // CSS gradient or color
}> = ({ width = 1600, height = 800, flows, bg = 'radial-gradient(1000px 500px at 50% 50%, #0a1120 0%, #060810 100%)' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', background: bg }}>
      <svg width={width} height={height} style={{ filter: 'drop-shadow(0 0 14px rgba(0,0,0,0.45))' }}>
        {/* Subtle graticule grid */}
        <defs>
          <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#grid)" />
        {/* Flows */}
        {flows.map((f, i) => {
          const path = arcPath(f.from, f.to, width, height, 0.18);
          const base = Math.max(0, frame - (f.delay ?? i * Math.round(fps * 0.15)));
          const p = Math.min(1, base / Math.round(fps * 1.1));
          const dash = 1200;
          const dashOffset = interpolate(p, [0, 1], [dash, 0]);
          return (
            <path
              key={i}
              d={path}
              fill="none"
              stroke={f.color ?? '#38d9c0'}
              strokeOpacity={0.85}
              strokeWidth={2.5}
              strokeDasharray={dash}
              strokeDashoffset={dashOffset}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
