import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

interface CinematicDocumentaryPhotoProps {
  imageSrc: string; // e.g. "photo_young_jensen.jpg" or "photo_trump_tarmac.jpg"
  title: string;
  badge?: string;
  subtitle?: string;
  direction?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right';
}

export const CinematicDocumentaryPhoto: React.FC<CinematicDocumentaryPhotoProps> = ({
  imageSrc,
  title,
  badge = 'ARCHIVAL DOCUMENTARY PHOTOGRAPH',
  subtitle,
  direction = 'zoom-in',
}) => {
  const frame = useCurrentFrame();

  // Continuous smooth Ken Burns motion (Zero Frozen Images!)
  const scale =
    direction === 'zoom-out'
      ? interpolate(frame, [0, 300], [1.08, 1.0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : interpolate(frame, [0, 300], [1.0, 1.08], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  const translateX =
    direction === 'pan-left'
      ? interpolate(frame, [0, 300], [0, -25])
      : direction === 'pan-right'
      ? interpolate(frame, [0, 300], [-25, 0])
      : interpolate(frame, [0, 300], [0, -10]);

  const translateY = interpolate(frame, [0, 300], [0, -5]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#090B10', overflow: 'hidden' }}>
      {/* 1. The Moving Photo with Ken Burns scale & pan */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          transformOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile(`jensen_hit/assets/images/${imageSrc}`)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.04) brightness(0.92)',
          }}
        />
      </div>

      {/* 2. Cinematic Vignette & Edge Shadow */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3. Top Broadcast Telemetry Pill */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 64,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 18px',
          background: 'rgba(8, 12, 18, 0.88)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 4,
          backdropFilter: 'blur(12px)',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#00E5FF',
            boxShadow: '0 0 10px #00E5FF',
          }}
        />
        <span
          style={{
            fontFamily: 'SF Pro Display, -apple-system, system-ui, sans-serif',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.14em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          {badge}
        </span>
      </div>

      {/* 4. Bottom Lower-Third Archival Caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 56,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          maxWidth: 960,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignSelf: 'flex-start',
            padding: '10px 22px',
            background: 'rgba(8, 12, 20, 0.92)',
            borderLeft: '4px solid #76B900', // NVIDIA signature green
            borderRadius: '0 6px 6px 0',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span
            style={{
              fontFamily: 'SF Pro Display, -apple-system, system-ui, sans-serif',
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: '0.02em',
              color: '#FFFFFF',
            }}
          >
            {title}
          </span>
        </div>

        {subtitle && (
          <div
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              padding: '6px 18px',
              background: 'rgba(12, 16, 24, 0.85)',
              borderRadius: 4,
              backdropFilter: 'blur(12px)',
              marginLeft: 4,
            }}
          >
            <span
              style={{
                fontFamily: 'SF Pro Display, -apple-system, system-ui, sans-serif',
                fontSize: 15,
                fontWeight: 500,
                color: 'rgba(255, 255, 255, 0.75)',
                letterSpacing: '0.03em',
              }}
            >
              {subtitle}
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
