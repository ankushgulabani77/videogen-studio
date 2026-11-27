import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

export const AiTaxThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06090F',
        color: '#FFFFFF',
        fontFamily: "'Anton', 'Impact', sans-serif",
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Background Subtle Tech Ambiance & Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '15%',
          width: '800px',
          height: '800px',
          background:
            'radial-gradient(circle, rgba(239, 68, 68, 0.22) 0%, rgba(139, 92, 246, 0.12) 45%, transparent 70%)',
          filter: 'blur(80px)',
          zIndex: 1,
        }}
      />

      {/* Grid texture overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          zIndex: 2,
        }}
      />

      {/* Left Visual: Hand Holding Real iPhone Keynote */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '950px',
          height: '1080px',
          zIndex: 5,
          overflow: 'hidden',
          WebkitMaskImage: 'linear-gradient(90deg, black 70%, transparent 98%)',
          maskImage: 'linear-gradient(90deg, black 70%, transparent 98%)',
        }}
      >
        <Img
          src={staticFile('ai_tax/assets/real_images/iphone_keynote_hand_1080p.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 50%',
            filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.95)) contrast(110%)',
          }}
        />
      </div>

      {/* Tactile Price Shock Badge */}
      <div
        style={{
          position: 'absolute',
          bottom: '230px',
          left: '560px',
          zIndex: 12,
          backgroundColor: 'rgba(12, 17, 28, 0.95)',
          backdropFilter: 'blur(25px)',
          WebkitBackdropFilter: 'blur(25px)',
          border: '2px solid rgba(255, 255, 255, 0.35)',
          borderLeft: '8px solid #EF4444',
          borderRadius: '20px',
          padding: '22px 30px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.95), 0 0 35px rgba(239, 68, 68, 0.35)',
          transform: 'rotate(3deg)',
        }}
      >
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: '15px',
            fontWeight: 900,
            color: '#94A3B8',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: '4px',
          }}
        >
          NEW RETAIL SURCHARGE
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
          <span
            style={{
              fontFamily: 'Impact, sans-serif',
              fontSize: '42px',
              color: '#64748B',
              textDecoration: 'line-through',
              textDecorationColor: '#EF4444',
            }}
          >
            $999
          </span>
          <span
            style={{
              fontFamily: 'Impact, sans-serif',
              fontSize: '64px',
              color: '#FFFFFF',
              letterSpacing: '1px',
            }}
          >
            $1,399
          </span>
        </div>
        <div
          style={{
            display: 'inline-block',
            marginTop: '10px',
            backgroundColor: '#EF4444',
            color: '#FFFFFF',
            fontFamily: 'Impact, sans-serif',
            fontSize: '24px',
            letterSpacing: '1.5px',
            padding: '6px 18px',
            borderRadius: '8px',
            boxShadow: '0 4px 15px rgba(239, 68, 68, 0.6)',
          }}
        >
          +$400 AI HARDWARE TAX
        </div>
      </div>

      {/* Right Side: Typography & Brand Logos */}
      <div
        style={{
          position: 'absolute',
          right: '70px',
          top: '90px',
          width: '950px',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        {/* Brand Logos Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
            padding: '14px 28px',
            borderRadius: '999px',
            marginBottom: '28px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
          }}
        >
          <div style={{ width: '32px', height: '32px' }}>
            <svg
              fill="#FFFFFF"
              role="img"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: '100%' }}
            >
              <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
            </svg>
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '22px', fontFamily: 'monospace' }}>
            ×
          </div>
          <div style={{ width: '32px', height: '32px' }}>
            <svg
              fill="#76B900"
              role="img"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: '100%' }}
            >
              <path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z" />
            </svg>
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '22px', fontFamily: 'monospace' }}>
            |
          </div>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '18px',
              fontWeight: 800,
              color: '#F8FAFC',
              letterSpacing: '2px',
            }}
          >
            BIG TECH HARDWARE EXPOSÉ
          </span>
        </div>

        {/* Red Eyebrow Pill */}
        <div
          style={{
            display: 'inline-block',
            backgroundColor: '#DC2626',
            color: '#FFFFFF',
            fontFamily: 'monospace',
            fontWeight: 900,
            fontSize: '22px',
            letterSpacing: '3px',
            padding: '10px 24px',
            borderRadius: '999px',
            boxShadow: '0 0 25px rgba(220, 38, 38, 0.6)',
            marginBottom: '22px',
          }}
        >
          SPECIAL INVESTIGATION
        </div>

        {/* Main Title Hook */}
        <h1
          style={{
            fontFamily: 'Impact, Bebas Neue, sans-serif',
            fontSize: '152px',
            lineHeight: 0.88,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            margin: '0 0 24px 0',
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              textShadow: '0 12px 40px rgba(0,0,0,0.98), 0 0 25px rgba(255,255,255,0.25)',
            }}
          >
            THE AI TAX
          </div>
          <div
            style={{
              color: '#FFE600',
              textShadow: '0 12px 40px rgba(0,0,0,0.98), 0 0 35px rgba(255, 230, 0, 0.5)',
            }}
          >
            ON YOUR PHONE
          </div>
        </h1>

        {/* Proof Banner */}
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.90)',
            backdropFilter: 'blur(25px)',
            WebkitBackdropFilter: 'blur(25px)',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            borderLeft: '8px solid #FFE600',
            borderRadius: '14px',
            padding: '16px 26px',
            boxShadow: '0 12px 35px rgba(0,0,0,0.85)',
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: '13px',
                fontWeight: 800,
                color: '#94A3B8',
                letterSpacing: '1px',
              }}
            >
              M4 MACBOOK PRO
            </div>
            <div
              style={{
                fontFamily: 'Impact, sans-serif',
                fontSize: '32px',
                color: '#EF4444',
                letterSpacing: '1px',
                marginTop: '2px',
              }}
            >
              +$400 HIKE
            </div>
          </div>
          <div style={{ width: '1px', height: '40px', backgroundColor: 'rgba(255,255,255,0.2)' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: '13px',
                fontWeight: 800,
                color: '#94A3B8',
                letterSpacing: '1px',
              }}
            >
              MEMORY SHORTAGE
            </div>
            <div
              style={{
                fontFamily: 'Impact, sans-serif',
                fontSize: '32px',
                color: '#FFE600',
                letterSpacing: '1px',
                marginTop: '2px',
              }}
            >
              +200% SURGE
            </div>
          </div>
        </div>
      </div>

      {/* Dreams Untold Brand Mark — Bottom Left Corner */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '70px',
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile('images/channel_watermark_tight.png')}
          style={{
            height: '75px',
            filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.95))',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
