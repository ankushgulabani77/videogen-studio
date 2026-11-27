import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

interface AIBubbleThumbnailProps {
  headlineTop?: string;
  headlineMain?: string;
  kicker?: string;
  proofBadge?: string;
}

export const AIBubbleThumbnail: React.FC<AIBubbleThumbnailProps> = ({
  headlineTop = 'THE $750B',
  headlineMain = 'AI CRASH',
  kicker = '2026 FINANCIAL AUDIT',
  proofBadge = 'THE DIRTY ACCOUNTING SECRET',
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#04070F',
        overflow: 'hidden',
      }}
    >
      {/* ── 1. CINEMATIC WALL STREET CRASH ATMOSPHERE ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
        }}
      >
        <Img
          src={staticFile('ai_bubble/images/wall_street_crash_bg.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.68) contrast(1.35) saturate(1.15)',
          }}
        />

        {/* Ambient Dark Gradient for Subject & Typography legibility */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to right, rgba(4, 7, 15, 0.35) 0%, rgba(4, 7, 15, 0.15) 30%, rgba(4, 7, 15, 0.75) 50%, rgba(4, 7, 15, 0.94) 70%, #04070F 100%)',
          }}
        />

        {/* Top and bottom subtle cinematic letterbox vignettes */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(4, 7, 15, 0.75) 0%, transparent 20%, transparent 68%, rgba(4, 7, 15, 0.90) 100%)',
          }}
        />
      </div>

      {/* ── 2. DYNAMIC RED STOCK PLUNGE CURVE & FINANCIAL CRISIS DEPTH (Z-INDEX 2) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        {/* Plunging Red Stock Market SVG Curve */}
        <svg
          width="1920"
          height="1080"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            filter: 'drop-shadow(0 0 25px rgba(255, 59, 48, 0.95)) drop-shadow(0 0 55px rgba(255, 59, 48, 0.50))',
          }}
        >
          {/* Subtle Grid Lines behind curve */}
          <line x1="880" y1="240" x2="1820" y2="240" stroke="rgba(255, 59, 48, 0.18)" strokeWidth="1.5" strokeDasharray="8 8" />
          <line x1="880" y1="440" x2="1820" y2="440" stroke="rgba(255, 59, 48, 0.18)" strokeWidth="1.5" strokeDasharray="8 8" />
          <line x1="880" y1="640" x2="1820" y2="640" stroke="rgba(255, 59, 48, 0.18)" strokeWidth="1.5" strokeDasharray="8 8" />

          {/* Glowing Plunge Curve Path */}
          <path
            d="M 880 230 C 1040 210, 1160 300, 1240 420 C 1300 520, 1340 670, 1540 760 L 1620 800"
            fill="none"
            stroke="#FF3B30"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Gradient Under Plunge Area */}
          <defs>
            <linearGradient id="plungeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255, 59, 48, 0.28)" />
              <stop offset="100%" stopColor="rgba(255, 59, 48, 0.00)" />
            </linearGradient>
          </defs>
          <path
            d="M 880 230 C 1040 210, 1160 300, 1240 420 C 1300 520, 1340 670, 1540 760 L 1620 800 L 1620 950 L 880 950 Z"
            fill="url(#plungeGrad)"
          />

          {/* Sharp Downward Arrow at end of plunge */}
          <polygon points="1635,808 1600,800 1618,775" fill="#FF3B30" />
          <circle cx="1620" cy="800" r="8" fill="#FFFFFF" />
          <circle cx="1620" cy="800" r="16" fill="none" stroke="#FF3B30" strokeWidth="2" opacity="0.75" />
        </svg>

        {/* Faint Red Market Tickers in the background */}
        <div
          style={{
            position: 'absolute',
            top: 205,
            right: 140,
            fontFamily: '"Space Mono", monospace',
            fontSize: 24,
            fontWeight: 800,
            color: 'rgba(255, 59, 48, 0.55)',
            letterSpacing: '0.12em',
            textShadow: '0 0 15px rgba(255, 59, 48, 0.4)',
          }}
        >
          NASD: NVDA ▼ -$750B
        </div>

        {/* Big percentage drop marker positioned right beside arrow */}
        <div
          style={{
            position: 'absolute',
            top: 760,
            right: 320,
            fontFamily: '"Space Mono", monospace',
            fontSize: 34,
            fontWeight: 900,
            color: '#FF453A',
            letterSpacing: '0.05em',
            textShadow: '0 0 20px rgba(255, 59, 48, 0.8), 0 2px 10px rgba(0,0,0,0.9)',
          }}
        >
          ▼ -48.6%
        </div>
      </div>

      {/* ── 3. AUTHENTIC REAL JENSEN HUANG CUTOUT (LEFT 54%) ── */}
      <div
        style={{
          position: 'absolute',
          bottom: -35,
          left: -40,
          width: '58%',
          height: '110%',
          zIndex: 5,
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <Img
          src={staticFile('ai_bubble/images/jensen_huang_cutout.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'bottom center',
            filter:
              'drop-shadow(0 30px 60px rgba(0,0,0,0.95)) drop-shadow(15px 0 45px rgba(255, 59, 48, 0.38)) drop-shadow(-10px 0 35px rgba(56, 189, 248, 0.20)) contrast(1.16) brightness(1.03)',
          }}
        />
      </div>

      {/* ── 4. MASSIVE HIGH-CTR VIRAL TYPOGRAPHY (RIGHT 46%) ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '49%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingRight: 70,
          paddingLeft: 10,
          zIndex: 10,
        }}
      >
        {/* High-Impact Tactile Crimson Pill Badge */}
        {kicker && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(229, 9, 20, 0.90)',
              border: '1.5px solid rgba(255, 255, 255, 0.40)',
              boxShadow: '0 4px 20px rgba(229, 9, 20, 0.55), 0 0 30px rgba(229, 9, 20, 0.25)',
              borderRadius: 30,
              padding: '8px 20px',
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                backgroundColor: '#FFFFFF',
                borderRadius: '50%',
                boxShadow: '0 0 10px #FFFFFF',
              }}
            />
            <span
              style={{
                fontFamily: '"Montserrat", "Arial Black", sans-serif',
                color: '#FFFFFF',
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              {kicker}
            </span>
          </div>
        )}

        {/* Line 1: Ultra-Bold White Impact */}
        <div
          style={{
            fontFamily: 'Impact, "Bebas Neue", "Arial Black", sans-serif',
            color: '#FFFFFF',
            fontSize: 142,
            lineHeight: 0.88,
            letterSpacing: '0.01em',
            textTransform: 'uppercase',
            textShadow:
              '0 4px 0 #000000, 0 8px 30px rgba(0,0,0,0.95), 0 16px 60px rgba(0,0,0,0.90)',
          }}
        >
          {headlineTop}
        </div>

        {/* Line 2: Electric Warning Yellow (Maximum High-CTR Eyeball Magnet) */}
        <div
          style={{
            fontFamily: 'Impact, "Bebas Neue", "Arial Black", sans-serif',
            color: '#FFE500',
            fontSize: 196,
            lineHeight: 0.86,
            letterSpacing: '0.01em',
            textTransform: 'uppercase',
            marginTop: 8,
            textShadow:
              '0 4px 0 #000000, 0 12px 35px rgba(0,0,0,0.95), 0 0 60px rgba(255, 229, 0, 0.45)',
          }}
        >
          {headlineMain}
        </div>

        {/* Tactical Evidence Seal / Proof Tag (Replacing the tiny 16-word sentence!) */}
        {proofBadge && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              marginTop: 26,
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(6, 12, 26, 0.85)',
              backdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(255, 255, 255, 0.25)',
              borderLeft: '6px solid #FF3B30',
              borderRadius: 12,
              padding: '12px 24px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.85)',
            }}
          >
            <div
              style={{
                backgroundColor: '#FF3B30',
                borderRadius: 6,
                padding: '5px 12px',
                color: '#FFFFFF',
                fontFamily: '"Space Mono", monospace',
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: '0.06em',
                boxShadow: '0 0 12px rgba(255, 59, 48, 0.6)',
              }}
            >
              FORM 10-K
            </div>
            <div
              style={{
                fontFamily: '"Montserrat", "Arial Black", sans-serif',
                color: '#FFFFFF',
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textShadow: '0 2px 10px rgba(0,0,0,0.9)',
              }}
            >
              {proofBadge}
            </div>
          </div>
        )}
      </div>

      {/* YouTube Safe Zone: Bottom-Right 240px x 140px is strictly clear for duration timestamp */}
    </AbsoluteFill>
  );
};
