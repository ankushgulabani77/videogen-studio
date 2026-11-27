import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo, TsmcLogo } from './BrandLogos';
import { Roll, E, SPR } from '../../shared/motion';

export interface Nvlink6OpticalFabricHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * Nvlink6OpticalFabricHUD
 * 72 GPUs -> 1.44 Exaflops unified fabric, 3.2 Tb/s per lane, TSMC COUPE optics.
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Numbers at 44px-52px, labels >= 16px-24px.
 * - Anti-Covering Law: Docked at bottom: 180px, height: 160px, preserves >75% of B-roll.
 * - Tight Lifespan Discipline: 135f (4.5s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Roll odometers, calibrated SPR.calm spring arrivals.
 */
export const Nvlink6OpticalFabricHUD: React.FC<Nvlink6OpticalFabricHUDProps> = ({
  durationInFrames = 135,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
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
      {/* ZONE 1: 72 Rubin GPUs Unified */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <NvidiaLogo size={36} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <Roll
              from={1}
              to={72}
              start={6}
              dur={24}
              fontSize={52}
              fontWeight={900}
              color="#FFFFFF"
            />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 24,
                fontWeight: 800,
                color: '#76B900',
              }}
            >
              GPUS
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.75)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            MONOLITHIC FABRIC
          </span>
        </div>
      </div>

      <div style={{ width: 1, height: 60, backgroundColor: 'rgba(255, 255, 255, 0.14)' }} />

      {/* ZONE 2: TSMC COUPE Optics */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <TsmcLogo size={38} color="#FFFFFF" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              3.2
            </span>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 22,
                fontWeight: 800,
                color: '#38BDF8',
              }}
            >
              TB/S PER LANE
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.75)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            TSMC COUPE OPTICAL CO-PACKAGING
          </span>
        </div>
      </div>

      <div style={{ width: 1, height: 60, backgroundColor: 'rgba(255, 255, 255, 0.14)' }} />

      {/* ZONE 3: 1.44 Exaflops Rack Compute */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 52,
                fontWeight: 900,
                color: '#76B900',
              }}
            >
              1.44
            </span>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 24,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              EXAFLOPS
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              fontWeight: 700,
              color: '#76B900',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            260 TB/S BISECTIONAL B/W
          </span>
        </div>
      </div>
    </div>
  );
};
