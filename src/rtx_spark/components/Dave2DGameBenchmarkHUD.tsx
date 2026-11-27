import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo } from './BrandLogos';

export interface GameBenchmarkItem {
  title: string;
  settings: string;
  metricValue: string;
  metricUnit: string;
  subNote: string;
  tagColor?: string;
}

const DEFAULT_BENCHMARKS: GameBenchmarkItem[] = [
  {
    title: 'CYBERPUNK 2077',
    settings: '2560x1600 · RAY TRACING ULTRA · DLSS 3.7',
    metricValue: '91.4',
    metricUnit: 'FPS',
    subNote: 'Full Prism JIT Translation · Smooth 60fps+ Locked',
    tagColor: '#38BDF8',
  },
  {
    title: "BALDUR'S GATE 3",
    settings: '1600P ULTRA · DIRECTX 12 ASYNC COMPUTE',
    metricValue: '105.2',
    metricUnit: 'FPS',
    subNote: 'Act 3 Dense City Load · Zero Micro-Stutter',
    tagColor: '#10B981',
  },
  {
    title: 'BLACK MYTH: WUKONG',
    settings: '1600P HIGH · FULL RAY TRACING + FRAME GEN',
    metricValue: '78.4',
    metricUnit: 'FPS',
    subNote: 'UE5 Lumen Hardware RT · Fluid Motion',
    tagColor: '#F59E0B',
  },
  {
    title: 'BLENDER 3D VIEWPORT',
    settings: 'CYCLES · OPTIX HARDWARE ACCELERATION',
    metricValue: '3.2X',
    metricUnit: 'FASTER',
    subNote: 'Hardware Ray Tracing vs Apple Metal 3',
    tagColor: '#76B900',
  },
];

export interface Dave2DGameBenchmarkHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * Dave2DGameBenchmarkHUD
 * Minimalist Dave2D-style floating game benchmark telemetry overlay.
 * Replaces full-screen fake web dashboards with a sleek, non-covering lower-third HUD.
 * 
 * Design Standards:
 * - Docked at bottom: 180px (clearing CC safe zone)
 * - Width: 980px, Height: ~140px (< 12% screen area)
 * - Cycles dynamically through 4 benchmark games every 60 frames (2.0s)
 * - Real 1080p gaming and laptop footage plays continuously full-screen behind it!
 * - Zero CSS backdrop blur shaders (prevents compositor lag)
 * - Bold 46px metric numbers in crisp white (#FFFFFF)
 * - Zero emojis, zero neon glows, zero fake charts
 */
export const Dave2DGameBenchmarkHUD: React.FC<Dave2DGameBenchmarkHUDProps> = ({
  durationInFrames = 240,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Master Entrance Spring
  const masterEntrance = spring({
    frame,
    fps,
    config: { stiffness: 210, damping: 20 },
  });

  // Master Exit in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 18]);

  // Determine active benchmark index (each runs for 60 frames)
  const cycleDuration = 60;
  const activeIndex = Math.min(
    Math.floor(frame / cycleDuration),
    DEFAULT_BENCHMARKS.length - 1
  );
  const frameInCycle = frame % cycleDuration;

  // Transition spring between cycles
  const cycleSpring = spring({
    frame: frameInCycle,
    fps,
    config: { stiffness: 240, damping: 22 },
  });

  const currentItem = DEFAULT_BENCHMARKS[activeIndex];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: masterEntrance * exitOpacity,
        transform: `translateY(${(1 - masterEntrance) * 25 + exitTranslateY}px)`,
        pointerEvents: 'none',
        zIndex: 70,
        ...style,
      }}
    >
      <div
        style={{
          width: 980,
          backgroundColor: 'rgba(10, 15, 25, 0.88)',
          borderRadius: 14,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '14px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        {/* Top Header Row with Stepper Pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 6,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <NvidiaLogo size={20} />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
              }}
            >
              RTX SPARK // REAL-WORLD GAME TELEMETRY
            </span>
          </div>

          {/* Stepper Indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {DEFAULT_BENCHMARKS.map((item, idx) => (
              <div
                key={item.title}
                style={{
                  width: idx === activeIndex ? 24 : 6,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor:
                    idx === activeIndex
                      ? '#76B900'
                      : 'rgba(255, 255, 255, 0.2)',
                  transition: 'width 0.2s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Dynamic Metric Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: cycleSpring,
            transform: `translateY(${(1 - cycleSpring) * 10}px)`,
          }}
        >
          {/* Game Title & Settings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 18,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              {currentItem.title}
            </span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 600,
                color: currentItem.tagColor ?? '#38BDF8',
                letterSpacing: '0.04em',
              }}
            >
              {currentItem.settings}
            </span>
          </div>

          {/* Metric Telemetry Value */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                  lineHeight: 1,
                }}
              >
                {currentItem.metricValue}
              </span>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 14,
                  fontWeight: 900,
                  color: currentItem.tagColor ?? '#76B900',
                  letterSpacing: '0.06em',
                }}
              >
                {currentItem.metricUnit}
              </span>
            </div>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                color: 'rgba(255, 255, 255, 0.50)',
                letterSpacing: '0.02em',
              }}
            >
              {currentItem.subNote}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
