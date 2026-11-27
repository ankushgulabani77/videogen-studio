import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MetaInfinityLogo } from './BrandLogos';

export interface ExecutiveKeynoteBadgeProps {
  speakerName: string;
  speakerTitle: string;
  eventLabel?: string;
  organization?: string;
  durationInFrames?: number;
  totalDuration?: number;
  accentColor?: string;
  frame?: number;
}

/**
 * ExecutiveKeynoteBadge — Official Top-Right Unmuted Broadcast Soundbite Badge
 * - Placed at top: 48px, right: 48px so it NEVER clashes with Meta's native lower-thirds
 *   (e.g. "Alexandr Wang / Chief AI Officer" or "Euler is his Muse" on lower-left/lower-right)
 * - Features official Meta ∞ vector emblem, animated 5-bar live audio waveform,
 *   speaker name, and official title
 */
export const ExecutiveKeynoteBadge: React.FC<ExecutiveKeynoteBadgeProps> = ({
  speakerName,
  speakerTitle,
  eventLabel,
  organization,
  durationInFrames,
  totalDuration,
  accentColor = '#38BDF8',
  frame: propFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = propFrame !== undefined ? propFrame : currentFrame;
  const duration = durationInFrames ?? totalDuration ?? 180;
  const label = eventLabel ?? organization ?? 'OFFICIAL LAUNCH · AI AT META';
  const { fps, width } = useVideoConfig();
  const isNarrow = width <= 1080;

  // 1. Snappy Spring Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 240, damping: 19, mass: 0.8 },
  });

  const enterX = interpolate(enterSpring, [0, 1], [44, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Graceful Exit (final 14 frames)
  const exitStart = Math.max(0, duration - 14);
  const exitProgress = interpolate(frame, [exitStart, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitX = interpolate(exitProgress, [0, 1], [0, 24]);

  // 3. Live Audio Waveform Bars (5 bars oscillating smoothly at 30fps)
  const barSeeds = [0.0, 1.3, 2.5, 3.7, 4.9];

  return (
    <div
      style={{
        position: 'absolute',
        top: isNarrow ? 120 : 48,
        right: isNarrow ? 'auto' : 48,
        left: isNarrow ? '50%' : 'auto',
        pointerEvents: 'none',
        zIndex: 55,
        opacity: enterOpacity * exitOpacity,
        transform: isNarrow
          ? `translateX(-50%) translateY(${enterX + exitX}px)`
          : `translateX(${enterX + exitX}px)`,
        width: isNarrow ? '92%' : 'auto',
        maxWidth: isNarrow ? 960 : 'none',
        display: isNarrow ? 'flex' : 'block',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: isNarrow ? 12 : 18,
          padding: isNarrow ? '10px 20px' : '14px 26px',
          borderRadius: 20,
          background:
            'linear-gradient(135deg, rgba(8, 13, 26, 0.94) 0%, rgba(15, 23, 42, 0.92) 100%)',
          border: `1.5px solid ${accentColor}77`,
          boxShadow: `0 14px 36px rgba(0, 0, 0, 0.75), 0 0 22px ${accentColor}26`,
        }}
      >
        {/* Meta Infinity Emblem */}
        <MetaInfinityLogo size={isNarrow ? 32 : 42} />

        {/* Speaker Metadata */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                fontSize: isNarrow ? 13 : 16,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: accentColor,
                textTransform: 'uppercase',
              }}
            >
              {label}
            </span>
          </div>

          <span
            style={{
              fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
              fontSize: isNarrow ? 22 : 28,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.015em',
              lineHeight: 1.12,
              marginTop: 2,
            }}
          >
            {speakerName}
          </span>

          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isNarrow ? 15 : 20,
              fontWeight: 600,
              color: '#CBD5E1',
              marginTop: 1,
            }}
          >
            {speakerTitle}
          </span>
        </div>

        {/* Live Animated Audio Waveform Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            height: 34,
            paddingLeft: 10,
            borderLeft: '1px solid rgba(148, 163, 184, 0.28)',
          }}
        >
          {barSeeds.map((seed, i) => {
            const wave = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.34 + seed));
            const barHeight = Math.round(8 + wave * 24);
            return (
              <span
                key={i}
                style={{
                  width: 4,
                  height: barHeight,
                  borderRadius: 9999,
                  backgroundColor: i % 2 === 0 ? accentColor : '#10B981',
                  boxShadow: `0 0 8px ${accentColor}66`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
