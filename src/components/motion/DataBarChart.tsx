import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface DataBarItem {
  label: string;
  value: number;
  color?: string;
}

interface DataBarChartProps {
  data: DataBarItem[];
  maxValue: number;
  startFrame: number;
  title?: string;
  formatValue?: (val: number) => string;
}

const DEFAULT_BAR_COLOR = '#4f948f';
const BAR_STAGGER = 12;

export const DataBarChart: React.FC<DataBarChartProps> = ({
  data,
  maxValue,
  startFrame,
  title,
  formatValue = (v) => v.toLocaleString(),
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Title wipe-in ─────────────────────────────────────────────────────
  const titleWipe = interpolate(
    frame,
    [startFrame, startFrame + 14],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── Grid background animation ─────────────────────────────────────────
  const gridOpacity = interpolate(
    frame,
    [startFrame, startFrame + 20],
    [0, 0.06],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 110px',
        pointerEvents: 'none',
      }}
    >
      {/* ── HUD Grid Background ── */}
      <div
        style={{
          position: 'absolute',
          inset: '80px 100px',
          opacity: gridOpacity,
          pointerEvents: 'none',
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* ── Semi-transparent backdrop panel ── */}
      <div
        style={{
          position: 'absolute',
          inset: '60px 80px',
          background: 'linear-gradient(135deg, rgba(5,5,10,0.7) 0%, rgba(5,5,10,0.4) 100%)',
          border: '1px solid rgba(255,255,255,0.04)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Title ── */}
      {title && (
        <div
          style={{
            fontFamily: '"IBM Plex Mono", "Courier New", monospace',
            fontSize: 38,
            fontWeight: 700,
            color: '#c2d2e8',
            textTransform: 'uppercase',
            letterSpacing: '6px',
            marginBottom: 60,
            clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
            position: 'relative',
            zIndex: 2,
            textShadow: '0 4px 16px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.7)',
          }}
        >
          {title}
        </div>
      )}

      {/* ── Bars ── */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 48,
          width: '100%',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {data.map((item, i) => {
          const barDelay = BAR_STAGGER * i;
          const barDriverFrame = Math.max(0, frame - startFrame - barDelay);

          const barSpring = spring({
            frame: barDriverFrame,
            fps,
            config: { damping: 18, stiffness: 280, mass: 0.5 },
          });

          const barWidthPercent = interpolate(
            barSpring,
            [0, 1],
            [0, (item.value / maxValue) * 100],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          const currentValue = interpolate(
            barSpring,
            [0, 1],
            [0, item.value],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          const rowOpacity = interpolate(barSpring, [0, 0.08], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const barColor = item.color ?? DEFAULT_BAR_COLOR;

          const val = Number(currentValue);
          const displayValue = formatValue(
            Number.isInteger(item.value)
              ? Math.round(val)
              : parseFloat(val.toFixed(1))
          );

          // ── Row slide-in from left ──
          const rowSlide = interpolate(barSpring, [0, 1], [-30, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={`bar-${i}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                opacity: rowOpacity,
                transform: `translateX(${rowSlide}px)`,
              }}
            >
              {/* ── Label & Value row ── */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontFamily: '"IBM Plex Mono", "Courier New", monospace',
                    fontSize: 38,
                    fontWeight: 700,
                    color: '#c2d2e8',
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    textShadow: '0 4px 16px rgba(0,0,0,0.9)',
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
                    fontSize: 96,
                    fontWeight: 900,
                    color: barColor,
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                    textShadow: `0 8px 30px rgba(0,0,0,0.95), 0 0 40px ${barColor}80`,
                  }}
                >
                  {displayValue}
                </span>
              </div>

              {/* ── Bar track ── */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 12,
                  backgroundColor: 'rgba(255,255,255,0.05)',
                }}
              >
                {/* Filled bar */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: `${barWidthPercent}%`,
                    background: `linear-gradient(90deg, ${barColor}90, ${barColor})`,
                    boxShadow: `0 0 20px ${barColor}40`,
                  }}
                />

                {/* Leading edge blade */}
                {barWidthPercent > 0.5 && barSpring < 0.95 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-4px',
                      bottom: '-4px',
                      left: `${barWidthPercent}%`,
                      width: 3,
                      backgroundColor: '#ffffff',
                      boxShadow: `0 0 16px ${barColor}, 0 0 32px ${barColor}80`,
                      transform: 'translateX(-50%)',
                    }}
                  />
                )}

                {/* Percentage ticks (HUD feel) */}
                {[25, 50, 75].map((tick) => (
                  <div
                    key={tick}
                    style={{
                      position: 'absolute',
                      left: `${tick}%`,
                      top: 0,
                      bottom: 0,
                      width: 1,
                      backgroundColor: 'rgba(255,255,255,0.06)',
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
