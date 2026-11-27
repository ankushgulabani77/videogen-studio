import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppleLogo, GoogleGLogo, SnapdragonLogo } from '../components/BrandLogos';

export interface HeadToHeadRow {
  feature: string;
  appleValue: string;
  appleSub: string;
  googleValue: string;
  googleSub: string;
  googleWins?: boolean;
}

const DEFAULT_ROWS: HeadToHeadRow[] = [
  {
    feature: 'BASE SYSTEM MEMORY',
    appleValue: '8 GB RAM',
    appleSub: 'MEMORY BANDWIDTH LIMITED',
    googleValue: '16 GB RAM',
    googleSub: '2X CAPACITY STANDARD',
    googleWins: true,
  },
  {
    feature: 'DISPLAY TECHNOLOGY',
    appleValue: '60Hz LCD (IPS)',
    appleSub: 'NO TOUCH · STANDARD REFRESH',
    googleValue: '120Hz TOUCH OLED',
    googleSub: '500 NITS HDR · ULTRA-FLUID',
    googleWins: true,
  },
  {
    feature: 'BASE INTERNAL STORAGE',
    appleValue: '256 GB SSD',
    appleSub: 'EXPENSIVE CLOUD TIER',
    googleValue: '512 GB NVMe',
    googleSub: '2X SPEED & CAPACITY',
    googleWins: true,
  },
  {
    feature: 'PHYSICAL I/O PORTS',
    appleValue: '2x USB-C ONLY',
    appleSub: 'ADAPTER DONGLE REQUIRED',
    googleValue: 'HDMI + USB-A + 2x USB-C',
    googleSub: 'FULL EXPANDED PORTS',
    googleWins: true,
  },
];

// Clean Vector Green Checkmark
const GreenCheckmark: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: '#10B981',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 0 16px rgba(16, 185, 129, 0.55)',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
      <path
        d="M5 13l4 4L19 7"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

// Clean Vector Neutral / Red Dash
const RedDash: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: 'rgba(244, 63, 94, 0.20)',
      border: '1.5px solid rgba(244, 63, 94, 0.60)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12h14"
        stroke="#F43F5E"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

/**
 * HeadToHeadSpecMatrix — High-Contrast Consumer Tech Comparison
 * Features:
 * - Apple MacBook Air ($999) vs New Googlebook ($899)
 * - 100% authentic vector logos (Apple, Google 'G', Snapdragon)
 * - Green checkmark / red dash indicators for fast visual parsing
 * - Big typography: 70px headline, 44px values, 32px labels
 * - Glassmorphism with luminous contrast
 * - Bottom 160px CC safe zone strictly maintained
 */
export const HeadToHeadSpecMatrix: React.FC<{
  rows?: HeadToHeadRow[];
  headline?: string;
  eyebrow?: string;
}> = ({
  rows = DEFAULT_ROWS,
  headline = 'HEAD-TO-HEAD: MACBOOK AIR VS GOOGLEBOOK 14',
  eyebrow = '$999 HARDWARE AUDIT · DOLLAR-FOR-DOLLAR BENCHMARK',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.95, 1.0]);
  const translateY = interpolate(entrance, [0, 1], [35, 0]);

  // Subtle breathing float
  const floatY = Math.sin(frame * 0.035) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        top: 85,
        left: 100,
        right: 100,
        zIndex: 50,
        opacity,
        transform: `translateY(${translateY + floatY}px) scale(${scale})`,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Header */}
      <div style={{ marginBottom: 16 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '6px 18px',
            background: 'rgba(56, 189, 248, 0.14)',
            border: '1.5px solid rgba(56, 189, 248, 0.40)',
            borderRadius: 12,
            marginBottom: 8,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#38BDF8',
              boxShadow: '0 0 10px #38BDF8',
            }}
          />
          <span
            style={{
              fontFamily:
                'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: 28,
              fontWeight: 800,
              color: '#38BDF8',
              letterSpacing: '0.10em',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </span>
        </div>

        <h1
          style={{
            fontFamily:
              'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontSize: 58,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            margin: 0,
            textShadow: '0 4px 24px rgba(0,0,0,0.6)',
            whiteSpace: 'nowrap',
          }}
        >
          {headline}
        </h1>
      </div>

      {/* Side-by-Side Faceoff Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
        }}
      >
        {/* Left Column: Apple MacBook Air */}
        <div
          style={{
            background:
              'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(15, 23, 42, 0.85) 100%)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderRadius: 20,
            padding: '20px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxShadow:
              '0 24px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              paddingBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  padding: 8,
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: 12,
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                }}
              >
                <AppleLogo size={42} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    lineHeight: 1.05,
                  }}
                >
                  MACBOOK AIR
                </div>
                <div
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 28,
                    fontWeight: 600,
                    color: 'rgba(255, 255, 255, 0.65)',
                    letterSpacing: '0.04em',
                  }}
                >
                  M3 SILICON · 13-INCH
                </div>
              </div>
            </div>

            {/* Price Badge */}
            <div
              style={{
                fontFamily:
                  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontSize: 46,
                fontWeight: 900,
                color: '#FFFFFF',
                padding: '6px 18px',
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: 14,
                border: '1px solid rgba(255, 255, 255, 0.20)',
              }}
            >
              $999
            </div>
          </div>

          {/* Specs Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 14px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 26,
                      fontWeight: 700,
                      color: 'rgba(255, 255, 255, 0.60)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: 2,
                    }}
                  >
                    {row.feature}
                  </div>
                  <div
                    style={{
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 38,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      lineHeight: 1.05,
                    }}
                  >
                    {row.appleValue}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 28,
                      fontWeight: 600,
                      color: 'rgba(244, 63, 94, 0.85)',
                    }}
                  >
                    {row.appleSub}
                  </span>
                  <RedDash size={30} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Googlebook 14 */}
        <div
          style={{
            background:
              'linear-gradient(145deg, rgba(56, 189, 248, 0.12) 0%, rgba(12, 22, 40, 0.90) 100%)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '2px solid rgba(56, 189, 248, 0.45)',
            borderRadius: 20,
            padding: '20px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxShadow:
              '0 24px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(56, 189, 248, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
              paddingBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: 8,
                  background: 'rgba(255, 255, 255, 0.10)',
                  borderRadius: 12,
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                }}
              >
                <GoogleGLogo size={42} />
                <SnapdragonLogo size={36} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    lineHeight: 1.05,
                  }}
                >
                  GOOGLEBOOK 14
                </div>
                <div
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 28,
                    fontWeight: 600,
                    color: '#38BDF8',
                    letterSpacing: '0.04em',
                  }}
                >
                  SNAPDRAGON X ELITE · 14-INCH
                </div>
              </div>
            </div>

            {/* Price Badge with Emerald Winner Pill */}
            <div
              style={{
                fontFamily:
                  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontSize: 46,
                fontWeight: 900,
                color: '#10B981',
                padding: '6px 18px',
                background: 'rgba(16, 185, 129, 0.18)',
                borderRadius: 14,
                border: '1.5px solid rgba(16, 185, 129, 0.50)',
                boxShadow: '0 0 20px rgba(16, 185, 129, 0.25)',
              }}
            >
              $899
            </div>
          </div>

          {/* Specs Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 14px',
                  background: 'rgba(56, 189, 248, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  borderRadius: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 26,
                      fontWeight: 700,
                      color: 'rgba(255, 255, 255, 0.70)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: 2,
                    }}
                  >
                    {row.feature}
                  </div>
                  <div
                    style={{
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 38,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      lineHeight: 1.05,
                    }}
                  >
                    {row.googleValue}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 28,
                      fontWeight: 700,
                      color: '#10B981',
                    }}
                  >
                    {row.googleSub}
                  </span>
                  <GreenCheckmark size={30} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
