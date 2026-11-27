import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

interface RadarAxis {
  label: string;
  icon: string;
  color: string;
}

const AXES: RadarAxis[] = [
  { label: 'Performance', icon: '⚡', color: theme.colors.primary },
  { label: 'Efficiency', icon: '🔋', color: '#34D399' },
  { label: 'AI', icon: '🧠', color: '#BF5AF2' },
  { label: 'Camera', icon: '📸', color: theme.colors.accent },
  { label: 'Modem', icon: '📡', color: theme.colors.secondary },
];

// 0–1 scores for each axis
const A18_SCORES = [0.72, 0.68, 0.55, 0.70, 0.60];
const A19_SCORES = [0.95, 0.90, 0.95, 0.92, 0.88];

const CX = 300;
const CY = 300;
const RADIUS = 230;
const N = AXES.length;

function polarToXY(angle: number, r: number): [number, number] {
  // Start from top (-90°)
  const rad = ((angle - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
}

function buildPolygon(scores: number[], progress: number, maxR: number): string {
  return scores
    .map((s, i) => {
      const angle = (i * 360) / N;
      const r = maxR * s * progress;
      const [x, y] = polarToXY(angle, r);
      return `${x},${y}`;
    })
    .join(' ');
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const RadarChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: axes draw in (0–30f)
  const axesReveal = interpolate(frame, [0, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // Phase 2: A18 polygon fill in (30–55f)
  const a18Spr = spring({ frame: Math.max(frame - 25, 0), fps, config: { damping: 14 } });
  const a18Progress = easeOutCubic(a18Spr);
  // Phase 3: A19 polygon (55–90f)
  const a19Spr = spring({ frame: Math.max(frame - 55, 0), fps, config: { damping: 12, stiffness: 100 } });
  const a19Progress = easeOutCubic(a19Spr);

  const labelOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      {/* Title */}
      <div style={{
        textAlign: 'center', marginBottom: 20,
        opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' }),
      }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: theme.colors.accent, letterSpacing: 5, marginBottom: 4 }}>
          VERDICT
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 58, fontWeight: 900, color: theme.colors.text, letterSpacing: -2, lineHeight: 1 }}>
          Platform Shift
        </div>
      </div>

      <svg width={600} height={600} viewBox="0 0 600 600" style={{ overflow: 'visible' }}>
        <defs>
          <filter id="a19-glow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background rings */}
        {[0.25, 0.5, 0.75, 1.0].map((frac) => (
          <polygon
            key={frac}
            points={AXES.map((_, i) => {
              const angle = (i * 360) / N;
              const [x, y] = polarToXY(angle, RADIUS * frac * axesReveal);
              return `${x},${y}`;
            }).join(' ')}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1}
          />
        ))}

        {/* Axis spokes */}
        {AXES.map((axis, i) => {
          const angle = (i * 360) / N;
          const [x, y] = polarToXY(angle, RADIUS * axesReveal);
          return (
            <line
              key={axis.label}
              x1={CX} y1={CY}
              x2={x} y2={y}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth={1.5}
            />
          );
        })}

        {/* A18 polygon */}
        {a18Progress > 0 && (
          <polygon
            points={buildPolygon(A18_SCORES, a18Progress, RADIUS)}
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth={2}
          />
        )}

        {/* A19 polygon */}
        {a19Progress > 0 && (
          <polygon
            points={buildPolygon(A19_SCORES, a19Progress, RADIUS)}
            fill="rgba(0,255,136,0.08)"
            stroke={theme.colors.primary}
            strokeWidth={3}
            filter="url(#a19-glow)"
          />
        )}

        {/* Axis labels + dots */}
        {AXES.map((axis, i) => {
          const angle = (i * 360) / N;
          const [dx, dy] = polarToXY(angle, RADIUS * axesReveal);
          // Push labels further out
          const labelR = RADIUS + 52;
          const [lx, ly] = polarToXY(angle, labelR * axesReveal);
          const dotR = 8;

          // Score dot on A19
          const score = A19_SCORES[i];
          const [sx, sy] = polarToXY(angle, RADIUS * score * a19Progress);

          return (
            <g key={axis.label} opacity={labelOpacity}>
              {/* Dot at tip */}
              <circle cx={dx} cy={dy} r={4} fill="rgba(255,255,255,0.2)" />
              {/* Score dot */}
              {a19Progress > 0.1 && (
                <circle cx={sx} cy={sy} r={dotR} fill={axis.color}
                  style={{ filter: `drop-shadow(0 0 6px ${axis.color})` }}
                />
              )}
              {/* Label */}
              <text
                x={lx} y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={axis.color}
                fontFamily={theme.fonts.mono}
                fontSize={22}
                fontWeight={700}
              >
                {axis.icon} {axis.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div style={{
        display: 'flex', gap: 32, marginTop: 12,
        opacity: interpolate(a18Progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 }} />
          <span style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: theme.colors.textDim }}>A18 Pro</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 4, backgroundColor: theme.colors.primary, borderRadius: 2,
            boxShadow: `0 0 8px ${theme.colors.primary}` }} />
          <span style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: theme.colors.primary, fontWeight: 700 }}>A19 Pro</span>
        </div>
      </div>
    </div>
  );
};
