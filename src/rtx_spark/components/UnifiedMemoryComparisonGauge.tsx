import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo } from './BrandLogos';

export interface UnifiedMemoryComparisonGaugeProps {
  durationInFrames?: number;
  modelTarget?: string;
  requiredVramGb?: number;
  style?: React.CSSProperties;
}

/**
 * UnifiedMemoryComparisonGauge
 * Sleek Lower-Third Editorial Comparison for 70B AI Workload:
 * 'STANDARD 8GB DISCRETE LAPTOP (OOM CRASH)' vs 'RTX SPARK 128GB UNIFIED SOC (ACTIVE STREAMING)'
 * 
 * Strict Anti-Covering & Anti-AI Standards:
 * - Docked at bottom: 180px, height: ~150px, leaving top 85%+ of screen unblocked
 * - Compact width: 1120px (< 15% screen area)
 * - ZERO massive center cards blocking the video
 * - ZERO neon glow borders or fluorescent drop shadows
 * - ZERO CSS backdrop blur shaders
 * - Clean, confident typography with high mobile contrast
 * - Restrained editorial progress bars
 * - Lifespan: ~140 frames with natural Remotion spring physics
 */
export const UnifiedMemoryComparisonGauge: React.FC<UnifiedMemoryComparisonGaugeProps> = ({
  durationInFrames = 140,
  modelTarget = 'DEEPSEEK-R1-70B Q4',
  requiredVramGb = 39.4,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Master Entrance Spring (Scale 0.96 -> 1.0, Opacity 0 -> 1)
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180 },
  });

  // 2. Graceful Exit in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const masterOpacity = enterSpring * (1 - exitProgress);
  const masterScale = interpolate(enterSpring, [0, 1], [0.97, 1.0]);
  const masterTranslateY = interpolate(exitProgress, [0, 1], [0, 18]);

  // Allocation animation curves
  // Left gauge fills 0 to 8GB rapidly by frame 26, then encounters OOM
  const leftAllocatedGb = interpolate(frame, [6, 26], [0, 8.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const isLeftCrashed = frame >= 28;

  // Right gauge fills smoothly from 0 to 39.4GB over frames 6 to 38
  const rightAllocatedGb = interpolate(frame, [6, 38], [0, requiredVramGb], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Streaming tokens/s counter springs in after allocation completes (frame 40+)
  const isStreamingActive = frame >= 40;
  const tokenSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 18, stiffness: 200 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: masterOpacity,
        transform: `scale(${masterScale}) translateY(${masterTranslateY}px)`,
        pointerEvents: 'none',
        zIndex: 70,
        ...style,
      }}
    >
      {/* Sleek Lower-Third Comparison Bar: Top 85% of Video Remains Visible */}
      <div
        style={{
          width: 1120,
          backgroundColor: 'rgba(10, 15, 25, 0.88)',
          borderRadius: 14,
          padding: '14px 26px',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* Header: Clean Benchmark Metric */}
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
                fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: '0.08em',
                color: '#FFFFFF',
              }}
            >
              LOCAL 70B AI WORKLOAD BENCHMARK · {modelTarget}
            </span>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 4,
              padding: '2px 10px',
            }}
          >
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                fontWeight: 700,
                color: '#38BDF8',
              }}
            >
              TARGET WEIGHT: {requiredVramGb} GB VRAM
            </span>
          </div>
        </div>

        {/* Comparison Gauges Split: Left (8GB discrete laptop) vs Right (RTX Spark 128GB) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* LEFT: Standard 8GB Discrete Laptop */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 13,
                  fontWeight: 800,
                  color: isLeftCrashed ? '#F87171' : 'rgba(255, 255, 255, 0.75)',
                  letterSpacing: '0.02em',
                }}
              >
                STANDARD 8GB DISCRETE VRAM
              </span>

              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  fontWeight: 800,
                  color: isLeftCrashed ? '#F87171' : 'rgba(255, 255, 255, 0.6)',
                }}
              >
                {isLeftCrashed ? 'OUT OF MEMORY (OOM)' : `${leftAllocatedGb.toFixed(1)} / 8.0 GB`}
              </span>
            </div>

            {/* Progress Track */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 10,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderRadius: 5,
                overflow: 'hidden',
                border: isLeftCrashed
                  ? '1px solid rgba(239, 68, 68, 0.6)'
                  : '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div
                style={{
                  width: `${(leftAllocatedGb / 8.0) * 100}%`,
                  height: '100%',
                  backgroundColor: isLeftCrashed ? '#EF4444' : '#64748B',
                }}
              />
            </div>

            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                color: isLeftCrashed ? '#FCA5A5' : 'rgba(255, 255, 255, 0.45)',
              }}
            >
              {isLeftCrashed
                ? 'CUDA allocation failed: required 39.4GB, found 8.0GB'
                : 'Weights loading into discrete GDDR6...'}
            </span>
          </div>

          {/* RIGHT: RTX Spark 128GB Unified Architecture */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 13,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    letterSpacing: '0.02em',
                  }}
                >
                  RTX SPARK 128GB UNIFIED SOC
                </span>
                <span
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.16)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    color: '#34D399',
                    fontFamily: 'monospace',
                    fontSize: 10,
                    fontWeight: 800,
                    padding: '1px 5px',
                    borderRadius: 3,
                  }}
                >
                  ACTIVE
                </span>
              </div>

              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#10B981',
                }}
              >
                {rightAllocatedGb.toFixed(1)} / 128.0 GB (30.8% POOL)
              </span>
            </div>

            {/* Progress Track */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 10,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderRadius: 5,
                overflow: 'hidden',
                border: '1px solid rgba(16, 185, 129, 0.3)',
              }}
            >
              <div
                style={{
                  width: `${(rightAllocatedGb / 128.0) * 100}%`,
                  height: '100%',
                  backgroundColor: '#10B981',
                }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11,
                  color: 'rgba(255, 255, 255, 0.50)',
                }}
              >
                Zero CPU swap · 824 GB/s Interposer Bandwidth
              </span>

              {isStreamingActive && (
                <div
                  style={{
                    opacity: tokenSpring,
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 4,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      fontSize: 16,
                      fontWeight: 900,
                      color: '#76B900',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    38.4
                  </span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 10,
                      fontWeight: 800,
                      color: '#A3E635',
                    }}
                  >
                    TOK/S STREAMING
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
