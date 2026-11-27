import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';

export const BlackRockBrandIntro: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localF = Math.max(0, frame - from);

  const titleSpring = spring({ frame: localF, fps, config: { damping: 16, stiffness: 220 } });
  const opacity = interpolate(localF, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const bgZoom = interpolate(localF, [0, 280], [1.0, 1.06], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* Background Visual: 50 Hudson Yards HQ with subtle cinematic drift */}
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${bgZoom})` }}>
        <Img
          src={staticFile('blackrock/images/blackrock_hq_flags_AP.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* Cinematic Gradient Vignette masking watermark */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.70) 12%, rgba(0, 0, 0, 0.25) 35%, transparent 65%)',
          }}
        />
      </div>

      {/* Cinematic Documentary Header Layout (Top-Framed for Subtitle Clearance) */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 80,
          right: 80,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        {/* Left Side: Brand Identity & Title encased in Obsidian Dark Glass */}
        <div
          style={{
            transform: `translateY(${(1 - titleSpring) * 25}px)`,
            opacity,
            backgroundColor: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            borderRadius: 24,
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            borderLeft: '5px solid #FF6B4A',
            boxShadow: 'none',
            padding: '24px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            maxWidth: 740,
          }}
        >
          {/* Top Metadata Tag */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                backgroundColor: '#FF6B4A',
                color: '#FFFFFF',
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontWeight: 900,
                fontSize: 19,
                letterSpacing: '0.12em',
                padding: '8px 18px',
                borderRadius: 8,
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              }}
            >
              INVESTIGATIVE DOSSIER
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                color: '#FFFFFF',
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontWeight: 800,
                fontSize: 19,
                letterSpacing: '0.04em',
                padding: '8px 18px',
                borderRadius: 8,
                border: '1.5px solid rgba(255, 255, 255, 0.35)',
                textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
              }}
            >
              50 HUDSON YARDS · NEW YORK
            </div>
          </div>

          {/* Liquid Glass Brand Logo Card */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              borderRadius: 12,
              padding: '10px 20px',
              display: 'inline-flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              boxShadow: 'none',
            }}
          >
            <Img
              src={staticFile('blackrock/logos/blackrock_logo_white.svg')}
              style={{ height: 32, objectFit: 'contain' }}
            />
          </div>

          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 40,
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.6)',
            }}
          >
            The World's Largest Asset Manager
          </div>
        </div>

        {/* Right Side: Key Telemetry Metric in Obsidian Dark Glass */}
        <div
          style={{
            transform: `translateY(${(1 - titleSpring) * 25}px)`,
            opacity,
            backgroundColor: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            borderRadius: 24,
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            borderLeft: '5px solid #FF6B4A',
            padding: '24px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            boxShadow: 'none',
            maxWidth: 460,
          }}
        >
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', letterSpacing: '0.08em', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            GLOBAL ASSETS UNDER MANAGEMENT
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 50, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.03em', lineHeight: 1, textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
            $10.65T
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginTop: 4, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0, 0, 0, 0.5)' }}>
            Larger than the economies of Japan, Germany & UK combined
          </span>
        </div>
      </div>
    </div>
  );
};
