// effects/CRTScanlines.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EFFECT BLOCK 6 — CRT Scanline Overlay
// Place above all other layers. Opacity 8-12%. Overlay blend mode.
// Slowly pans downward — barely perceptible motion.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { useCurrentFrame } from 'remotion';

interface CRTProps {
  opacity?: number;     // 0.08–0.12 recommended
  lineHeight?: number;  // px per scanline (2px line, 4px gap = 6)
}

export const CRTScanlines: React.FC<CRTProps> = ({
  opacity = 0.10,
  lineHeight = 6,
}) => {
  const frame = useCurrentFrame();
  // Drift 2px per second at 30fps
  const yOffset = (frame / 30) * 2;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'overlay',
        opacity,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: -lineHeight,
          bottom: -lineHeight,
          transform: `translateY(${yOffset % lineHeight}px)`,
          backgroundImage: `repeating-linear-gradient(
            to bottom,
            rgba(0,0,0,0.85) 0px,
            rgba(0,0,0,0.85) ${lineHeight * 0.33}px,
            transparent ${lineHeight * 0.33}px,
            transparent ${lineHeight}px
          )`,
          backgroundSize: `100% ${lineHeight}px`,
        }}
      />
    </div>
  );
};
