import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate, Img, OffthreadVideo, staticFile } from 'remotion';

interface TactileWindowMockupProps {
  imageSrc?: string;
  videoSrc?: string;
  width?: number;
  cursorStart?: { x: number; y: number };
  cursorEnd?: { x: number; y: number };
  showCursor?: boolean;
  clickFrame?: number;
  delay?: number;
}

export const TactileWindowMockup: React.FC<TactileWindowMockupProps> = ({
  imageSrc,
  videoSrc,
  width = 1020,
  cursorStart = { x: 820, y: 420 },
  cursorEnd = { x: 560, y: 260 },
  showCursor = false,
  clickFrame = 35,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  // Entrance spring
  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: {
      damping: 15,
      stiffness: 130,
      mass: 0.95,
    },
  });

  const scale = interpolate(spr, [0, 1], [0.94, 1]);
  const opacity = interpolate(adjustedFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(spr, [0, 1], [30, 0]);

  // Gentle floating animation
  const idleY = Math.sin((adjustedFrame - 20) * 0.07) * 5;

  // Animated cursor interpolation
  const cursorProgress = interpolate(adjustedFrame, [10, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const curX = interpolate(cursorProgress, [0, 1], [cursorStart.x, cursorEnd.x]);
  const curY = interpolate(cursorProgress, [0, 1], [cursorStart.y, cursorEnd.y]);

  // Click squash
  const isClicking = adjustedFrame >= clickFrame && adjustedFrame <= clickFrame + 8;
  const clickScale = isClicking ? 0.88 : 1.0;

  return (
    <div
      style={{
        width,
        position: 'relative',
        opacity,
        transform: `translateY(${translateY + (adjustedFrame > 20 ? idleY : 0)}px) scale(${scale})`,
        zIndex: 40,
      }}
    >
      {/* Single Window Container with Clean Hardware Drop Shadow */}
      <div
        style={{
          width: '100%',
          borderRadius: 24,
          boxShadow:
            '0 36px 84px rgba(0, 0, 0, 0.18), 0 12px 28px rgba(0, 0, 0, 0.10), 0 0 0 1px rgba(0, 0, 0, 0.08)',
          overflow: 'hidden',
          position: 'relative',
          lineHeight: 0,
          backgroundColor: '#000000',
        }}
      >
        {videoSrc ? (
          <OffthreadVideo
            src={staticFile(videoSrc)}
            muted
            volume={0}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        ) : (
          <Img
            src={staticFile(imageSrc || '')}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        )}

        {/* Animated Mouse Cursor (if enabled) */}
        {showCursor && (
          <div
            style={{
              position: 'absolute',
              left: curX,
              top: curY,
              transform: `scale(${clickScale})`,
              transition: 'transform 0.1s ease',
              pointerEvents: 'none',
              zIndex: 60,
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.35))',
            }}
          >
            {/* Authentic macOS Black Cursor Pointer */}
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 3L11 20L14 13L21 10L4 3Z"
                fill="#18181B"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
