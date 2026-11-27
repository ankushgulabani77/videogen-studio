import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

// ─────────────────────────────────────────────────────────────────────────────
// MASTER PROFESSIONAL DOCUMENTARY THUMBNAIL (100% REAL ASSETS · ZERO AI LOOK)
// Design Standard: MagnatesMedia / Vox / Johnny Harris / Bloomberg Originals
// ─────────────────────────────────────────────────────────────────────────────

const WHITE = '#FFFFFF';
const YELLOW = '#FFE600'; // High-voltage caution yellow
const CRIMSON = '#E50914'; // Netflix documentary red
const NAVY_BLACK = '#030712'; // Deep midnight void

export const MetaMuseThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: NAVY_BLACK,
        overflow: 'hidden',
        fontFamily: '"Impact", "Bebas Neue", "Montserrat", "Arial Black", sans-serif',
      }}
    >
      {/* ─── 1. CINEMATIC BACKGROUND ────────────────────────────────────── */}
      {/* Deep gradient wash */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 35% 45%, rgba(15, 30, 65, 0.75) 0%, rgba(3, 7, 18, 0.95) 60%, #010206 100%)',
        }}
      />

      {/* Cyber Datacenter Grid & Subtle Blue Ambience */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.8,
        }}
      />

      {/* Keylight glow behind Zuckerberg */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          left: '8%',
          width: 650,
          height: 750,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(24, 119, 242, 0.10) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Red tension glow behind typography */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: 750,
          height: 600,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(229, 9, 20, 0.14) 0%, rgba(255, 107, 74, 0.08) 45%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* ─── 2. DREAMS UNTOLD BRAND WATERMARK (Top-Left) ────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: 45,
          left: 55,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid #FF6B4A',
            boxShadow: '0 0 16px rgba(255, 107, 74, 0.60)',
            backgroundColor: '#000000',
            flexShrink: 0,
          }}
        >
          <Img
            src={staticFile('images/channel_logo.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              color: '#FFFFFF',
              fontFamily: '"Montserrat", "Inter", sans-serif',
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0,0,0,0.95)',
            }}
          >
            DREAMS UNTOLD
          </span>
          <span
            style={{
              color: '#FF6B4A',
              fontFamily: '"Montserrat", "Inter", sans-serif',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            INVESTIGATION
          </span>
        </div>
      </div>

      {/* ─── 3. OFFICIAL MUSE BRAND LOGO (Top-Right) ────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          right: 65,
          zIndex: 40,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontFamily: '"Brush Script MT", "Caveat", "Segoe Script", cursive',
            fontSize: 70,
            color: '#1877F2',
            fontWeight: 700,
            lineHeight: 0.8,
            textShadow: '0 0 25px rgba(24, 119, 242, 0.70), 0 2px 8px #000',
            fontStyle: 'italic',
          }}
        >
          m
        </span>
        <span
          style={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: 18,
            color: '#38BDF8',
            fontWeight: 800,
            letterSpacing: '5px',
            textTransform: 'uppercase',
            textShadow: '0 2px 8px #000',
          }}
        >
          muse
        </span>
      </div>

      {/* ─── 4. SUBJECT LAYER 1: MARK ZUCKERBERG (Real Editorial Photo) ─── */}
      <div
        style={{
          position: 'absolute',
          bottom: -40,
          left: 40,
          width: 760,
          height: 1040,
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile('images/zuck_real_cutout.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'bottom left',
            filter:
              'contrast(1.22) brightness(0.96) drop-shadow(0 20px 50px rgba(0,0,0,0.95)) drop-shadow(0 0 35px rgba(56, 189, 248, 0.20))',
          }}
        />

        {/* Right edge shadow blend into background */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: 200,
            background:
              'linear-gradient(to right, transparent 0%, rgba(3, 7, 18, 0.85) 65%, rgba(3, 7, 18, 1) 100%)',
          }}
        />

        {/* Bottom edge shadow */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 160,
            background: 'linear-gradient(to top, rgba(1, 2, 6, 1) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ─── 5. SUBJECT LAYER 2: THE REAL MUSE MASCOT (Foreground) ──────── */}
      <div
        style={{
          position: 'absolute',
          bottom: -20,
          left: 450,
          width: 480,
          height: 660,
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile('images/mascot_clean.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'bottom center',
            filter:
              'contrast(1.15) brightness(1.02) drop-shadow(0 15px 40px rgba(0,0,0,0.95)) drop-shadow(0 0 25px rgba(255, 107, 74, 0.25))',
          }}
        />

        {/* Bottom edge soft blend */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 110,
            background: 'linear-gradient(to top, rgba(1, 2, 6, 0.95) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ─── 6. THE TYPOGRAPHY ASSEMBLY (Right 55%) ─────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: 70,
          transform: 'translateY(-50%)',
          width: 890,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          zIndex: 30,
        }}
      >
        {/* Top Audit Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(229, 9, 20, 0.22)',
            border: '2px solid rgba(229, 9, 20, 0.85)',
            boxShadow: '0 0 25px rgba(229, 9, 20, 0.40)',
            borderRadius: 8,
            padding: '7px 20px',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#E50914',
              boxShadow: '0 0 10px #E50914',
            }}
          />
          <span
            style={{
              color: '#FFFFFF',
              fontFamily: '"Montserrat", "Arial Black", sans-serif',
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              textShadow: '0 2px 6px rgba(0,0,0,0.9)',
            }}
          >
            2026 PRIVACY AUDIT
          </span>
        </div>

        {/* Line 1: TOTAL (Pure Crisp White) */}
        <div
          style={{
            fontSize: 205,
            fontWeight: 900,
            color: WHITE,
            lineHeight: 0.82,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            textShadow:
              '0 4px 0 #000000, 0 10px 30px rgba(0,0,0,0.98), 0 0 45px rgba(255,255,255,0.25)',
            filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.95))',
          }}
        >
          TOTAL
        </div>

        {/* Line 2: CONTROL (Electric High-Voltage Yellow) */}
        <div
          style={{
            fontSize: 205,
            fontWeight: 900,
            color: YELLOW,
            lineHeight: 0.82,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            textShadow:
              '0 4px 0 #000000, 0 10px 30px rgba(0,0,0,0.98), 0 0 55px rgba(255, 230, 0, 0.45)',
            filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.95))',
            marginBottom: 24,
          }}
        >
          CONTROL
        </div>

        {/* Line 3: High-Intensity Crimson Sub-Pill: ON YOUR LIFE */}
        <div
          style={{
            backgroundColor: CRIMSON,
            borderRadius: 10,
            padding: '12px 30px',
            boxShadow:
              '0 8px 30px rgba(229, 9, 20, 0.65), 0 2px 8px rgba(0,0,0,0.8), inset 0 1px 2px rgba(255,255,255,0.3)',
            border: '2px solid rgba(255, 255, 255, 0.35)',
            marginBottom: 26,
          }}
        >
          <span
            style={{
              color: '#FFFFFF',
              fontFamily: '"Impact", "Bebas Neue", "Arial Black", sans-serif',
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              textShadow: '0 3px 10px rgba(0,0,0,0.85)',
            }}
          >
            ON YOUR LIFE
          </span>
        </div>

        {/* Line 4: Official Vector Brand Icons Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          {/* Official Facebook Vector Icon */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              backgroundColor: '#1877F2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow:
                '0 8px 25px rgba(24, 119, 242, 0.65), 0 2px 8px rgba(0,0,0,0.8)',
              border: '2.5px solid rgba(255, 255, 255, 0.95)',
              flexShrink: 0,
            }}
          >
            <svg width="44" height="44" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </div>

          {/* Official Instagram Vector Icon */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background:
                'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow:
                '0 8px 25px rgba(221, 42, 123, 0.65), 0 2px 8px rgba(0,0,0,0.8)',
              border: '2.5px solid rgba(255, 255, 255, 0.95)',
              flexShrink: 0,
            }}
          >
            <svg
              width="42"
              height="42"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </div>

          {/* Label next to icons */}
          <span
            style={{
              color: 'rgba(255, 255, 255, 0.75)',
              fontFamily: '"Montserrat", sans-serif',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textShadow: '0 2px 8px #000',
            }}
          >
            SURVEILLANCE SWARM
          </span>
        </div>
      </div>

      {/* ─── 7. YOUTUBE SAFE ZONE ────────────────────────────────────────── */}
      {/* Bottom right 300px x 140px is intentionally clear for YouTube video timestamp */}
    </AbsoluteFill>
  );
};
