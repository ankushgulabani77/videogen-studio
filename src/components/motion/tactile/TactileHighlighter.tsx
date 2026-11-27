import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface TactileHighlighterProps {
  startFrame?: number;
  durationFrames?: number;
  color?: string; // e.g. '#FFE600' (highlighter yellow), '#38BDF8' (cyan), '#FF6B6B' (coral)
  height?: number;
  width?: number | string;
  style?: React.CSSProperties;
  wobbleIntensity?: number; // 1 to 6
  quantizeFps?: number; // e.g. 12 or 15 for hand-drawn cadence
}

/**
 * Hand-Drawn Inking Highlighter with SVG Displacement & Stop-Motion Cadence
 * Eliminates the digital 'clean rectangle' look by simulating wet ink bleeding into paper fibers.
 */
export const TactileHighlighter: React.FC<TactileHighlighterProps> = ({
  startFrame = 0,
  durationFrames = 25,
  color = '#FFE600',
  height = 24,
  width = '100%',
  style = {},
  wobbleIntensity = 3.5,
  quantizeFps = 12,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Quantize frame to achieve that organic 12fps/15fps Vox/Johnny Harris hand-drawn cadence
  const step = Math.max(1, Math.round(fps / quantizeFps));
  const activeFrame = Math.max(0, rawFrame - startFrame);
  const quantizedFrame = Math.floor(activeFrame / step) * step;

  // Spring progression
  const sweepProgress = spring({
    frame: quantizedFrame,
    fps,
    config: {
      stiffness: 180,
      damping: 24,
      mass: 0.8,
    },
    durationInFrames: durationFrames,
  });

  const progressPct = interpolate(sweepProgress, [0, 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Unique filter ID per instance
  const filterId = `hand-drawn-ink-${startFrame}-${Math.round(height)}`;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        width,
        height,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
        }}
      >
        <defs>
          <filter id={filterId} x="-10%" y="-20%" width="120%" height="140%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.04"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={wobbleIntensity}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {/* Highlighter stroke with clipped reveal and organic rough edge */}
        <rect
          x="0"
          y="0"
          width={`${progressPct}%`}
          height={height}
          rx={3}
          fill={color}
          opacity={0.88}
          filter={`url(#${filterId})`}
          style={{
            mixBlendMode: 'multiply',
          }}
        />
      </svg>
    </div>
  );
};
