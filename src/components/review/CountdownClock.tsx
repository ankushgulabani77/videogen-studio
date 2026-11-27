// src/components/review/CountdownClock.tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO, DOC_PALETTE, DocumentaryTexture } from './DocumentaryTexture';

export const CountdownClock: React.FC<{
  seconds?: number;
  label?: string;
  darken?: boolean;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}> = ({ seconds = 3, label = '', darken = true, fadeInFrames = 6, fadeOutFrames = 6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, seconds - frame / fps);
  const n = Math.ceil(t);

  const fadeIn = Math.min(1, frame / Math.max(1, fadeInFrames));
  const remainingFrames = t * fps;
  const fadeOut = remainingFrames <= fadeOutFrames
    ? Math.max(0, remainingFrames / Math.max(1, fadeOutFrames))
    : 1;
  const opacity = Math.max(0, Math.min(1, fadeIn * fadeOut));

  // Subtle analog "breathing" instead of digital bounce
  const breathe = 1 + Math.sin(frame / 6) * 0.008;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: darken ? 'rgba(10,9,12,0.94)' : 'transparent',
        opacity,
        pointerEvents: 'none',
      }}
    >
      <DocumentaryTexture intensity={0.1} />
      <div style={{ textAlign: 'center', transform: `scale(${breathe})` }}>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 118,
            fontWeight: 500,
            color: DOC_PALETTE.paper,
            letterSpacing: -3,
            lineHeight: 1,
            textShadow: '0 2px 20px rgba(0,0,0,0.7)',
          }}
        >
          {n.toString().padStart(2, '0')}
        </div>
        {label && (
          <div
            style={{
              fontFamily: MONO,
              fontSize: 15,
              color: DOC_PALETTE.paperDim,
              marginTop: 12,
              letterSpacing: 3,
              textTransform: 'uppercase',
            }}
          >
            {label}
          </div>
        )}
      </div>
    </div>
  );
};
