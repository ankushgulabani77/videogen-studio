import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo } from './BrandLogos';
import { Roll, E, SPR } from '../../shared/motion';

export interface AssemblyTimeDuelHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * AssemblyTimeDuelHUD
 * Blackwell (2 hr manual cabling) vs Vera Rubin (<5 min blind-mate) Duel.
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte drop shadow.
 * - Anti-Covering Law: Slim lower-third banner docked at bottom: 180px, height: 160px.
 * - Mobile-First Readability: Numbers at 52px, badges at 28px, crisp high contrast.
 * - Tight Lifespan Discipline: 130f (4.33s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Roll odometers, calibrated SPR.calm spring arrivals.
 */
export const AssemblyTimeDuelHUD: React.FC<AssemblyTimeDuelHUDProps> = ({
  durationInFrames = 130,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130, mass: 1 },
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
      {/* LEFT: Blackwell NVL72 Manual Bottleneck */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 30,
                fontWeight: 900,
                color: '#E2E8F0',
                letterSpacing: '0.04em',
              }}
            >
              BLACKWELL NVL72
            </span>
            <span
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.18)',
                color: '#F87171',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                fontSize: 16,
                fontFamily: 'Space Mono, monospace',
                fontWeight: 700,
                padding: '3px 10px',
                borderRadius: 4,
                letterSpacing: '0.06em',
              }}
            >
              MANUAL CABLING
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
            2 MILES COPPER · 5,184 HAND CONNECTIONS
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginLeft: 'auto', paddingRight: 32 }}>
          <Roll
            from={0}
            to={120}
            start={8}
            dur={26}
            fontSize={52}
            fontWeight={900}
            color="#F87171"
          />
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 22,
              fontWeight: 800,
              color: '#F87171',
            }}
          >
            MINUTES
          </span>
        </div>
      </div>

      {/* CENTER: VS SPEEDUP MULTIPLIER BADGE */}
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
            fontSize: 28,
            fontWeight: 900,
            padding: '6px 18px',
            borderRadius: 6,
            letterSpacing: '0.04em',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
          }}
        >
          24X FASTER
        </div>
        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 15,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.75)',
            letterSpacing: '0.12em',
            marginTop: 4,
          }}
        >
          DEPLOYMENT
        </span>
      </div>

      {/* RIGHT: Vera Rubin NVL72 Blind-Mate Automation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, flex: 1, paddingLeft: 32 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              color: '#76B900',
            }}
          >
            &lt;
          </span>
          <Roll
            from={120}
            to={5}
            start={14}
            dur={28}
            fontSize={52}
            fontWeight={900}
            color="#76B900"
          />
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 22,
              fontWeight: 800,
              color: '#76B900',
            }}
          >
            MINUTES
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginLeft: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <NvidiaLogo size={28} />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 30,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              VERA RUBIN NVL72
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
            BLIND-MATE BACKPLANE · ZERO CABLES
          </span>
        </div>
      </div>
    </div>
  );
};
