import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { TOKENS } from '../types';

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 90,
        left: 100,
        right: 100,
        backgroundColor: TOKENS.GLASS_BG,
        backdropFilter: 'blur(35px) saturate(190%)',
        WebkitBackdropFilter: 'blur(35px) saturate(190%)',
        border: TOKENS.GLASS_BORDER,
        borderLeft: `6px solid ${TOKENS.PEACH}`,
        borderRadius: 20,
        padding: '36px 48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transform: `translateY(${interpolate(entrance, [0, 1], [30, 0])}px)`,
        opacity: interpolate(entrance, [0, 1], [0, 1]),
        boxShadow: 'none',
        zIndex: 30,
      }}
    >
      <div>
        {/* Brand identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              overflow: 'hidden',
              border: `2px solid ${TOKENS.PEACH}`,
              boxShadow: '0 0 16px rgba(255, 107, 74, 0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#000000',
            }}
          >
            <Img
              src={staticFile('images/channel_logo.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div>
            <div style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 900, letterSpacing: '1px' }}>
              DREAMS UNTOLD
            </div>
            <div style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: 13, fontWeight: 600 }}>
              INVESTIGATIVE DOCUMENTARIES · TECHNOLOGY & SOVEREIGN POWER
            </div>
          </div>
        </div>

        <h2
          style={{
            margin: '10px 0 6px 0',
            color: '#FFFFFF',
            fontSize: 34,
            fontWeight: 900,
            fontFamily: 'Inter, sans-serif',
            textShadow: '0 2px 12px rgba(0,0,0,0.85)',
          }}
        >
          Who Controls the Future of Intelligence?
        </h2>

        <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.85)', fontSize: 17, fontWeight: 500 }}>
          Next Investigation: Inside the secret race to monopolize the world’s power grid.
        </p>
      </div>

      {/* Subscribe Button */}
      <div
        style={{
          backgroundColor: TOKENS.PEACH,
          padding: '18px 36px',
          borderRadius: 32,
          boxShadow: '0 4px 24px rgba(255, 107, 74, 0.55)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          cursor: 'pointer',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <span style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 800, letterSpacing: '0.8px' }}>
          SUBSCRIBE
        </span>
      </div>
    </div>
  );
};

