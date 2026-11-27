import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface SVGLineChartProps {
  dataPoints: number[];
  labels?: string[];
  title?: string;
  endLabel?: string;
  accentColor?: string;
  startFrame: number;
  drawDuration?: number;
}

const CHART_W = 880;
const CHART_H = 360;
const PAD_L = 80;
const PAD_R = 60;
const PAD_T = 40;
const PAD_B = 60;
const PLOT_W = CHART_W - PAD_L - PAD_R;
const PLOT_H = CHART_H - PAD_T - PAD_B;
const PATH_LENGTH_ESTIMATE = 2000;

// Convert normalised data (0–100) to SVG coords
function getPoints(data: number[]) {
  return data.map((v, i) => ({
    x: PAD_L + (i / (data.length - 1)) * PLOT_W,
    y: PAD_T + PLOT_H - (v / 100) * PLOT_H,
  }));
}

// Smooth polyline using cubic bezier
function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cpX = (prev.x + curr.x) / 2;
    d += ` C ${cpX} ${prev.y}, ${cpX} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}

function areaPath(pts: { x: number; y: number }[]) {
  const linePart = smoothPath(pts);
  const lastPt = pts[pts.length - 1];
  const firstPt = pts[0];
  return `${linePart} L ${lastPt.x} ${PAD_T + PLOT_H} L ${firstPt.x} ${PAD_T + PLOT_H} Z`;
}

export const SVGLineChart: React.FC<SVGLineChartProps> = ({
  dataPoints,
  labels,
  title,
  endLabel,
  accentColor = '#c8a24d',
  startFrame,
  drawDuration = 60,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  const pts = getPoints(dataPoints);
  const linePath = smoothPath(pts);
  const aFill = areaPath(pts);

  // ── Line draw progress ──
  const dashOffset = interpolate(
    localFrame,
    [0, drawDuration],
    [PATH_LENGTH_ESTIMATE, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // ── Area fill ──
  const areaOpacity = interpolate(
    localFrame,
    [drawDuration, drawDuration + 20],
    [0, 0.15],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Dot at draw tip ──
  const drawProgress = interpolate(
    localFrame,
    [0, drawDuration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const dotIndex = drawProgress * (dataPoints.length - 1);
  const dotIndexFloor = Math.floor(dotIndex);
  const dotIndexCeil = Math.min(dotIndexFloor + 1, pts.length - 1);
  const dotT = dotIndex - dotIndexFloor;
  const dotX =
    pts[dotIndexFloor].x + (pts[dotIndexCeil].x - pts[dotIndexFloor].x) * dotT;
  const dotY =
    pts[dotIndexFloor].y + (pts[dotIndexCeil].y - pts[dotIndexFloor].y) * dotT;

  // ── Title clip ──
  const titleClip = interpolate(
    localFrame,
    [0, 20],
    [100, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── End label opacity ──
  const endLabelOpacity = interpolate(
    localFrame,
    [drawDuration + 5, drawDuration + 15],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lastPt = pts[pts.length - 1];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: 'rgba(8,9,14,0.85)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 20,
          padding: '40px 60px',
          boxShadow: '0 8px 80px rgba(0,0,0,0.8)',
          width: CHART_W + 120,
        }}
      >
        {/* ── Title ── */}
        {title && (
          <div
            style={{
              clipPath: `inset(0 ${titleClip}% 0 0)`,
              fontSize: 36,
              color: '#f0f4f8',
              fontWeight: 700,
              fontFamily: "'Inter', sans-serif",
              marginBottom: 24,
            }}
          >
            {title}
          </div>
        )}

        {/* ── SVG Chart ── */}
        <svg
          width={CHART_W}
          height={CHART_H}
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          style={{ display: 'block', overflow: 'visible' }}
        >
          <defs>
            <filter id="lineGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ── Grid lines ── */}
          {[0, 1, 2, 3, 4].map((i) => {
            const gridOpacity = interpolate(
              localFrame,
              [i * 8, i * 8 + 10],
              [0, 0.15],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const y = PAD_T + (i / 4) * PLOT_H;
            return (
              <line
                key={i}
                x1={PAD_L}
                y1={y}
                x2={PAD_L + PLOT_W}
                y2={y}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth={1}
                strokeDasharray="4 4"
                opacity={gridOpacity}
              />
            );
          })}

          {/* ── Area fill ── */}
          <path
            d={aFill}
            fill={accentColor}
            opacity={areaOpacity}
          />

          {/* ── Main line ── */}
          <path
            d={linePath}
            stroke={accentColor}
            strokeWidth={3}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={PATH_LENGTH_ESTIMATE}
            strokeDashoffset={dashOffset}
          />

          {/* ── Tip dot ── */}
          <circle
            cx={dotX}
            cy={dotY}
            r={8}
            fill={accentColor}
          />

          {/* ── X-axis labels ── */}
          {labels &&
            labels.map((label, i) => {
              const labelFrame =
                startFrame + (i / dataPoints.length) * drawDuration + 8;
              const lOpacity = interpolate(
                frame,
                [labelFrame, labelFrame + 8],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              const pt = pts[i];
              if (!pt) return null;
              return (
                <text
                  key={i}
                  x={pt.x}
                  y={PAD_T + PLOT_H + 36}
                  textAnchor="middle"
                  fontSize={20}
                  fill="#8a9ab0"
                  opacity={lOpacity}
                  fontFamily="Inter, sans-serif"
                >
                  {label}
                </text>
              );
            })}

          {/* ── End label ── */}
          {endLabel && (
            <text
              x={lastPt.x + 12}
              y={lastPt.y + 6}
              fontSize={28}
              fontWeight={700}
              fill={accentColor}
              opacity={endLabelOpacity}
              fontFamily="Inter, sans-serif"
            >
              {endLabel}
            </text>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
