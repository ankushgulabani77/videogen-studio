import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MediaTekLogo, NvidiaLogo } from './BrandLogos';

export interface SiliconDieArchitectureHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * SiliconDieArchitectureHUD
 * Broadcast-Grade Lower-Third Architectural Telemetry for NVIDIA RTX Spark (N1X).
 * Modeled after Apple Keynote / TSMC Packaging Engineering Blueprints.
 * 
 * Strict Anti-Covering & Anti-AI Standards:
 * - Docked at bottom: 180px (clearing CC zone), height: 144px, width: 1180px
 * - Leaves 80%+ of the documentary silicon B-roll completely open and visible
 * - ZERO neon glow borders or fluorescent drop shadows
 * - ZERO procedural dot grids or fake laser dashes
 * - Large, crisp mobile-first numbers (38px-42px) with tabular-nums
 * - Staggered entrance spring physics + smooth exit dissolve
 */
export const SiliconDieArchitectureHUD: React.FC<SiliconDieArchitectureHUDProps> = ({
  durationInFrames = 90,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Master entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  // Graceful exit dissolve in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const opacity = enterSpring * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]) + exitProgress * 15;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1180,
        opacity,
        zIndex: 50,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(8, 14, 26, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '16px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Top Header Telemetry Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
            paddingBottom: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <NvidiaLogo size={28} />
            <div style={{ width: 1, height: 18, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
            <MediaTekLogo height={18} />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 800,
                color: '#E2E8F0',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              N1X Blackwell Co-Design Silicon
            </span>
          </div>

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 12,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.55)',
              letterSpacing: '0.12em',
            }}
          >
            TSMC N3P · 256-BIT UNIFIED BUS
          </span>
        </div>

        {/* 3 Core Architecture Metrics */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1.2fr 1.4fr',
            gap: 20,
            alignItems: 'center',
          }}
        >
          {/* Spec 1: CPU */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.5)',
                letterSpacing: '0.08em',
              }}
            >
              HYBRID ARM CPU
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1,
                }}
              >
                10-CORE
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#76B900' }}>4.1 GHz</span>
            </div>
            <span style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>
              2x Cortex-X925 + 8x A725
            </span>
          </div>

          {/* Spec 2: Blackwell GPU / NPU */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              borderLeft: '1px solid rgba(255, 255, 255, 0.10)',
              paddingLeft: 20,
            }}
          >
            <span
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.5)',
                letterSpacing: '0.08em',
              }}
            >
              BLACKWELL AI ENGINE
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#76B900',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1,
                }}
              >
                2,000+
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>TFLOPS</span>
            </div>
            <span style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>
              FP4 Tensor Cores · 5th Gen
            </span>
          </div>

          {/* Spec 3: Unified Memory */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              borderLeft: '1px solid rgba(255, 255, 255, 0.10)',
              paddingLeft: 20,
            }}
          >
            <span
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.5)',
                letterSpacing: '0.08em',
              }}
            >
              UNIFIED MEMORY POOL
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#38BDF8',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1,
                }}
              >
                128 GB
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>LPDDR5X</span>
            </div>
            <span style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>
              Zero-Copy VRAM · 256 GB/s
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
