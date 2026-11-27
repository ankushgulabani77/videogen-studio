// src/components/review/NuclearBlastOverlay.tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { EDITORIAL_SERIF, DocumentaryTexture } from './DocumentaryTexture';

type City = { name: string; lat: number; lng: number };

const CITIES: Record<string, City> = {
  Mumbai:    { name: 'Mumbai',    lat: 19.0760, lng: 72.8777 },
  Hiroshima: { name: 'Hiroshima', lat: 34.3853, lng: 132.4553 },
  Delhi:     { name: 'Delhi',     lat: 28.6139, lng: 77.2090  },
};

export const NuclearBlastOverlay: React.FC<{
  center?: keyof typeof CITIES;
  ringsKm?: number[];
  width?: number;
  height?: number;
}> = ({ center = 'Mumbai', ringsKm = [0.5, 1, 2], width = 700, height = 420 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const city = CITIES[center];

  const project = (lat: number, lng: number) => ({
    x: ((lng + 180) / 360) * width,
    y: ((90 - lat) / 180) * height,
  });
  const { x: cx, y: cy } = project(city.lat, city.lng);

  const p      = Math.min(1, frame / (fps * 1.3));
  const kmToPx = (km: number) => (km / 111) * height;

  return (
    <div
      style={{
        pointerEvents: 'none',
        position: 'relative',
        width,
        height,
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <DocumentaryTexture intensity={0.08} />
      <svg width={width} height={height} style={{ display: 'block', opacity: 0.93 }}>
        <rect width={width} height={height} fill="rgba(9,8,10,0.88)" rx={4} />

        {/* Epicentre marker */}
        <circle cx={cx} cy={cy} r={3.5} fill="#ece5d1" />
        <text
          x={cx + 9}
          y={cy - 7}
          fontFamily={EDITORIAL_SERIF}
          fontSize={13}
          fill="#c9c0a6"
        >
          {city.name}
        </text>

        {/* Expanding rings */}
        {ringsKm.map((km, i) => {
          const r     = kmToPx(km) * p;
          const alpha = interpolate(p, [0, 1], [0, 0.62]);
          const stroke = i === 0
            ? `rgba(181,69,58,${alpha})`
            : `rgba(200,162,77,${(alpha * 0.78).toFixed(3)})`;
          return (
            <circle
              key={i}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={stroke}
              strokeWidth={i === 0 ? 4 : 2.5}
            />
          );
        })}

        {/* km labels — appear as rings expand */}
        {ringsKm.map((km, i) => {
          const r = kmToPx(km) * p;
          if (r < 24) return null;
          return (
            <text
              key={`lbl-${i}`}
              x={cx + r + 5}
              y={cy - 4}
              fontFamily={EDITORIAL_SERIF}
              fontSize={11}
              fill="rgba(200,162,77,0.75)"
            >
              {km} km
            </text>
          );
        })}
      </svg>
    </div>
  );
};
