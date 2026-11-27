import React from 'react';
import { spring, interpolate, Easing } from 'remotion';
import { MOTION_PALETTES, SPRING_PRESETS, MotionComponentProps } from './palette';

// ============================================================================
// DREAMS UNTOLD — GROUP 1: FINANCIAL DATA & MACROECONOMIC MOTION SUITE
// Components 01 to 20: 100% Vector SVG, Canvas, & Editorial Typography
// ============================================================================

// --- Shared Utility Helpers ---
const fmtCurrency = (val: number, decimals = 1): string => {
  if (Math.abs(val) >= 1e12) return `$${(val / 1e12).toFixed(decimals)}T`;
  if (Math.abs(val) >= 1e9) return `$${(val / 1e9).toFixed(decimals)}B`;
  if (Math.abs(val) >= 1e6) return `$${(val / 1e6).toFixed(decimals)}M`;
  if (Math.abs(val) >= 1e3) return `$${(val / 1e3).toFixed(decimals)}K`;
  return `$${val.toFixed(decimals)}`;
};

const fmtNumber = (val: number, decimals = 0): string => {
  return val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

// Generates smooth cubic Bezier path from coordinate points
const pointsToSmoothPath = (pts: { x: number; y: number }[]): string => {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i === 0 ? 0 : i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
};

// ============================================================================
// 01. VOX SPLINE AREA CHART
// Multi-line exponential spline with glowing area fill & live peak beacon
// ============================================================================
export const VoxSplineAreaChart: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  // Chart geometry
  const chartX = 180;
  const chartY = 220;
  const chartW = 1560;
  const chartH = 620;

  // Animation timeline
  const revealProgress = spring({
    frame,
    fps,
    config: { stiffness: 90, damping: 20, mass: 1 },
  });

  const enterSpring = spring({
    frame,
    fps,
    config: SPRING_PRESETS.smooth,
  });

  // Raw data points (normalized 0..1 in X, values in billions)
  const capexData = [
    { q: 'Q1 2023', val: 75 },
    { q: 'Q3 2023', val: 120 },
    { q: 'Q1 2024', val: 195 },
    { q: 'Q3 2024', val: 310 },
    { q: 'Q1 2025', val: 490 },
    { q: 'Q3 2025', val: 680 },
    { q: 'Q1 2026', val: 865 },
  ];

  const revenueData = [
    { q: 'Q1 2023', val: 25 },
    { q: 'Q3 2023', val: 32 },
    { q: 'Q1 2024', val: 40 },
    { q: 'Q3 2024', val: 51 },
    { q: 'Q1 2025', val: 62 },
    { q: 'Q3 2025', val: 78 },
    { q: 'Q1 2026', val: 96 },
  ];

  const maxVal = 1000;
  const capexPoints = capexData.map((d, i) => ({
    x: chartX + (i / (capexData.length - 1)) * chartW,
    y: chartY + chartH - (d.val / maxVal) * chartH,
  }));

  const revenuePoints = revenueData.map((d, i) => ({
    x: chartX + (i / (revenueData.length - 1)) * chartW,
    y: chartY + chartH - (d.val / maxVal) * chartH,
  }));

  const capexPath = pointsToSmoothPath(capexPoints);
  const revenuePath = pointsToSmoothPath(revenuePoints);

  const capexAreaPath = `${capexPath} L ${chartX + chartW} ${chartY + chartH} L ${chartX} ${chartY + chartH} Z`;
  const revenueAreaPath = `${revenuePath} L ${chartX + chartW} ${chartY + chartH} L ${chartX} ${chartY + chartH} Z`;

  // Beacon calculations at head of capex curve
  const beaconIndex = Math.min(capexPoints.length - 1, (revealProgress * (capexPoints.length - 1)));
  const baseIdx = Math.floor(beaconIndex);
  const frac = beaconIndex - baseIdx;
  const nextIdx = Math.min(capexPoints.length - 1, baseIdx + 1);

  const beaconX = capexPoints[baseIdx].x + (capexPoints[nextIdx].x - capexPoints[baseIdx].x) * frac;
  const beaconY = capexPoints[baseIdx].y + (capexPoints[nextIdx].y - capexPoints[baseIdx].y) * frac;
  const liveVal = 75 + revealProgress * (865 - 75);

  const beaconPulse = Math.sin((frame / fps) * Math.PI * 4) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        overflow: 'hidden',
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      {/* Blueprint Grid Lines */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="capexGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={MOTION_PALETTES.hazardOrange} stopOpacity="0.45" />
            <stop offset="100%" stopColor={MOTION_PALETTES.hazardOrange} stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={MOTION_PALETTES.cyanNeon} stopOpacity="0.35" />
            <stop offset="100%" stopColor={MOTION_PALETTES.cyanNeon} stopOpacity="0.0" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal grid lines */}
        {[0, 250, 500, 750, 1000].map((v) => {
          const y = chartY + chartH - (v / maxVal) * chartH;
          return (
            <g key={v}>
              <line
                x1={chartX}
                y1={y}
                x2={chartX + chartW}
                y2={y}
                stroke="rgba(255, 255, 255, 0.08)"
                strokeDasharray="4 6"
              />
              <text
                x={chartX - 24}
                y={y + 5}
                textAnchor="end"
                fill={MOTION_PALETTES.mutedText}
                fontSize={15}
                fontFamily='"Space Mono", monospace'
              >
                ${v}B
              </text>
            </g>
          );
        })}

        {/* X Axis & Labels */}
        {capexData.map((d, i) => {
          const x = chartX + (i / (capexData.length - 1)) * chartW;
          return (
            <g key={d.q}>
              <line
                x1={x}
                y1={chartY}
                x2={x}
                y2={chartY + chartH}
                stroke="rgba(255, 255, 255, 0.05)"
              />
              <text
                x={x}
                y={chartY + chartH + 34}
                textAnchor="middle"
                fill={MOTION_PALETTES.mutedText}
                fontSize={16}
                fontWeight="600"
              >
                {d.q}
              </text>
            </g>
          );
        })}

        {/* Clipped curves & fills */}
        <clipPath id="chartClip">
          <rect
            x={chartX}
            y={chartY - 20}
            width={chartW * revealProgress}
            height={chartH + 40}
          />
        </clipPath>

        <g clipPath="url(#chartClip)">
          {/* Revenue Fill & Stroke */}
          <path d={revenueAreaPath} fill="url(#revGrad)" />
          <path
            d={revenuePath}
            fill="none"
            stroke={MOTION_PALETTES.cyanNeon}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* CapEx Fill & Stroke */}
          <path d={capexAreaPath} fill="url(#capexGrad)" />
          <path
            d={capexPath}
            fill="none"
            stroke={MOTION_PALETTES.hazardOrange}
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#glow)"
          />
        </g>

        {/* Live Beacon Ring and Radar */}
        {revealProgress > 0.05 && (
          <g transform={`translate(${beaconX}, ${beaconY})`}>
            <circle
              r={18 + beaconPulse * 22}
              fill="none"
              stroke={MOTION_PALETTES.hazardOrange}
              strokeWidth="2"
              opacity={1 - beaconPulse}
            />
            <circle
              r={9}
              fill={MOTION_PALETTES.hazardOrange}
              stroke="#FFF"
              strokeWidth="2.5"
              filter="url(#glow)"
            />
          </g>
        )}
      </svg>

      {/* Header Info Banner */}
      <div
        style={{
          position: 'absolute',
          top: 65,
          left: chartX,
          right: width - (chartX + chartW),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * -20}px)`,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 12px',
              backgroundColor: 'rgba(255, 102, 0, 0.15)',
              border: `1px solid ${MOTION_PALETTES.hazardOrange}`,
              borderRadius: 4,
              fontSize: 13,
              color: MOTION_PALETTES.hazardOrange,
              letterSpacing: '0.12em',
              fontWeight: 700,
            }}
          >
            MACRO DATASET // ASSET GAP
          </div>
          <h1
            style={{
              margin: '10px 0 4px',
              fontSize: 34,
              fontWeight: 800,
              fontFamily: '"Inter", sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            THE HYPERSCALER RUNWAY DISCONNECT
          </h1>
          <p style={{ margin: 0, fontSize: 16, color: MOTION_PALETTES.mutedText }}>
            Hyperscaler Cumulative CapEx Commitments vs Realized Enterprise Software Revenue
          </p>
        </div>

        {/* Legend Box */}
        <div
          style={{
            display: 'flex',
            gap: 24,
            padding: '12px 20px',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: `1px solid rgba(255, 255, 255, 0.1)`,
            borderRadius: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 14, height: 4, backgroundColor: MOTION_PALETTES.hazardOrange, borderRadius: 2 }} />
            <span style={{ fontSize: 14, fontWeight: 700 }}>Infra CapEx</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 14, height: 4, backgroundColor: MOTION_PALETTES.cyanNeon, borderRadius: 2 }} />
            <span style={{ fontSize: 14, fontWeight: 700 }}>Software Revenue</span>
          </div>
        </div>
      </div>

      {/* Floating Tooltip Beacon Card */}
      {revealProgress > 0.1 && (
        <div
          style={{
            position: 'absolute',
            left: Math.min(width - 340, Math.max(chartX, beaconX - 140)),
            top: Math.max(140, beaconY - 110),
            padding: '10px 18px',
            backgroundColor: 'rgba(13, 21, 34, 0.95)',
            border: `1.5px solid ${MOTION_PALETTES.hazardOrange}`,
            borderRadius: 6,
            boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
            pointerEvents: 'none',
          }}
        >
          <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, letterSpacing: '0.08em' }}>
            PROJECTED CAPEX
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: MOTION_PALETTES.hazardOrange }}>
            ${liveVal.toFixed(1)}B
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 02. LIVE CANDLESTICK ORDER BOOK
// Financial ticker with green/red candle bars, wicks, and depth chart
// ============================================================================
export const LiveCandlestickOrderBook: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const enter = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  // 12 Candlestick bars (Time progression)
  const candles = [
    { t: '09:30', o: 812, h: 825, l: 805, c: 820 },
    { t: '10:00', o: 820, h: 834, l: 816, c: 830 },
    { t: '10:30', o: 830, h: 832, l: 818, c: 821 },
    { t: '11:00', o: 821, h: 839, l: 819, c: 835 },
    { t: '11:30', o: 835, h: 848, l: 830, c: 842 },
    { t: '12:00', o: 842, h: 846, l: 831, c: 833 },
    { t: '12:30', o: 833, h: 840, l: 826, c: 838 },
    { t: '13:00', o: 838, h: 855, l: 834, c: 852 },
    { t: '13:30', o: 852, h: 864, l: 848, c: 859 },
    { t: '14:00', o: 859, h: 862, l: 844, c: 846 },
    { t: '14:30', o: 846, h: 858, l: 842, c: 854 },
    { t: '15:00', o: 854, h: 872, l: 850, c: 868 },
  ];

  // Active micro-fluctuation on current candle
  const tickSin = Math.sin((frame / fps) * Math.PI * 6);
  const activePrice = 868 + tickSin * 3.8;

  const minP = 800;
  const maxP = 880;
  const chartW = 1050;
  const chartH = 540;
  const chartX = 140;
  const chartY = 240;

  const getY = (val: number) => chartY + chartH - ((val - minP) / (maxP - minP)) * chartH;

  // Order Book Depth entries
  const bids = [
    { p: 867.5, size: 2840, depth: 0.95 },
    { p: 866.0, size: 2150, depth: 0.8 },
    { p: 865.0, size: 1890, depth: 0.65 },
    { p: 863.5, size: 1420, depth: 0.5 },
    { p: 862.0, size: 980, depth: 0.35 },
  ];
  const asks = [
    { p: 868.5, size: 1200, depth: 0.4 },
    { p: 870.0, size: 1750, depth: 0.58 },
    { p: 871.5, size: 2310, depth: 0.74 },
    { p: 873.0, size: 2890, depth: 0.88 },
    { p: 875.0, size: 3450, depth: 1.0 },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.ftNavy,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Header bar */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 140,
          right: 140,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ fontSize: 32, fontWeight: 800, color: MOTION_PALETTES.pureWhite }}>
            NVDA // TIER-1 ORDER FLOW
          </span>
          <span
            style={{
              padding: '6px 14px',
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              color: MOTION_PALETTES.emeraldGlow,
              borderRadius: 4,
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            LIVE TICK: ${activePrice.toFixed(2)}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 36, color: MOTION_PALETTES.mutedText, fontSize: 15 }}>
          <div>24H HIGH: <span style={{ color: '#FFF' }}>$872.00</span></div>
          <div>24H LOW: <span style={{ color: '#FFF' }}>$805.00</span></div>
          <div>VOL: <span style={{ color: '#FFF' }}>$38.4B</span></div>
        </div>
      </div>

      {/* Main Candlestick SVG Panel */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Horizontal grid lines */}
        {[800, 820, 840, 860, 880].map((p) => {
          const y = getY(p);
          return (
            <g key={p}>
              <line x1={chartX} y1={y} x2={chartX + chartW} y2={y} stroke="rgba(255,255,255,0.06)" />
              <text x={chartX - 16} y={y + 5} textAnchor="end" fill={MOTION_PALETTES.mutedText} fontSize={14}>
                ${p}
              </text>
            </g>
          );
        })}

        {/* Candlestick Bars */}
        {candles.map((c, i) => {
          const barW = 42;
          const x = chartX + 30 + i * ((chartW - 60) / candles.length);
          const isGreen = c.c >= c.o;
          const color = isGreen ? MOTION_PALETTES.emeraldGlow : MOTION_PALETTES.stampRed;
          const candleEnter = spring({ frame: frame - i * 2, fps, config: SPRING_PRESETS.snappy });
          const highY = getY(c.h);
          const lowY = getY(c.l);
          const openY = getY(c.o);
          const closeY = getY(c.c);
          const bodyY = Math.min(openY, closeY);
          const bodyH = Math.max(4, Math.abs(openY - closeY));

          if (candleEnter <= 0) return null;

          return (
            <g key={c.t} opacity={candleEnter}>
              {/* Wick */}
              <line x1={x + barW / 2} y1={highY} x2={x + barW / 2} y2={lowY} stroke={color} strokeWidth={2} />
              {/* Body */}
              <rect
                x={x}
                y={bodyY}
                width={barW}
                height={bodyH}
                fill={color}
                rx={2}
                opacity={0.9}
              />
              <text x={x + barW / 2} y={chartY + chartH + 28} textAnchor="middle" fill={MOTION_PALETTES.mutedText} fontSize={13}>
                {c.t}
              </text>
            </g>
          );
        })}

        {/* VWAP Moving Benchmark */}
        <path
          d={`M ${chartX + 50} ${getY(816)} Q ${chartX + 500} ${getY(830)}, ${chartX + chartW - 40} ${getY(858)}`}
          fill="none"
          stroke={MOTION_PALETTES.goldAccent}
          strokeWidth={2}
          strokeDasharray="6 4"
        />
      </svg>

      {/* Right-Hand Order Book Depth Container */}
      <div
        style={{
          position: 'absolute',
          top: chartY,
          right: 140,
          width: 440,
          height: chartH,
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 8,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '0.08em', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 10 }}>
          MARKET DEPTH // L2 ORDER BOOK
        </div>

        {/* Asks (Red) */}
        <div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.stampRed, marginBottom: 8, fontWeight: 700 }}>
            ASKS (SELL PRESSURE)
          </div>
          {asks.map((a) => (
            <div key={a.p} style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', padding: '4px 8px', fontSize: 13, marginBottom: 4 }}>
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: `${a.depth * 100}%`,
                  backgroundColor: 'rgba(211, 47, 47, 0.25)',
                  borderRadius: 3,
                }}
              />
              <span style={{ color: MOTION_PALETTES.stampRed, zIndex: 1, fontWeight: 700 }}>${a.p.toFixed(2)}</span>
              <span style={{ color: '#FFF', zIndex: 1 }}>{a.size}</span>
            </div>
          ))}
        </div>

        {/* Spread line */}
        <div style={{ textAlign: 'center', padding: '8px 0', borderTop: '1px dashed rgba(255,255,255,0.15)', borderBottom: '1px dashed rgba(255,255,255,0.15)', fontSize: 14, color: MOTION_PALETTES.cyanNeon }}>
          SPREAD: $1.00 (0.11%)
        </div>

        {/* Bids (Green) */}
        <div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.emeraldGlow, marginBottom: 8, fontWeight: 700 }}>
            BIDS (BUY WALL)
          </div>
          {bids.map((b) => (
            <div key={b.p} style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', padding: '4px 8px', fontSize: 13, marginBottom: 4 }}>
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: `${b.depth * 100}%`,
                  backgroundColor: 'rgba(16, 185, 129, 0.25)',
                  borderRadius: 3,
                }}
              />
              <span style={{ color: MOTION_PALETTES.emeraldGlow, zIndex: 1, fontWeight: 700 }}>${b.p.toFixed(2)}</span>
              <span style={{ color: '#FFF', zIndex: 1 }}>{b.size}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 03. CASCADING SANKEY CASH FLOW
// Flowing ribbon Sankey diagram showing revenue -> margins -> net debt
// ============================================================================
export const CascadingSankeyCashFlow: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const flowProgress = spring({ frame, fps, config: { stiffness: 120, damping: 20, mass: 1 } });
  const pulse = (frame % 45) / 45;

  // Stages coordinates
  const col1X = 220;
  const col2X = 820;
  const col3X = 1420;

  // Ribbons connecting (x1, y1Top, h1) -> (x2, y2Top, h2)
  const drawRibbon = (
    x1: number,
    y1: number,
    h1: number,
    x2: number,
    y2: number,
    h2: number,
    color: string,
    opacity = 0.65
  ) => {
    const midX = (x1 + x2) / 2;
    const path = `
      M ${x1} ${y1}
      C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}
      L ${x2} ${y2 + h2}
      C ${midX} ${y2 + h2}, ${midX} ${y1 + h1}, ${x1} ${y1 + h1}
      Z
    `;
    return (
      <path
        d={path}
        fill={color}
        opacity={opacity * flowProgress}
        style={{ transition: 'opacity 0.2s ease' }}
      />
    );
  };

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: col1X }}>
        <div style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>
          CORPORATE LIQUIDITY STRUCTURE // FY2026
        </div>
        <h2 style={{ fontSize: 34, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          HYPERSCALER CASH FLOW DECOMPOSITION
        </h2>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="ribbonGrad1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={MOTION_PALETTES.cyanNeon} />
            <stop offset="100%" stopColor={MOTION_PALETTES.hazardOrange} />
          </linearGradient>
          <linearGradient id="ribbonGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={MOTION_PALETTES.cyanNeon} />
            <stop offset="100%" stopColor={MOTION_PALETTES.violetPulse} />
          </linearGradient>
          <linearGradient id="ribbonGrad3" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={MOTION_PALETTES.cyanNeon} />
            <stop offset="100%" stopColor={MOTION_PALETTES.emeraldGlow} />
          </linearGradient>
        </defs>

        {/* Ribbons Layer */}
        {drawRibbon(col1X + 160, 280, 240, col2X, 240, 150, 'url(#ribbonGrad1)', 0.6)}
        {drawRibbon(col1X + 160, 520, 160, col2X, 420, 120, 'url(#ribbonGrad2)', 0.6)}
        {drawRibbon(col1X + 160, 680, 80, col2X, 580, 80, 'url(#ribbonGrad3)', 0.6)}

        {/* Stage 2 to Stage 3 Ribbons */}
        {drawRibbon(col2X + 180, 240, 150, col3X, 280, 120, MOTION_PALETTES.stampRed, 0.55)}
        {drawRibbon(col2X + 180, 420, 120, col3X, 440, 90, MOTION_PALETTES.goldAccent, 0.55)}
        {drawRibbon(col2X + 180, 580, 80, col3X, 570, 70, MOTION_PALETTES.emeraldGlow, 0.7)}
      </svg>

      {/* Nodes / Pillar Cards */}
      {/* Column 1: Gross Revenue */}
      <div
        style={{
          position: 'absolute',
          top: 280,
          left: col1X,
          width: 160,
          height: 480,
          backgroundColor: 'rgba(0, 240, 255, 0.15)',
          border: `2px solid ${MOTION_PALETTES.cyanNeon}`,
          borderRadius: 8,
          padding: 16,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, fontWeight: 700 }}>GROSS INFLOW</div>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>$120.0B</div>
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText }}>Enterprise Cloud + AI Subscriptions</div>
      </div>

      {/* Column 2: Cost Breakdown */}
      <div style={{ position: 'absolute', top: 240, left: col2X, width: 180 }}>
        {/* Cost 1 */}
        <div style={{ height: 150, padding: 14, backgroundColor: 'rgba(255, 102, 0, 0.15)', border: `2px solid ${MOTION_PALETTES.hazardOrange}`, borderRadius: 8, boxSizing: 'border-box', marginBottom: 30 }}>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.hazardOrange, fontWeight: 700 }}>GPU CAPEX & POWER</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>$58.0B</div>
          <div style={{ fontSize: 11, color: MOTION_PALETTES.mutedText }}>Cluster expansion & Megawatts</div>
        </div>
        {/* Cost 2 */}
        <div style={{ height: 120, padding: 14, backgroundColor: 'rgba(139, 92, 246, 0.15)', border: `2px solid ${MOTION_PALETTES.violetPulse}`, borderRadius: 8, boxSizing: 'border-box', marginBottom: 30 }}>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.violetPulse, fontWeight: 700 }}>R&D HEADCOUNT</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>$34.0B</div>
          <div style={{ fontSize: 11, color: MOTION_PALETTES.mutedText }}>Compute engineering salaries</div>
        </div>
        {/* Cost 3 */}
        <div style={{ height: 80, padding: 14, backgroundColor: 'rgba(16, 185, 129, 0.15)', border: `2px solid ${MOTION_PALETTES.emeraldGlow}`, borderRadius: 8, boxSizing: 'border-box' }}>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.emeraldGlow, fontWeight: 700 }}>OPERATING MARGIN</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>$28.0B</div>
        </div>
      </div>

      {/* Column 3: Net Cash / Debt Service */}
      <div style={{ position: 'absolute', top: 280, left: col3X, width: 220 }}>
        <div style={{ padding: 16, backgroundColor: 'rgba(211, 47, 47, 0.2)', border: `2px solid ${MOTION_PALETTES.stampRed}`, borderRadius: 8, marginBottom: 40 }}>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.stampRed, fontWeight: 700 }}>DEBT SERVICE CLIFF</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: MOTION_PALETTES.stampRed }}>-$22.4B</div>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, marginTop: 4 }}>Senior Unsecured Notes & Leases</div>
        </div>
        <div style={{ padding: 16, backgroundColor: 'rgba(16, 185, 129, 0.2)', border: `2px solid ${MOTION_PALETTES.emeraldGlow}`, borderRadius: 8 }}>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.emeraldGlow, fontWeight: 700 }}>NET FREE CASH FLOW</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: MOTION_PALETTES.emeraldGlow }}>+$5.6B</div>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, marginTop: 4 }}>True Retained Surplus</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 04. BILLION DOLLAR DISCREPANCY BAR
// Bar comparison with live counting tick odometer & gap delta bracket
// ============================================================================
// 04. BILLION DOLLAR DISCREPANCY BAR
// Bar comparison with live counting tick odometer & gap delta bracket
// ============================================================================
export interface BillionDollarDiscrepancyBarProps extends MotionComponentProps {
  category?: string;
  title?: string;
  bar1Label?: string;
  bar1Display?: string;
  bar1Value?: number;
  bar2Label?: string;
  bar2Display?: string;
  bar2Value?: number;
  deltaLabel?: string;
  deltaDisplay?: string;
  deltaDesc?: string;
}

export const BillionDollarDiscrepancyBar: React.FC<BillionDollarDiscrepancyBarProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
  category = 'CAPITAL EXPENDITURE RATIO // AUDIT 2026',
  title = 'THE $592 BILLION VALUATION DEFICIT',
  bar1Label = 'PROJECTED CAPEX',
  bar1Display,
  bar1Value = 650,
  bar2Label = 'ACTUAL SOFTWARE REV',
  bar2Display,
  bar2Value = 58,
  deltaLabel = 'DELTA DEFICIT // 11.2X SPREAD',
  deltaDisplay,
  deltaDesc = 'Hyperscalers are deploying $11.20 in silicon and concrete for every $1.00 in paying customer software adoption.',
}) => {
  const barProgress = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const capexVal = interpolate(frame, [0, 45], [0, bar1Value], { extrapolateRight: 'clamp' });
  const revVal = interpolate(frame, [0, 45], [0, bar2Value], { extrapolateRight: 'clamp' });
  const gapVal = capexVal - revVal;

  const groundY = 820;
  const barMaxH = 540;
  const maxRef = Math.max(bar1Value, bar2Value, 100);
  const capexH = (capexVal / maxRef) * barMaxH;
  const revH = (revVal / maxRef) * barMaxH;

  const bar1X = 420;
  const bar2X = 920;
  const barW = 220;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: 'transparent',
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 80, left: 220 }}>
        <div style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          {category}
        </div>
        <h1 style={{ fontSize: 38, fontWeight: 800, margin: '8px 0 0', fontFamily: '"Inter", sans-serif' }}>
          {title}
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="diagHatch" width="16" height="16" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="16" stroke="rgba(255, 102, 0, 0.4)" strokeWidth="4" />
          </pattern>
        </defs>

        {/* Baseline ground */}
        <line x1={200} y1={groundY} x2={1720} y2={groundY} stroke="rgba(255, 255, 255, 0.2)" strokeWidth={2} />

        {/* Left Bar (CapEx) */}
        <rect
          x={bar1X}
          y={groundY - capexH}
          width={barW}
          height={capexH}
          fill={MOTION_PALETTES.hazardOrange}
          rx={6}
        />
        {/* Diagonal hatch pattern layer */}
        <rect
          x={bar1X}
          y={groundY - capexH}
          width={barW}
          height={capexH}
          fill="url(#diagHatch)"
          rx={6}
        />

        {/* Right Bar (Revenue) */}
        <rect
          x={bar2X}
          y={groundY - revH}
          width={barW}
          height={revH}
          fill={MOTION_PALETTES.cyanNeon}
          rx={6}
        />

        {/* Discrepancy Dimension Bracket */}
        {barProgress > 0.4 && (
          <g>
            <path
              d={`
                M ${bar1X + barW + 30} ${groundY - capexH}
                H ${bar1X + barW + 70}
                V ${groundY - revH}
                H ${bar1X + barW + 30}
              `}
              fill="none"
              stroke={MOTION_PALETTES.goldAccent}
              strokeWidth={3}
              strokeDasharray="6 4"
            />
            {/* Center tick */}
            <line
              x1={bar1X + barW + 70}
              y1={(groundY - capexH + groundY - revH) / 2}
              x2={bar1X + barW + 110}
              y2={(groundY - capexH + groundY - revH) / 2}
              stroke={MOTION_PALETTES.goldAccent}
              strokeWidth={3}
            />
          </g>
        )}
      </svg>

      {/* Numerical Odometers over Bars */}
      <div
        style={{
          position: 'absolute',
          left: bar1X,
          top: groundY - capexH - 90,
          width: barW,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 13, color: MOTION_PALETTES.hazardOrange, fontWeight: 700 }}>{bar1Label}</div>
        <div style={{ fontSize: 44, fontWeight: 800 }}>{bar1Display || `$${capexVal.toFixed(0)}B`}</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: bar2X,
          top: groundY - revH - 90,
          width: barW,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, fontWeight: 700 }}>{bar2Label}</div>
        <div style={{ fontSize: 44, fontWeight: 800 }}>{bar2Display || `$${revVal.toFixed(0)}B`}</div>
      </div>

      {/* Delta Callout Box */}
      {barProgress > 0.5 && (
        <div
          style={{
            position: 'absolute',
            left: bar2X + barW + 90,
            top: groundY - capexH / 2 - 80,
            width: 380,
            padding: 24,
            backgroundColor: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            borderLeft: `6px solid ${MOTION_PALETTES.hazardOrange}`,
            borderRadius: 14,
            boxShadow: 'none',
          }}
        >
          <div style={{ fontSize: 14, color: MOTION_PALETTES.goldAccent, fontWeight: 800 }}>
            {deltaLabel}
          </div>
          <div style={{ fontSize: 48, fontWeight: 800, margin: '6px 0', color: MOTION_PALETTES.pureWhite }}>
            {deltaDisplay || `-$${gapVal.toFixed(0)}B`}
          </div>
          <div style={{ fontSize: 14, color: MOTION_PALETTES.mutedText }}>
            {deltaDesc}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 05. INFLATION PURCHASING POWER BURN
// Shrinking dollar bill animation showing purchasing power decay over time
// ============================================================================
export const InflationPurchasingPowerBurn: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  // Timeline: Year 1971 -> 2026
  const progress = interpolate(frame, [0, 90], [0, 1], { extrapolateRight: 'clamp' });
  const year = Math.floor(interpolate(progress, [0, 1], [1971, 2026]));
  const purchasingPower = interpolate(progress, [0, 1], [100, 14.2], { easing: Easing.out(Easing.quad) });

  // Scale of bill shrinks
  const billScale = interpolate(progress, [0, 1], [1.0, 0.38], { easing: Easing.out(Easing.cubic) });
  const emberPulse = Math.sin((frame / fps) * Math.PI * 8) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.ftNavy,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 160 }}>
        <div style={{ color: MOTION_PALETTES.stampRed, fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>
          MONETARY BASE EROSION // 1971 - 2026
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          PURCHASING POWER DECAY OF THE US DOLLAR
        </h1>
      </div>

      {/* Center Banknote Display */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '52%',
          transform: `translate(-50%, -50%) scale(${billScale})`,
          width: 860,
          height: 380,
          backgroundColor: '#E2E8D8',
          border: '8px solid #2B4C38',
          borderRadius: 12,
          color: '#1C3325',
          padding: 24,
          boxSizing: 'border-box',
          boxShadow: `0 0 ${40 + emberPulse * 20}px rgba(255, 69, 0, ${progress * 0.8})`,
          transition: 'box-shadow 0.1s ease',
        }}
      >
        {/* Filigree ornamental frame */}
        <div
          style={{
            width: '100%',
            height: '100%',
            border: '2px dashed #2B4C38',
            padding: 16,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 24 }}>
            <span>$100</span>
            <span style={{ letterSpacing: '0.15em' }}>FEDERAL RESERVE NOTE</span>
            <span>$100</span>
          </div>

          {/* Center Seal & Portrait Vignette */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', border: '3px solid #2B4C38', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
              SEAL 1789
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '0.2em' }}>THE UNITED STATES OF AMERICA</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>IN GOD WE TRUST</div>
            </div>
            <div style={{ width: 90, height: 90, borderRadius: '50%', border: '3px solid #2B4C38', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
              SERIES {year}
            </div>
          </div>

          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 15 }}>
            <span>TREASURER OF THE UNITED STATES</span>
            <span>ONE HUNDRED DOLLARS</span>
            <span>SECRETARY OF THE TREASURY</span>
          </div>
        </div>

        {/* Fire / Burn Erosion Glow Rim */}
        {progress > 0.2 && (
          <div
            style={{
              position: 'absolute',
              inset: -8,
              borderRadius: 14,
              border: `4px solid ${MOTION_PALETTES.hazardOrange}`,
              opacity: progress * 0.75,
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {/* Bottom Live Metrics Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 160,
          right: 160,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 8,
          padding: '20px 36px',
        }}
      >
        <div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>ACTIVE TIMELINE YEAR</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: MOTION_PALETTES.pureWhite }}>{year}</div>
        </div>

        <div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>REAL PURCHASING POWER</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: MOTION_PALETTES.goldAccent }}>
            {purchasingPower.toFixed(1)}%
          </div>
        </div>

        <div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>CUMULATIVE VALUE LOSS</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: MOTION_PALETTES.stampRed }}>
            -{(100 - purchasingPower).toFixed(1)}%
          </div>
        </div>

        <div style={{ maxWidth: 320, fontSize: 13, color: MOTION_PALETTES.mutedText, lineHeight: 1.4 }}>
          Goods requiring $100.00 in 1971 now require $704.22 in 2026 fiat equivalent.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 06. CIRCULAR DONUT CAP TABLE
// Radial doughnut breakdown with exploding slice and percentage tags
// ============================================================================
export const CircularDonutCapTable: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const enterSpring = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const heroExplode = spring({
    frame: frame - 20,
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  const cx = 960;
  const cy = 540;
  const rOuter = 260;
  const rInner = 160;

  // Slices: cumulative percentages
  const slices = [
    { label: 'Founders & Core', pct: 22, color: MOTION_PALETTES.emeraldGlow },
    { label: 'Venture Capital', pct: 32, color: MOTION_PALETTES.cyanNeon },
    { label: 'Sovereign Wealth', pct: 28, color: MOTION_PALETTES.hazardOrange, isHero: true },
    { label: 'Public Float', pct: 12, color: MOTION_PALETTES.violetPulse },
    { label: 'Employee Pool', pct: 6, color: MOTION_PALETTES.goldAccent },
  ];

  let currentAngle = -90; // start at top

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>
          CAP TABLE ARCHITECTURE // PRE-IPO ROUND
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          OWNERSHIP CONCENTRATION MATRIX
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {slices.map((slice, i) => {
          const sliceAngle = (slice.pct / 100) * 360 * enterSpring;
          const startA = currentAngle;
          const endA = currentAngle + sliceAngle;
          currentAngle = endA;

          const midA = (startA + endA) / 2;
          const radMid = (midA * Math.PI) / 180;

          // Explode offset for hero slice
          const explodeDist = slice.isHero ? heroExplode * 38 : 0;
          const offsetX = Math.cos(radMid) * explodeDist;
          const offsetY = Math.sin(radMid) * explodeDist;

          const radStart = (startA * Math.PI) / 180;
          const radEnd = (endA * Math.PI) / 180;

          const x1 = cx + offsetX + rOuter * Math.cos(radStart);
          const y1 = cy + offsetY + rOuter * Math.sin(radStart);
          const x2 = cx + offsetX + rOuter * Math.cos(radEnd);
          const y2 = cy + offsetY + rOuter * Math.sin(radEnd);

          const x3 = cx + offsetX + rInner * Math.cos(radEnd);
          const y3 = cy + offsetY + rInner * Math.sin(radEnd);
          const x4 = cx + offsetX + rInner * Math.cos(radStart);
          const y4 = cy + offsetY + rInner * Math.sin(radStart);

          const largeArc = sliceAngle > 180 ? 1 : 0;

          const d = `
            M ${x1} ${y1}
            A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2} ${y2}
            L ${x3} ${y3}
            A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4} ${y4}
            Z
          `;

          // Leader line coordinates
          const leaderStartX = cx + offsetX + (rOuter + 10) * Math.cos(radMid);
          const leaderStartY = cy + offsetY + (rOuter + 10) * Math.sin(radMid);
          const leaderEndX = cx + offsetX + (rOuter + 80) * Math.cos(radMid);
          const leaderEndY = cy + offsetY + (rOuter + 80) * Math.sin(radMid);

          return (
            <g key={slice.label}>
              <path
                d={d}
                fill={slice.color}
                stroke={MOTION_PALETTES.techSlate}
                strokeWidth={3}
                opacity={0.9}
              />
              {enterSpring > 0.8 && (
                <>
                  <line
                    x1={leaderStartX}
                    y1={leaderStartY}
                    x2={leaderEndX}
                    y2={leaderEndY}
                    stroke={slice.color}
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                  />
                  <circle cx={leaderEndX} cy={leaderEndY} r={4} fill={slice.color} />
                </>
              )}
            </g>
          );
        })}

        {/* Center Donut Hub */}
        <circle cx={cx} cy={cy} r={rInner - 8} fill={MOTION_PALETTES.techSlate} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
      </svg>

      {/* Center Hub Text */}
      <div
        style={{
          position: 'absolute',
          left: cx - 120,
          top: cy - 60,
          width: 240,
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>TOTAL VALUATION</div>
        <div style={{ fontSize: 38, fontWeight: 800, color: MOTION_PALETTES.pureWhite, margin: '4px 0' }}>
          $185.0B
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.cyanNeon }}>FULLY DILUTED</div>
      </div>

      {/* Right Legend Cards */}
      <div style={{ position: 'absolute', right: 180, top: 320, width: 340 }}>
        {slices.map((s) => (
          <div
            key={s.label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 18px',
              backgroundColor: s.isHero ? 'rgba(255, 102, 0, 0.15)' : 'rgba(255, 255, 255, 0.04)',
              border: `1.5px solid ${s.isHero ? MOTION_PALETTES.hazardOrange : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 6,
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: s.color }} />
              <span style={{ fontSize: 15, fontWeight: 600 }}>{s.label}</span>
            </div>
            <span style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 07. BUBBLE VALUATION MATRIX
// Packed floating bubble physics simulation comparing corporate market caps
// ============================================================================
export const BubbleValuationMatrix: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const bubbles = [
    { name: 'NVIDIA', cap: '$3.55T', r: 140, baseX: 680, baseY: 480, color: MOTION_PALETTES.emeraldGlow },
    { name: 'APPLE', cap: '$3.40T', r: 132, baseX: 960, baseY: 440, color: MOTION_PALETTES.cyanNeon },
    { name: 'MICROSOFT', cap: '$3.25T', r: 126, baseX: 1240, baseY: 490, color: MOTION_PALETTES.tapeCyan },
    { name: 'ALPHABET', cap: '$2.15T', r: 104, baseX: 820, baseY: 680, color: MOTION_PALETTES.goldAccent },
    { name: 'AMAZON', cap: '$1.98T', r: 98, baseX: 1100, baseY: 690, color: MOTION_PALETTES.hazardOrange },
    { name: 'META', cap: '$1.48T', r: 84, baseX: 1380, baseY: 640, color: MOTION_PALETTES.violetPulse },
    { name: 'OPENAI', cap: '$157B', r: 48, baseX: 540, baseY: 640, color: MOTION_PALETTES.magentaShock },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 160 }}>
        <div style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          RELATIVE CAPITAL CONCENTRATION // FY2026
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          THE $16 TRILLION SILICON OLIGOPOLY
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          {bubbles.map((b) => (
            <radialGradient key={b.name} id={`bubbleGrad_${b.name}`} cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF" stopOpacity="0.4" />
              <stop offset="40%" stopColor={b.color} stopOpacity="0.65" />
              <stop offset="100%" stopColor={b.color} stopOpacity="0.15" />
            </radialGradient>
          ))}
        </defs>

        {bubbles.map((b, i) => {
          const enter = spring({ frame: frame - i * 3, fps, config: SPRING_PRESETS.bouncy });
          // Ambient floating sine wave offsets
          const floatX = Math.sin((frame / fps) * 2 + i * 1.5) * 12;
          const floatY = Math.cos((frame / fps) * 1.8 + i * 2.1) * 14;

          const cx = b.baseX + floatX;
          const cy = b.baseY + floatY;
          const currentR = b.r * enter;

          if (enter <= 0) return null;

          return (
            <g key={b.name}>
              {/* Outer Glow */}
              <circle cx={cx} cy={cy} r={currentR} fill={`url(#bubbleGrad_${b.name})`} stroke={b.color} strokeWidth={2} />
              {/* Specular highlight arc */}
              <path
                d={`M ${cx - currentR * 0.6} ${cy - currentR * 0.4} A ${currentR * 0.7} ${currentR * 0.7} 0 0 1 ${cx + currentR * 0.4} ${cy - currentR * 0.6}`}
                fill="none"
                stroke="#FFF"
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.4}
              />
            </g>
          );
        })}
      </svg>

      {/* Bubble Text Overlays */}
      {bubbles.map((b, i) => {
        const enter = spring({ frame: frame - i * 3, fps, config: SPRING_PRESETS.bouncy });
        const floatX = Math.sin((frame / fps) * 2 + i * 1.5) * 12;
        const floatY = Math.cos((frame / fps) * 1.8 + i * 2.1) * 14;
        const cx = b.baseX + floatX;
        const cy = b.baseY + floatY;

        if (enter < 0.5) return null;

        return (
          <div
            key={b.name}
            style={{
              position: 'absolute',
              left: cx - b.r,
              top: cy - 28,
              width: b.r * 2,
              textAlign: 'center',
              pointerEvents: 'none',
              transform: `scale(${enter})`,
            }}
          >
            <div style={{ fontSize: Math.max(12, b.r * 0.16), fontWeight: 800, color: MOTION_PALETTES.pureWhite }}>
              {b.name}
            </div>
            <div style={{ fontSize: Math.max(14, b.r * 0.22), fontWeight: 800, color: b.color, marginTop: 2 }}>
              {b.cap}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// 08. SPEEDOMETER VALUATION GAUGE
// Needle tachometer gauge swinging between "Extreme Fear" and "Bubble Mania"
// ============================================================================
export const SpeedometerValuationGauge: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const needleSpring = spring({ frame, fps, config: { stiffness: 140, damping: 10, mass: 1 } });
  // Vibration flutter at peak redline
  const jitter = Math.sin((frame / fps) * Math.PI * 18) * 1.8;
  const score = interpolate(needleSpring, [0, 1], [15, 94.6]);

  // Angle in degrees: 180 (far left) to 0 (far right)
  const needleAngle = 180 - (score / 100) * 180 + jitter;

  const cx = 960;
  const cy = 680;
  const r = 320;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.ftNavy,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.stampRed, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          MARKET VALUATION TACHOMETER // AGGREGATE SENTIMENT
        </div>
        <h1 style={{ fontSize: 38, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          EQUITY OVERVALUATION INDEX
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Gauge Arc Track */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={48}
        />

        {/* Extreme Fear Arc (180 to 135 deg) */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx - r * Math.cos(Math.PI / 4)} ${cy - r * Math.sin(Math.PI / 4)}`}
          fill="none"
          stroke={MOTION_PALETTES.emeraldGlow}
          strokeWidth={48}
          opacity={0.8}
        />
        {/* Neutral Arc (135 to 90 deg) */}
        <path
          d={`M ${cx - r * Math.cos(Math.PI / 4)} ${cy - r * Math.sin(Math.PI / 4)} A ${r} ${r} 0 0 1 ${cx} ${cy - r}`}
          fill="none"
          stroke={MOTION_PALETTES.tapeCyan}
          strokeWidth={48}
          opacity={0.8}
        />
        {/* Greed Arc (90 to 45 deg) */}
        <path
          d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(Math.PI / 4)} ${cy - r * Math.sin(Math.PI / 4)}`}
          fill="none"
          stroke={MOTION_PALETTES.goldAccent}
          strokeWidth={48}
          opacity={0.8}
        />
        {/* Bubble Mania Arc (45 to 0 deg) */}
        <path
          d={`M ${cx + r * Math.cos(Math.PI / 4)} ${cy - r * Math.sin(Math.PI / 4)} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke={MOTION_PALETTES.stampRed}
          strokeWidth={48}
          opacity={0.9}
        />

        {/* Ticks and Markings */}
        {[0, 20, 40, 60, 80, 100].map((t) => {
          const a = (180 - (t / 100) * 180) * (Math.PI / 180);
          const x1 = cx + (r - 35) * Math.cos(a);
          const y1 = cy - (r - 35) * Math.sin(a);
          const x2 = cx + (r + 35) * Math.cos(a);
          const y2 = cy - (r + 35) * Math.sin(a);
          const tx = cx + (r + 65) * Math.cos(a);
          const ty = cy - (r + 65) * Math.sin(a);

          return (
            <g key={t}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FFF" strokeWidth={2} />
              <text x={tx} y={ty + 5} textAnchor="middle" fill={MOTION_PALETTES.mutedText} fontSize={16} fontWeight={700}>
                {t}
              </text>
            </g>
          );
        })}

        {/* Rotating Mechanical Needle */}
        <g transform={`translate(${cx}, ${cy}) rotate(${-needleAngle})`}>
          <polygon points="0,-16 280,0 0,16 -30,0" fill={MOTION_PALETTES.pureWhite} />
          <circle cx="0" cy="0" r="28" fill={MOTION_PALETTES.stampRed} stroke="#FFF" strokeWidth="4" />
        </g>
      </svg>

      {/* Digital Score Callout */}
      <div
        style={{
          position: 'absolute',
          left: cx - 180,
          top: cy - 140,
          width: 360,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 14, color: MOTION_PALETTES.stampRed, fontWeight: 800, letterSpacing: '0.1em' }}>
          STATUS: BUBBLE MANIA
        </div>
        <div style={{ fontSize: 72, fontWeight: 900, color: MOTION_PALETTES.pureWhite, margin: '4px 0' }}>
          {score.toFixed(1)}
        </div>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>HISTORICAL 99th PERCENTILE</div>
      </div>
    </div>
  );
};

// ============================================================================
// 09. DEBT CLOCK TICKER
// Odometer digital ticker with millions/billions spinning at hyper velocity
// ============================================================================
export const DebtClockTicker: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  // Base US National Debt + hyper-speed tick
  const baseDebt = 36482190000000;
  const liveDebt = baseDebt + frame * 94820;

  const perCitizen = liveDebt / 335000000;
  const perTaxpayer = liveDebt / 130000000;
  const interestPerSec = 3450;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 160 }}>
        <div style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          TREASURY BORROWING DIRECTIVE // REAL-TIME ACCRUAL
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          UNITED STATES NATIONAL DEBT TACHOMETER
        </h1>
      </div>

      {/* Giant Master Odometer Box */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 160,
          right: 160,
          padding: '40px 60px',
          backgroundColor: 'rgba(211, 47, 47, 0.1)',
          border: `2px solid ${MOTION_PALETTES.stampRed}`,
          borderRadius: 12,
          boxShadow: '0 0 60px rgba(211, 47, 47, 0.25)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 16, color: MOTION_PALETTES.stampRed, fontWeight: 800, letterSpacing: '0.1em' }}>
            TOTAL PUBLIC DEBT OUTSTANDING
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              color: MOTION_PALETTES.pureWhite,
              marginTop: 10,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            ${fmtNumber(liveDebt)}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 14, color: MOTION_PALETTES.mutedText }}>INTEREST ACCRUAL RATE</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: MOTION_PALETTES.hazardOrange, marginTop: 6 }}>
            +${fmtNumber(interestPerSec)} / SEC
          </div>
        </div>
      </div>

      {/* Sub-Metric Breakdown Cards */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 160,
          right: 160,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 30,
        }}
      >
        <div style={{ padding: 28, backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: 8 }}>
          <div style={{ fontSize: 14, color: MOTION_PALETTES.mutedText }}>DEBT PER CITIZEN</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: MOTION_PALETTES.pureWhite, margin: '8px 0' }}>
            ${fmtNumber(perCitizen, 0)}
          </div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.stampRed }}>+14.2% YoY Increase</div>
        </div>

        <div style={{ padding: 28, backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: 8 }}>
          <div style={{ fontSize: 14, color: MOTION_PALETTES.mutedText }}>DEBT PER TAXPAYER</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: MOTION_PALETTES.pureWhite, margin: '8px 0' }}>
            ${fmtNumber(perTaxpayer, 0)}
          </div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.stampRed }}>Critical Taxpayer Drag</div>
        </div>

        <div style={{ padding: 28, backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: 8 }}>
          <div style={{ fontSize: 14, color: MOTION_PALETTES.mutedText }}>DEBT-TO-GDP RATIO</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: MOTION_PALETTES.hazardOrange, margin: '8px 0' }}>
            124.8%
          </div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>Post-WWII Historic High</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 10. GDP GROWTH WATERFALL CHART
// Waterfall step-chart tracking economic additions and subtractions
// ============================================================================
export const GdpGrowthWaterfallChart: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const steps = [
    { label: 'Baseline GDP', val: 28.0, isTotal: true },
    { label: 'Consumer Spend', val: 1.4, isAdd: true },
    { label: 'Silicon CapEx', val: 0.9, isAdd: true },
    { label: 'Trade Deficit', val: -0.8, isAdd: false },
    { label: 'Inflation Drag', val: -0.6, isAdd: false },
    { label: 'Fiscal Deficit', val: 0.4, isAdd: true },
    { label: 'Adjusted GDP', val: 29.3, isTotal: true },
  ];

  const chartX = 180;
  const chartY = 240;
  const chartW = 1560;
  const chartH = 540;
  const minVal = 26.0;
  const maxVal = 31.0;

  const getY = (v: number) => chartY + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          MACROECONOMIC ACCOUNTING // REAL ANNUAL PACING
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          WATERFALL DECOMPOSITION OF US GDP ($29.3T)
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Horizontal reference grid lines */}
        {[26, 27, 28, 29, 30, 31].map((g) => {
          const y = getY(g);
          return (
            <g key={g}>
              <line x1={chartX} y1={y} x2={chartX + chartW} y2={y} stroke="rgba(255,255,255,0.06)" />
              <text x={chartX - 20} y={y + 5} textAnchor="end" fill={MOTION_PALETTES.mutedText} fontSize={14}>
                ${g}.0T
              </text>
            </g>
          );
        })}

        {/* Steps */}
        {(() => {
          let runningTotal = 28.0;
          return steps.map((s, i) => {
            const stepEnter = spring({ frame: frame - i * 4, fps, config: SPRING_PRESETS.slam });
            const colW = 140;
            const x = chartX + 50 + i * ((chartW - 100) / steps.length);

            let topVal: number;
            let bottomVal: number;
            let barColor: string;

            if (s.isTotal) {
              bottomVal = minVal;
              topVal = s.val;
              barColor = MOTION_PALETTES.tapeCyan;
              if (i === 0) runningTotal = s.val;
            } else if (s.isAdd) {
              bottomVal = runningTotal;
              topVal = runningTotal + s.val;
              runningTotal = topVal;
              barColor = MOTION_PALETTES.emeraldGlow;
            } else {
              topVal = runningTotal;
              bottomVal = runningTotal + s.val;
              runningTotal = bottomVal;
              barColor = MOTION_PALETTES.stampRed;
            }

            const yTop = getY(topVal);
            const yBottom = getY(bottomVal);
            const barH = Math.abs(yBottom - yTop) * stepEnter;

            if (stepEnter <= 0) return null;

            return (
              <g key={s.label}>
                <rect
                  x={x}
                  y={s.isTotal ? getY(topVal) + (yBottom - yTop) * (1 - stepEnter) : yTop}
                  width={colW}
                  height={barH}
                  fill={barColor}
                  rx={4}
                  opacity={0.9}
                />
                {/* Value tag */}
                <text
                  x={x + colW / 2}
                  y={yTop - 12}
                  textAnchor="middle"
                  fill="#FFF"
                  fontSize={16}
                  fontWeight={800}
                >
                  {s.isTotal ? `$${s.val.toFixed(1)}T` : `${s.val > 0 ? '+' : ''}$${s.val.toFixed(1)}T`}
                </text>
                {/* Label */}
                <text
                  x={x + colW / 2}
                  y={chartY + chartH + 34}
                  textAnchor="middle"
                  fill={MOTION_PALETTES.mutedText}
                  fontSize={13}
                  fontWeight={600}
                >
                  {s.label}
                </text>
              </g>
            );
          });
        })()}
      </svg>
    </div>
  );
};

// ============================================================================
// 11. YIELD CURVE INVERSION 3D
// 3D isometric surface plot showing 2Y/10Y Treasury yield curve flipping
// ============================================================================
export const YieldCurveInversion3D: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const flipProgress = spring({ frame, fps, config: SPRING_PRESETS.smooth });

  // Tenors & Yields
  const tenors = ['3M', '1Y', '2Y', '5Y', '10Y', '30Y'];
  const normalCurve = [0.2, 0.6, 1.1, 1.8, 2.4, 2.8]; // Upward sloping
  const invertedCurve = [5.4, 5.1, 4.9, 4.3, 4.1, 4.4]; // Inverted hump

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.ftNavy,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.stampRed, fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>
          US TREASURY YIELD MATRIX // 2Y-10Y RECESSION SIGNAL
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          ISOMETRIC YIELD CURVE INVERSION DYNAMICS
        </h1>
      </div>

      {/* 3D Isometric Projection Stage */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '52%',
          transform: 'translate(-50%, -50%) perspective(1200px) rotateX(42deg) rotateZ(-22deg)',
          width: 1100,
          height: 600,
          border: '1px solid rgba(255, 255, 255, 0.15)',
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
          boxShadow: '0 20px 80px rgba(0,0,0,0.8)',
        }}
      >
        <svg width="100%" height="100%">
          {/* Isometric grid lines */}
          {tenors.map((t, i) => {
            const x = 100 + i * 180;
            return (
              <g key={t}>
                <line x1={x} y1={50} x2={x} y2={550} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <text x={x} y={580} textAnchor="middle" fill={MOTION_PALETTES.mutedText} fontSize={16}>
                  {t}
                </text>
              </g>
            );
          })}

          {/* Normal Curve (Blue) */}
          <path
            d={pointsToSmoothPath(
              normalCurve.map((y, i) => ({ x: 100 + i * 180, y: 500 - y * 80 }))
            )}
            fill="none"
            stroke={MOTION_PALETTES.cyanNeon}
            strokeWidth={3}
            opacity={0.4}
          />

          {/* Inverted Curve (Red) */}
          <path
            d={pointsToSmoothPath(
              invertedCurve.map((y, i) => ({
                x: 100 + i * 180,
                y: 500 - interpolate(flipProgress, [0, 1], [normalCurve[i], y]) * 80,
              }))
            )}
            fill="none"
            stroke={MOTION_PALETTES.stampRed}
            strokeWidth={5}
          />

          {/* Shaded Inversion Delta Gap between 2Y and 10Y */}
          {flipProgress > 0.5 && (
            <polygon
              points={`
                ${100 + 2 * 180},${500 - 4.9 * 80}
                ${100 + 4 * 180},${500 - 4.1 * 80}
                ${100 + 4 * 180},500
                ${100 + 2 * 180},500
              `}
              fill="rgba(211, 47, 47, 0.15)"
            />
          )}
        </svg>
      </div>

      {/* Floating Delta Badge */}
      {flipProgress > 0.4 && (
        <div
          style={{
            position: 'absolute',
            right: 220,
            bottom: 220,
            padding: 24,
            backgroundColor: 'rgba(211, 47, 47, 0.15)',
            border: `2px solid ${MOTION_PALETTES.stampRed}`,
            borderRadius: 8,
          }}
        >
          <div style={{ fontSize: 13, color: MOTION_PALETTES.stampRed, fontWeight: 800 }}>
            2Y / 10Y INVERSION SPREAD
          </div>
          <div style={{ fontSize: 44, fontWeight: 900, color: MOTION_PALETTES.pureWhite, margin: '6px 0' }}>
            -82 BPS
          </div>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>
            100% Historical Lead Indicator of US Recession
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 12. SUBSIDY TAX FLOW PIPES
// Procedural animated fluid pipe graphic showing taxpayer funds flowing to hyperscalers
// ============================================================================
export const SubsidyTaxFlowPipes: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const dashOffset = (frame * 12) % 40;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          LOCAL INFRASTRUCTURE TAX SIPHON // VIRGINIA DATA CENTER ALLEY
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          RATEPAYER UTILITY DIVERSION PIPELINE
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Pipe background tracks */}
        {/* Main Intake */}
        <path d="M 300 380 H 780 V 520" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={32} />
        {/* Siphon Branch 1 (80% to Hyperscaler) */}
        <path d="M 780 520 H 1480" fill="none" stroke="rgba(255, 102, 0, 0.2)" strokeWidth={40} />
        {/* Branch 2 (20% to Residential Grid) */}
        <path d="M 780 520 V 780 H 1480" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth={16} />

        {/* Animated Fluid Stream Particles */}
        <path
          d="M 300 380 H 780 V 520 H 1480"
          fill="none"
          stroke={MOTION_PALETTES.hazardOrange}
          strokeWidth={14}
          strokeDasharray="20 20"
          strokeDashoffset={-dashOffset}
        />

        <path
          d="M 780 520 V 780 H 1480"
          fill="none"
          stroke={MOTION_PALETTES.cyanNeon}
          strokeWidth={6}
          strokeDasharray="12 12"
          strokeDashoffset={-dashOffset}
        />

        {/* Junction Valve Wheel */}
        <circle cx={780} cy={520} r={28} fill={MOTION_PALETTES.techSlate} stroke={MOTION_PALETTES.hazardOrange} strokeWidth={4} />
      </svg>

      {/* Node Labels */}
      <div style={{ position: 'absolute', top: 340, left: 240, width: 220, padding: 16, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 8 }}>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText }}>PRIMARY SOURCE</div>
        <div style={{ fontSize: 18, fontWeight: 800 }}>MUNICIPAL TAX BASE</div>
        <div style={{ fontSize: 14, color: MOTION_PALETTES.goldAccent, marginTop: 4 }}>$4.8B Annual Inflow</div>
      </div>

      <div style={{ position: 'absolute', top: 480, right: 200, width: 340, padding: 22, backgroundColor: 'rgba(255, 102, 0, 0.15)', border: `2px solid ${MOTION_PALETTES.hazardOrange}`, borderRadius: 8 }}>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.hazardOrange, fontWeight: 800 }}>82% CAPITAL SIPHON</div>
        <div style={{ fontSize: 24, fontWeight: 900 }}>HYPERSCALER SUBSTATION</div>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText, marginTop: 4 }}>Tax Exemptions & Dedicated Nuclear Baseload</div>
      </div>

      <div style={{ position: 'absolute', top: 740, right: 200, width: 340, padding: 18, backgroundColor: 'rgba(0, 240, 255, 0.1)', border: `1px solid ${MOTION_PALETTES.cyanNeon}`, borderRadius: 8 }}>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, fontWeight: 700 }}>18% RESIDENTIAL SURPLUS</div>
        <div style={{ fontSize: 20, fontWeight: 800 }}>LOCAL CITIZEN GRID</div>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.stampRed, marginTop: 4 }}>+42% Electricity Rate Spike</div>
      </div>
    </div>
  );
};

// ============================================================================
// 13. SUPPLY DEMAND EQUILIBRIUM CROSS
// Interactive Marshallian supply/demand curve with shifting equilibrium dot
// ============================================================================
export const SupplyDemandEquilibriumCross: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const shiftSpring = spring({ frame, fps, config: SPRING_PRESETS.smooth });

  const chartX = 320;
  const chartY = 240;
  const chartW = 900;
  const chartH = 540;

  // Supply curve (Inelastic steep power capacity)
  const sX1 = chartX + 120;
  const sY1 = chartY + chartH - 80;
  const sX2 = chartX + chartW - 140;
  const sY2 = chartY + 60;

  // Demand D1 (baseline)
  const d1X1 = chartX + 120;
  const d1Y1 = chartY + 120;
  const d1X2 = chartX + chartW - 240;
  const d1Y2 = chartY + chartH - 80;

  // Demand D2 (Shock: shifts right by 240px)
  const shiftAmt = shiftSpring * 240;
  const d2X1 = d1X1 + shiftAmt;
  const d2X2 = d1X2 + shiftAmt;

  // Equilibrium intersection points
  const eq1X = chartX + 380;
  const eq1Y = chartY + 320;
  const eq2X = eq1X + shiftSpring * 180;
  const eq2Y = eq1Y - shiftSpring * 140;

  const currentPrice = interpolate(shiftSpring, [0, 1], [45, 185]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: chartX }}>
        <div style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>
          MARSHALLIAN PRICE DISCOVERY // MEGAWATT CAPACITY
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          AI COMPUTE SHOCK: SUPPLY/DEMAND EQUILIBRIUM
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Axes */}
        <line x1={chartX} y1={chartY + chartH} x2={chartX + chartW} y2={chartY + chartH} stroke="#FFF" strokeWidth={2} />
        <line x1={chartX} y1={chartY} x2={chartX} y2={chartY + chartH} stroke="#FFF" strokeWidth={2} />

        {/* Axis Labels */}
        <text x={chartX + chartW} y={chartY + chartH + 34} fill={MOTION_PALETTES.mutedText} fontSize={16} fontWeight={700}>
          QUANTITY (GIGAWATTS)
        </text>
        <text x={chartX - 20} y={chartY - 20} fill={MOTION_PALETTES.mutedText} fontSize={16} fontWeight={700} textAnchor="end">
          PRICE ($/MWh)
        </text>

        {/* Supply Curve (S) */}
        <line x1={sX1} y1={sY1} x2={sX2} y2={sY2} stroke={MOTION_PALETTES.cyanNeon} strokeWidth={4} />
        <text x={sX2 + 20} y={sY2 + 5} fill={MOTION_PALETTES.cyanNeon} fontSize={18} fontWeight={800}>
          SUPPLY (GRID)
        </text>

        {/* Baseline Demand (D1) */}
        <line x1={d1X1} y1={d1Y1} x2={d1X2} y2={d1Y2} stroke="rgba(255,255,255,0.3)" strokeWidth={2} strokeDasharray="6 6" />

        {/* Shifted Demand (D2) */}
        <line x1={d2X1} y1={d1Y1} x2={d2X2} y2={d1Y2} stroke={MOTION_PALETTES.hazardOrange} strokeWidth={4} />
        <text x={d2X2 + 20} y={d1Y2 + 5} fill={MOTION_PALETTES.hazardOrange} fontSize={18} fontWeight={800}>
          DEMAND (AI SHOCK)
        </text>

        {/* Coordinate projections from Equilibrium point */}
        <line x1={chartX} y1={eq2Y} x2={eq2X} y2={eq2Y} stroke={MOTION_PALETTES.goldAccent} strokeDasharray="4 4" strokeWidth={2} />
        <line x1={eq2X} y1={eq2Y} x2={eq2X} y2={chartY + chartH} stroke={MOTION_PALETTES.goldAccent} strokeDasharray="4 4" strokeWidth={2} />

        {/* Equilibrium Dot */}
        <circle cx={eq2X} cy={eq2Y} r={10} fill={MOTION_PALETTES.goldAccent} stroke="#FFF" strokeWidth={3} />
      </svg>

      {/* Right Metric Callout */}
      <div
        style={{
          position: 'absolute',
          right: 200,
          top: 340,
          width: 380,
          padding: 28,
          backgroundColor: 'rgba(255, 102, 0, 0.15)',
          border: `2px solid ${MOTION_PALETTES.hazardOrange}`,
          borderRadius: 8,
        }}
      >
        <div style={{ fontSize: 14, color: MOTION_PALETTES.hazardOrange, fontWeight: 800 }}>
          EQUILIBRIUM PRICE SURGE
        </div>
        <div style={{ fontSize: 52, fontWeight: 900, color: MOTION_PALETTES.pureWhite, margin: '10px 0' }}>
          ${currentPrice.toFixed(0)} / MWh
        </div>
        <div style={{ fontSize: 18, color: MOTION_PALETTES.goldAccent, fontWeight: 700 }}>
          +311% MARGINAL POWER COST
        </div>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText, marginTop: 8, lineHeight: 1.4 }}>
          Due to inelastic nuclear/gas turbine supply curves, AI demand shifts directly trigger extreme clearing prices.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 14. COMPOUND INTEREST ROCKET
// Exponential trajectory comparison (Linear Savings vs Compound Interest)
// ============================================================================
export const CompoundInterestRocket: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const progress = interpolate(frame, [0, 75], [0, 1], { extrapolateRight: 'clamp' });

  const chartX = 220;
  const chartY = 240;
  const chartW = 1480;
  const chartH = 560;

  // Years: 0 to 30
  const linearVal = 10000 + progress * 15000; // climbs to $25k
  const compoundVal = 10000 * Math.pow(1.10, progress * 30); // climbs to ~$174k

  // Coordinates of rocket tip
  const rocketX = chartX + progress * chartW;
  const rocketY = chartY + chartH - (compoundVal / 180000) * chartH;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.ftNavy,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: chartX }}>
        <div style={{ color: MOTION_PALETTES.emeraldGlow, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          EXPONENTIAL CAPITAL ACCELERATION // 30-YEAR HORIZON
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          THE SNOWBALL EFFECT: COMPOUND INTEREST TRAJECTORY
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Baseline Linear Line (Cash / Savings) */}
        <line
          x1={chartX}
          y1={chartY + chartH - (10000 / 180000) * chartH}
          x2={chartX + chartW}
          y2={chartY + chartH - (25000 / 180000) * chartH}
          stroke="rgba(255,255,255,0.3)"
          strokeWidth={3}
          strokeDasharray="6 6"
        />

        {/* Compound Rocket Exponential Curve */}
        <path
          d={`
            M ${chartX} ${chartY + chartH - (10000 / 180000) * chartH}
            Q ${chartX + chartW * 0.65} ${chartY + chartH - (30000 / 180000) * chartH},
              ${rocketX} ${rocketY}
          `}
          fill="none"
          stroke={MOTION_PALETTES.emeraldGlow}
          strokeWidth={5}
        />

        {/* Rocket Vector Icon at Tip */}
        <g transform={`translate(${rocketX}, ${rocketY}) rotate(-35)`}>
          <polygon points="0,-18 12,14 0,8 -12,14" fill={MOTION_PALETTES.pureWhite} />
          {/* Flame particles */}
          <polygon points="0,8 6,24 0,16 -6,24" fill={MOTION_PALETTES.hazardOrange} />
        </g>
      </svg>

      {/* Numerical Callout */}
      <div
        style={{
          position: 'absolute',
          right: 220,
          top: 320,
          padding: 24,
          backgroundColor: 'rgba(16, 185, 129, 0.15)',
          border: `2px solid ${MOTION_PALETTES.emeraldGlow}`,
          borderRadius: 8,
          width: 360,
        }}
      >
        <div style={{ fontSize: 13, color: MOTION_PALETTES.emeraldGlow, fontWeight: 800 }}>
          ACCUMULATED WEALTH (YEAR {(progress * 30).toFixed(0)})
        </div>
        <div style={{ fontSize: 52, fontWeight: 900, color: MOTION_PALETTES.pureWhite, margin: '8px 0' }}>
          ${fmtNumber(compoundVal, 0)}
        </div>
        <div style={{ fontSize: 14, color: MOTION_PALETTES.mutedText }}>
          vs Cash Savings: ${fmtNumber(linearVal, 0)}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 15. REAL ESTATE MORTGAGE SPIKE
// House silhouette with rising interest rate percentage pillar crushing foundation
// ============================================================================
export const RealEstateMortgageSpike: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const spikeSpring = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const rate = interpolate(spikeSpring, [0, 1], [2.85, 7.85]);
  const payment = interpolate(spikeSpring, [0, 1], [1820, 3450]);

  const houseY = 620;
  const pillarH = spikeSpring * 280;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.stampRed, fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>
          AFFORDABILITY CRUSH // HOUSING MATRIX
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          MORTGAGE RATE COMPRESSION ON HOUSEHOLD BALANCE SHEETS
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Descending Rate Hydraulic Pillar */}
        <rect
          x={560}
          y={houseY - 140 - pillarH}
          width={280}
          height={pillarH}
          fill={MOTION_PALETTES.stampRed}
          rx={6}
        />

        {/* House Blueprint Silhouette */}
        <g transform={`translate(520, ${houseY})`}>
          {/* Roof */}
          <polygon points="180,0 0,90 360,90" fill="none" stroke="#FFF" strokeWidth={3} />
          {/* Walls */}
          <rect x="30" y="90" width="300" height="150" fill="none" stroke="#FFF" strokeWidth={3} />
          {/* Door */}
          <rect x="150" y="150" width="60" height="90" fill="none" stroke="#FFF" strokeWidth={2} />
          {/* Ground */}
          <line x1="-100" y1="240" x2="460" y2="240" stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        </g>
      </svg>

      {/* Pillar Rate Label */}
      <div
        style={{
          position: 'absolute',
          left: 560,
          top: houseY - 140 - pillarH - 80,
          width: 280,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 13, color: MOTION_PALETTES.stampRed, fontWeight: 800 }}>30-YR FIXED MORTGAGE</div>
        <div style={{ fontSize: 52, fontWeight: 900 }}>{rate.toFixed(2)}%</div>
      </div>

      {/* Right Impact Readout */}
      <div
        style={{
          position: 'absolute',
          right: 220,
          top: 360,
          width: 440,
          padding: 32,
          backgroundColor: 'rgba(211, 47, 47, 0.15)',
          border: `2px solid ${MOTION_PALETTES.stampRed}`,
          borderRadius: 8,
        }}
      >
        <div style={{ fontSize: 14, color: MOTION_PALETTES.stampRed, fontWeight: 800 }}>
          MONTHLY PRINCIPAL & INTEREST PAYMENT
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: MOTION_PALETTES.pureWhite, margin: '8px 0' }}>
          ${payment.toFixed(0)} / MO
        </div>
        <div style={{ fontSize: 18, color: MOTION_PALETTES.hazardOrange, fontWeight: 700 }}>
          +89.5% INCREASE FOR SAME HOME
        </div>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText, marginTop: 10, lineHeight: 1.4 }}>
          Median household income has increased 11% over the same timeline, triggering the sharpest affordability freeze since 1981.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 16. COMMODITY BARREL PRICE SPIKE
// Crude oil barrel or electricity MWh volumetric cylinder with liquid level rise
// ============================================================================
export const CommodityBarrelPriceSpike: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const surgeSpring = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const price = interpolate(surgeSpring, [0, 1], [62, 138]);

  const barrelX = 640;
  const barrelY = 320;
  const barrelW = 260;
  const barrelH = 460;
  const fillH = surgeSpring * 340;

  // Fluid sloshing wave
  const waveSin = Math.sin((frame / fps) * Math.PI * 4) * 8;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.ftNavy,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>
          ENERGY SUPPLY CHOKEPOINT // WTI CRUDE VOLATILITY
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          VOLUMETRIC COMMODITY SPIKE (WTI / BBL)
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Steel Drum Shell */}
        <rect
          x={barrelX}
          y={barrelY}
          width={barrelW}
          height={barrelH}
          fill="rgba(255,255,255,0.04)"
          stroke="#FFF"
          strokeWidth={4}
          rx={20}
        />
        {/* Ribbed Rings */}
        <line x1={barrelX} y1={barrelY + 120} x2={barrelX + barrelW} y2={barrelY + 120} stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
        <line x1={barrelX} y1={barrelY + 240} x2={barrelX + barrelW} y2={barrelY + 240} stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
        <line x1={barrelX} y1={barrelY + 360} x2={barrelX + barrelW} y2={barrelY + 360} stroke="rgba(255,255,255,0.2)" strokeWidth={3} />

        {/* Liquid Fill */}
        <rect
          x={barrelX + 6}
          y={barrelY + barrelH - fillH}
          width={barrelW - 12}
          height={fillH - 6}
          fill={MOTION_PALETTES.hazardOrange}
          opacity={0.85}
          rx={10}
        />

        {/* Pressure relief gauge on top */}
        <circle cx={barrelX + barrelW / 2} cy={barrelY - 30} r={28} fill={MOTION_PALETTES.techSlate} stroke={MOTION_PALETTES.stampRed} strokeWidth={3} />
      </svg>

      {/* Price Callout */}
      <div
        style={{
          position: 'absolute',
          right: 240,
          top: 400,
          width: 420,
          padding: 32,
          backgroundColor: 'rgba(255, 102, 0, 0.15)',
          border: `2px solid ${MOTION_PALETTES.hazardOrange}`,
          borderRadius: 8,
        }}
      >
        <div style={{ fontSize: 14, color: MOTION_PALETTES.hazardOrange, fontWeight: 800 }}>SPOT COMMODITY BENCHMARK</div>
        <div style={{ fontSize: 64, fontWeight: 900, color: MOTION_PALETTES.pureWhite, margin: '8px 0' }}>
          ${price.toFixed(2)}
        </div>
        <div style={{ fontSize: 18, color: MOTION_PALETTES.stampRed, fontWeight: 700 }}>
          +122.5% SUPPLY SHORTFALL TRIGGER
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 17. CURRENCY DEVALUATION INDEX
// FX currency pair graph with falling currency vector and emergency intervention stamp
// ============================================================================
export const CurrencyDevaluationIndex: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const plunge = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const stampSpring = spring({ frame: frame - 28, fps, config: SPRING_PRESETS.bouncy });

  const chartX = 220;
  const chartY = 240;
  const chartW = 1480;
  const chartH = 540;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: chartX }}>
        <div style={{ color: MOTION_PALETTES.stampRed, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          SOVEREIGN FX CRISIS // CAPITAL FLIGHT VELOCITY
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          CURRENCY DEVALUATION CLIFF (USD / JPY FLASH DROP)
        </h1>
      </div>

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Support lines */}
        <line x1={chartX} y1={chartY + 120} x2={chartX + chartW} y2={chartY + 120} stroke="rgba(255,255,255,0.1)" strokeDasharray="6 6" />
        <line x1={chartX} y1={chartY + 280} x2={chartX + chartW} y2={chartY + 280} stroke="rgba(255,255,255,0.1)" strokeDasharray="6 6" />
        <line x1={chartX} y1={chartY + 440} x2={chartX + chartW} y2={chartY + 440} stroke="rgba(211,47,47,0.3)" strokeDasharray="6 6" />

        {/* Plunging Vector Path */}
        <path
          d={`
            M ${chartX + 100} ${chartY + 100}
            L ${chartX + 400} ${chartY + 140}
            L ${chartX + 700} ${chartY + 220}
            L ${chartX + 1000} ${chartY + 220 + plunge * 260}
          `}
          fill="none"
          stroke={MOTION_PALETTES.stampRed}
          strokeWidth={5}
        />
      </svg>

      {/* Emergency Intervention Rubber Stamp */}
      {stampSpring > 0.1 && (
        <div
          style={{
            position: 'absolute',
            left: '52%',
            top: '55%',
            transform: `translate(-50%, -50%) rotate(-14deg) scale(${stampSpring})`,
            padding: '24px 44px',
            border: `6px solid ${MOTION_PALETTES.stampRed}`,
            borderRadius: 12,
            color: MOTION_PALETTES.stampRed,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: '0.15em',
            textAlign: 'center',
            backgroundColor: 'rgba(211, 47, 47, 0.12)',
          }}
        >
          CENTRAL BANK EMERGENCY INTERVENTION
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 18. CORPORATE EARNINGS MISS ALERT
// Quarterly earnings card slamming with consensus vs actual and red alert glow
// ============================================================================
export const CorporateEarningsMissAlert: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const cardSlam = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const pulseAlert = Math.sin((frame / fps) * Math.PI * 6) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Slamming Card */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${cardSlam})`,
          width: 980,
          padding: 48,
          backgroundColor: 'rgba(13, 21, 34, 0.95)',
          border: `3px solid ${MOTION_PALETTES.stampRed}`,
          borderRadius: 14,
          boxShadow: `0 0 ${40 + pulseAlert * 30}px rgba(211, 47, 47, 0.5)`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 20 }}>
          <div>
            <span style={{ padding: '6px 14px', backgroundColor: 'rgba(211,47,47,0.2)', color: MOTION_PALETTES.stampRed, borderRadius: 4, fontSize: 14, fontWeight: 800 }}>
              EARNINGS SHOCK // Q3 REPORT
            </span>
            <h1 style={{ fontSize: 36, fontWeight: 900, margin: '14px 0 0', fontFamily: '"Inter", sans-serif' }}>
              TECH ENTERPRISE SYSTEMS (TICKER: TES)
            </h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 14, color: MOTION_PALETTES.mutedText }}>AFTER HOURS DROP</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: MOTION_PALETTES.stampRed }}>-14.8%</div>
          </div>
        </div>

        {/* Metrics comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, marginTop: 36 }}>
          <div style={{ padding: 24, backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 8 }}>
            <div style={{ fontSize: 13, color: MOTION_PALETTES.mutedText }}>CONSENSUS EPS ESTIMATE</div>
            <div style={{ fontSize: 40, fontWeight: 800, marginTop: 6 }}>$1.85</div>
          </div>

          <div style={{ padding: 24, backgroundColor: 'rgba(211,47,47,0.15)', border: `1.5px solid ${MOTION_PALETTES.stampRed}`, borderRadius: 8 }}>
            <div style={{ fontSize: 13, color: MOTION_PALETTES.stampRed, fontWeight: 800 }}>REPORTED EPS (ACTUAL)</div>
            <div style={{ fontSize: 40, fontWeight: 900, color: MOTION_PALETTES.stampRed, marginTop: 6 }}>
              $1.28 <span style={{ fontSize: 20 }}>(-30.8% MISS)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 19. BAILOUT TREASURY TAP
// Government vault doors unlocking with digital money flood particles into banking tiers
// ============================================================================
export const BailoutTreasuryTap: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const doorOpen = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const openWidth = doorOpen * 320;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.ftNavy,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.goldAccent, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          FEDERAL EMERGENCY LIQUIDITY FACILITY // BTFP TAP
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          CENTRAL BANK TREASURY VAULT RELEASE
        </h1>
      </div>

      {/* Vault Left & Right Doors */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: '50%',
          transform: `translateX(calc(-100% - ${openWidth}px))`,
          width: 380,
          height: 480,
          backgroundColor: '#1C2636',
          border: '4px solid #475569',
          borderRadius: '8px 0 0 8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
        }}
      >
        <div style={{ width: 140, height: 140, borderRadius: '50%', border: '8px solid #64748B' }} />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 260,
          left: '50%',
          transform: `translateX(${openWidth}px)`,
          width: 380,
          height: 480,
          backgroundColor: '#1C2636',
          border: '4px solid #475569',
          borderRadius: '0 8px 8px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
        }}
      >
        <div style={{ width: 140, height: 140, borderRadius: '50%', border: '8px solid #64748B' }} />
      </div>

      {/* Revealed Center Golden Liquidity Stream */}
      {doorOpen > 0.2 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 320,
            transform: 'translateX(-50%)',
            textAlign: 'center',
            width: 440,
          }}
        >
          <div style={{ fontSize: 16, color: MOTION_PALETTES.goldAccent, fontWeight: 800 }}>
            EMERGENCY LIQUIDITY FLOOD
          </div>
          <div style={{ fontSize: 62, fontWeight: 900, color: MOTION_PALETTES.pureWhite, margin: '10px 0' }}>
            +$350.0B
          </div>
          <div style={{ fontSize: 14, color: MOTION_PALETTES.emeraldGlow }}>
            INJECTED INTO REGIONAL TIER-2 BANKS
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 20. TARIFF BORDER WALL GRAPH
// Import duty ladder with percentage steps and cross-border trade friction arrows
// ============================================================================
export const TariffBorderWallGraph: React.FC<MotionComponentProps> = ({
  frame = 0,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const ladderSpring = spring({ frame, fps, config: SPRING_PRESETS.slam });

  const steps = [
    { rate: '0%', label: 'Free Trade Baseline', h: 60, color: MOTION_PALETTES.emeraldGlow },
    { rate: '10%', label: 'Universal Tariff', h: 140, color: MOTION_PALETTES.tapeCyan },
    { rate: '25%', label: 'Strategic Tech Surcharge', h: 260, color: MOTION_PALETTES.goldAccent },
    { rate: '60%', label: 'Punitive Protectionist Wall', h: 420, color: MOTION_PALETTES.stampRed },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: MOTION_PALETTES.techSlate,
        fontFamily: '"Space Mono", monospace',
        color: MOTION_PALETTES.pureWhite,
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div style={{ position: 'absolute', top: 70, left: 180 }}>
        <div style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em' }}>
          GLOBAL COMMERCE RESTRICTION // CUSTOMS BARRIER
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '6px 0 0', fontFamily: '"Inter", sans-serif' }}>
          PROGRESSIVE IMPORT TARIFF LADDER
        </h1>
      </div>

      {/* Stepped Wall Blocks */}
      <div
        style={{
          position: 'absolute',
          bottom: 220,
          left: 280,
          right: 280,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        {steps.map((s, i) => (
          <div
            key={s.rate}
            style={{
              width: 280,
              height: s.h * ladderSpring,
              backgroundColor: s.color,
              borderRadius: '8px 8px 0 0',
              padding: 20,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ fontSize: 44, fontWeight: 900, color: MOTION_PALETTES.techSlate }}>{s.rate}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: MOTION_PALETTES.techSlate }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
