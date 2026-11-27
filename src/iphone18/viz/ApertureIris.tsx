import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

export const ApertureIris: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Iris opens (0-30f)
  const openAnim = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  // Phase 2: Iris closes (30-90f) — f/1.4 → f/4.0
  const closeAnim = spring({ frame: Math.max(frame - 30, 0), fps, config: { damping: 14, stiffness: 90 } });

  const innerRadius = interpolate(closeAnim, [0, 1], [280, 70]);
  const rotation = interpolate(closeAnim, [0, 1], [0, 50]);
  const fStop = interpolate(closeAnim, [0, 1], [1.4, 4.0]);
  const outerScale = interpolate(openAnim, [0, 1], [0.2, 1]);

  // Phase 3: Zoom ring reveals (frame > 80)
  const zoomRingOpacity = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const periscoreOpacity = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const blades = 9; // Upgraded from 6
  const outerR = 380;

  // Bokeh circles
  const bokehFrameOffset = frame * 0.4;
  const bokehCircles = [
    { x: -280, y: -200, r: 40, opacity: 0.15 },
    { x: 200, y: -300, r: 60, opacity: 0.1 },
    { x: -180, y: 260, r: 35, opacity: 0.12 },
    { x: 300, y: 200, r: 50, opacity: 0.08 },
    { x: -320, y: 80, r: 25, opacity: 0.2 },
    { x: 240, y: -80, r: 45, opacity: 0.1 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      {/* Title */}
      <div style={{
        textAlign: 'center',
        marginBottom: 20,
        opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' }),
      }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: theme.colors.accent, letterSpacing: 5 }}>
          CAMERA SYSTEM
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 62, fontWeight: 900, color: theme.colors.text, letterSpacing: -2, lineHeight: 1 }}>
          Variable Aperture
        </div>
      </div>

      {/* Iris SVG */}
      <div style={{ position: 'relative', width: 800, height: 800 }}>
        <svg
          width="100%"
          height="100%"
          viewBox="-400 -400 800 800"
          style={{ filter: 'drop-shadow(0 0 30px rgba(0,0,0,0.9))' }}
        >
          <defs>
            <radialGradient id="iris-bg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1a0a2e" />
              <stop offset="100%" stopColor="#000" />
            </radialGradient>
            <filter id="iris-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <clipPath id="iris-clip">
              <circle r={380} />
            </clipPath>
          </defs>

          <g clipPath="url(#iris-clip)">
            {/* Background */}
            <circle r={400} fill="url(#iris-bg)" />

            {/* Bokeh circles */}
            {bokehCircles.map((b, i) => (
              <circle
                key={i}
                cx={b.x + Math.sin(bokehFrameOffset * 0.01 + i) * 10}
                cy={b.y + Math.cos(bokehFrameOffset * 0.012 + i) * 8}
                r={b.r}
                fill="none"
                stroke="rgba(255,255,255,0.8)"
                strokeWidth={2}
                opacity={b.opacity * outerScale}
              />
            ))}

            {/* Iris blades */}
            <g transform={`scale(${outerScale}) rotate(${rotation})`} filter="url(#iris-glow)">
              {Array.from({ length: blades }).map((_, i) => {
                const angle = (i * 360) / blades;
                const nextAngle = ((i + 1) * 360) / blades;
                const rad1 = (angle * Math.PI) / 180;
                const rad2 = (nextAngle * Math.PI) / 180;
                const midRad = ((angle + nextAngle) / 2 * Math.PI) / 180;

                const x1 = Math.cos(rad1) * innerRadius;
                const y1 = Math.sin(rad1) * innerRadius;
                const x2 = Math.cos(rad2) * outerR * 1.4;
                const y2 = Math.sin(rad2) * outerR * 1.4;
                const x3 = Math.cos(rad1) * outerR * 1.4;
                const y3 = Math.sin(rad1) * outerR * 1.4;
                // Midpoint control for curved blade
                const mx = Math.cos(midRad) * innerRadius * 0.8;
                const my = Math.sin(midRad) * innerRadius * 0.8;

                return (
                  <polygon
                    key={i}
                    points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`}
                    fill="#111"
                    stroke="rgba(80,80,80,0.7)"
                    strokeWidth={1.5}
                  />
                );
              })}
            </g>

            {/* Center aperture opening glow */}
            <circle
              r={innerRadius * outerScale}
              fill="rgba(0,0,0,0.95)"
              style={{ filter: `drop-shadow(0 0 ${innerRadius * 0.3}px rgba(0,212,255,0.15))` }}
            />

            {/* Outer lens ring */}
            <circle r={370} fill="transparent" stroke="rgba(255,255,255,0.08)" strokeWidth={6} />
            <circle r={350} fill="transparent" stroke="rgba(255,255,255,0.04)" strokeWidth={2} />

            {/* Lens flare highlight */}
            <ellipse
              cx={-100 * outerScale} cy={-110 * outerScale}
              rx={80} ry={40}
              fill="rgba(255,255,255,0.03)"
              style={{ filter: 'blur(20px)' }}
            />
          </g>
        </svg>

        {/* f-stop label — centered */}
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          pointerEvents: 'none',
        }}>
          <div style={{
            fontFamily: theme.fonts.mono,
            fontSize: 80,
            fontWeight: 900,
            color: theme.colors.text,
            textShadow: `0 0 20px rgba(255,255,255,0.4)`,
            opacity: outerScale,
            lineHeight: 1,
          }}>
            f/{fStop.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Zoom ring label */}
      <div style={{
        display: 'flex', gap: 24, marginTop: 8,
        opacity: zoomRingOpacity,
        transform: `translateY(${interpolate(zoomRingOpacity, [0, 1], [20, 0])}px)`,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          backgroundColor: 'rgba(0,212,255,0.1)',
          border: `1px solid ${theme.colors.accent}44`,
          borderRadius: 10, padding: '8px 20px',
        }}>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: 22, color: theme.colors.accent, fontWeight: 700 }}>
            f/1.4 – f/4.0
          </span>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: 18, color: theme.colors.textDim }}>
            Variable
          </span>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          backgroundColor: 'rgba(0,255,163,0.1)',
          border: `1px solid ${theme.colors.primary}44`,
          borderRadius: 10, padding: '8px 20px',
          opacity: periscoreOpacity,
        }}>
          <span style={{ fontSize: 22 }}>🔭</span>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: 22, color: theme.colors.primary, fontWeight: 700 }}>
            10× Periscope
          </span>
        </div>
      </div>
    </div>
  );
};
