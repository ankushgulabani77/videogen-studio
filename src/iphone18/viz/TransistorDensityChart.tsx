import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

interface DataPoint {
  chip: string;
  node: string;
  density: number; // M/mm²
  color: string;
  year: string;
}

const DATA: DataPoint[] = [
  { chip: 'A15 Bionic', node: 'N5', density: 134, color: '#555577', year: '2021' },
  { chip: 'A17 Pro', node: 'N3E', density: 180, color: '#888', year: '2023' },
  { chip: 'A19 Pro', node: 'N2P GAA', density: 313, color: theme.colors.primary, year: '2025' },
];

const MAX_DENSITY = 340;
const CHART_H = 500;
const BAR_W = 160;
const BAR_GAP = 80;
const CHART_W = DATA.length * (BAR_W + BAR_GAP);

// easeOutExpo
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

interface AnimatedBarProps {
  d: DataPoint;
  index: number;
  globalProgress: number;
}

const AnimatedBar: React.FC<AnimatedBarProps> = ({ d, index, globalProgress }) => {
  const staggerDelay = index * 0.12;
  const barProgress = Math.max(0, Math.min(1, (globalProgress - staggerDelay) / 0.7));
  const eased = easeOutExpo(barProgress);

  const barH = CHART_H * (d.density / MAX_DENSITY) * eased;
  const countVal = Math.round(d.density * eased);
  const xPos = index * (BAR_W + BAR_GAP);
  const isWinner = index === DATA.length - 1;

  return (
    <g transform={`translate(${xPos}, 0)`}>
      {/* Bar glow (only winner) */}
      {isWinner && (
        <rect
          x={-6} y={CHART_H - barH - 6}
          width={BAR_W + 12} height={barH + 6}
          rx={14} fill={d.color} opacity={0.12}
          style={{ filter: 'blur(12px)' }}
        />
      )}

      {/* Bar body */}
      <rect
        x={0} y={CHART_H - barH}
        width={BAR_W} height={barH}
        rx={8}
        fill={isWinner
          ? `url(#bar-gradient-${index})`
          : d.color}
      />

      {/* Count-up label */}
      {barProgress > 0.05 && (
        <text
          x={BAR_W / 2} y={CHART_H - barH - 18}
          textAnchor="middle"
          fill={isWinner ? d.color : '#fff'}
          fontFamily={theme.fonts.mono}
          fontSize={isWinner ? 32 : 24}
          fontWeight={isWinner ? 800 : 600}
          style={isWinner ? { filter: `drop-shadow(0 0 8px ${d.color})` } : {}}
        >
          {countVal}M
        </text>
      )}
      {barProgress > 0.05 && (
        <text
          x={BAR_W / 2} y={CHART_H - barH - 46}
          textAnchor="middle"
          fill="rgba(255,255,255,0.55)"
          fontFamily={theme.fonts.mono}
          fontSize={17}
        >
          /mm²
        </text>
      )}

      {/* Chip name below bar */}
      <text x={BAR_W / 2} y={CHART_H + 28} textAnchor="middle"
        fill={isWinner ? theme.colors.text : theme.colors.textDim}
        fontFamily={theme.fonts.display} fontSize={22} fontWeight={isWinner ? 700 : 500}
      >
        {d.chip}
      </text>
      <text x={BAR_W / 2} y={CHART_H + 56} textAnchor="middle"
        fill={isWinner ? d.color : '#555'}
        fontFamily={theme.fonts.mono} fontSize={17} fontWeight={600}
      >
        {d.node}
      </text>
      <text x={BAR_W / 2} y={CHART_H + 78} textAnchor="middle"
        fill="rgba(255,255,255,0.3)" fontFamily={theme.fonts.mono} fontSize={15}
      >
        {d.year}
      </text>
    </g>
  );
};

// Axis & Grid Lines
const ChartAxes: React.FC<{ progress: number }> = ({ progress }) => {
  const lineW = interpolate(progress, [0, 0.15], [0, CHART_W + 40], { extrapolateRight: 'clamp' });
  const gridOpacity = interpolate(progress, [0.1, 0.3], [0, 0.15], { extrapolateRight: 'clamp' });

  const gridLines = [0.25, 0.5, 0.75, 1.0];

  return (
    <g>
      {/* Horizontal grid lines */}
      {gridLines.map((frac) => {
        const y = CHART_H - CHART_H * frac;
        const val = Math.round(MAX_DENSITY * frac);
        return (
          <g key={frac} opacity={gridOpacity}>
            <line x1={-50} y1={y} x2={CHART_W} y2={y}
              stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4 4" />
            <text x={-55} y={y + 5} textAnchor="end"
              fill="rgba(255,255,255,0.3)" fontFamily={theme.fonts.mono} fontSize={16}
            >
              {val}
            </text>
          </g>
        );
      })}
      {/* Bottom axis line */}
      <line x1={-50} y1={CHART_H} x2={lineW - 50} y2={CHART_H}
        stroke="rgba(255,255,255,0.3)" strokeWidth={1.5} />
    </g>
  );
};

// Winner callout arrow
const WinnerCallout: React.FC<{ progress: number }> = ({ progress }) => {
  const calloutOpacity = interpolate(progress, [0.7, 0.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const xPos = (DATA.length - 1) * (BAR_W + BAR_GAP) + BAR_W / 2;

  return (
    <g opacity={calloutOpacity}>
      {/* "+74%" vs N3E badge */}
      <rect x={xPos - 70} y={-90} width={140} height={44} rx={8}
        fill="rgba(0,255,136,0.15)" stroke={theme.colors.primary} strokeWidth={1.5}
      />
      <text x={xPos} y={-60} textAnchor="middle"
        fill={theme.colors.primary} fontFamily={theme.fonts.mono}
        fontSize={22} fontWeight={800}
        style={{ filter: `drop-shadow(0 0 6px ${theme.colors.primary})` }}
      >
        +74% vs N3E
      </text>
    </g>
  );
};

export const TransistorDensityChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({ frame, fps, config: { damping: 14, stiffness: 80 } });
  const globalProgress = interpolate(spr, [0, 1], [0, 1]);

  // Chart headline
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 20], [20, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 0,
      width: '100%',
      paddingTop: 20,
    }}>
      {/* Title */}
      <div style={{
        opacity: titleOpacity,
        transform: `translateY(${titleY}px)`,
        textAlign: 'center',
        marginBottom: 48,
      }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 22, color: theme.colors.accent, letterSpacing: 5, marginBottom: 6 }}>
          TRANSISTOR DENSITY
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 64, fontWeight: 900, color: theme.colors.text, lineHeight: 1, letterSpacing: -2 }}>
          The Physics of 2nm
        </div>
      </div>

      {/* Chart SVG */}
      <svg
        width={700}
        height={680}
        viewBox={`-60 -120 ${CHART_W + 100} ${CHART_H + 160}`}
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Winner bar gradient */}
          <linearGradient id={`bar-gradient-2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={theme.colors.primary} stopOpacity={1} />
            <stop offset="100%" stopColor={theme.colors.primary} stopOpacity={0.5} />
          </linearGradient>
          <filter id="bar-glow">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ChartAxes progress={globalProgress} />

        {DATA.map((d, i) => (
          <AnimatedBar key={d.chip} d={d} index={i} globalProgress={globalProgress} />
        ))}

        <WinnerCallout progress={globalProgress} />
      </svg>

      {/* Source */}
      <div style={{
        fontFamily: theme.fonts.mono,
        fontSize: 20,
        color: theme.colors.textDim,
        marginTop: 8,
        letterSpacing: 1,
        opacity: interpolate(globalProgress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        Source: TSMC N2P Roadmap / Ming-Chi Kuo
      </div>
    </div>
  );
};
