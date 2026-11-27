// src/components/particles/ParticleField.tsx
import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

type Particle = {
  x0: number;
  y0: number;
  vx: number;
  vy: number;
  size: number;
  hue: number;
  life: number; // loop length multiplier
};

// Deterministic seeded RNG (Mulberry32)
const rng = (seed: number) => {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const ParticleField: React.FC<{
  count?: number;
  seed?: number;
  speed?: number;   // pixels per second
  color?: 'teal' | 'mixed' | 'red';
  opacity?: number;
}> = ({ count = 260, seed = 1337, speed = 60, color = 'teal', opacity = 0.6 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const particles = useMemo<Particle[]>(() => {
    const rand = rng(seed);
    return new Array(count).fill(0).map(() => {
      const ang = rand() * Math.PI * 2;
      let hueBase = 172;
      if (color === 'mixed') hueBase = 140 + rand() * 80;
      if (color === 'red')   hueBase = 5 + rand() * 20;
      return {
        x0:   rand() * width,
        y0:   rand() * height,
        vx:   Math.cos(ang) * (0.2 + rand() * 1.0),
        vy:   Math.sin(ang) * (0.2 + rand() * 1.0),
        size: 1 + rand() * 2.2,
        hue:  hueBase,
        life: 0.5 + rand() * 1.25,
      };
    });
  }, [count, seed, width, height, color]);

  const t = frame / fps;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width={width} height={height} style={{ opacity }}>
        <defs>
          <filter id="particle-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="rgba(56,217,192,0.85)" />
          </filter>
        </defs>
        {particles.map((p, i) => {
          const px = (p.x0 + p.vx * speed * t) % width;
          const py = (p.y0 + p.vy * speed * t) % height;
          const x  = px < 0 ? px + width  : px;
          const y  = py < 0 ? py + height : py;
          const lifeP = (t / p.life) % 1;
          const alpha = Math.sin(lifeP * Math.PI); // fade in/out per loop
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={p.size}
              fill={`hsl(${p.hue}, 70%, 62%)`}
              opacity={0.25 + 0.75 * alpha}
              filter="url(#particle-glow)"
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
