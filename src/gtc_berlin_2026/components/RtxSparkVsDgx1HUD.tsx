import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo } from './BrandLogos';
import { Roll, E, SPR } from '../../shared/motion';

export interface RtxSparkVsDgx1HUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * RtxSparkVsDgx1HUD (Updated: Modern Standard Laptop vs RTX Spark Mobile Supercomputer)
 * Compares Conventional Pro Laptop (45 TOPS NPU, Cloud-Dependent) vs RTX Spark (1,000 TFLOPS, 128GB Unified, Offline 70B AI).
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Numbers at 52px, titles at 30px, labels >= 18px-32px.
 * - Anti-Covering Law: Docked at bottom: 180px, height: 160px, preserves >75% of B-roll.
 * - Tight Lifespan Discipline: 135f (4.5s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Roll odometers, calibrated SPR.calm spring arrivals.
 */
export const RtxSparkVsDgx1HUD: React.FC<RtxSparkVsDgx1HUDProps> = ({
  durationInFrames = 135,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (critically damped)
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 1 },
  });

  // Graceful exit in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: E.exit,
  });

  const bannerOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exitProgress);
  const bannerY = interpolate(enterSpring, [0, 1], [40, 0]) + exitProgress * 30;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        right: 80,
        height: 160,
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderLeft: '6px solid #76B900',
        borderRadius: 12,
        padding: '16px 36px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: bannerOpacity,
        transform: `translateY(${bannerY}px)`,
        zIndex: 50,
        ...style,
      }}
    >
      {/* LEFT: Standard Pro Laptop */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 28,
                fontWeight: 900,
                color: '#E2E8F0',
                letterSpacing: '0.04em',
              }}
            >
              STANDARD PRO LAPTOP
            </span>
            <span
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                color: '#CBD5E1',
                fontSize: 15,
                fontFamily: 'Space Mono, monospace',
                fontWeight: 700,
                padding: '3px 10px',
                borderRadius: 4,
                letterSpacing: '0.06em',
              }}
            >
              NPU ARCHITECTURE
            </span>
          </div>

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 18,
              color: 'rgba(255, 255, 255, 0.75)',
              letterSpacing: '0.06em',
            }}
          >
            32GB LPDDR5 · CLOUD API TETHER · 3 TOK/S 70B
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginLeft: 'auto', paddingRight: 28 }}>
          <Roll
            from={0}
            to={45}
            start={6}
            dur={20}
            fontSize={52}
            fontWeight={900}
            color="#CBD5E1"
          />
          <span style={{ fontSize: 22, fontWeight: 800, color: 'rgba(255,255,255,0.7)' }}>TOPS</span>
        </div>
      </div>

      {/* CENTER: LEAP BADGE */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 28px',
          borderLeft: '1px solid rgba(255, 255, 255, 0.14)',
          borderRight: '1px solid rgba(255, 255, 255, 0.14)',
          height: '80%',
        }}
      >
        <div
          style={{
            backgroundColor: '#76B900',
            color: '#000000',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 26,
            fontWeight: 900,
            padding: '6px 18px',
            borderRadius: 6,
            letterSpacing: '0.04em',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
          }}
        >
          22X COMPUTE
        </div>
        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 14,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.75)',
            letterSpacing: '0.12em',
            marginTop: 4,
          }}
        >
          ZERO CLOUD API
        </span>
      </div>

      {/* RIGHT: RTX Spark Handheld */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, flex: 1, paddingLeft: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <Roll
            from={45}
            to={1000}
            start={10}
            dur={26}
            fontSize={52}
            fontWeight={900}
            color="#76B900"
          />
          <span style={{ fontSize: 22, fontWeight: 800, color: '#76B900' }}>TFLOPS</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginLeft: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <NvidiaLogo size={28} />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 28,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              NVIDIA RTX SPARK
            </span>
          </div>

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 18,
              color: '#76B900',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            128GB UNIFIED · 42 TOK/S DEEPSEEK R1 · AIR-GAPPED
          </span>
        </div>
      </div>
    </div>
  );
};
