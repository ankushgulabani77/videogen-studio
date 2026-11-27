import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo } from './BrandLogos';
import { Roll, E, SPR } from '../../shared/motion';

export interface DsxPodContainerCardProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * DsxPodContainerCard
 * 28.5 metric ton AI factory specs (28,500 kg, 7 liquid racks, 17 km fiber, 10.2 MW power).
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Numbers at 48px, titles at 28px, crisp typography.
 * - Anti-Covering Law: Docked at bottom: 180px, height: 160px, preserves >75% of B-roll.
 * - Tight Lifespan Discipline: 135f (4.5s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Roll odometers, calibrated SPR.calm spring arrivals.
 */
export const DsxPodContainerCard: React.FC<DsxPodContainerCardProps> = ({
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

  const cardOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exitProgress);
  const cardTranslateY = interpolate(enterSpring, [0, 1], [40, 0]) + exitProgress * 30;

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
        opacity: cardOpacity,
        transform: `translateY(${cardTranslateY}px)`,
        zIndex: 50,
        ...style,
      }}
    >
      {/* ZONE 1: Identification */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <NvidiaLogo size={36} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 28,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              DSX-POD MODULAR FACTORY
            </span>
            <span
              style={{
                backgroundColor: 'rgba(118, 185, 0, 0.16)',
                color: '#76B900',
                border: '1px solid rgba(118, 185, 0, 0.35)',
                fontSize: 16,
                fontFamily: 'Space Mono, monospace',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 4,
                letterSpacing: '0.06em',
              }}
            >
              FACTORY BUILT
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.75)',
              letterSpacing: '0.06em',
            }}
          >
            PLUG-AND-PLAY ISO CONTAINER
          </span>
        </div>
      </div>

      <div style={{ width: 1, height: 60, backgroundColor: 'rgba(255, 255, 255, 0.14)' }} />

      {/* ZONE 2: Mass */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <Roll
            from={0}
            to={28500}
            group=","
            start={6}
            dur={26}
            fontSize={48}
            fontWeight={900}
            color="#FFFFFF"
          />
          <span style={{ fontSize: 22, fontWeight: 800, color: '#76B900' }}>KG</span>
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
          28.5 METRIC TONS
        </span>
      </div>

      <div style={{ width: 1, height: 60, backgroundColor: 'rgba(255, 255, 255, 0.14)' }} />

      {/* ZONE 3: Compute Density */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <Roll
            from={1}
            to={7}
            start={10}
            dur={20}
            fontSize={48}
            fontWeight={900}
            color="#FFFFFF"
          />
          <span style={{ fontSize: 22, fontWeight: 800, color: '#76B900' }}>RACKS</span>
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
          LIQUID NVL72 ENCLOSURES
        </span>
      </div>

      <div style={{ width: 1, height: 60, backgroundColor: 'rgba(255, 255, 255, 0.14)' }} />

      {/* ZONE 4: Interconnect & Power */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <Roll
            from={0}
            to={17}
            start={14}
            dur={22}
            fontSize={36}
            fontWeight={900}
            color="#38BDF8"
          />
          <span style={{ fontSize: 20, fontWeight: 800, color: '#38BDF8' }}>KM OPTICAL FIBER</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 24, fontWeight: 900, color: '#FFFFFF' }}>10.2 MW</span>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#F59E0B' }}>RATED POWER</span>
        </div>
      </div>
    </div>
  );
};
