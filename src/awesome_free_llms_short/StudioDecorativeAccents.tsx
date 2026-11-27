import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface StudioDecorativeAccentsProps {
  color?: string;
  delay?: number;
}

/**
 * Organic decorative burst accents inspired by top creator motion graphics.
 * Springs out from behind the top-right and bottom-left of the hero card.
 */
export const StudioDecorativeAccents: React.FC<StudioDecorativeAccentsProps> = ({
  color = '#FF6B4A', // Vibrant coral default (like reference video)
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 140, mass: 0.6 },
  });

  const scale = interpolate(spr, [0, 1], [0, 1]);
  const rotation = interpolate(spr, [0, 1], [-30, 0]);
  const float = Math.sin(frame * 0.04) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      {/* Top-Right Burst (5 radiating organic petals) */}
      <div
        style={{
          position: 'absolute',
          top: -24,
          right: -24,
          transform: `scale(${scale}) rotate(${rotation}deg) translateY(${float}px)`,
          transformOrigin: 'bottom left',
          opacity: interpolate(spr, [0, 1], [0, 0.95]),
        }}
      >
        <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
          {/* 5 organic rounded petals radiating outward */}
          <rect x="75" y="10" width="10" height="34" rx="5" transform="rotate(25 80 27)" fill={color} />
          <rect x="52" y="0" width="10" height="36" rx="5" transform="rotate(0 57 18)" fill={color} />
          <rect x="25" y="8" width="10" height="34" rx="5" transform="rotate(-25 30 25)" fill={color} />
          <rect x="5" y="26" width="10" height="32" rx="5" transform="rotate(-50 10 42)" fill={color} />
          <rect x="0" y="55" width="10" height="30" rx="5" transform="rotate(-75 5 70)" fill={color} />
        </svg>
      </div>

      {/* Bottom-Left Burst */}
      <div
        style={{
          position: 'absolute',
          bottom: -24,
          left: -24,
          transform: `scale(${scale}) rotate(${rotation + 180}deg) translateY(${-float}px)`,
          transformOrigin: 'bottom left',
          opacity: interpolate(spr, [0, 1], [0, 0.95]),
        }}
      >
        <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
          <rect x="75" y="10" width="10" height="34" rx="5" transform="rotate(25 80 27)" fill={color} />
          <rect x="52" y="0" width="10" height="36" rx="5" transform="rotate(0 57 18)" fill={color} />
          <rect x="25" y="8" width="10" height="34" rx="5" transform="rotate(-25 30 25)" fill={color} />
          <rect x="5" y="26" width="10" height="32" rx="5" transform="rotate(-50 10 42)" fill={color} />
          <rect x="0" y="55" width="10" height="30" rx="5" transform="rotate(-75 5 70)" fill={color} />
        </svg>
      </div>
    </div>
  );
};
