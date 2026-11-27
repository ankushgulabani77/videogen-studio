import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface TachometerContender {
  name: string;
  provider: string;
  engine: string;
  throughput: number; // tokens/second
  ttftMs: number;
  full1kSec: number;
  accentColor: string;
  isRedlineWinner?: boolean;
}

export interface SpeedAndThroughputTachometerProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  categoryBadge?: string;
  maxThroughput?: number;
  modelA?: TachometerContender;
  modelB?: TachometerContender;
}

// Helper for circular arc math
function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(' ');
}

export const SpeedAndThroughputTachometer: React.FC<SpeedAndThroughputTachometerProps> = ({
  theme = THEMES.bloombergNavy,
  title = 'GENERATION SPEED & THROUGHPUT TACHOMETER',
  subtitle = 'RAW INFERENCE TOKENS/SEC & SUB-SECOND TIME-TO-FIRST-TOKEN AUDIT',
  categoryBadge = 'SILICON INFERENCE BENCHMARK · 2026',
  maxThroughput = 800,
  modelA = {
    name: 'Standard Cloud GPU Cluster',
    provider: 'STANDARD H100 INFERENCE',
    engine: '4-bit Quantized Transformers',
    throughput: 35.4,
    ttftMs: 820,
    full1kSec: 28.2,
    accentColor: '#94A3B8',
    isRedlineWinner: false,
  },
  modelB = {
    name: 'Wafer-Scale Cerebras / LPU',
    provider: 'SRAM WAFER-SCALE SILICON',
    engine: 'Zero Off-Chip Memory Latency',
    throughput: 669.0,
    ttftMs: 12,
    full1kSec: 1.49,
    accentColor: '#10B981', // Emerald High Performance
    isRedlineWinner: true,
  },
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Master entrance spring
  const masterSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  // Camera continuous slow zoom drift
  const cameraZoom = 1 + frame * 0.00028;
  const cameraDriftX = Math.sin(frame * 0.015) * 3;
  const cameraDriftY = Math.cos(frame * 0.015) * 3;

  const headerOpacity = interpolate(masterSpring, [0, 0.7], [0, 1], { extrapolateRight: 'clamp' });
  const headerSlide = interpolate(masterSpring, [0, 1], [-25, 0], { extrapolateRight: 'clamp' });

  // Needle launch spring for Model A
  const springA = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 70 },
  });
  const progressA = interpolate(springA, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Needle launch spring for Model B (aggressive rev-up with overshoot)
  const springB = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12, stiffness: 95 },
  });
  const progressB = interpolate(springB, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Subtle realistic high-RPM vibration jitter for the 669 tok/s engine
  const needleJitterB = progressB > 0.8 ? Math.sin(frame * 0.8) * 1.8 : 0;
  const needleJitterA = progressA > 0.8 ? Math.sin(frame * 0.4) * 0.4 : 0;

  // Live fluctuating digital telemetry readouts
  const liveSpeedA = (modelA.throughput * progressA + (progressA > 0.8 ? Math.sin(frame * 0.3) * 0.3 : 0)).toFixed(1);
  const liveSpeedB = (modelB.throughput * progressB + (progressB > 0.8 ? Math.sin(frame * 0.7) * 0.8 : 0)).toFixed(1);

  // Tachometer geometry
  const dialRadius = 150;
  const dialCenter = 190;
  const startDeg = -110;
  const endDeg = 110;
  const totalSweepDeg = endDeg - startDeg;

  // Angle calculations
  const angleA = startDeg + (modelA.throughput / maxThroughput) * totalSweepDeg * progressA + needleJitterA;
  const angleB = startDeg + (modelB.throughput / maxThroughput) * totalSweepDeg * progressB + needleJitterB;

  // Render Tachometer Gauge Component
  const renderGauge = (
    model: TachometerContender,
    currentAngle: number,
    displaySpeed: string,
    isWinner: boolean
  ) => {
    // Generate tick marks
    const ticks = [0, 100, 200, 300, 400, 500, 600, 700, 800];

    return (
      <div
        style={{
          flex: 1,
          backgroundColor: isWinner ? 'rgba(16, 185, 129, 0.05)' : theme.cardBg,
          border: isWinner ? '2px solid rgba(16, 185, 129, 0.45)' : theme.cardBorder,
          borderRadius: 24,
          boxShadow: isWinner ? '0 24px 70px rgba(16, 185, 129, 0.18)' : theme.cardShadow,
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Top Header of Gauge */}
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: model.accentColor,
                fontFamily: theme.fontMono,
              }}
            >
              {model.provider}
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginTop: 2 }}>
              {model.name}
            </div>
            <div style={{ fontSize: 16, fontWeight: 500, color: theme.textMuted, fontFamily: theme.fontMono }}>
              {model.engine}
            </div>
          </div>

          {isWinner && (
            <div
              style={{
                padding: '8px 18px',
                borderRadius: 8,
                backgroundColor: '#10B981',
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: '0.08em',
                fontFamily: theme.fontMono,
                boxShadow: '0 4px 20px rgba(16, 185, 129, 0.40)',
              }}
            >
              19X SPEEDUP
            </div>
          )}
        </div>

        {/* Circular SVG Speedometer Dial */}
        <div style={{ position: 'relative', width: 380, height: 260, display: 'flex', justifyContent: 'center' }}>
          <svg width={380} height={260} viewBox="0 0 380 260">
            {/* Background Track Arc */}
            <path
              d={describeArc(dialCenter, dialCenter, dialRadius, startDeg, endDeg)}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth={18}
              strokeLinecap="round"
            />

            {/* Redline Warning Zone (600 to 800) */}
            <path
              d={describeArc(dialCenter, dialCenter, dialRadius, startDeg + (600 / maxThroughput) * totalSweepDeg, endDeg)}
              fill="none"
              stroke="rgba(239, 68, 68, 0.50)"
              strokeWidth={18}
              strokeLinecap="round"
            />

            {/* Active Colored Arc Fill */}
            <path
              d={describeArc(dialCenter, dialCenter, dialRadius, startDeg, Math.max(startDeg + 1, currentAngle))}
              fill="none"
              stroke={model.accentColor}
              strokeWidth={18}
              strokeLinecap="round"
              style={{
                filter: isWinner ? `drop-shadow(0 0 8px ${model.accentColor})` : 'none',
              }}
            />

            {/* Tick Marks & Numeric Labels */}
            {ticks.map((t) => {
              const tickAngle = startDeg + (t / maxThroughput) * totalSweepDeg;
              const inner = polarToCartesian(dialCenter, dialCenter, dialRadius - 20, tickAngle);
              const outer = polarToCartesian(dialCenter, dialCenter, dialRadius - 8, tickAngle);
              const labelPos = polarToCartesian(dialCenter, dialCenter, dialRadius - 38, tickAngle);
              const isRedline = t >= 600;

              return (
                <g key={`tick-${t}`}>
                  <line
                    x1={inner.x}
                    y1={inner.y}
                    x2={outer.x}
                    y2={outer.y}
                    stroke={isRedline ? '#EF4444' : 'rgba(255, 255, 255, 0.35)'}
                    strokeWidth={t % 200 === 0 ? 3 : 1.5}
                  />
                  {t % 200 === 0 && (
                    <text
                      x={labelPos.x}
                      y={labelPos.y + 4}
                      fill={isRedline ? '#EF4444' : 'rgba(255, 255, 255, 0.60)'}
                      fontSize={13}
                      fontWeight={700}
                      fontFamily={theme.fontMono}
                      textAnchor="middle"
                    >
                      {t}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Animated Needle */}
            <g transform={`rotate(${currentAngle}, ${dialCenter}, ${dialCenter})`}>
              {/* Needle Body */}
              <polygon
                points={`${dialCenter - 4},${dialCenter} ${dialCenter + 4},${dialCenter} ${dialCenter},${dialCenter - dialRadius + 15}`}
                fill={isWinner ? '#FFFFFF' : model.accentColor}
                filter={isWinner ? 'drop-shadow(0 0 6px #FFFFFF)' : 'none'}
              />
              {/* Needle Tip Accent */}
              <circle
                cx={dialCenter}
                cy={dialCenter - dialRadius + 15}
                r={4}
                fill="#EF4444"
              />
              {/* Center Pivot Pin */}
              <circle cx={dialCenter} cy={dialCenter} r={14} fill="#1E293B" stroke="rgba(255, 255, 255, 0.40)" strokeWidth={3} />
              <circle cx={dialCenter} cy={dialCenter} r={5} fill={model.accentColor} />
            </g>
          </svg>
        </div>

        {/* Big Digital Readout Inside Gauge */}
        <div style={{ textAlign: 'center', marginTop: -30 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
            <span
              style={{
                fontSize: 64,
                fontWeight: 900,
                fontFamily: theme.fontMono,
                color: isWinner ? '#FFFFFF' : theme.textPrimary,
                letterSpacing: '-0.03em',
              }}
            >
              {displaySpeed}
            </span>
            <span
              style={{
                fontSize: 24,
                fontWeight: 800,
                fontFamily: theme.fontMono,
                color: model.accentColor,
              }}
            >
              TOK/S
            </span>
          </div>

          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.10em',
              color: theme.textMuted,
              fontFamily: theme.fontMono,
              marginTop: 2,
            }}
          >
            ACTIVE GENERATION THROUGHPUT
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        backgroundColor: theme.bg,
        backgroundImage: theme.bgGradient,
        fontFamily: theme.fontSans,
        color: theme.textPrimary,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraZoom}) translate(${cameraDriftX}px, ${cameraDriftY}px)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          padding: '36px 60px',
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 24,
            opacity: headerOpacity,
            transform: `translateY(${headerSlide}px)`,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 18px',
                borderRadius: 999,
                backgroundColor: theme.pillBg,
                border: theme.pillBorder,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: theme.accent,
                marginBottom: 8,
                fontFamily: theme.fontMono,
              }}
            >
              {categoryBadge}
            </div>

            <h1
              style={{
                fontSize: 48,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                margin: '0 0 4px 0',
                textTransform: 'uppercase',
                background: `linear-gradient(180deg, ${theme.textPrimary} 0%, ${theme.textSecondary} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {title}
            </h1>

            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: theme.textMuted,
                letterSpacing: '0.04em',
                fontFamily: theme.fontMono,
              }}
            >
              {subtitle}
            </div>
          </div>

          <div
            style={{
              padding: '10px 24px',
              borderRadius: 14,
              backgroundColor: theme.cardBg,
              border: theme.cardBorder,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              boxShadow: theme.cardShadow,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
              STREAMING RATIO
            </span>
            <span style={{ fontSize: 32, fontWeight: 900, color: '#10B981', fontFamily: theme.fontMono }}>
              18.9X ADVANTAGE
            </span>
          </div>
        </div>

        {/* MAIN DUAL TACHOMETERS */}
        <div style={{ flex: 1, display: 'flex', gap: 32 }}>
          {renderGauge(modelA, angleA, liveSpeedA, false)}
          {renderGauge(modelB, angleB, liveSpeedB, true)}
        </div>

        {/* SUB-SECOND TELEMETRY HUD FOOTER */}
        <div
          style={{
            marginTop: 22,
            padding: '20px 36px',
            borderRadius: 18,
            backgroundColor: 'rgba(10, 16, 26, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 16px 50px rgba(0, 0, 0, 0.80)',
          }}
        >
          {/* Telemetry 1: Time to first token */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.40)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                color: '#10B981',
                fontWeight: 900,
                fontFamily: theme.fontMono,
              }}
            >
              TTFT
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                TIME-TO-FIRST-TOKEN (LATENCY)
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF', fontFamily: theme.fontMono }}>
                <span style={{ color: '#EF4444' }}>{modelA.ttftMs}ms</span>
                <span style={{ margin: '0 10px', color: theme.textMuted }}>vs</span>
                <span style={{ color: '#10B981' }}>{modelB.ttftMs}ms</span>
                <span style={{ fontSize: 16, color: '#10B981', marginLeft: 8 }}>(68x FASTER)</span>
              </div>
            </div>
          </div>

          {/* Telemetry 2: Full 1,000 Token Response */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: 'rgba(56, 189, 248, 0.15)',
                border: '1px solid rgba(56, 189, 248, 0.40)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                color: '#38BDF8',
                fontWeight: 900,
                fontFamily: theme.fontMono,
              }}
            >
              1K
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                FULL 1,000 TOKEN STREAM TIME
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF', fontFamily: theme.fontMono }}>
                <span style={{ color: '#EF4444' }}>{modelA.full1kSec}s</span>
                <span style={{ margin: '0 10px', color: theme.textMuted }}>vs</span>
                <span style={{ color: '#10B981' }}>{modelB.full1kSec}s</span>
                <span style={{ fontSize: 16, color: '#10B981', marginLeft: 8 }}>(INSTANT STREAM)</span>
              </div>
            </div>
          </div>

          {/* Telemetry 3: Human Experience Verdict */}
          <div
            style={{
              padding: '10px 22px',
              borderRadius: 12,
              backgroundColor: 'rgba(16, 185, 129, 0.20)',
              border: '1px solid rgba(16, 185, 129, 0.50)',
              textAlign: 'right',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, color: '#10B981', fontFamily: theme.fontMono }}>
              PERCEPTION THRESHOLD
            </div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#FFFFFF', fontFamily: theme.fontMono }}>
              ZERO WAITING TIME
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
