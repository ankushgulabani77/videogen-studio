import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

// Pure 2D SVG chiplet explosion — replaces @remotion/three version
// 4 die tiles explode outward from center using spring + interpolate

interface Chiplet {
  label: string;
  color: string;
  glowColor: string;
  targetX: number;
  targetY: number;
  width: number;
  height: number;
  icon: string;
  delayFrames: number;
}

const CHIPLETS: Chiplet[] = [
  {
    label: 'CPU',
    color: theme.colors.primary,   // #00FF88
    glowColor: '#00FF8866',
    targetX: -200,
    targetY: -200,
    width: 220,
    height: 160,
    icon: '⚡',
    delayFrames: 0,
  },
  {
    label: 'GPU',
    color: theme.colors.accent,    // #00D4FF
    glowColor: '#00D4FF66',
    targetX: 200,
    targetY: -200,
    width: 220,
    height: 160,
    icon: '🔷',
    delayFrames: 8,
  },
  {
    label: 'NPU',
    color: '#BF5AF2',              // Purple – AI
    glowColor: '#BF5AF266',
    targetX: -200,
    targetY: 200,
    width: 180,
    height: 140,
    icon: '🧠',
    delayFrames: 16,
  },
  {
    label: 'MODEM',
    color: theme.colors.secondary, // #FF6B00
    glowColor: '#FF6B0066',
    targetX: 200,
    targetY: 200,
    width: 180,
    height: 140,
    icon: '📡',
    delayFrames: 24,
  },
];

// SVG connection line from center to each chiplet
const ConnectionLine: React.FC<{
  tx: number; ty: number; progress: number; color: string;
}> = ({ tx, ty, progress, color }) => {
  const ex = tx * progress;
  const ey = ty * progress;
  return (
    <line
      x1={0} y1={0}
      x2={ex} y2={ey}
      stroke={color}
      strokeWidth={1.5}
      strokeDasharray="6 4"
      opacity={0.4 * progress}
    />
  );
};

// Individual chiplet tile
const ChipletTile: React.FC<Chiplet & { frame: number; fps: number }> = ({
  label, color, glowColor, targetX, targetY, width, height, icon, delayFrames, frame, fps,
}) => {
  const spr = spring({ frame: Math.max(frame - delayFrames, 0), fps, config: { damping: 14, stiffness: 120 } });
  const x = interpolate(spr, [0, 1], [0, targetX]);
  const y = interpolate(spr, [0, 1], [0, targetY]);
  const opacity = interpolate(spr, [0, 0.2], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(spr, [0, 0.5, 1], [0.4, 1.05, 1]);
  const rotation = interpolate(spr, [0, 1], [delayFrames % 2 === 0 ? -15 : 15, 0]);

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale}) rotate(${rotation})`}
      opacity={opacity}
      style={{ filter: `drop-shadow(0 0 16px ${glowColor})` }}
    >
      {/* Glass card body */}
      <rect
        x={-width / 2} y={-height / 2}
        width={width} height={height}
        rx={12} ry={12}
        fill="rgba(255,255,255,0.04)"
        stroke={color}
        strokeWidth={2}
      />
      {/* Top accent bar */}
      <rect
        x={-width / 2} y={-height / 2}
        width={width} height={6}
        rx={12} ry={12}
        fill={color}
        opacity={0.9}
      />
      {/* Label */}
      <text
        x={0} y={14}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={color}
        fontFamily={theme.fonts.mono}
        fontSize={32}
        fontWeight={700}
        letterSpacing={3}
      >
        {label}
      </text>
      {/* Sub-label */}
      <text
        x={0} y={50}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255,255,255,0.5)"
        fontFamily={theme.fonts.mono}
        fontSize={18}
      >
        A19 PRO
      </text>
    </g>
  );
};

// Center SoC die
const CenterSoC: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const pulse = Math.sin(frame * 0.08) * 0.1 + 0.9;
  const spr = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const scale = interpolate(spr, [0, 1], [0, 1]);
  const gridOpacity = interpolate(spr, [0, 0.5], [0, 0.3], { extrapolateRight: 'clamp' });

  return (
    <g transform={`scale(${scale})`}>
      {/* Outer glow ring — pulsing */}
      <circle r={90 * pulse} fill="none" stroke={theme.colors.primary} strokeWidth={1.5} opacity={0.12} />
      <circle r={70 * pulse} fill="none" stroke={theme.colors.primary} strokeWidth={1} opacity={0.2} />

      {/* Center tile */}
      <rect x={-65} y={-65} width={130} height={130} rx={8}
        fill="rgba(255,255,255,0.06)" stroke={theme.colors.primary} strokeWidth={2.5}
        style={{ filter: `drop-shadow(0 0 20px ${theme.colors.primary}55)` }}
      />

      {/* Circuit grid */}
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 4 }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={-55 + col * 28} y={-55 + row * 28}
            width={18} height={18} rx={3}
            fill={theme.colors.primary}
            opacity={gridOpacity * (0.3 + Math.sin(row + col) * 0.2)}
          />
        ))
      )}

      {/* A19 label */}
      <text x={0} y={-8} textAnchor="middle" dominantBaseline="middle"
        fill={theme.colors.primary} fontFamily={theme.fonts.mono}
        fontSize={20} fontWeight={800} letterSpacing={2}
        style={{ filter: `drop-shadow(0 0 8px ${theme.colors.primary})` }}
      >
        A19
      </text>
      <text x={0} y={16} textAnchor="middle" dominantBaseline="middle"
        fill="rgba(255,255,255,0.6)" fontFamily={theme.fonts.mono} fontSize={13}
      >
        CHIPLET
      </text>
    </g>
  );
};

export const ChipletExplosion2D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalReveal = spring({ frame, fps, config: { damping: 20, stiffness: 80 } });

  // "Disaggregated" label at top
  const labelOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [40, 70], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
      {/* Headline */}
      <div
        style={{
          position: 'absolute',
          top: theme.safeArea.top + 60,
          left: theme.safeArea.sides,
          right: theme.safeArea.sides,
          textAlign: 'center',
          opacity: labelOpacity,
          transform: `translateY(${labelY}px)`,
        }}
      >
        <div style={{
          fontFamily: theme.fonts.mono,
          fontSize: 28,
          color: theme.colors.accent,
          letterSpacing: 6,
          textTransform: 'uppercase',
          marginBottom: 8,
        }}>
          Architecture
        </div>
        <div style={{
          fontFamily: theme.fonts.display,
          fontSize: 72,
          fontWeight: 900,
          color: theme.colors.text,
          letterSpacing: -2,
          lineHeight: 1,
          textShadow: `0 0 40px ${theme.colors.primary}44`,
        }}>
          Disaggregated
        </div>
        <div style={{
          fontFamily: theme.fonts.display,
          fontSize: 42,
          fontWeight: 700,
          color: theme.colors.primary,
          letterSpacing: -1,
          marginTop: 8,
          textShadow: `0 0 20px ${theme.colors.primary}88`,
        }}>
          Chiplet Design
        </div>
      </div>

      {/* SVG chiplet diagram */}
      <svg
        width={900}
        height={900}
        viewBox="-450 -450 900 900"
        style={{ position: 'absolute' }}
      >
        <defs>
          <filter id="chiplet-glow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Radial background pulse */}
          <radialGradient id="bg-pulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={theme.colors.primary} stopOpacity={0.05 * globalReveal} />
            <stop offset="100%" stopColor="transparent" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Subtle bg glow */}
        <circle r={400} fill="url(#bg-pulse)" />

        {/* Connection lines */}
        {CHIPLETS.map((c) => (
          <ConnectionLine
            key={c.label + '-line'}
            tx={c.targetX} ty={c.targetY}
            progress={spring({ frame: Math.max(frame - c.delayFrames, 0), fps, config: { damping: 14 } })}
            color={c.color}
          />
        ))}

        {/* Center SoC */}
        <CenterSoC frame={frame} fps={fps} />

        {/* Chiplet tiles */}
        {CHIPLETS.map((c) => (
          <ChipletTile key={c.label} {...c} frame={frame} fps={fps} />
        ))}
      </svg>

      {/* "SoIC-mH Packaging" footnote */}
      <div style={{
        position: 'absolute',
        bottom: theme.safeArea.bottom + 280,
        left: theme.safeArea.sides,
        right: theme.safeArea.sides,
        textAlign: 'center',
        opacity: interpolate(frame, [50, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <span style={{
          fontFamily: theme.fonts.mono,
          fontSize: 24,
          color: theme.colors.textDim,
          letterSpacing: 2,
        }}>
          TSMC SoIC-mH Packaging Technology
        </span>
      </div>
    </AbsoluteFill>
  );
};
