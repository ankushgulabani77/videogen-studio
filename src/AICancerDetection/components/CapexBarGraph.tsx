// CapexBarGraph.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 4 — Complete Capex Bar Graph
// AI Cancer research funding escalation chart.
// 4 bars with staggered entry, camera-track-back on bar 4,
// number counters, outer glows, axis draw-on.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import {
  useCurrentFrame, useVideoConfig, spring, interpolate, Easing
} from 'remotion';
import { GDS } from '../GlobalDesignSystem';
import { NumberCounter } from '../effects/NumberCounter';

const BARS = [
  { year: '2018', label: 'AI in Cancer\nResearch Funding', value: 0.9,  suffix: 'B',  color: GDS.barColors.bar1 },
  { year: '2020', label: 'COVID-era boost\n+ DeepMind paper', value: 2.4,  suffix: 'B',  color: GDS.barColors.bar2 },
  { year: '2022', label: 'NIH AI Initiative\nlaunched',         value: 5.8,  suffix: 'B',  color: GDS.barColors.bar3 },
  { year: '2024', label: '412 hospitals\ndeployed globally',    value: 12.7, suffix: 'B',  color: GDS.barColors.bar4 },
];

const MAX_VAL = 14;
const CHART_H = 520;
const CHART_W = 1380;
const BAR_W = 200;
const GAP = 110;
const AXIS_COLOR = 'rgba(255,255,255,0.85)';

export const CapexBarGraph: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stagger = GDS.timing.barStaggerFrames;

  // Camera tracks back on bar 4 hit
  const bar4Start = stagger * 3 + 5;
  const cameraZ = interpolate(frame, [bar4Start, bar4Start + fps * 1.5], [1, 1.12], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const cameraY = interpolate(frame, [bar4Start, bar4Start + fps * 1.5], [0, -30], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Axis draw-on
  const yAxisProgress = spring({ frame: Math.max(0, frame - 0), fps, config: GDS.easing.standard, durationInFrames: 20 });
  const xAxisProgress = spring({ frame: Math.max(0, frame - 15), fps, config: GDS.easing.standard, durationInFrames: 20 });

  // Tick marks on Y axis
  const yTicks = [0, 25, 50, 75, 100];

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
      transform: `scale(${cameraZ}) translateY(${cameraY}px)`,
      transformOrigin: 'center bottom',
    }}>

      {/* Title */}
      <div style={{
        fontFamily: GDS.fonts.headline, fontSize: 36, fontWeight: 900,
        color: GDS.colors.white, textAlign: 'center',
        letterSpacing: GDS.letterSpacing.broadcast,
        textTransform: 'uppercase', marginBottom: 36,
        opacity: yAxisProgress,
        textShadow: GDS.glow.white,
      }}>
        Global AI Cancer Research Investment
      </div>

      <div style={{ position: 'relative', width: CHART_W, height: CHART_H + 80 }}>

        {/* ── GRID LINES ── */}
        {yTicks.map(tick => {
          const y = CHART_H - (tick / 100) * CHART_H;
          return (
            <div key={tick} style={{
              position: 'absolute', left: 60, right: 0,
              top: y, height: 1,
              background: GDS.colors.gridLine,
              opacity: yAxisProgress,
            }} />
          );
        })}

        {/* ── Y AXIS ── */}
        <div style={{
          position: 'absolute', left: 60, top: 0,
          width: 2, height: CHART_H * yAxisProgress,
          background: AXIS_COLOR,
        }} />

        {/* Y Labels */}
        {[0, 4, 8, 12].map(val => {
          const pct = val / MAX_VAL;
          return (
            <div key={val} style={{
              position: 'absolute', right: CHART_W - 48,
              top: CHART_H - pct * CHART_H - 10,
              fontFamily: GDS.fonts.mono, fontSize: 15, color: GDS.colors.grey,
              opacity: yAxisProgress, textAlign: 'right',
            }}>
              ${val}B
            </div>
          );
        })}

        {/* ── X AXIS ── */}
        <div style={{
          position: 'absolute', left: 60, top: CHART_H,
          height: 2, width: (CHART_W - 60) * xAxisProgress,
          background: AXIS_COLOR,
        }} />

        {/* ── BARS ── */}
        {BARS.map((bar, i) => {
          const barStart = i * stagger + 5;
          const barProgress = spring({
            frame: Math.max(0, frame - barStart),
            fps,
            config: GDS.easing.chartBurst, // burst upward, gentle settle
            durationInFrames: 45,
          });

          const isLast = i === BARS.length - 1;
          const barH = (bar.value / MAX_VAL) * CHART_H * barProgress;
          const barX = 80 + i * (BAR_W + GAP);
          const barY = CHART_H - barH;

          // Glow pulse on last bar
          const glowPulse = isLast
            ? 0.6 + Math.sin((frame - bar4Start) * 0.15) * 0.3
            : 0.6;

          return (
            <div key={bar.year} style={{ position: 'absolute', left: barX, top: 0, width: BAR_W }}>

              {/* Bar shadow */}
              <div style={{
                position: 'absolute',
                left: 6, top: barY + 6,
                width: BAR_W, height: barH,
                background: bar.color,
                opacity: 0.2,
                borderRadius: '4px 4px 0 0',
                filter: 'blur(8px)',
              }} />

              {/* Main bar */}
              <div style={{
                position: 'absolute',
                left: 0, top: barY,
                width: BAR_W, height: barH,
                background: `linear-gradient(180deg, ${bar.color}FF 0%, ${bar.color}CC 100%)`,
                borderRadius: '6px 6px 0 0',
                boxShadow: `0 0 25px ${bar.color}${Math.round(glowPulse * 255).toString(16).padStart(2, '0')},
                            0 0 50px ${bar.color}40`,
                border: `1px solid ${bar.color}80`,
              }} />

              {/* Value counter above bar */}
              <div style={{
                position: 'absolute',
                left: 0, width: BAR_W, textAlign: 'center',
                top: barY - 60,
                opacity: barProgress,
              }}>
                <NumberCounter
                  startValue={0}
                  endValue={bar.value}
                  durationFrames={45}
                  prefix="$"
                  suffix="B"
                  decimals={1}
                  fontSize={38}
                  color={bar.color}
                  easing="spring"
                />
              </div>

              {/* X label */}
              <div style={{
                position: 'absolute', top: CHART_H + 16, left: 0, width: BAR_W,
                textAlign: 'center', opacity: barProgress,
              }}>
                <div style={{
                  fontFamily: GDS.fonts.headline, fontSize: 28, fontWeight: 900,
                  color: bar.color, letterSpacing: GDS.letterSpacing.broadcast,
                }}>{bar.year}</div>
                <div style={{
                  fontFamily: GDS.fonts.body, fontSize: 13, color: GDS.colors.grey,
                  marginTop: 4, lineHeight: 1.4,
                  whiteSpace: 'pre-line',
                }}>{bar.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Final reveal callout */}
      {frame >= bar4Start + fps * 1.5 && (
        <div style={{
          marginTop: 48,
          background: `linear-gradient(135deg, ${GDS.colors.red}22, transparent)`,
          border: `2px solid ${GDS.colors.red}`,
          borderRadius: 12,
          padding: '16px 48px',
          display: 'flex', gap: 60, alignItems: 'center',
          boxShadow: GDS.glow.red,
          opacity: spring({ frame: Math.max(0, frame - bar4Start - fps * 1.5), fps, config: GDS.easing.standard }),
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: GDS.fonts.data, fontSize: 64, color: GDS.colors.red, lineHeight: 1,
              textShadow: GDS.glow.red }}>14×</div>
            <div style={{ fontFamily: GDS.fonts.body, fontSize: 14, color: GDS.colors.grey, marginTop: 4 }}>
              FUNDING GROWTH IN 6 YEARS
            </div>
          </div>
          <div style={{ width: 2, height: 60, background: GDS.colors.gridLine }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: GDS.fonts.data, fontSize: 64, color: GDS.colors.cyan, lineHeight: 1,
              textShadow: GDS.glow.cyan }}>$12.7B</div>
            <div style={{ fontFamily: GDS.fonts.body, fontSize: 14, color: GDS.colors.grey, marginTop: 4 }}>
              2024 GLOBAL INVESTMENT
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
