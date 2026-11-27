// src/DreamsUntold/components/data/index.tsx
// PACKAGE B — DATA VISUALIZATION ENGINE
// CounterAnimation, BarChart, TimelineBar, IndiaMapDots, ProcessDiagram, StatCard

import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { COLORS, FONTS, FONT_SIZES, ANIM } from '../../design';

// ─── 1. COUNTER ANIMATION ────────────────────────────────────────────────
interface CounterAnimationProps {
  from?: number;
  to: number;
  label?: string;
  sublabel?: string;
  startFrame?: number;
  duration?: number;
  color?: 'teal' | 'amber' | 'red' | 'white';
  prefix?: string;
  suffix?: string;
  formatNumber?: boolean;
}

export const CounterAnimation: React.FC<CounterAnimationProps> = ({
  from = 0,
  to,
  label,
  sublabel,
  startFrame = 0,
  duration = 60,
  color = 'teal',
  prefix = '',
  suffix = '',
  formatNumber = true,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const colorMap = {
    teal: COLORS.teal,
    amber: COLORS.amber,
    red: COLORS.red,
    white: COLORS.textPrimary,
  };
  const resolvedColor = colorMap[color];

  // Cubic ease-in-out for counter
  const easedProgress = interpolate(localFrame, [0, duration], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
    easing: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  });

  const currentValue = Math.round(from + (to - from) * easedProgress);
  const displayValue = formatNumber
    ? currentValue.toLocaleString('en-IN')
    : currentValue.toString();

  const containerOpacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const containerY = interpolate(localFrame, [0, 18], [30, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      opacity: containerOpacity,
      transform: `translateY(${containerY}px)`,
    }}>
      <div style={{
        fontFamily: FONTS.data,
        fontSize: FONT_SIZES.statHuge,
        fontWeight: 900,
        color: resolvedColor,
        lineHeight: 1,
        letterSpacing: '-3px',
      }}>
        {prefix}{displayValue}{suffix}
      </div>
      {label && (
        <div style={{
          fontFamily: FONTS.headline,
          fontSize: FONT_SIZES.body,
          fontWeight: 700,
          color: COLORS.textPrimary,
          marginTop: 16,
          textAlign: 'center',
          textTransform: 'uppercase' as const,
          letterSpacing: '2px',
        }}>
          {label}
        </div>
      )}
      {sublabel && (
        <div style={{
          fontFamily: FONTS.body,
          fontSize: FONT_SIZES.lowerThird,
          color: COLORS.textSecondary,
          marginTop: 8,
          textAlign: 'center',
        }}>
          {sublabel}
        </div>
      )}
    </div>
  );
};

// ─── 2. BAR CHART ────────────────────────────────────────────────────────
interface BarData {
  label: string;
  value: number;
  color: 'teal' | 'amber' | 'red' | 'grey';
}

interface BarChartProps {
  data: BarData[];
  startFrame?: number;
  title?: string;
  maxValue?: number;
  unit?: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  startFrame = 0,
  title,
  maxValue = 100,
  unit = '%',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  const colorMap = {
    teal: COLORS.teal,
    amber: COLORS.amber,
    red: COLORS.red,
    grey: COLORS.textSecondary,
  };

  const titleOpacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '60px 180px',
      background: COLORS.bgPrimary,
    }}>
      {title && (
        <p style={{
          fontFamily: FONTS.headline, fontSize: FONT_SIZES.body,
          fontWeight: 600, color: COLORS.textSecondary,
          textTransform: 'uppercase' as const, letterSpacing: '3px',
          marginBottom: 60, opacity: titleOpacity,
        }}>
          {title}
        </p>
      )}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 40 }}>
        {data.map((item, i) => {
          const barProgress = spring({
            frame: Math.max(0, localFrame - i * 15),
            fps,
            config: { damping: 22, stiffness: 100, mass: 1 },
            from: 0, to: 1,
          });
          const barWidth = `${(item.value / maxValue) * 100 * barProgress}%`;
          const barColor = colorMap[item.color];
          const labelOpacity = interpolate(localFrame, [i * 15, i * 15 + 15], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

          return (
            <div key={i} style={{ opacity: labelOpacity }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
                <span style={{ fontFamily: FONTS.body, fontSize: FONT_SIZES.body, fontWeight: 500, color: COLORS.textPrimary }}>{item.label}</span>
                <span style={{ fontFamily: FONTS.data, fontSize: FONT_SIZES.headline, fontWeight: 700, color: barColor }}>{item.value}{unit}</span>
              </div>
              <div style={{ width: '100%', height: 20, background: 'rgba(255,255,255,0.06)', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{
                  width: barWidth, height: '100%', background: barColor,
                  borderRadius: 10, boxShadow: `0 0 20px ${barColor}66`,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── 3. TIMELINE BAR ─────────────────────────────────────────────────────
interface TimelineStep {
  label: string;
  sublabel: string;
  status: 'failed' | 'done' | 'result' | 'pending';
}

interface TimelineBarProps {
  steps: TimelineStep[];
  activeStep?: number;
  startFrame?: number;
}

export const TimelineBar: React.FC<TimelineBarProps> = ({
  steps,
  activeStep = 0,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  const statusColor: Record<string, string> = {
    failed: COLORS.red,
    done: COLORS.teal,
    result: COLORS.amber,
    pending: '#333344',
  };

  const containerOpacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <div style={{
      position: 'absolute', bottom: 120, left: 0, right: 0,
      padding: '0 120px', opacity: containerOpacity,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
        {/* Connecting line */}
        <div style={{
          position: 'absolute', top: 20, left: '5%', right: '5%',
          height: 2, background: 'rgba(255,255,255,0.12)', zIndex: 0,
        }} />
        {steps.map((step, i) => {
          const dotProgress = spring({
            frame: Math.max(0, localFrame - i * 20),
            fps,
            config: { damping: 15, stiffness: 200, mass: 0.5 },
            from: 0, to: 1,
          });
          const stepColor = i <= activeStep ? statusColor[step.status] : '#333344';

          return (
            <div key={i} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              zIndex: 1, flex: 1,
              transform: `scale(${dotProgress})`,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: i <= activeStep ? stepColor : COLORS.bgSecondary,
                border: `3px solid ${stepColor}`,
                boxShadow: i <= activeStep ? `0 0 20px ${stepColor}88` : 'none',
                marginBottom: 16,
              }} />
              <p style={{ fontFamily: FONTS.headline, fontSize: FONT_SIZES.lowerThird, fontWeight: 700, color: i <= activeStep ? COLORS.textPrimary : '#444455', textAlign: 'center', margin: 0 }}>
                {step.label}
              </p>
              <p style={{ fontFamily: FONTS.body, fontSize: FONT_SIZES.source, color: stepColor, textAlign: 'center', margin: '6px 0 0' }}>
                {step.sublabel}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── 4. INDIA MAP DOTS ───────────────────────────────────────────────────
const INDIA_SVG_PATH = "M 350 80 L 420 60 L 500 80 L 560 120 L 580 180 L 600 240 L 580 300 L 540 360 L 500 420 L 460 480 L 420 520 L 380 500 L 340 460 L 300 420 L 280 360 L 260 300 L 280 240 L 300 180 L 330 130 Z";

const CITY_POSITIONS = [
  { x: 380, y: 155, type: 'city', size: 12 },  // Delhi
  { x: 450, y: 375, type: 'city', size: 12 },  // Mumbai
  { x: 500, y: 445, type: 'city', size: 10 },  // Bangalore
  { x: 520, y: 415, type: 'city', size: 10 },  // Chennai
  { x: 540, y: 195, type: 'city', size: 10 },  // Kolkata
  { x: 460, y: 195, type: 'city', size: 7 },   // Bhopal
  { x: 470, y: 145, type: 'city', size: 7 },   // Lucknow
  ...Array.from({ length: 40 }, (_, i) => ({
    x: 290 + (i % 8) * 38 + Math.sin(i) * 10,
    y: 140 + Math.floor(i / 8) * 52 + Math.cos(i) * 8,
    type: 'rural', size: 4,
  })),
];

interface IndiaMapDotsProps {
  startFrame?: number;
  highlightType?: 'city' | 'rural' | 'all';
  label?: string;
  sublabel?: string;
}

export const IndiaMapDots: React.FC<IndiaMapDotsProps> = ({
  startFrame = 0,
  highlightType = 'all',
  label,
  sublabel,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const mapOpacity = interpolate(localFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: COLORS.bgPrimary,
    }}>
      <div style={{ position: 'relative', opacity: mapOpacity }}>
        <svg viewBox="220 50 420 530" width={580} height={700} style={{ display: 'block' }}>
          <path d={INDIA_SVG_PATH} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
          {CITY_POSITIONS.map((dot, i) => {
            const dotDelay = i * 2;
            const dotOpacity = interpolate(localFrame, [dotDelay, dotDelay + 12], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
            const isHighlighted = highlightType === 'all' || dot.type === highlightType;
            const dotColor = dot.type === 'city' ? COLORS.teal : COLORS.amber;

            return (
              <g key={i} opacity={dotOpacity}>
                {isHighlighted && <circle cx={dot.x} cy={dot.y} r={dot.size + 5} fill={`${dotColor}22`} />}
                <circle cx={dot.x} cy={dot.y} r={dot.size} fill={isHighlighted ? dotColor : '#333344'} opacity={isHighlighted ? 1 : 0.4} />
              </g>
            );
          })}
        </svg>
        {label && (
          <div style={{ position: 'absolute', bottom: -80, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
            <p style={{ fontFamily: FONTS.headline, fontSize: FONT_SIZES.headline, fontWeight: 700, color: COLORS.textPrimary, margin: 0 }}>{label}</p>
            {sublabel && <p style={{ fontFamily: FONTS.body, fontSize: FONT_SIZES.lowerThird, color: COLORS.teal, margin: '8px 0 0' }}>{sublabel}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── 5. PROCESS DIAGRAM ──────────────────────────────────────────────────
interface ProcessStep {
  icon: string;
  label: string;
  sublabel: string;
}

interface ProcessDiagramProps {
  steps: ProcessStep[];
  startFrame?: number;
  staggerFrames?: number;
}

export const ProcessDiagram: React.FC<ProcessDiagramProps> = ({
  steps,
  startFrame = 0,
  staggerFrames = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '0 60px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, width: '100%' }}>
        {steps.map((step, i) => {
          const sProgress = spring({
            frame: Math.max(0, localFrame - i * staggerFrames),
            fps,
            config: { damping: 20, stiffness: 130, mass: 0.8 },
            from: 0, to: 1,
          });
          const isAI = step.label.toLowerCase().includes('ai') || step.label.toLowerCase().includes('model');
          const isLast = i === steps.length - 1;
          const accent = isAI ? COLORS.teal : isLast ? COLORS.amber : COLORS.textSecondary;

          return (
            <React.Fragment key={i}>
              <div style={{
                flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                opacity: sProgress, transform: `scale(${0.7 + 0.3 * sProgress})`,
              }}>
                <div style={{
                  width: 90, height: 90, borderRadius: '50%',
                  background: `${accent}18`,
                  border: `2px solid ${accent}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 36,
                  boxShadow: isAI ? `0 0 30px ${COLORS.teal}44` : isLast ? `0 0 30px ${COLORS.amber}44` : 'none',
                }}>
                  {step.icon}
                </div>
                <p style={{ fontFamily: FONTS.headline, fontSize: FONT_SIZES.lowerThird, fontWeight: 700, color: COLORS.textPrimary, textAlign: 'center', margin: 0 }}>{step.label}</p>
                <p style={{ fontFamily: FONTS.body, fontSize: FONT_SIZES.source, color: accent, textAlign: 'center', margin: 0 }}>{step.sublabel}</p>
              </div>
              {!isLast && (
                <div style={{
                  flexShrink: 0, padding: '0 8px', marginBottom: 36,
                  opacity: interpolate(Math.max(0, localFrame - i * staggerFrames - 10), [0, 10], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }),
                  display: 'flex', alignItems: 'center',
                }}>
                  <div style={{ width: 30, height: 2, background: COLORS.textSecondary }} />
                  <div style={{ width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: `10px solid ${COLORS.textSecondary}` }} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

// ─── 6. STAT CARD ────────────────────────────────────────────────────────
interface StatCardProps {
  stat: string;
  statColor?: 'teal' | 'amber' | 'red' | 'white';
  context?: string;
  source?: string;
  startFrame?: number;
  position?: 'center' | 'bottomLeft' | 'bottomRight';
}

export const StatCard: React.FC<StatCardProps> = ({
  stat,
  statColor = 'teal',
  context,
  source,
  startFrame = 0,
  position = 'center',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  const colorMap = { teal: COLORS.teal, amber: COLORS.amber, red: COLORS.red, white: COLORS.textPrimary };
  const resolvedColor = colorMap[statColor];

  const cardY = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 120, mass: 0.8 }, from: 50, to: 0 });
  const cardOpacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  const posStyles: Record<string, React.CSSProperties> = {
    center: { top: '50%', left: '50%', transform: `translate(-50%, calc(-50% + ${cardY}px))` },
    bottomLeft: { bottom: 120, left: 80, transform: `translateY(${cardY}px)` },
    bottomRight: { bottom: 120, right: 80, transform: `translateY(${cardY}px)` },
  };

  return (
    <div style={{
      position: 'absolute', ...posStyles[position],
      opacity: cardOpacity,
      background: COLORS.bgSecondary,
      border: `1px solid ${resolvedColor}44`,
      borderLeft: `4px solid ${resolvedColor}`,
      borderRadius: 12,
      padding: '32px 40px', maxWidth: 600,
    }}>
      <div style={{ fontFamily: FONTS.data, fontSize: FONT_SIZES.statLarge, fontWeight: 900, color: resolvedColor, lineHeight: 1, letterSpacing: '-2px', marginBottom: 12 }}>
        {stat}
      </div>
      {context && <p style={{ fontFamily: FONTS.headline, fontSize: FONT_SIZES.body, fontWeight: 500, color: COLORS.textPrimary, margin: 0, lineHeight: 1.4 }}>{context}</p>}
      {source && <p style={{ fontFamily: FONTS.data, fontSize: FONT_SIZES.source, color: COLORS.textSecondary, marginTop: 12, marginBottom: 0 }}>Source: {source}</p>}
    </div>
  );
};
