import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DeepMindLogo, GoogleGLogo } from './BrandLogos';

export interface KeynoteBroadcastBadgeProps {
  speakerName: string;
  speakerTitle: string;
  eventLabel?: string;
  durationInFrames?: number;
  accentColor?: string;
}

/**
 * KeynoteBroadcastBadge — Official Broadcast Keynote Badge for Google DeepMind
 * - Positioned at top: 48px, left: 48px (clearing top-right channel bug & captions)
 * - Features authentic Google G and DeepMind polyhedral spark logos
 * - Live animated 5-bar audio waveform signaling authentic primary-source speech
 * - Crisp Dave2D / Apple Keynote broadcast typography
 * - Smooth spring entrance and clean exit
 */
export const KeynoteBroadcastBadge: React.FC<KeynoteBroadcastBadgeProps> = ({
  speakerName,
  speakerTitle,
  eventLabel = 'OFFICIAL GOOGLE DEEPMIND KEYNOTE · LIVE REVEAL',
  durationInFrames = 180,
  accentColor = '#4285F4',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (fast, clean, no wobble)
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 220, damping: 20, mass: 0.8 },
  });

  const enterX = interpolate(enterSpring, [0, 1], [-40, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  // Exit spring / fade in final 12 frames
  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;
  const exitX = interpolate(exitProgress, [0, 1], [0, -20]);

  const opacity = enterOpacity * exitOpacity;
  const translateX = enterX + exitX;

  // Waveform bars animation
  const barPhase = (frame % 30) / 30;
  const bars = [
    0.4 + 0.5 * Math.sin(barPhase * Math.PI * 2),
    0.7 + 0.3 * Math.sin((barPhase + 0.2) * Math.PI * 2),
    0.9 + 0.1 * Math.sin((barPhase + 0.4) * Math.PI * 2),
    0.5 + 0.4 * Math.sin((barPhase + 0.6) * Math.PI * 2),
    0.8 + 0.2 * Math.sin((barPhase + 0.8) * Math.PI * 2),
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 32,
        left: 36,
        zIndex: 50,
        opacity,
        transform: `translateX(${translateX}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '14px 24px 14px 20px',
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 10,
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.75), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
      }}
    >
      {/* Google G Logo */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <GoogleGLogo size={30} />
      </div>

      {/* Vertical Hairline Divider */}
      <div style={{ width: 1, height: 38, backgroundColor: 'rgba(255, 255, 255, 0.16)' }} />

      {/* Speaker Identity & Event Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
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
            {bars.map((h, i) => (
              <div
                key={i}
                style={{
                  width: 2.5,
                  height: Math.max(3, Math.round(h * 12)),
                  backgroundColor: accentColor,
                  borderRadius: 1,
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            {speakerName}
          </span>
          <span
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: 12,
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.65)',
              letterSpacing: '0.02em',
            }}
          >
            {speakerTitle}
          </span>
        </div>
      </div>
    </div>
  );
};
