import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export interface PhotoTickItem {
  src: string;
  caption?: string;
  sourceTag?: string;
}

interface RapidPhotoTickSequenceProps {
  photos: PhotoTickItem[];
  durationInFrames: number;
  framesPerPhoto?: number; // if set, each photo gets this exact duration
  zoomIntensity?: number;
}

export const RapidPhotoTickSequence: React.FC<RapidPhotoTickSequenceProps> = ({
  photos,
  durationInFrames,
  framesPerPhoto,
  zoomIntensity = 1.06,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!photos || photos.length === 0) return null;

  // Calculate duration per photo for rapid visceral tick-tick-tick rhythm
  const perPhotoDuration = framesPerPhoto || Math.max(12, Math.floor(durationInFrames / photos.length));
  const photoIndex = Math.floor(frame / perPhotoDuration);
  const activeIndex = photoIndex % photos.length;
  const photoFrame = frame % perPhotoDuration;
  const currentPhoto = photos[activeIndex];

  // Alternating push-in and pull-out per photo for visceral documentary movement
  const isEven = photoIndex % 2 === 0;
  const scale = isEven
    ? interpolate(photoFrame, [0, perPhotoDuration], [1.0, zoomIntensity], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : interpolate(photoFrame, [0, perPhotoDuration], [zoomIntensity, 1.0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  // Camera flash on the first 2 frames of every cut
  const flashOpacity = interpolate(photoFrame, [0, 1, 3], [0.30, 0.12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#070C16' }}>
      {/* Background Image with Rich Editorial Contrast (Zero Black Background) */}
      <Img
        src={staticFile(currentPhoto.src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          filter: 'contrast(1.06) brightness(0.96) saturate(1.05)',
        }}
      />

      {/* Documentary Vignette Wash */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 55%, rgba(6, 11, 22, 0.35) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Camera Cut Flash (1-2 frames) */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#FFFFFF',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Tactical Archival Corner Stamp */}
      {currentPhoto.caption && (
        <div
          style={{
            position: 'absolute',
            bottom: 180, // strictly above YouTube 160px safe zone
            right: 80,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#14171F',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            borderRight: '4px solid #D97706',
            padding: '8px 16px',
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.85)',
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#D97706',
              boxShadow: '0 0 6px #D97706',
            }}
          />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '11px',
              fontWeight: 800,
              color: '#FAF7F0',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            {currentPhoto.caption}
          </span>
          {currentPhoto.sourceTag && (
            <>
              <span style={{ color: 'rgba(255, 255, 255, 0.35)', fontSize: '10px' }}>//</span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '10px',
                  color: '#D97706',
                  fontWeight: 800,
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                }}
              >
                {currentPhoto.sourceTag}
              </span>
            </>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
