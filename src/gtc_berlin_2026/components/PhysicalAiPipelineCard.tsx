import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo, MercedesBenzLogo, SiemensLogo } from './BrandLogos';
import { E, SPR } from '../../shared/motion';

export interface PhysicalAiPipelineCardProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * PhysicalAiPipelineCard
 * 3-Computer Architecture flow (Supercomputer -> Isaac Sim Digital Twin -> Robot Edge Brain).
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Titles at 26px, labels at 16px, high contrast.
 * - Anti-Covering Law: Docked at bottom: 180px, height: 160px, preserves >75% of B-roll.
 * - Tight Lifespan Discipline: 135f (4.5s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Calibrated SPR.calm spring arrivals.
 */
export const PhysicalAiPipelineCard: React.FC<PhysicalAiPipelineCardProps> = ({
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

  // Staggered node arrivals
  const node1Progress = interpolate(frame, [6, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: E.outSoft });
  const node2Progress = interpolate(frame, [14, 26], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: E.outSoft });
  const node3Progress = interpolate(frame, [22, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: E.outSoft });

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
      {/* STAGE 1: Supercomputer World Model */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flex: 1,
          opacity: node1Progress,
          transform: `translateX(${interpolate(node1Progress, [0, 1], [-12, 0])}px)`,
        }}
      >
        <NvidiaLogo size={34} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              fontWeight: 700,
              color: '#76B900',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            COMPUTER 1 · CLOUD
          </span>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 26,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
            }}
          >
            DGX SUPERCOMPUTER
          </span>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.75)',
            }}
          >
            COSMOS WORLD MODEL
          </span>
        </div>
      </div>

      {/* ARROW CONNECTOR 1 */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#76B900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* STAGE 2: Digital Twin Simulation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flex: 1,
          opacity: node2Progress,
          transform: `translateX(${interpolate(node2Progress, [0, 1], [-12, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MercedesBenzLogo size={32} />
          <SiemensLogo height={22} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              fontWeight: 700,
              color: '#38BDF8',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            COMPUTER 2 · TWIN
          </span>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 26,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
            }}
          >
            ISAAC SIM ENGINE
          </span>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.75)',
            }}
          >
            SYNTHETIC FACTORY RL
          </span>
        </div>
      </div>

      {/* ARROW CONNECTOR 2 */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* STAGE 3: Robot Edge Brain */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flex: 1,
          opacity: node3Progress,
          transform: `translateX(${interpolate(node3Progress, [0, 1], [-12, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 8,
            backgroundColor: 'rgba(118, 185, 0, 0.16)',
            border: '2px solid #76B900',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="2" stroke="#76B900" strokeWidth="2" />
            <rect x="9" y="9" width="6" height="6" fill="#76B900" />
            <line x1="9" y1="1" x2="9" y2="4" stroke="#76B900" strokeWidth="2" />
            <line x1="15" y1="1" x2="15" y2="4" stroke="#76B900" strokeWidth="2" />
            <line x1="9" y1="20" x2="9" y2="23" stroke="#76B900" strokeWidth="2" />
            <line x1="15" y1="20" x2="15" y2="23" stroke="#76B900" strokeWidth="2" />
            <line x1="1" y1="9" x2="4" y2="9" stroke="#76B900" strokeWidth="2" />
            <line x1="1" y1="15" x2="4" y2="15" stroke="#76B900" strokeWidth="2" />
            <line x1="20" y1="9" x2="23" y2="9" stroke="#76B900" strokeWidth="2" />
            <line x1="20" y1="15" x2="23" y2="15" stroke="#76B900" strokeWidth="2" />
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              fontWeight: 700,
              color: '#76B900',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            COMPUTER 3 · EDGE
          </span>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 26,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
            }}
          >
            JETSON THOR BRAIN
          </span>
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 16,
              color: '#76B900',
              fontWeight: 700,
            }}
          >
            &lt;1MS ROBOT ACTUATION
          </span>
        </div>
      </div>
    </div>
  );
};
