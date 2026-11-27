import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { OpenAILogo } from './BrandLogos';

export interface KeynoteBroadcastBadgeProps {
  speakerName: string;
  speakerTitle: string;
  eventLabel?: string;
  durationInFrames?: number;
  accentColor?: string;
}

/**
 * KeynoteBroadcastBadge — Official Top-Right Unmuted Broadcast Keynote Badge
 * - Positioned at top: 48px, right: 48px (clearing any bottom UI / captions)
 * - Features authentic OpenAI vector blossom logo
 * - Live animated 5-bar audio waveform signaling authentic primary-source speech
 * - Crisp Dave2D / Apple Keynote broadcast typography
 * - Smooth spring entrance and clean exit
 */
export const KeynoteBroadcastBadge: React.FC<KeynoteBroadcastBadgeProps> = ({
  speakerName,
  speakerTitle,
  eventLabel = 'OFFICIAL OPENAI KEYNOTE · LIVE DEVDAY',
  durationInFrames = 180,
  accentColor = '#10A37F',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (fast, clean, no wobble)
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 220, damping: 20, mass: 0.8 },
  });

  const enterX = interpolate(enterSpring, [0, 1], [40, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  // Exit spring / fade in final 12 frames
  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;
  const exitX = interpolate(exitProgress, [0, 1], [0, 20]);

  const opacity = enterOpacity * exitOpacity;
  const translateX = enterX + exitX;

  // Waveform heights
  const bars = [0.4, 0.8, 1.0, 0.6, 0.9];

  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        right: 48,
        zIndex: 50,
        opacity,
        transform: `translateX(${translateX}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 22px 12px 18px',
        backgroundColor: 'rgba(8, 12, 22, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 10,
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
      }}
    >
      {/* OpenAI Official Vector Logo */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <OpenAILogo size={32} color={accentColor} />
      </div>

      {/* Vertical Hairline Divider */}
      <div style={{ width: 1, height: 38, backgroundColor: 'rgba(255, 255, 255, 0.16)' }} />

      {/* Speaker Identity & Event Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: accentColor,
              textTransform: 'uppercase',
            }}
          >
            {eventLabel}
          </span>

          {/* Animated Live Audio Waveform (5 bars) */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 12 }}>
            {bars.map((mult, idx) => {
              const pulse = Math.sin((frame * 0.45) + idx * 1.2) * 0.5 + 0.5;
              const barH = 3 + pulse * 9 * mult;
              return (
                <div
                  key={idx}
                  style={{
                    width: 2.5,
                    height: barH,
                    backgroundColor: accentColor,
                    borderRadius: 1,
                  }}
                />
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
            }}
          >
            {speakerName}
          </span>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 12,
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.65)',
            }}
          >
            {speakerTitle}
          </span>
        </div>
      </div>
    </div>
  );
};
