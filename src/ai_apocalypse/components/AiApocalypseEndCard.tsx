import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';

export const AiApocalypseEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const translateY = interpolate(entrance, [0, 1], [30, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: 80,
        right: 80,
        backgroundColor: 'rgba(6, 12, 26, 0.88)',
        backdropFilter: 'blur(35px) saturate(190%)',
        WebkitBackdropFilter: 'blur(35px) saturate(190%)',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '6px solid #FF6B4A',
        borderRadius: 24,
        padding: '36px 48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transform: `translateY(${translateY}px)`,
        opacity,
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.85)',
        zIndex: 30,
      }}
    >
      <div>
        {/* Brand identity with Official Glowing Brain/Circuit Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2.5px solid #FF6B4A',
              boxShadow: '0 0 20px rgba(255, 107, 74, 0.70)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#000000',
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile('images/channel_logo.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Impact', 'Bebas Neue', sans-serif",
                color: '#FFFFFF',
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: '2px',
                textShadow: '0 2px 12px rgba(0,0,0,0.9)',
              }}
            >
              DREAMS UNTOLD
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                color: '#D97706',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}
            >
              INVESTIGATIVE DOCUMENTARIES &bull; TECHNOLOGY &amp; SOVEREIGN POWER
            </div>
          </div>
        </div>

        <h2
          style={{
            margin: '12px 0 8px 0',
            color: '#FFFFFF',
            fontSize: 36,
            fontWeight: 900,
            fontFamily: "'Georgia', 'Playfair Display', serif",
            textShadow: '0 2px 12px rgba(0,0,0,0.85)',
          }}
        >
          Do Not Fear The Intelligence. Fear The Monopoly.
        </h2>

        <p
          style={{
            margin: 0,
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: 17,
            fontWeight: 500,
            fontFamily: "'Space Mono', monospace",
            letterSpacing: '0.5px',
          }}
        >
          Next Investigation: Inside the secret race to monopolize the world’s power grid.
        </p>
      </div>

      {/* Subscribe Button */}
      <div
        style={{
          backgroundColor: '#FF6B4A',
          padding: '20px 42px',
          borderRadius: 40,
          boxShadow: '0 6px 28px rgba(255, 107, 74, 0.65)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          flexShrink: 0,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: '1px',
            fontFamily: "'Impact', 'Bebas Neue', sans-serif",
          }}
        >
          SUBSCRIBE
        </span>
      </div>
    </div>
  );
};
