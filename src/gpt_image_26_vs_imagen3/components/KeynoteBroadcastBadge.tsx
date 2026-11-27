import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GoogleCloudLogo, GoogleGLogo, OpenAILogo, VerifiedBadgeIcon } from './BrandLogos';

export interface KeynoteBroadcastBadgeProps {
  speakerName: string;
  speakerTitle: string;
  eventLabel?: string;
  brand?: 'openai' | 'google' | 'google-cloud';
  startFrame?: number;
  durationInFrames?: number;
  accentColor?: string;
  position?: 'top-right' | 'top-left';
  style?: React.CSSProperties;
}

/**
 * KeynoteBroadcastBadge — Official Top Corner Unmuted Broadcast Keynote Badge
 * - Displayed during primary-source unmuted soundbites
 * - Shows badge: `AUTHENTIC RECORDING · OPENAI DEVELOPER KEYNOTE` or `GOOGLE CLOUD VERTEX AI`
 * - Live animated 6-bar audio equalizer pulsing with frame mathematics
 * - Official authentic vector logos (OpenAI / Google / Google Cloud)
 * - Strict non-fullscreen overlay with dark frosted backing and 1px hairline border
 */
export const KeynoteBroadcastBadge: React.FC<KeynoteBroadcastBadgeProps> = ({
  speakerName,
  speakerTitle,
  eventLabel,
  brand,
  startFrame = 0,
  durationInFrames = 180,
  accentColor,
  position = 'top-right',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Auto-detect brand if not explicitly provided
  const resolvedBrand =
    brand ??
    (speakerTitle.toLowerCase().includes('google') ||
    speakerName.toLowerCase().includes('google')
      ? 'google-cloud'
      : 'openai');

  const resolvedEventLabel =
    eventLabel ??
    (resolvedBrand === 'openai'
      ? 'AUTHENTIC RECORDING · OPENAI DEVELOPER KEYNOTE'
      : 'AUTHENTIC RECORDING · GOOGLE CLOUD VERTEX AI');

  // Brand default accent colors
  const resolvedAccent =
    accentColor ??
    (resolvedBrand === 'openai' ? '#10A37F' : '#4285F4');

  // Entrance spring (critically damped, fast and crisp settle)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 220, damping: 20, mass: 0.8 },
  });

  const enterOffset = interpolate(enterSpring, [0, 1], [position === 'top-right' ? 36 : -36, 0]);
  const enterOpacity = interpolate(localFrame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  // Exit transition in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;
  const exitOffset = interpolate(exitProgress, [0, 1], [0, position === 'top-right' ? 24 : -24]);

  const opacity = enterOpacity * exitOpacity;
  const translateX = enterOffset + exitOffset;

  // 6 Equalizer bar multipliers
  const eqBars = [0.45, 0.85, 1.0, 0.65, 0.9, 0.5];

  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        ...(position === 'top-right' ? { right: 48 } : { left: 48 }),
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
        backdropFilter: 'blur(16px)',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Brand Vector Logo */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {resolvedBrand === 'openai' ? (
          <OpenAILogo size={32} color={resolvedAccent} />
        ) : resolvedBrand === 'google-cloud' ? (
          <GoogleCloudLogo size={32} />
        ) : (
          <GoogleGLogo size={30} />
        )}
      </div>

      {/* Vertical Hairline Divider */}
      <div style={{ width: 1, height: 38, backgroundColor: 'rgba(255, 255, 255, 0.16)' }} />

      {/* Speaker Identity & Event Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: resolvedAccent,
              textTransform: 'uppercase',
            }}
          >
            {resolvedEventLabel}
          </span>

          {/* Animated Live Audio Equalizer Waveform (6 bars) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 2.5,
              height: 14,
              padding: '0 2px',
            }}
          >
            {eqBars.map((mult, idx) => {
              const pulse = Math.sin(localFrame * 0.48 + idx * 1.15) * 0.5 + 0.5;
              const barH = 3 + pulse * 10 * mult;
              return (
                <div
                  key={idx}
                  style={{
                    width: 2.5,
                    height: barH,
                    backgroundColor: resolvedAccent,
                    borderRadius: 1,
                    boxShadow: `0 0 6px ${resolvedAccent}44`,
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
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {speakerName}
            <VerifiedBadgeIcon size={14} color="#38BDF8" />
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
