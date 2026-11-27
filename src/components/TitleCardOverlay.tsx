// src/components/TitleCardOverlay.tsx
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';

export const TitleCardOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const HOLD = 55;
  const FADE_OUT_START = HOLD + 5;
  const FADE_OUT_END = 90;

  const opacity = Math.min(
    interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(frame, [FADE_OUT_START, FADE_OUT_END], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  if (frame > FADE_OUT_END) return null;

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity, zIndex: 50, pointerEvents: 'none' }}>
      <div style={{ textAlign: 'center', fontFamily: FONT, fontSize: 52, fontWeight: 800, color: '#f0f4f8', letterSpacing: 3, textShadow: '0 4px 40px rgba(0,0,0,0.95)', lineHeight: 1.3, maxWidth: 980, padding: '0 40px' }}>
        WILL AI FINALLY CURE CANCER?
      </div>
      <div style={{ position: 'absolute', bottom: 'calc(50% - 80px)', left: '50%', transform: 'translateX(-50%)', width: 120, height: 2, background: 'linear-gradient(90deg, transparent, #38d9c0, transparent)' }} />
    </AbsoluteFill>
  );
};
