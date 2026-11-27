import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

const WHITE = '#FFFFFF';
const CORAL = '#FF6B4A';
const YELLOW = '#FACC15';
const DEEP_NAVY_BLACK = '#040814';

export const AiApocalypseThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: DEEP_NAVY_BLACK,
        overflow: 'hidden',
        fontFamily: '"Impact", "Bebas Neue", "Montserrat", "Arial Black", sans-serif',
      }}
    >
      {/* ─── 1. Deep Vignette Background ─── */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 75% 40%, rgba(255, 107, 74, 0.15) 0%, rgba(6, 12, 26, 0.95) 55%, #02040a 100%)',
        }}
      />

      {/* Background Subtle Tech Grid / Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          right: '5%',
          width: 750,
          height: 850,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 74, 0.18) 0%, rgba(56, 189, 248, 0.08) 50%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* ─── 2. SUBJECT: Real Sam Altman Senate Testimony (Left Side) ─── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: -40,
          width: 1080,
          height: 1080,
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile('ai_apocalypse/assets/images/altman_senate_portrait.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            filter: 'contrast(1.22) brightness(0.96) drop-shadow(0 20px 50px rgba(0,0,0,0.95))',
          }}
        />

        {/* Cinematic gradient merging his right side into dark negative space */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: 380,
            background:
              'linear-gradient(to right, transparent 0%, rgba(4, 8, 20, 0.85) 55%, rgba(4, 8, 20, 1) 100%)',
          }}
        />

        {/* Bottom edge shadow */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 160,
            background: 'linear-gradient(to top, rgba(2, 4, 10, 1) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ─── 3. TEXT HIERARCHY (Right 55% Dominance) ─── */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          right: 70,
          width: 900,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          zIndex: 20,
        }}
      >
        {/* Top Eyebrow Tag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: 'rgba(255, 107, 74, 0.20)',
            border: '1.5px solid #FF6B4A',
            padding: '6px 16px',
            borderRadius: '6px',
            marginBottom: '18px',
          }}
        >
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FF6B4A' }} />
          <span
            style={{
              fontFamily: "'Space Grotesk', -apple-system, sans-serif",
              fontSize: '18px',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            INVESTIGATIVE SPECIAL
          </span>
        </div>

        {/* Giant Power Headline */}
        <div
          style={{
            fontSize: '124px',
            lineHeight: '0.90',
            fontWeight: 900,
            color: WHITE,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            textShadow: '0 8px 30px rgba(0,0,0,0.95)',
          }}
        >
          THE AI
        </div>

        <div
          style={{
            fontSize: '118px',
            lineHeight: '0.90',
            fontWeight: 900,
            color: CORAL,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            textShadow: '0 8px 35px rgba(255, 107, 74, 0.45), 0 8px 25px rgba(0,0,0,0.95)',
          }}
        >
          APOCALYPSE
        </div>

        <div
          style={{
            fontSize: '136px',
            lineHeight: '0.92',
            fontWeight: 900,
            color: YELLOW,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            textShadow: '0 8px 35px rgba(250, 204, 21, 0.45), 0 8px 25px rgba(0,0,0,0.95)',
          }}
        >
          LIE
        </div>

        {/* Subtitle Pill Banner */}
        <div
          style={{
            marginTop: '28px',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.35)',
            borderLeft: '6px solid #FF6B4A',
            padding: '12px 22px',
            borderRadius: '8px',
          }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '24px',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.5px',
              textShadow: '0 2px 8px rgba(0,0,0,0.8)',
            }}
          >
            WHO REALLY PROFITS FROM THE FEAR?
          </span>
        </div>

        {/* Evidence Data Pill */}
        <div
          style={{
            marginTop: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '15px',
              fontWeight: 700,
              color: '#38BDF8',
              letterSpacing: '1px',
            }}
          >
            VALUATION: $965 BILLION &bull; REVENUE: $1 BILLION
          </span>
        </div>
      </div>

      {/* ─── 4. CHANNEL BRANDING (Bottom Left) ─── */}
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          left: 40,
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            backgroundColor: '#FF6B4A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(255, 107, 74, 0.5)',
          }}
        >
          <span style={{ fontSize: '20px', fontWeight: 800, color: '#FFFFFF' }}>D</span>
        </div>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '18px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '1.5px',
          }}
        >
          DREAMS UNTOLD
        </span>
      </div>
    </AbsoluteFill>
  );
};
