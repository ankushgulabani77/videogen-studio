import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo, LinuxLogo } from './BrandLogos';
import { Roll, E, SPR } from '../../shared/motion';

export interface OpenShellKernelSandboxHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * OpenShellKernelSandboxHUD
 * Deterministic syscall security barrier vs "polite prompting" with BlueField-4 Sentry gate.
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Numbers at 48px, titles at 28px, labels >= 18px-32px.
 * - Anti-Covering Law: Docked at bottom: 180px, height: 160px, preserves >75% of B-roll.
 * - Tight Lifespan Discipline: 135f (4.5s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Roll odometers, calibrated SPR.calm spring arrivals.
 */
export const OpenShellKernelSandboxHUD: React.FC<OpenShellKernelSandboxHUDProps> = ({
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
      {/* LEFT: Flawed Polite Prompting */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            "POLITE PROMPTING"
          </span>
          <span
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.16)',
              color: '#EF4444',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              fontSize: 16,
              fontFamily: 'Space Mono, monospace',
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: 4,
              letterSpacing: '0.06em',
            }}
          >
            INSECURE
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
          SOFT SYSTEM PROMPTS · 100% INJECTION RISK
        </span>
      </div>

      {/* CENTER: BlueField-4 & OpenShell Hardware Sentry */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '0 28px',
          borderLeft: '1px solid rgba(255, 255, 255, 0.14)',
          borderRight: '1px solid rgba(255, 255, 255, 0.14)',
          height: '80%',
        }}
      >
        <LinuxLogo size={38} color="#76B900" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <NvidiaLogo size={24} />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 26,
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              BLUEFIELD-4 SENTRY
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
            HARDWARE SYSCALL INTERCEPTOR
          </span>
        </div>
      </div>

      {/* RIGHT: Deterministic Silicon Enforcement */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              backgroundColor: 'rgba(118, 185, 0, 0.16)',
              color: '#76B900',
              border: '1px solid rgba(118, 185, 0, 0.35)',
              fontSize: 16,
              fontFamily: 'Space Mono, monospace',
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: 4,
              letterSpacing: '0.06em',
            }}
          >
            DETERMINISTIC
          </span>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            OPENSHELL SANDBOX
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <Roll
            from={0}
            to={2847}
            group=","
            start={8}
            dur={26}
            fontSize={48}
            fontWeight={900}
            color="#76B900"
          />
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 22,
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            EXPLOITS BLOCKED (0 BREACHES)
          </span>
        </div>
      </div>
    </div>
  );
};
