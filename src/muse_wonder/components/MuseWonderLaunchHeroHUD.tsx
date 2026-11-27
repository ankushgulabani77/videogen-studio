import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ActiveFocusRingIcon,
  MetaInfinityLogo,
  MuseAgentEmblem,
  TerminalCLIIcon,
} from './BrandLogos';

export interface MuseWonderLaunchHeroHUDProps {
  title?: string;
  subtitle?: string;
  contextTokens?: number;
  durationInFrames?: number;
  totalDuration?: number;
  frame?: number;
}

/**
 * MuseWonderLaunchHeroHUD — Bespoke Act 1 Floating Agentic Constellation Header & Lower-Third Slam
 * Inspired by AI at Meta's official Muse Wonder launch aesthetic (#0064E0 Meta Royal Blue,
 * #38BDF8 Agent Cyan, radial spoke node constellation, and terminal telemetry gauge).
 * - Lifespan: strictly 110 frames (3.67s @ 30fps)
 * - Spring entrance + smooth upward/scale dissolve exit (final 16 frames)
 * - Mobile-first typography (>= 32px node titles, 72px hero lockup)
 */
export const MuseWonderLaunchHeroHUD: React.FC<MuseWonderLaunchHeroHUDProps> = ({
  title = 'MUSE WONDER & WONDER FULL',
  subtitle = 'META SUPERINTELLIGENCE LABS · FRONTIER AGENTIC MODELS',
  contextTokens = 1048576,
  durationInFrames,
  totalDuration,
  frame: propFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = propFrame !== undefined ? propFrame : currentFrame;
  const duration = durationInFrames ?? totalDuration ?? 110;
  const { fps } = useVideoConfig();

  // 1. Primary Hero Lockup Spring Slam
  const heroSpring = spring({
    frame,
    fps,
    config: { stiffness: 240, damping: 18, mass: 0.85 },
  });

  const enterScale = interpolate(heroSpring, [0, 1], [1.14, 1.0]);
  const enterY = interpolate(heroSpring, [0, 1], [24, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Live Token Counter & Gauge Fill (0 -> 1,048,576 tokens in first 28 frames)
  const tokenProgress = interpolate(frame, [4, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const currentTokens = Math.round(contextTokens * tokenProgress).toLocaleString('en-US');

  // 3. Subtle Neural Constellation Pulse
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.18);

  // 4. Graceful Upward / Scale Dissolve Exit (last 16 frames)
  const exitStart = Math.max(0, duration - 16);
  const exitProgress = interpolate(frame, [exitStart, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;
  const exitY = interpolate(exitProgress, [0, 1], [0, -24]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.95]);

  const masterOpacity = enterOpacity * exitOpacity;

  const nodes = [
    {
      id: 'memory',
      label: 'ACTIVE MEMORY',
      metric: '85.6% MEMORYBENCH #1',
      accent: '#38BDF8',
      icon: <MuseAgentEmblem size={38} color="#38BDF8" pulseProgress={pulse} />,
    },
    {
      id: 'focus',
      label: 'ACTIVE FOCUS',
      metric: '54.2% FOCUSBENCH #1',
      accent: '#0064E0',
      icon: <ActiveFocusRingIcon size={38} color="#38BDF8" />,
    },
    {
      id: 'code',
      label: '64-AGENT MUSE CODE',
      metric: '79.0% DEEPSWE #1',
      accent: '#8B5CF6',
      icon: <TerminalCLIIcon size={38} color="#A78BFA" />,
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 45,
        opacity: masterOpacity,
        transform: `translateY(${enterY + exitY}px) scale(${enterScale * exitScale})`,
      }}
    >
      {/* Subtle Top & Bottom Cinematic Gradient Scrim (Leaves 75%+ Center B-Roll Unobstructed) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6, 11, 24, 0.82) 0%, rgba(6, 11, 24, 0.18) 34%, rgba(6, 11, 24, 0.22) 64%, rgba(6, 11, 24, 0.88) 100%)',
        }}
      />

      {/* TOP CONSTELLATION HEADER BAR */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Eyebrow Lockup + Live 1,048,576 Token Context Gauge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 20,
            padding: '12px 28px',
            borderRadius: 9999,
            background:
              'linear-gradient(90deg, rgba(8, 15, 32, 0.94) 0%, rgba(15, 23, 42, 0.94) 100%)',
            border: '1.5px solid rgba(56, 189, 248, 0.48)',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.65), 0 0 24px rgba(0, 100, 224, 0.35)',
            marginBottom: 18,
          }}
        >
          <MetaInfinityLogo size={42} />
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#E2E8F0',
              textTransform: 'uppercase',
            }}
          >
            {subtitle}
          </span>

          <div
            style={{
              width: 1.5,
              height: 24,
              backgroundColor: 'rgba(148, 163, 184, 0.35)',
            }}
          />

          {/* Live Pulsing 1,048,576 Token Context Gauge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                boxShadow: `0 0 ${10 + pulse * 8}px #10B981`,
              }}
            />
            <span
              style={{
                fontFamily: '"JetBrains Mono", "SF Mono", "Fira Code", monospace',
                fontSize: 25,
                fontWeight: 800,
                color: '#38BDF8',
                letterSpacing: '0.02em',
              }}
            >
              {currentTokens} TOKEN CONTEXT
            </span>
          </div>
        </div>

        {/* Main Hero Title Lockup */}
        <h1
          style={{
            margin: 0,
            fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
            fontSize: 68,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.04,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            textAlign: 'center',
            textShadow:
              '0 6px 28px rgba(0, 0, 0, 0.92), 0 0 40px rgba(0, 100, 224, 0.45)',
          }}
        >
          META <span style={{ color: '#38BDF8' }}>{title}</span>
        </h1>
      </div>

      {/* LOWER-THIRD FLOATING 3-NODE AGENTIC CONSTELLATION (Docked safely at bottom: 180px) */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 64,
          right: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        {/* SVG Connecting Constellation Wire Behind Nodes */}
        <svg
          width="1360"
          height="60"
          viewBox="0 0 1360 60"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 0,
          }}
        >
          <line
            x1="220"
            y1="30"
            x2="1140"
            y2="30"
            stroke="rgba(56, 189, 248, 0.42)"
            strokeWidth="2"
            strokeDasharray="8 6"
          />
        </svg>

        {nodes.map((node, index) => {
          const nodeDelay = 6 + index * 5;
          const nodeFrame = Math.max(0, frame - nodeDelay);
          const nodeSpring = spring({
            frame: nodeFrame,
            fps,
            config: { stiffness: 230, damping: 18 },
          });
          const nodeY = interpolate(nodeSpring, [0, 1], [28, 0]);
          const nodeOpacity = interpolate(nodeFrame, [0, 6], [0, 1], {
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={node.id}
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '16px 28px',
                borderRadius: 20,
                background:
                  'linear-gradient(135deg, rgba(10, 17, 34, 0.95) 0%, rgba(15, 25, 48, 0.92) 100%)',
                border: `1.5px solid ${node.accent}88`,
                boxShadow: `0 14px 34px rgba(0, 0, 0, 0.75), 0 0 22px ${node.accent}33`,
                opacity: nodeOpacity,
                transform: `translateY(${nodeY}px)`,
              }}
            >
              {node.icon}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                    fontSize: 32,
                    fontWeight: 900,
                    letterSpacing: '-0.01em',
                    color: '#FFFFFF',
                    lineHeight: 1.08,
                  }}
                >
                  {node.label}
                </span>
                <span
                  style={{
                    fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                    fontSize: 22,
                    fontWeight: 700,
                    color: node.accent === '#0064E0' ? '#38BDF8' : node.accent,
                    letterSpacing: '0.03em',
                    marginTop: 4,
                  }}
                >
                  {node.metric}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
