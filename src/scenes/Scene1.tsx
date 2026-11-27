import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

const Scene1Content: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Entrance Spring (0-30 frames)
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  // Entrance Opacity/Scale for Centerpieces
  const centerScale = interpolate(entranceProgress, [0, 1], [0.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const centerOpacity = interpolate(entranceProgress, [0, 0.5, 1], [0, 0.5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pillar Slide Entrance
  const pillarSlide = interpolate(entranceProgress, [0, 1], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous Clock Pulse
  const clockPulse = 1 + 0.02 * Math.sin(frame * 0.5);

  // Needle Jitter
  const needleJitter = 1.5 * Math.sin(frame * 0.3); // degrees

  // Grid Drift
  const gridDriftX = (frame * 0.3) % 40;
  const gridDriftY = (frame * 0.2) % 40;

  // Pillar Line Pulse
  const pillarPulse = (index: number) =>
    0.3 + 0.7 * Math.sin(frame * 0.1 + index * 0.5);

  return (
    <AbsoluteFill style={{ background: '#050814', width, height, overflow: 'hidden' }}>
      {/* --- Background Dot Grid --- */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          transform: `translate(${-gridDriftX}px, ${-gridDriftY}px)`,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="#00F3FF" opacity="0.15" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridPattern)" />
      </svg>

      {/* --- Left Data Pillar --- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 100,
          borderRight: '1px solid #00F3FF33',
          background: 'linear-gradient(90deg, #00F3FF11, transparent)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
          padding: '40px 10px',
          transform: `translateX(${-100 * pillarSlide}px)`,
          pointerEvents: 'none',
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              height: 2,
              width: '60%',
              margin: '0 auto',
              background: '#00F3FF',
              boxShadow: '0 0 10px #00F3FF, 0 0 20px #00F3FF',
              opacity: pillarPulse(i),
              borderRadius: 1,
            }}
          />
        ))}
      </div>

      {/* --- Right Data Pillar --- */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 100,
          borderLeft: '1px solid #00F3FF33',
          background: 'linear-gradient(270deg, #00F3FF11, transparent)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
          padding: '40px 10px',
          transform: `translateX(${100 * pillarSlide}px)`,
          pointerEvents: 'none',
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={`r${i}`}
            style={{
              height: 2,
              width: '60%',
              margin: '0 auto',
              background: '#00F3FF',
              boxShadow: '0 0 10px #00F3FF, 0 0 20px #00F3FF',
              opacity: pillarPulse(i + 5),
              borderRadius: 1,
            }}
          />
        ))}
      </div>

      {/* --- Centerpieces Container --- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 40,
          transform: `scale(${centerScale * clockPulse})`,
          opacity: centerOpacity,
          transformOrigin: 'center center',
          pointerEvents: 'none',
        }}
      >
        {/* Centerpiece 1: The Clock */}
        <div
          style={{
            fontFamily: '"Courier New", Courier, monospace',
            fontWeight: 900,
            fontSize: 120,
            letterSpacing: '0.1em',
            color: '#FF003C',
            textShadow: '0 0 20px #FF003C, 0 0 40px #FF003C, 0 0 80px #FF003C',
            lineHeight: 1,
            textAlign: 'center',
          }}
        >
          02:00
        </div>

        {/* Centerpiece 2: The Gauge */}
        <svg
          width="300"
          height="180"
          viewBox="0 0 300 180"
          style={{ filter: 'drop-shadow(0 0 20px #00F3FF)' }}
        >
          <defs>
            <linearGradient id="needleGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF003C" />
              <stop offset="100%" stopColor="#FF4466" />
            </linearGradient>
            <linearGradient id="arcGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF003C" />
              <stop offset="50%" stopColor="#00F3FF" />
              <stop offset="100%" stopColor="#FF003C" />
            </linearGradient>
          </defs>

          {/* Background Arc Track */}
          <path
            d="M 20 160 A 140 140 0 0 1 280 160"
            stroke="#1a1f2e"
            strokeWidth="18"
            fill="none"
            strokeLinecap="round"
          />

          {/* Tick Marks */}
          <g stroke="url(#arcGrad)" strokeWidth="2" strokeLinecap="round">
            {/* Major Ticks (0, 25, 50, 75, 100) */}
            {[0, 25, 50, 75, 100].map((val) => {
              const angle = -90 + (val / 100) * 180; // -90 to 90
              const rad = (angle * Math.PI) / 180;
              const r1 = 140;
              const r2 = 120;
              const x1 = 150 + r1 * Math.cos(rad);
              const y1 = 160 + r1 * Math.sin(rad);
              const x2 = 150 + r2 * Math.cos(rad);
              const y2 = 160 + r2 * Math.sin(rad);
              return (
                <line
                  key={`maj${val}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth={3}
                  opacity={0.8}
                />
              );
            })}
            {/* Minor Ticks */}
            {[5, 10, 15, 20, 30, 35, 40, 45, 55, 60, 65, 70, 80, 85, 90, 95].map((val) => {
              const angle = -90 + (val / 100) * 180;
              const rad = (angle * Math.PI) / 180;
              const r1 = 140;
              const r2 = 130;
              const x1 = 150 + r1 * Math.cos(rad);
              const y1 = 160 + r1 * Math.sin(rad);
              const x2 = 150 + r2 * Math.cos(rad);
              const y2 = 160 + r2 * Math.sin(rad);
              return (
                <line
                  key={`min${val}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth={1}
                  opacity={0.4}
                />
              );
            })}
          </g>

          {/* Gauge Labels */}
          <g
            fontFamily="monospace"
            fontSize="14"
            fill="#8899bb"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {[0, 25, 50, 75, 100].map((val) => {
              const angle = -90 + (val / 100) * 180;
              const rad = (angle * Math.PI) / 180;
              const r = 100;
              const x = 150 + r * Math.cos(rad);
              const y = 160 + r * Math.sin(rad);
              return <text key={`lbl${val}`} x={x} y={y}>{val}</text>;
            })}
          </g>

          {/* Needle */}
          <g transform={`rotate(${needleJitter}, 150, 160)`}>
            {/* Needle Body */}
            <polygon
              points="150,160 146,20 154,20"
              fill="url(#needleGrad)"
              style={{ filter: 'drop-shadow(0 0 8px #FF003C)' }}
            />
            {/* Needle Base / Hub */}
            <circle cx="150" cy="160" r="10" fill="#111" stroke="#00F3FF" strokeWidth="2" />
            <circle cx="150" cy="160" r="4" fill="#FF003C" />
          </g>

          {/* Center Hub Glow */}
          <circle cx="150" cy="160" r="14" fill="none" stroke="#00F3FF" strokeWidth="1" opacity="0.3" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const Scene1 = Scene1Content;
