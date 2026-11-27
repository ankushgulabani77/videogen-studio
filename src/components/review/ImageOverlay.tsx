// src/components/review/ImageOverlay.tsx
// Universal PNG overlay with lens vignette for documentary feel.
// Uses Remotion Img for proper asset preloading.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useCurrentFrame, interpolate } from 'remotion';
import { LensVignette } from './DocumentaryTexture';

export const ImageOverlay: React.FC<{
  path: string;       // /assets/... relative to /public
  opacity?: number;
  width?: number;
  height?: number;
  fadeIn?: number;    // frames to fade in (default 12)
}> = ({
  path,
  opacity = 1,
  width = 1280,
  height = 720,
  fadeIn = 12,
}) => {
  const frame = useCurrentFrame();
  const fo = interpolate(frame, [0, Math.max(1, fadeIn)], [0, opacity], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        opacity: fo,
      }}
    >
      <div style={{ position: 'relative', width, height }}>
        <Img
          src={staticFile(path)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            // Slight desaturation + contrast lift = editorial/documentary look
            filter: 'drop-shadow(0 12px 50px rgba(0,0,0,0.65)) contrast(1.05) saturate(0.88)',
            borderRadius: 4,
            border: '1px solid rgba(201,192,166,0.12)',
          }}
        />
        {/* Lens vignette makes every image feel photographed, not rendered */}
        <LensVignette intensity={0.22} />
      </div>
    </AbsoluteFill>
  );
};
