import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import {
  ApptronikLogo,
  DeepMindLogo,
  GeminiEmblem,
  RoboticsGripperIcon,
} from './BrandLogos';

export interface SimToRealApolloCardProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * SimToRealApolloCard
 * 
 * Production telemetry card for Apptronik Apollo Humanoid Robotics powered by Genie 4:
 * - Highlights the Video-to-Sim-to-Real embodiment breakthrough.
 * - Displays 3 massive, high-contrast metrics:
 *     1. 99.4% Action Feasibility
 *     2. 10,000× Parallel Sim Acceleration
 *     3. 41.6ms Policy Loop Latency
 * 
 * Rule Enforcement:
 * - Anti-AI Design Doctrine: ZERO neon glows, zero CSS blur filters, zero procedural lasers, zero emojis.
 * - Authentic vector brand marks: Apptronik, Google DeepMind, Gemini.
 * - Deep obsidian backing: rgba(10, 15, 25, 0.90) with 1px border rgba(255, 255, 255, 0.12).
 * - Mobile readability: primary headlines >= 32px, metrics 56px, high contrast.
 * - Docked at bottom: 180px, height ~350px, width 1280px.
 */
export const SimToRealApolloCard: React.FC<SimToRealApolloCardProps> = ({
  startFrame = 0,
  durationInFrames = 210, // 7.0s @ 30fps
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Master Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
  const masterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // Staggered reveals for the 3 metric cards
  const metric1Spring = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: SPR.calm,
  });

  const metric2Spring = spring({
    frame: Math.max(0, localFrame - 12),
    fps,
    config: SPR.calm,
  });

  const metric3Spring = spring({
    frame: Math.max(0, localFrame - 18),
    fps,
    config: SPR.calm,
  });

  // 2. Exit slide & fade (final 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const opacity = masterSpring * (1 - exitProgress);
  const translateY =
    interpolate(masterSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1280,
        height: 350,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        background: 'rgba(10, 15, 25, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 24,
        padding: '24px 30px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Header Band */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <ApptronikLogo size={36} color="#FFFFFF" />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.01em',
                lineHeight: 1,
              }}
            >
              APPTRONIK APOLLO × GENIE 4
            </span>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                color: '#F59E0B',
                fontWeight: 700,
                letterSpacing: '0.08em',
              }}
            >
              VIDEO-TO-SIM-TO-REAL EMBODIMENT
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <DeepMindLogo size={24} />
          <GeminiEmblem size={24} />
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 600,
            }}
          >
            DEEPMIND ROBOTICS
          </span>
        </div>
      </div>

      {/* Main 3 Telemetry Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 20,
          marginTop: 14,
          flex: 1,
        }}
      >
        {/* Metric 1: Action Feasibility */}
        <div
          style={{
            opacity: metric1Spring,
            transform: `translateY(${interpolate(metric1Spring, [0, 1], [12, 0])}px)`,
            backgroundColor: 'rgba(15, 22, 38, 0.85)',
            border: '1px solid rgba(52, 168, 83, 0.3)',
            borderRadius: 16,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.6)',
                letterSpacing: '0.08em',
              }}
            >
              ACTION FEASIBILITY
            </span>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#34A853' }} />
          </div>

          <div style={{ margin: '8px 0' }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 900,
                fontFamily: 'ui-monospace, monospace',
                color: '#34A853',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              99.4%
            </span>
          </div>

          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.65)',
              fontWeight: 600,
            }}
          >
            VS 68.2% STATIC HEURISTICS
          </span>
        </div>

        {/* Metric 2: Parallel Sim Acceleration */}
        <div
          style={{
            opacity: metric2Spring,
            transform: `translateY(${interpolate(metric2Spring, [0, 1], [12, 0])}px)`,
            backgroundColor: 'rgba(15, 22, 38, 0.85)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: 16,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.6)',
                letterSpacing: '0.08em',
              }}
            >
              SIM ACCELERATION
            </span>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#38BDF8' }} />
          </div>

          <div style={{ margin: '8px 0' }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 900,
                fontFamily: 'ui-monospace, monospace',
                color: '#38BDF8',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              10,000×
            </span>
          </div>

          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.65)',
              fontWeight: 600,
            }}
          >
            ZERO PHYSICAL HARDWARE WEAR
          </span>
        </div>

        {/* Metric 3: Policy Simulation Loop */}
        <div
          style={{
            opacity: metric3Spring,
            transform: `translateY(${interpolate(metric3Spring, [0, 1], [12, 0])}px)`,
            backgroundColor: 'rgba(15, 22, 38, 0.85)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 16,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.6)',
                letterSpacing: '0.08em',
              }}
            >
              POLICY LOOP LATENCY
            </span>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          </div>

          <div style={{ margin: '8px 0' }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 900,
                fontFamily: 'ui-monospace, monospace',
                color: '#F59E0B',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              41.6ms
            </span>
          </div>

          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.65)',
              fontWeight: 600,
            }}
          >
            REAL-TIME MOTOR TORQUE CONTROL
          </span>
        </div>
      </div>

      {/* Footer Workload Band */}
      <div
        style={{
          marginTop: 12,
          padding: '8px 16px',
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <RoboticsGripperIcon size={18} color="#F59E0B" />
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.8)',
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}
          >
            BENCHMARKS: SUB-MILLIMETER CHECKERS · FLUID PIPETTE HANDLING · 6-DoF MANIPULATION
          </span>
        </div>
        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            color: '#8AB4F8',
            fontWeight: 700,
          }}
        >
          SUPERVISOR: GEMINI 4 ARGON
        </span>
      </div>
    </div>
  );
};
