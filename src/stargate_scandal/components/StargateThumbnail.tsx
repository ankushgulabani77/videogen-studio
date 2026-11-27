import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

export const StargateThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#060C1A',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Background Subtle Tech Atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 25% 45%, rgba(255, 107, 74, 0.15) 0%, transparent 60%), radial-gradient(circle at 80% 30%, rgba(56, 189, 248, 0.12) 0%, transparent 50%)',
          zIndex: 1,
        }}
      />

      {/* LEFT 55%: Real Press Face & Tension Visual */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '56%',
          height: '100%',
          overflow: 'hidden',
          zIndex: 2,
        }}
      >
        <Img
          src={staticFile('stargate/images/satya_nadella.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 15%',
            filter: 'contrast(1.15) brightness(0.92) saturate(1.1)',
          }}
        />

        {/* Right edge shadow gradient to blend into dark right side */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to right, transparent 50%, rgba(6, 12, 26, 0.8) 80%, #060C1A 100%)',
          }}
        />

        {/* Bottom edge shadow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(6, 12, 26, 0.9) 0%, transparent 35%)',
          }}
        />

        {/* Real Person Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 60,
            backgroundColor: 'rgba(6, 12, 26, 0.85)',
            border: '1.5px solid rgba(255, 107, 74, 0.6)',
            borderRadius: 12,
            padding: '10px 20px',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#FF6B4A',
              boxShadow: '0 0 10px #FF6B4A',
            }}
          />
          <div>
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
              }}
            >
              SATYA NADELLA · MICROSOFT
            </div>
            <div style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: 12, fontWeight: 600 }}>
              $100B Supercomputer Disagreement
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT 45%: Giant Impact Headline */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '46%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingRight: 80,
          paddingLeft: 30,
          zIndex: 3,
        }}
      >
        {/* Brand Tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              fontSize: 15,
              fontWeight: 900,
              letterSpacing: '1.5px',
              padding: '6px 16px',
              borderRadius: 20,
              textTransform: 'uppercase',
              boxShadow: '0 4px 16px rgba(255, 107, 74, 0.4)',
            }}
          >
            DREAMS UNTOLD
          </div>
          <div
            style={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            INVESTIGATIVE REPORT
          </div>
        </div>

        {/* Massive 3-Line Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 102,
              fontWeight: 900,
              letterSpacing: '-2px',
              textShadow: '0 4px 20px rgba(0,0,0,0.95)',
            }}
          >
            THE $100B
          </span>

          <span
            style={{
              color: '#FF5020',
              fontSize: 132,
              fontWeight: 900,
              letterSpacing: '-3px',
              textShadow: '0 4px 30px rgba(255, 80, 32, 0.65)',
              marginTop: 4,
            }}
          >
            STARGATE
          </span>

          <span
            style={{
              color: '#FFFFFF',
              fontSize: 106,
              fontWeight: 900,
              letterSpacing: '-2px',
              textShadow: '0 4px 20px rgba(0,0,0,0.95)',
              marginTop: 4,
            }}
          >
            SCANDAL
          </span>
        </div>

        {/* Sub-hook */}
        <div
          style={{
            marginTop: 26,
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.5px',
            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          }}
        >
          OpenAI & Microsoft's Secret Compute Battle
        </div>

        {/* Data Badges Row */}
        <div style={{ display: 'flex', gap: 14, marginTop: 28 }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              border: '1.5px solid rgba(255, 255, 255, 0.3)',
              borderRadius: 10,
              padding: '8px 16px',
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.8px',
            }}
          >
            5 GIGAWATTS
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              border: '1.5px solid rgba(255, 255, 255, 0.3)',
              borderRadius: 10,
              padding: '8px 16px',
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.8px',
            }}
          >
            1M+ GPUS
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255, 107, 74, 0.25)',
              border: '1.5px solid #FF6B4A',
              borderRadius: 10,
              padding: '8px 16px',
              color: '#FF8A65',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.8px',
            }}
          >
            NUCLEAR POWER
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

