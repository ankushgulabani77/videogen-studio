import React from 'react';
import { useCurrentFrame, Img, interpolate, staticFile } from 'remotion';

interface RapidPhotoTickSequenceProps {
  photos: string[];
  framesPerPhoto?: number;
  totalFrames: number;
}

export const RapidPhotoTickSequence: React.FC<RapidPhotoTickSequenceProps> = ({
  photos, framesPerPhoto = 22, totalFrames
}) => {
  const frame = useCurrentFrame();
  // CRITICAL: % photos.length prevents black screen freeze
  const photoIndex = Math.floor(frame / framesPerPhoto) % photos.length;
  const frameWithinPhoto = frame % framesPerPhoto;
  
  const isPushIn = photoIndex % 2 === 0;
  const progress = frameWithinPhoto / framesPerPhoto;
  const scale = isPushIn
    ? interpolate(progress, [0, 1], [1.0, 1.09])
    : interpolate(progress, [0, 1], [1.09, 1.0]);
    
  const flashOpacity = interpolate(frameWithinPhoto, [0, 1, 2, 3], [0.25, 0.12, 0.0, 0.0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
  });
  
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#070C16', overflow: 'hidden', position: 'relative' }}>
      <div style={{ width: '100%', height: '100%', transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <Img
          src={staticFile(photos[photoIndex])}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) brightness(0.96) saturate(1.05)' }}
        />
      </div>
      {/* Vignette — HARD CAP 0.35 */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 55%, rgba(6, 11, 22, 0.35) 100%)' }} />
      {/* Camera flash on cut */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFFFFF', opacity: flashOpacity }} />
    </div>
  );
};
