// ChartOverlayWrapper.tsx
// BBC/Netflix style: chart graphics are LOWER-THIRD overlays, NOT full-screen blurred backgrounds.
// The primary video plays sharp and clean underneath. The chart floats as a semi-transparent
// infographic panel anchored to the bottom-left, like a BBC News data graphic.

import React from 'react';
import { AbsoluteFill } from 'remotion';

interface ChartOverlayWrapperProps {
  backgroundVideo?: string; // kept for API compatibility, no longer used internally
  children: React.ReactNode;
}

export const ChartOverlayWrapper: React.FC<ChartOverlayWrapperProps> = ({
  children,
}) => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ── Chart graphic — BBC lower-third style, NOT full-screen ── */}
      {/* Anchored bottom-left with a sleek glassmorphism panel */}
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'linear-gradient(135deg, rgba(6,10,24,0.82) 0%, rgba(10,16,34,0.78) 100%)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 16,
          border: '1px solid rgba(56,217,192,0.18)',
          boxShadow: '0 8px 48px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)',
          padding: '28px 48px 24px',
          overflow: 'hidden',
        }}
      >
        {/* Accent line top */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: 'linear-gradient(90deg, #38d9c0 0%, #c8a24d 50%, transparent 100%)',
            borderRadius: '16px 16px 0 0',
          }}
        />
        {children}
      </div>
    </AbsoluteFill>
  );
};
