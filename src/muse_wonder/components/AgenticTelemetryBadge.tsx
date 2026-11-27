import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ActiveFocusRingIcon,
  GitWorktreeIcon,
  MetaInfinityLogo,
  MuseAgentEmblem,
  SentinelShieldIcon,
  StripeLinkCardIcon,
  TerminalCLIIcon,
} from './BrandLogos';

export type AgenticIconType =
  | 'meta'
  | 'memory'
  | 'focus'
  | 'git'
  | 'shield'
  | 'stripe'
  | 'terminal';

export interface AgenticTelemetryBadgeProps {
  metric?: string;
  primaryMetric?: string;
  subTelemetry: string;
  statusTag: string;
  icon?: AgenticIconType;
  iconType?: AgenticIconType;
  accentColor?: string;
  durationInFrames?: number;
  totalDuration?: number;
  bottomOffset?: number;
  frame?: number;
}

/**
 * AgenticTelemetryBadge — Asymmetric Agentic Status Bar & Live Telemetry HUD
 * Inspired by Meta's Muse app live status bar ("Browser: Selecting seats...", "Muse Secure VM")
 * and Muse Code 1.4.6 telemetry.
 * - Docked at bottom: 180px (clears 160px YouTube CC zone)
 * - Occupies < 12% of screen area; 100% transparent outside the HUD bar
 * - Primary metric >= 34px bold, sub-telemetry >= 26px monospace/sans
 * - Lifespan: strictly 100 frames (3.33s) default with spring entrance & exit
 */
export const AgenticTelemetryBadge: React.FC<AgenticTelemetryBadgeProps> = ({
  metric,
  primaryMetric,
  subTelemetry,
  statusTag,
  icon,
  iconType,
  accentColor = '#38BDF8',
  durationInFrames,
  totalDuration,
  bottomOffset = 180,
  frame: propFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = propFrame !== undefined ? propFrame : currentFrame;
  const duration = durationInFrames ?? totalDuration ?? 100;
  const displayMetric = metric ?? primaryMetric ?? '';
  const displayIcon = icon ?? iconType ?? 'meta';
  const { fps } = useVideoConfig();

  // 1. Snappy Spring Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 250, damping: 19, mass: 0.8 },
  });

  const enterY = interpolate(enterSpring, [0, 1], [36, 0]);
  const enterScale = interpolate(enterSpring, [0, 1], [0.94, 1.0]);
  const enterOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Graceful Spring Exit (last 14 frames)
  const exitStart = Math.max(0, duration - 14);
  const exitProgress = interpolate(frame, [exitStart, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitY = interpolate(exitProgress, [0, 1], [0, 22]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.95]);

  // 3. Live Spinning / Pulsing Agent State Ring
  const ringAngle = (frame * 6) % 360;
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  const renderIcon = () => {
    switch (displayIcon) {
      case 'meta':
        return <MetaInfinityLogo size={38} />;
      case 'memory':
        return <MuseAgentEmblem size={38} color={accentColor} pulseProgress={pulse} />;
      case 'focus':
        return <ActiveFocusRingIcon size={36} color={accentColor} />;
      case 'git':
        return <GitWorktreeIcon size={36} color={accentColor} />;
      case 'shield':
        return <SentinelShieldIcon size={36} color="#10B981" />;
      case 'stripe':
        return <StripeLinkCardIcon size={36} color="#635BFF" />;
      case 'terminal':
      default:
        return <TerminalCLIIcon size={36} color={accentColor} />;
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: bottomOffset,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 45,
        opacity: enterOpacity * exitOpacity,
        transform: `translateY(${enterY + exitY}px) scale(${enterScale * exitScale})`,
      }}
    >
      {/* Asymmetric Agentic Glass Telemetry HUD */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 22,
          padding: '16px 32px 16px 22px',
          borderRadius: '18px 34px 34px 18px',
          background:
            'linear-gradient(135deg, rgba(8, 13, 26, 0.95) 0%, rgba(15, 23, 42, 0.93) 100%)',
          border: `1.5px solid ${accentColor}77`,
          borderLeft: `5px solid ${accentColor}`,
          boxShadow: `0 16px 38px rgba(0, 0, 0, 0.78), 0 0 26px ${accentColor}28`,
        }}
      >
        {/* Animated Agent State Ring + Authentic Vector Icon */}
        <div
          style={{
            position: 'relative',
            width: 56,
            height: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            style={{
              position: 'absolute',
              inset: 0,
              transform: `rotate(${ringAngle}deg)`,
            }}
          >
            <circle
              cx="28"
              cy="28"
              r="25"
              fill="none"
              stroke={accentColor}
              strokeWidth="2"
              strokeOpacity="0.25"
            />
            <circle
              cx="28"
              cy="28"
              r="25"
              fill="none"
              stroke={accentColor}
              strokeWidth="2.5"
              strokeDasharray="42 120"
              strokeLinecap="round"
            />
          </svg>
          {renderIcon()}
        </div>

        {/* Primary Metric (>=34px) + Monospace Sub-Telemetry (>=26px) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
              fontSize: 36,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.015em',
              color: '#FFFFFF',
            }}
          >
            {displayMetric}
          </div>

          <div
            style={{
              fontFamily: '"JetBrains Mono", "SF Mono", "Fira Code", monospace',
              fontSize: 26,
              fontWeight: 600,
              color: '#CBD5E1',
              letterSpacing: '0.01em',
              marginTop: 4,
            }}
          >
            {subTelemetry}
          </div>
        </div>

        {/* Active Status Pill Tag */}
        <div
          style={{
            marginLeft: 8,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 20px',
            borderRadius: 9999,
            backgroundColor: `${accentColor}22`,
            border: `1.5px solid ${accentColor}66`,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: accentColor,
              boxShadow: `0 0 ${8 + pulse * 6}px ${accentColor}`,
            }}
          />
          <span
            style={{
              fontFamily: '"JetBrains Mono", "SF Mono", monospace',
              fontSize: 24,
              fontWeight: 800,
              color: accentColor,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {statusTag}
          </span>
        </div>
      </div>
    </div>
  );
};
