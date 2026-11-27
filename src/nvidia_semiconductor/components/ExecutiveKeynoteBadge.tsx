import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { NvidiaLogo } from './BrandLogos';

export interface ExecutiveKeynoteBadgeProps {
  speakerName?: string;
  speakerTitle?: string;
  eventName?: string;
  durationInFrames: number;
}

export const ExecutiveKeynoteBadge: React.FC<ExecutiveKeynoteBadgeProps> = ({
  speakerName = 'JENSEN HUANG',
  speakerTitle = 'FOUNDER & CEO · NVIDIA',
  eventName = 'OFFICIAL KEYNOTE · ITF WORLD',
  durationInFrames = 225,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const isNarrow = width <= 1080;

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 220, damping: 20 },
  });

  // Exit animation in final 15 frames
  const exitProgress = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [-20, 0]) + exitProgress * -15;

  return (
    <div
      style={{
        position: 'absolute',
        top: isNarrow ? 120 : 50,
        right: isNarrow ? 'auto' : 60,
        left: isNarrow ? '50%' : 'auto',
        opacity,
        transform: isNarrow
          ? `translateX(-50%) translateY(${translateY}px)`
          : `translateY(${translateY}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: isNarrow ? 12 : 16,
        padding: isNarrow ? '12px 20px' : '16px 24px',
        backgroundColor: 'rgba(2, 6, 23, 0.90)',
        backdropFilter: 'blur(16px)',
        borderRadius: 14,
        border: '1px solid rgba(118, 185, 0, 0.4)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(118, 185, 0, 0.15)',
        zIndex: 50,
        width: isNarrow ? '92%' : 'auto',
        maxWidth: isNarrow ? 960 : 'none',
        justifyContent: 'center',
      }}
    >
      {/* Live Unmuted Audio Pulse Dot & Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            backgroundColor: '#76B900',
            boxShadow: '0 0 12px #76B900',
            transform: `scale(${1 + Math.sin(frame * 0.3) * 0.2})`,
          }}
        />
        <NvidiaLogo size={36} />
      </div>

      {/* Divider */}
      <div
        style={{
          width: 1,
          height: 38,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
        }}
      />

      {/* Text Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <div
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.06em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          {eventName}
        </div>
        <div
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: '0.04em',
            color: '#94A3B8',
          }}
        >
          {speakerName} · <span style={{ color: '#76B900' }}>{speakerTitle}</span>
        </div>
      </div>

      {/* Live Waveform Indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginLeft: 8 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const barHeight = 8 + Math.abs(Math.sin((frame + i * 4) * 0.25)) * 18;
          return (
            <div
              key={i}
              style={{
                width: 3,
                height: barHeight,
                backgroundColor: '#76B900',
                borderRadius: 2,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
