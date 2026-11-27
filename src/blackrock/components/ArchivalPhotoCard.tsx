import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, Img, staticFile } from 'remotion';

export const ArchivalPhotoCard: React.FC<{
  src: string;
  caption: string;
  subcaption?: string;
  from?: number;
}> = ({ src, caption, subcaption, from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 15,
      }}
    >
      {/* Cinematic Blurred Background */}
      <div
        style={{
          position: 'absolute',
          inset: -20,
          filter: 'blur(30px) brightness(0.6)',
          transform: 'scale(1.1)',
        }}
      >
        <Img
          src={staticFile(src)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* 3D Tilted Archival Card */}
      <div
        style={{
          position: 'relative',
          transform: `scale(${appear}) rotateY(-3deg) rotateX(1deg)`,
          opacity: appear,
          backgroundColor: '#FFFFFF',
          padding: 16,
          borderRadius: 18,
          boxShadow: '0 30px 70px -15px rgba(0,0,0,0.5), 0 10px 30px rgba(0,0,0,0.2)',
          border: '1px solid rgba(255,255,255,0.2)',
          maxWidth: 720,
          zIndex: 10,
        }}
      >
        <div style={{ borderRadius: 12, overflow: 'hidden', height: 440, backgroundColor: '#1E293B' }}>
          <Img
            src={staticFile(src)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ padding: '16px 12px 6px' }}>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 800,
              fontSize: 24,
              color: '#0F172A',
            }}
          >
            {caption}
          </div>
          {subcaption && (
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: 16,
                color: '#64748B',
                marginTop: 4,
              }}
            >
              {subcaption}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
