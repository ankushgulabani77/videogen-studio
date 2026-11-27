import React from 'react';
import { OffthreadVideo, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { THEME } from './constants';

interface BackgroundVideoLayerProps {
  videoSrc?: string;
  isFrosted?: boolean;
  blurAmount?: number;
  dimOpacity?: number;
}

export const BackgroundVideoLayer: React.FC<BackgroundVideoLayerProps> = ({
  videoSrc,
  isFrosted = false,
  blurAmount = 14,
  dimOpacity = 0.55,
}) => {
  const frame = useCurrentFrame();

  // Slow continuous cinema drift (1.0 to 1.05 scale)
  const scale = interpolate(frame, [0, 900], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1920,
        height: 1080,
        overflow: 'hidden',
        backgroundColor: THEME.bg,
      }}
    >
      {/* 1. Dynamic procedural ambient canvas (ALWAYS present as base layer) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: THEME.bgGradient,
        }}
      />

      {/* Subtle radial ambient cyan/terracotta light drift */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '20%',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${THEME.cyanGlow} 0%, transparent 70%)`,
          opacity: 0.4 + Math.sin(frame * 0.03) * 0.1,
          pointerEvents: 'none',
        }}
      />

      {/* 2. Real 1080p Video Footage Layer (if provided) */}
      {videoSrc && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            transition: 'filter 0.3s ease',
          }}
        >
          <OffthreadVideo
            src={staticFile(videoSrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      )}

      {/* 3. Frosted blur & dark contrast scrim for motion graphics moments */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: isFrosted ? `rgba(18, 20, 28, ${dimOpacity})` : 'rgba(10, 12, 18, 0.32)',
          backdropFilter: isFrosted ? `blur(${blurAmount}px)` : 'none',
          WebkitBackdropFilter: isFrosted ? `blur(${blurAmount}px)` : 'none',
          transition: 'all 0.3s ease',
        }}
      />

      {/* 4. Film vignette around outer edges */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 60%, rgba(0, 0, 0, 0.75) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
