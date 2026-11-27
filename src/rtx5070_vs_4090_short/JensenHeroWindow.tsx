import React from 'react';
import { interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface JensenHeroWindowProps {
  videoSrc: string;
  height?: number;
  top?: number;
}

export const JensenHeroWindow: React.FC<JensenHeroWindowProps> = ({
  videoSrc,
  height = 1400,
  top = 70,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy Disney spring entrance on frame 0
  const spr = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.85, stiffness: 120 },
  });

  // Continuous subtle Ken Burns camera drift (1.0 -> 1.04)
  const scaleDrift = interpolate(frame % 900, [0, 900], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });

  return (
    <>
      {/* Ambient Stage Glow behind the main video (Zero GPU video-decoding overhead) */}
      <div
        style={{
          position: 'absolute',
          top,
          left: 28,
          right: 28,
          height,
          borderRadius: 36,
          background:
            'radial-gradient(circle at 50% 35%, rgba(118, 185, 0, 0.22) 0%, rgba(15, 23, 42, 0.75) 60%, transparent 100%)',
          filter: 'blur(50px)',
          transform: 'scale(1.06)',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />

      {/* Pure Cinematic Video Container (Single stream, 73% Screen Height) */}
      <div
        style={{
          position: 'absolute',
          top,
          left: 28,
          right: 28,
          height,
          borderRadius: 28,
          overflow: 'hidden',
          backgroundColor: '#0A0E17',
          border: '1.5px solid rgba(118, 185, 0, 0.35)',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.95), 0 0 40px rgba(118, 185, 0, 0.14)',
          transform: `scale(${interpolate(spr, [0, 1], [0.96, 1.0])})`,
          opacity: spr,
          zIndex: 20,
        }}
      >
        {/* Full-bleed Video Frame with subtle Ken Burns drift */}
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#000000',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: `scale(${scaleDrift})`,
              transformOrigin: 'center center',
            }}
          >
            <OffthreadVideo
              src={staticFile(videoSrc)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 18%',
              }}
              muted
            />
          </div>

          {/* Subtle Top & Bottom Cinematic Edge Vignette */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 80,
              background: 'linear-gradient(to bottom, rgba(7, 10, 16, 0.65) 0%, transparent 100%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 180,
              background: 'linear-gradient(to top, rgba(7, 10, 16, 0.85) 0%, transparent 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </>
  );
};
