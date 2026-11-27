// src/components/motion/WHOStatBanner.tsx
// CNN/BBC breaking news lower-third style WHO statistics banner.
// Wipes in from left, styled like a broadcast news ticker.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

interface WHOStatBannerProps {
  orgLabel?: string;
  reportLabel?: string;
  statText?: string;
  startFrame?: number;
}

export const WHOStatBanner: React.FC<WHOStatBannerProps> = ({
  orgLabel = 'WHO',
  reportLabel = 'GLOBAL CANCER REPORT 2024',
  statText = '20 MILLION NEW CASES WORLDWIDE · 9.7 MILLION DEATHS',
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();

  // Banner wipes in from left
  const wipeProgress = interpolate(
    frame,
    [startFrame, startFrame + 20],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // Text slides in after wipe
  const textSlide = interpolate(
    frame,
    [startFrame + 8, startFrame + 24],
    [-40, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );
  const textOpacity = interpolate(
    frame,
    [startFrame + 8, startFrame + 22],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', pointerEvents: 'none' }}>
      <div
        style={{
          width: '100%',
          height: 82,
          overflow: 'hidden',
          clipPath: `inset(0 ${100 - wipeProgress}% 0 0)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            width: '100%',
            height: '100%',
            backgroundColor: '#0D0D0D',
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            transform: `translateX(${textSlide}px)`,
            opacity: textOpacity,
          }}
        >
          {/* WHO red accent tab */}
          <div
            style={{
              backgroundColor: '#CC2929',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 28,
              padding: '0 28px',
              display: 'flex',
              alignItems: 'center',
              letterSpacing: '2px',
              flexShrink: 0,
            }}
          >
            {orgLabel}
          </div>

          {/* Vertical separator */}
          <div style={{ width: 1, backgroundColor: '#333', flexShrink: 0 }} />

          {/* Report label */}
          <div
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontWeight: 600,
              fontSize: 16,
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              letterSpacing: '3px',
              flexShrink: 0,
              borderRight: '1px solid #333',
            }}
          >
            {reportLabel}
          </div>

          {/* Stat — highlighted in gold */}
          <div
            style={{
              color: '#F4D35E',
              fontWeight: 700,
              fontSize: 20,
              padding: '0 28px',
              display: 'flex',
              alignItems: 'center',
              letterSpacing: '2px',
            }}
          >
            {statText}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
