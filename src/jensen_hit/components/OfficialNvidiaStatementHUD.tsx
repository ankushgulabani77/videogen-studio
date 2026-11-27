import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * OfficialNvidiaStatementHUD
 * ============================================================================
 * Authentic Official NVIDIA Newsroom / SEC Wire HUD (November 12, 2026)
 * 
 * Design Standards:
 * - 100% Broadcast Documentary Precision
 * - Official Nvidia Corporate Green: #76B900
 * - Champagne Gold Accents: #DABB90
 * - Frosted Glass: rgba(10, 15, 25, 0.65) with 20px blur
 * - Zero artificial drop-shadows (Pure flat hairline borders)
 * - 100% visible moving background video
 * ============================================================================
 */
export const OfficialNvidiaStatementHUD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  // Continuous subtle Ken Burns floating camera drift
  const driftScale = interpolate(frame, [0, 375], [1.0, 1.025], {
    extrapolateRight: 'clamp',
  });
  const driftY = interpolate(frame, [0, 375], [0, -6], {
    extrapolateRight: 'clamp',
  });

  const cardTranslateY = interpolate(enterSpring, [0, 1], [35, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 25,
      }}
    >
      {/* Floating Translucent Wire Card (Zero Shadows) */}
      <div
        style={{
          width: 1280,
          maxWidth: '92%',
          backgroundColor: 'rgba(10, 15, 25, 0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 20,
          padding: '40px 52px',
          boxSizing: 'border-box',
          opacity: enterSpring,
          transform: `translateY(${cardTranslateY + driftY}px) scale(${driftScale})`,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Top Header: Official NVIDIA Newsroom Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 18,
            marginBottom: 24,
          }}
        >
          {/* Logo & Wire Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* NVIDIA Badge */}
            <div
              style={{
                backgroundColor: '#76B900',
                color: '#000000',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontWeight: 900,
                fontSize: 16,
                padding: '4px 12px',
                borderRadius: 4,
                letterSpacing: '0.08em',
              }}
            >
              NVIDIA
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14,
                fontWeight: 800,
                color: '#E2E8F0',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              OFFICIAL NEWSROOM // GLOBAL INVESTOR RELATIONS
            </div>
          </div>

          {/* Timestamp Dateline */}
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 700,
              color: '#DABB90',
              backgroundColor: 'rgba(218, 187, 144, 0.10)',
              border: '1px solid rgba(218, 187, 144, 0.25)',
              borderRadius: 6,
              padding: '4px 14px',
              letterSpacing: '0.10em',
            }}
          >
            SANTA CLARA, CA · NOV 12, 2026
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ marginBottom: 12 }}>
          <div
            style={{
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontSize: 48,
              fontWeight: 950,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: '#FFFFFF',
            }}
          >
            NVIDIA ANNOUNCES LEADERSHIP TRANSITION
          </div>
        </div>

        {/* Sub-headline: The Immediate Resignation */}
        <div
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 22,
            fontWeight: 600,
            color: '#1FD7E5',
            lineHeight: 1.4,
            marginBottom: 28,
          }}
        >
          Co-Founder Jensen Huang Resigns as President, Chief Executive Officer & Board Member Effective Immediately
        </div>

        {/* Leadership Transition Grid (Zero Shadows) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 18,
            marginBottom: 20,
          }}
        >
          {/* Interim CEO Box */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.10)',
              borderLeft: '4px solid #76B900',
              borderRadius: 10,
              padding: '16px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 800,
                color: '#76B900',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              [APPOINTED INTERIM CHIEF EXECUTIVE OFFICER]
            </div>
            <div
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 20,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              Colette Kress (EVP & Chief Financial Officer)
            </div>
          </div>

          {/* Board Chair Box */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.10)',
              borderLeft: '4px solid #DABB90',
              borderRadius: 10,
              padding: '16px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 800,
                color: '#DABB90',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              [APPOINTED INDEPENDENT BOARD CHAIR]
            </div>
            <div
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 20,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              Harvey C. Jones (Director Since 1993 Founding)
            </div>
          </div>
        </div>

        {/* Bottom Status Wire */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: 'rgba(255, 255, 255, 0.60)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
            }}
          />
          FORM 8-K FILED WITH U.S. SECURITIES & EXCHANGE COMMISSION · SEARCH COMMITTEE INITIATED FOR PERMANENT SUCCESSOR
        </div>
      </div>
    </div>
  );
};
