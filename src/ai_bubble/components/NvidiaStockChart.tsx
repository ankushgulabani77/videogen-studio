import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill, staticFile, Img } from 'remotion';

export interface NvidiaStockChartProps {
  enterFrame?: number;
}

const DATA_POINTS = [
  { month: 'Oct 22', price: 13.8, label: 'Oct 2022' },
  { month: 'Nov 22', price: 16.9, milestone: 'ChatGPT Launch' },
  { month: 'Jan 23', price: 19.5, label: 'Jan 2023' },
  { month: 'Mar 23', price: 27.7 },
  { month: 'May 23', price: 38.9, milestone: '$1 Trillion Market Cap', label: 'May 2023' },
  { month: 'Jul 23', price: 46.7 },
  { month: 'Sep 23', price: 43.5, label: 'Sep 2023' },
  { month: 'Nov 23', price: 48.1 },
  { month: 'Jan 24', price: 61.5, label: 'Jan 2024' },
  { month: 'Feb 24', price: 78.8 },
  { month: 'Mar 24', price: 90.3, milestone: 'Blackwell Architecture', label: 'Mar 2024' },
  { month: 'Apr 24', price: 86.4 },
  { month: 'May 24', price: 109.6 },
  { month: 'Jun 24', price: 135.6, milestone: 'World #1 Peak: $3.34T', label: 'Jun 2024' },
];

const CHART_W = 1620;
const CHART_H = 470;
const PAD_X = 80;
const PAD_Y = 50;

export const NvidiaStockChart: React.FC<NvidiaStockChartProps> = ({ enterFrame = 0 }) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = Math.max(0, rawFrame - enterFrame);

  // Smooth drawing progress over 75 frames (2.5s)
  const drawProgress = interpolate(frame, [0, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const maxPrice = 145.0;
  const minPrice = 10.0;
  const currentPrice = interpolate(drawProgress, [0, 1], [13.8, 135.6]);
  const currentGain = ((currentPrice - 13.8) / 13.8) * 100;

  const points = DATA_POINTS.map((pt, i) => {
    const x = PAD_X + (i / (DATA_POINTS.length - 1)) * (CHART_W - 2 * PAD_X);
    const y = CHART_H - PAD_Y - ((pt.price - minPrice) / (maxPrice - minPrice)) * (CHART_H - 2 * PAD_Y);
    return { x, y, ...pt };
  });

  const pathD = points.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${CHART_H - PAD_Y} L ${points[0].x} ${CHART_H - PAD_Y} Z`;

  // Interpolate current head position for glowing beacon
  const currentIdxFloat = drawProgress * (points.length - 1);
  const lowerIdx = Math.floor(currentIdxFloat);
  const upperIdx = Math.min(points.length - 1, Math.ceil(currentIdxFloat));
  const tFraction = currentIdxFloat - lowerIdx;
  const headX = points[lowerIdx].x + (points[upperIdx].x - points[lowerIdx].x) * tFraction;
  const headY = points[lowerIdx].y + (points[upperIdx].y - points[lowerIdx].y) * tFraction;

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 100 },
  });

  const pulse = Math.sin(frame * 0.15) * 4;

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A', overflow: 'hidden' }}>
      {/* ─── Background: NVIDIA Voyager Headquarters Santa Clara ─── */}
      <div
        style={{
          position: 'absolute',
          inset: -20,
          transform: `scale(${interpolate(frame, [0, 149], [1.04, 1.12], { extrapolateRight: 'clamp' })})`,
        }}
      >
        <Img
          src={staticFile('ai_bubble/images/nvidia_voyager_headquarters_2024.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* ─── Cinema Dark Vignette & Gradient Overlay for Contrast ─── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(6, 12, 26, 0.45) 0%, rgba(6, 12, 26, 0.72) 60%, rgba(6, 12, 26, 0.92) 100%)',
        }}
      />

      {/* ─── Full Screen Liquid Glass Financial Terminal ─── */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 80,
          right: 80,
          bottom: 170, // Leaves bottom 170px clear (> 160px safe zone)
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '6px solid #FF6B4A',
          borderRadius: 24,
          boxShadow: 'none',
          padding: '24px 36px 18px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          transform: `translateY(${interpolate(cardSpring, [0, 1], [30, 0])}px)`,
          opacity: interpolate(cardSpring, [0, 1], [0, 1]),
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* ─── Header: Ticker & Dynamic Price ─── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <span
                style={{
                  backgroundColor: '#76B900',
                  color: '#FFFFFF',
                  fontSize: 12,
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  padding: '4px 10px',
                  borderRadius: 6,
                }}
              >
                NASDAQ: NVDA
              </span>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>
                SPLIT-ADJUSTED STOCK SURGE (OCT 2022 – JUN 2024)
              </span>
            </div>
            <h2
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                textShadow: '0 2px 12px rgba(0,0,0,0.9)',
                letterSpacing: '-0.02em',
              }}
            >
              NVIDIA Corporation
            </h2>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: 14 }}>
              <span
                style={{
                  fontSize: 56,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  fontFamily: '"Anton", Impact, sans-serif',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 18px rgba(0,0,0,0.95)',
                  lineHeight: 1,
                }}
              >
                ${currentPrice.toFixed(2)}
              </span>
              <span
                style={{
                  backgroundColor: '#10B981',
                  color: '#FFFFFF',
                  fontSize: 18,
                  fontWeight: 900,
                  padding: '4px 12px',
                  borderRadius: 8,
                  textShadow: '0 1px 4px rgba(0,0,0,0.4)',
                }}
              >
                +{currentGain.toFixed(0)}%
              </span>
            </div>
            <div style={{ color: '#FF6B4A', fontSize: 13, fontWeight: 800, letterSpacing: '0.08em', marginTop: 6 }}>
              ALL-TIME PEAK: $3.34 TRILLION MARKET CAP · WORLD #1
            </div>
          </div>
        </div>

        {/* ─── High-Clarity SVG Stock Graph ─── */}
        <div style={{ position: 'relative', width: CHART_W, height: CHART_H, margin: '0 auto' }}>
          <svg width={CHART_W} height={CHART_H} viewBox={`0 0 ${CHART_W} ${CHART_H}`} style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="chartAreaGradWide" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF6B4A" stopOpacity="0.38" />
                <stop offset="60%" stopColor="#FF6B4A" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FF6B4A" stopOpacity="0.0" />
              </linearGradient>
              <clipPath id="chartClipWide">
                <rect x="0" y="0" width={CHART_W * drawProgress} height={CHART_H} />
              </clipPath>
            </defs>

            {/* Horizontal Gridlines & Price Labels */}
            {[20, 50, 80, 110, 140].map((priceVal) => {
              const y = CHART_H - PAD_Y - ((priceVal - minPrice) / (maxPrice - minPrice)) * (CHART_H - 2 * PAD_Y);
              return (
                <g key={priceVal}>
                  <line
                    x1={PAD_X}
                    y1={y}
                    x2={CHART_W - PAD_X}
                    y2={y}
                    stroke="rgba(255, 255, 255, 0.16)"
                    strokeDasharray="6 6"
                    strokeWidth="1.5"
                  />
                  <text
                    x={PAD_X - 16}
                    y={y + 5}
                    fill="rgba(255, 255, 255, 0.75)"
                    fontSize="14"
                    fontWeight="700"
                    textAnchor="end"
                    fontFamily="Inter"
                  >
                    ${priceVal}
                  </text>
                </g>
              );
            })}

            {/* Area Fill */}
            <path d={areaD} fill="url(#chartAreaGradWide)" clipPath="url(#chartClipWide)" />

            {/* Glowing Stock Line */}
            <path
              d={pathD}
              fill="none"
              stroke="#FF6B4A"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              clipPath="url(#chartClipWide)"
              style={{ filter: 'drop-shadow(0 0 16px rgba(255, 107, 74, 0.95))' }}
            />

            {/* Month Axis Labels Along Bottom */}
            {points.map((pt, i) => {
              if (!pt.label) return null;
              return (
                <text
                  key={`month-${i}`}
                  x={pt.x}
                  y={CHART_H - PAD_Y + 28}
                  fill="rgba(255, 255, 255, 0.75)"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                  fontFamily="Inter"
                >
                  {pt.label}
                </text>
              );
            })}

            {/* Milestone Anchor Nodes */}
            {points.map((pt, i) => {
              const isPassed = (i / (points.length - 1)) <= drawProgress;
              if (!isPassed || !pt.milestone) return null;

              return (
                <g key={`milestone-dot-${i}`}>
                  <circle cx={pt.x} cy={pt.y} r="8" fill="#FFFFFF" stroke="#FF6B4A" strokeWidth="4" />
                  <circle cx={pt.x} cy={pt.y} r="15" fill="none" stroke="rgba(255,107,74,0.45)" strokeWidth="2" />
                </g>
              );
            })}

            {/* Leading Glowing Beacon */}
            {drawProgress > 0 && drawProgress < 1 && (
              <g>
                <circle cx={headX} cy={headY} r={16 + pulse} fill="rgba(255, 107, 74, 0.3)" />
                <circle cx={headX} cy={headY} r="10" fill="#FFFFFF" stroke="#FF6B4A" strokeWidth="4" />
                <circle cx={headX} cy={headY} r="4" fill="#FF6B4A" />
              </g>
            )}

            {/* Milestone Callout Badges */}
            {drawProgress > 0.15 && (
              <g transform={`translate(${points[1].x}, ${points[1].y - 42})`}>
                <rect x="-85" y="-14" width="170" height="28" rx="6" fill="rgba(6, 12, 26, 0.92)" stroke="#FF6B4A" strokeWidth="1.5" />
                <text x="0" y="4" fill="#FFFFFF" fontSize="12" fontWeight="800" textAnchor="middle">
                  ChatGPT Launch ($16.90)
                </text>
              </g>
            )}

            {drawProgress > 0.38 && (
              <g transform={`translate(${points[4].x}, ${points[4].y - 42})`}>
                <rect x="-95" y="-14" width="190" height="28" rx="6" fill="rgba(6, 12, 26, 0.92)" stroke="#FF6B4A" strokeWidth="1.5" />
                <text x="0" y="4" fill="#FFFFFF" fontSize="12" fontWeight="800" textAnchor="middle">
                  $1T Market Cap ($38.90)
                </text>
              </g>
            )}

            {drawProgress > 0.80 && (
              <g transform={`translate(${points[10].x}, ${points[10].y - 42})`}>
                <rect x="-105" y="-14" width="210" height="28" rx="6" fill="rgba(6, 12, 26, 0.92)" stroke="#FF6B4A" strokeWidth="1.5" />
                <text x="0" y="4" fill="#FFFFFF" fontSize="12" fontWeight="800" textAnchor="middle">
                  Blackwell GTC ($90.30)
                </text>
              </g>
            )}

            {drawProgress >= 0.98 && (
              <g transform={`translate(${points[13].x - 120}, ${points[13].y - 48})`}>
                <rect x="-115" y="-16" width="230" height="32" rx="8" fill="#FF6B4A" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="0" y="5" fill="#FFFFFF" fontSize="14" fontWeight="900" textAnchor="middle">
                  World #1 Peak: $135.60
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* ─── Footer Citation Bar ─── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 12,
            borderTop: '1px solid rgba(255, 255, 255, 0.16)',
          }}
        >
          <span style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>
            Source: Bloomberg Terminal &amp; S&amp;P Capital IQ Market Data · Split-Adjusted
          </span>
          <span style={{ fontSize: 14, color: '#FF6B4A', fontWeight: 900, letterSpacing: '0.06em' }}>
            HISTORIC RALLY: +720.8% SURGE IN 18 MONTHS
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default NvidiaStockChart;
