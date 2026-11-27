import React from 'react';
import {
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { SoundbiteConfig } from '../types';

interface SoundbitePlayerProps {
  soundbite: SoundbiteConfig;
  durationInFrames: number;
}

export const SoundbitePlayer: React.FC<SoundbitePlayerProps> = ({
  soundbite,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Subtle continuous camera drift
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.035], {
    extrapolateRight: 'clamp',
  });

  // Clean fade in and fade out
  const opacity = interpolate(
    frame,
    [0, 12, durationInFrames - 12, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        width: 1920,
        height: 1080,
        backgroundColor: '#000000',
        overflow: 'hidden',
        opacity,
      }}
    >
      {/* 1080p CRF 18 Fast-Decode Video Playback */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile(soundbite.file)}
          volume={1.0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Cinematic Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.65) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* TOP LEFT: AUTHENTIC RECORDING BADGE */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 56,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(10, 14, 23, 0.88)',
          border: '1px solid rgba(255, 215, 0, 0.4)',
          borderRadius: 8,
          padding: '10px 20px',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: '#FF3B30',
          }}
        />
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: '#FFD700',
            textTransform: 'uppercase',
          }}
        >
          {soundbite.badge}
        </span>
      </div>

      {/* LOWER THIRD: SPEAKER & CONTEXT CHYRON */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          left: 56,
          backgroundColor: 'rgba(10, 14, 23, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderLeft: '6px solid #FFD700',
          borderRadius: '0 12px 12px 0',
          padding: '18px 28px',
          backdropFilter: 'blur(16px)',
          maxWidth: 900,
        }}
      >
        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 34,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            marginBottom: 4,
          }}
        >
          {soundbite.speaker}
        </div>
        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 20,
            fontWeight: 600,
            color: '#FFD700',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {soundbite.title}
        </div>
      </div>
    </div>
  );
};
