import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

interface NPUDataPoint {
  chip: string;
  year: string;
  tops: number;
  color: string;
}

const DATA: NPUDataPoint[] = [
  { chip: 'A15', year: "'21", tops: 11, color: '#444' },
  { chip: 'A17', year: "'23", tops: 35, color: '#666' },
  { chip: 'A18', year: "'24", tops: 40, color: '#888' },
  { chip: 'A19', year: "'25", tops: 60, color: '#BF5AF2' },
];

const SVG_W = 700;
const SVG_H = 380;
const PAD = { top: 40, right: 60, bottom: 70, left: 70 };
const CHART_W = SVG_W - PAD.left - PAD.right;
const CHART_H = SVG_H - PAD.top - PAD.bottom;
const MAX_TOPS = 70;

// Map data to SVG coords
const toX = (i: number) => PAD.left + (i / (DATA.length - 1)) * CHART_W;
const toY = (tops: number) => PAD.top + CHART_H - (tops / MAX_TOPS) * CHART_H;

// Build SVG path string up to `progress`
function buildPath(progress: number): string {
  const pts: [number, number][] = DATA.map((d, i) => [toX(i), toY(d.tops)]);
  if (pts.length < 2) return '';

  const totalSegs = pts.length - 1;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;

  for (let seg = 0; seg < totalSegs; seg++) {
    const segStart = seg / totalSegs;
    const segEnd = (seg + 1) / totalSegs;
    const segProgress = Math.max(0, Math.min(1, (progress - segStart) / (segEnd - segStart)));

    const x1 = pts[seg][0];
    const y1 = pts[seg][1];
    const x2 = pts[seg + 1][0];
    const y2 = pts[seg + 1][1];
    const cx = x1 + (x2 - x1) * segProgress;
    const cy = y1 + (y2 - y1) * segProgress;
    d += ` L ${cx} ${cy}`;

    if (segProgress < 1) break;
  }

  return d;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const NPULineChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({ frame, fps, config: { damping: 14, stiffness: 80 } });
  const progress = interpolate(spr, [0, 1], [0, 1]);
  const pathProgress = easeOutCubic(progress);

  const pathD = buildPath(pathProgress);

  // Area fill path
  const areaD = pathD + ` L ${toX(DATA.findIndex((_, i) => {
    const cutoff = pathProgress * (DATA.length - 1);
    return i >= cutoff;
  }) > 0 ? DATA.length - 1 : 0)} ${PAD.top + CHART_H} L ${PAD.left} ${PAD.top + CHART_H} Z`;

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: 24, opacity: titleOpacity }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: '#BF5AF2', letterSpacing: 5 }}>
          NEURAL PERFORMANCE
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 56, fontWeight: 900, color: theme.colors.text, letterSpacing: -2, lineHeight: 1.1 }}>
          NPU TOPS Growth
        </div>
      </div>

      <svg width={SVG_W} height={SVG_H} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="npu-area-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BF5AF2" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#BF5AF2" stopOpacity={0.02} />
          </linearGradient>
          <filter id="npu-glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grid lines */}
        {[0, 20, 40, 60].map((tops) => {
          const y = toY(tops);
          return (
            <g key={tops} opacity={0.2}>
              <line x1={PAD.left} y1={y} x2={PAD.left + CHART_W} y2={y}
                stroke="#fff" strokeWidth={1} strokeDasharray="4 6" />
              <text x={PAD.left - 10} y={y + 5} textAnchor="end"
                fill="#888" fontFamily={theme.fonts.mono} fontSize={16}
              >
                {tops}
              </text>
            </g>
          );
        })}

        {/* Y-axis label */}
        <text x={20} y={PAD.top + CHART_H / 2} textAnchor="middle" fill="#888"
          fontFamily={theme.fonts.mono} fontSize={15} letterSpacing={2}
          transform={`rotate(-90, 20, ${PAD.top + CHART_H / 2})`}
        >
          TOPS
        </text>

        {/* Area fill */}
        {pathD && (
          <path d={areaD} fill="url(#npu-area-fill)" />
        )}

        {/* Line path */}
        {pathD && (
          <path d={pathD} fill="none" stroke="#BF5AF2" strokeWidth={4}
            strokeLinecap="round" strokeLinejoin="round"
            filter="url(#npu-glow)"
          />
        )}

        {/* Data points */}
        {DATA.map((d, i) => {
          const pointProgress = Math.max(0, Math.min(1, (pathProgress - i / (DATA.length - 1)) / (1 / (DATA.length - 1))));
          const ptOpacity = interpolate(pointProgress, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });
          const ptScale = interpolate(pointProgress, [0, 0.5, 1], [0, 1.3, 1]);
          const countVal = Math.round(d.tops * Math.min(1, pointProgress * 3));
          const isLast = i === DATA.length - 1;

          return (
            <g key={d.chip} opacity={ptOpacity} transform={`translate(${toX(i)}, ${toY(d.tops)}) scale(${ptScale})`}>
              {/* Glow circle */}
              {isLast && <circle r={16} fill="#BF5AF2" opacity={0.2} style={{ filter: 'blur(6px)' }} />}
              {/* Dot */}
              <circle r={isLast ? 10 : 7} fill={isLast ? '#BF5AF2' : '#666'} stroke="#fff" strokeWidth={2} />
              {/* Count label */}
              <text x={0} y={-22} textAnchor="middle"
                fill={isLast ? '#BF5AF2' : '#aaa'}
                fontFamily={theme.fonts.mono}
                fontSize={isLast ? 26 : 20}
                fontWeight={isLast ? 800 : 500}
                style={isLast ? { filter: 'drop-shadow(0 0 6px #BF5AF2)' } : {}}
              >
                {countVal}{isLast ? '+' : ''}
              </text>
              {/* Chip name */}
              <text x={0} y={SVG_H - PAD.top - toY(d.tops) + 32}
                textAnchor="middle"
                fill={isLast ? theme.colors.text : '#555'}
                fontFamily={theme.fonts.mono} fontSize={16} fontWeight={isLast ? 700 : 400}
              >
                {d.chip}
              </text>
              <text x={0} y={SVG_H - PAD.top - toY(d.tops) + 50}
                textAnchor="middle"
                fill="#444" fontFamily={theme.fonts.mono} fontSize={14}
              >
                {d.year}
              </text>
            </g>
          );
        })}
      </svg>

      {/* "60 TOPS — On-Device AI" badge */}
      <div style={{
        marginTop: 20,
        opacity: interpolate(pathProgress, [0.85, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        transform: `scale(${interpolate(pathProgress, [0.85, 1], [0.8, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        backgroundColor: 'rgba(191,90,242,0.12)',
        border: '1.5px solid rgba(191,90,242,0.5)',
        borderRadius: 12,
        padding: '10px 24px',
      }}>
        <span style={{ fontSize: 28 }}>🧠</span>
        <span style={{
          fontFamily: theme.fonts.mono,
          fontSize: 24,
          fontWeight: 700,
          color: '#BF5AF2',
          letterSpacing: 1,
          textShadow: '0 0 12px #BF5AF2',
        }}>
          60+ TOPS — On-Device Apple Intelligence
        </span>
      </div>
    </div>
  );
};
