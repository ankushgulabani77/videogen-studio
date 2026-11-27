import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const AnimatedAUMChart: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 140 } });
  const drawProgress = interpolate(localFrame, [10, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const currentVal = interpolate(drawProgress, [0, 1], [1.3, 10.5]);

  const points = [
    { year: "2008", val: 1.3, x: 90, y: 310 },
    { year: "2011", val: 3.5, x: 250, y: 260 },
    { year: "2015", val: 4.6, x: 410, y: 220 },
    { year: "2018", val: 6.0, x: 570, y: 175 },
    { year: "2021", val: 9.5, x: 730, y: 90 },
    { year: "2024", val: 10.5, x: 890, y: 55 },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: '50%',
        transform: `translateX(-50%) scale(${appear})`,
        opacity: appear,
        width: 1040,
        height: 520,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 32,
        boxShadow: '0 25px 60px -15px rgba(0,0,0,0.25)',
        border: '1px solid rgba(0,0,0,0.08)',
        zIndex: 25,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 28, color: '#0F172A' }}>
            BLACKROCK A.U.M. EXPLOSION
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14, color: '#64748B', marginTop: 4 }}>
            Assets Under Management (Trillions USD) · Source: SEC 10-K Filings
          </div>
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 44, color: '#2563EB' }}>
          ${currentVal.toFixed(1)}T
        </div>
      </div>

      <svg width="100%" height="360" viewBox="0 0 980 360">
        {/* Horizontal grid lines */}
        {[0, 90, 180, 270].map((gy, i) => (
          <line key={i} x1="60" y1={gy} x2="940" y2={gy} stroke="#F1F5F9" strokeWidth="1.5" />
        ))}

        {/* Animated Area Fill */}
        <path
          d="M 90 310 L 250 260 L 410 220 L 570 175 L 730 90 L 890 55 L 890 320 L 90 320 Z"
          fill="url(#grad2)"
          opacity={drawProgress * 0.25}
        />
        <defs>
          <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Animated Line */}
        <path
          d="M 90 310 L 250 260 L 410 220 L 570 175 L 730 90 L 890 55"
          fill="none"
          stroke="#2563EB"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={(1 - drawProgress) * 1200}
        />

        {/* Data points */}
        {points.map((p, i) => {
          const ptVisible = drawProgress >= i / (points.length - 1);
          return (
            <g key={i} opacity={ptVisible ? 1 : 0}>
              <circle cx={p.x} cy={p.y} r="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
              <text x={p.x} y={345} textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="14">
                {p.year}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
