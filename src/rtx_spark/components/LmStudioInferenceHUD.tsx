import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface LmStudioInferenceHUDProps {
  durationInFrames?: number;
}

/**
 * LM Studio Real-Time Inference Telemetry HUD
 * Visualizes 70B model streaming speed (42.4 tok/s) and 110GB VRAM unified allocation.
 * Follows Anti-AI Motion Design Doctrine:
 * - Minimalist frosted dark backing (rgba(10, 15, 25, 0.88))
 * - Real software telemetry (LM Studio, DeepSeek R1 70B, zero swap)
 * - Mobile-first typography: large 54px stat number, 24px-28px metrics
 * - Docked at bottom: 180px, height: 160px, width: 1080px (clearing CC zone)
 */
export const LmStudioInferenceHUD: React.FC<LmStudioInferenceHUDProps> = ({
  durationInFrames = 130,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.8 },
  });

  // Exit dissolve
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const opacity = enterSpring * exitOpacity;

  // Real-time token counter calculation (springing up from 0 to 42.4)
  const tokenCount = interpolate(
    frame,
    [10, 40],
    [0, 42.4],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1080,
        opacity,
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: 'rgba(10, 15, 25, 0.90)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '20px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Header Telemetry Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#10B981', // Emerald green
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '0.10em',
                color: 'rgba(255, 255, 255, 0.9)',
                textTransform: 'uppercase',
              }}
            >
              LM STUDIO · LOCAL INFERENCE BENCHMARK
            </span>
          </div>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 15,
              fontWeight: 600,
              color: '#10B981',
              letterSpacing: '0.04em',
            }}
          >
            DEEPSEEK-R1-70B · 4-BIT QUANT
          </span>
        </div>

        {/* Telemetry Metrics Columns */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Main Stat: Token Stream Speed */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 15,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.55)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Generation Throughput
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 50,
                  fontWeight: 800,
                  color: '#10B981',
                  letterSpacing: '-0.02em',
                }}
              >
                {tokenCount.toFixed(1)}
              </span>
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                TOKENS / SEC
              </span>
            </div>
          </div>

          {/* VRAM Allocation Pill */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              padding: '10px 18px',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.5)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Unified VRAM Allocation
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 22,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              110 GB / 128 GB
            </span>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 13,
                fontWeight: 600,
                color: '#34D399',
              }}
            >
              Zero Host PCIe Swap
            </span>
          </div>

          {/* Speed comparison badge */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.5)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Hardware Comparison
            </span>
            <div
              style={{
                backgroundColor: 'rgba(59, 130, 246, 0.16)',
                border: '1px solid rgba(59, 130, 246, 0.35)',
                borderRadius: 8,
                padding: '6px 14px',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#60A5FA',
                }}
              >
                Faster than 2× RTX 3090 SLI
              </span>
            </div>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 13,
                color: 'rgba(255, 255, 255, 0.45)',
              }}
            >
              Running silently on 4.2 lb battery power
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
