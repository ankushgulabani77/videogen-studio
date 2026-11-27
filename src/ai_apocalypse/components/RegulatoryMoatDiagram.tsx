import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';

interface RegulatoryMoatDiagramProps {
  delay?: number;
  duration?: number;
  bgImage?: string;
  transparentBg?: boolean;
}

export const RegulatoryMoatDiagram: React.FC<RegulatoryMoatDiagramProps> = ({
  delay = 5,
  duration = 160,
  bgImage,
  transparentBg = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const stampAnim = spring({
    frame: Math.max(0, frame - delay - 16),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.75 },
  });

  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(anim, [0, 1], [0.94, 1.0]) * interpolate(exitProgress, [0, 1], [1.0, 0.96]);
  const opacity = interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);

  // Rubber stamp slam physics
  const stampScale = interpolate(stampAnim, [0, 1], [2.4, 1.0]);
  const stampOpacity = interpolate(stampAnim, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 45,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* 1. Full-Bleed Video Focus Vignette (ZERO Black Edges) */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {bgImage && !transparentBg && (
          <Img
            src={staticFile(bgImage)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.52) contrast(1.15) saturate(0.9)',
              transform: `scale(${interpolate(frame - delay, [0, duration], [1.02, 1.08])}) translate(${interpolate(
                frame - delay,
                [0, duration],
                [0, -10]
              )}px, 0)`,
            }}
          />
        )}
        {/* Subtle Investigative Vignette over footage */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, rgba(10, 16, 26, 0.35) 0%, rgba(6, 11, 20, 0.72) 100%)',
          }}
        />
      </div>

      {/* 2. Antitrust Regulatory Forensics Dossier Board (Aged Manila / Legal Paper) */}
      <div
        style={{
          width: 1140,
          transform: `scale(${scale})`,
          opacity,
          backgroundColor: '#FAF7F0', // Aged Manila Forensic Paper
          border: '2.5px solid #0A131F',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.90), 0 4px 15px rgba(0, 0, 0, 0.35)',
          padding: '24px 38px 20px 38px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          position: 'relative',
          marginBottom: '25px', // Keeps clear of bottom 160px CC zone
        }}
      >
        {/* Top Header: DOJ / FTC Legal Dossier Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            borderBottom: '2px solid #0A131F',
            paddingBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  fontFamily: "'Space Mono', 'Courier New', monospace",
                  fontSize: '11px',
                  fontWeight: 900,
                  letterSpacing: '2px',
                  color: '#FFFFFF',
                  backgroundColor: '#B91C1C', // Oxblood tag
                  padding: '3px 8px',
                  textTransform: 'uppercase',
                }}
              >
                ANTITRUST FORENSICS
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '11px',
                  color: '#78716C',
                  letterSpacing: '1px',
                }}
              >
                // SECTION 2 SHERMAN ACT EVIDENCE
              </span>
            </div>
            <span
              style={{
                fontFamily: "'Playfair Display', 'Georgia', serif",
                fontSize: '23px',
                fontWeight: 900,
                color: '#0A131F',
                letterSpacing: '-0.3px',
              }}
            >
              The &ldquo;Safety Apocalypse&rdquo; Regulatory Moat
            </span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span
              style={{
                fontFamily: "'Space Mono', 'Courier New', monospace",
                fontSize: '10px',
                fontWeight: 700,
                color: '#0A131F',
                letterSpacing: '0.8px',
              }}
            >
              ECONOMIC INCENTIVE MODEL // WASHINGTON D.C.
            </span>
          </div>
        </div>

        {/* The 3 Forensics Tiers: Incumbent Cartel | Regulatory Wall | Locked Out */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 145px 1fr',
            alignItems: 'stretch',
            gap: '16px',
          }}
        >
          {/* TIER I: INCUMBENT CARTEL (Inside the Gate) */}
          <div
            style={{
              backgroundColor: '#F0FDF4', // Crisp pale mint tint
              border: '2px solid #15803D',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '0 2px 8px rgba(21, 128, 61, 0.15)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1.5px solid #BBF7D0', paddingBottom: '6px' }}>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#15803D',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                }}
              >
                TIER I: INCUMBENT CARTEL
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '9px',
                  fontWeight: 800,
                  backgroundColor: '#15803D',
                  color: '#FFFFFF',
                  padding: '2px 6px',
                }}
              >
                UNRESTRICTED CAPITAL
              </span>
            </div>

            <div
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: '15px',
                fontWeight: 700,
                color: '#14532D',
              }}
            >
              OpenAI &bull; Anthropic &bull; Google &bull; Microsoft
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#1F2937', lineHeight: 1.35 }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: '#15803D', fontWeight: 900 }}>[+]</span>
                <span>Direct congressional access to draft federal licensing mandates</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: '#15803D', fontWeight: 900 }}>[+]</span>
                <span>Easily absorbs <strong style={{ color: '#15803D' }}>$50M+ annual compliance legal overhead</strong></span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: '#15803D', fontWeight: 900 }}>[+]</span>
                <span>Permanent duopoly locked in once state licensure is mandatory</span>
              </div>
            </div>

            <div
              style={{
                marginTop: 'auto',
                backgroundColor: 'rgba(21, 128, 61, 0.12)',
                border: '1px dashed #15803D',
                padding: '4px 8px',
                fontSize: '10px',
                fontFamily: "'Space Mono', monospace",
                fontWeight: 800,
                color: '#15803D',
                textAlign: 'center',
                letterSpacing: '0.8px',
              }}
            >
              STATUS: FEDERALLY SANCTIONED
            </div>
          </div>

          {/* TIER II: THE REGULATORY BARRIER (The Moat Wall) */}
          <div
            style={{
              backgroundColor: '#FEF3C7',
              border: '2px solid #D97706',
              padding: '14px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            {/* Top Hazard Caution Stripe */}
            <div
              style={{
                width: '100%',
                height: '6px',
                background: 'repeating-linear-gradient(45deg, #D97706, #D97706 6px, #0A131F 6px, #0A131F 12px)',
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '6px 0' }}>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '9px',
                  fontWeight: 900,
                  color: '#92400E',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                }}
              >
                THE REGULATORY BARRIER
              </span>
              <span
                style={{
                  fontFamily: "'Impact', 'Bebas Neue', sans-serif",
                  fontSize: '19px',
                  fontWeight: 900,
                  color: '#B91C1C',
                  lineHeight: 1.1,
                  letterSpacing: '0.5px',
                }}
              >
                SAFETY LICENSING WALL
              </span>
            </div>

            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '9px',
                fontWeight: 700,
                color: '#78350F',
                lineHeight: 1.35,
                borderTop: '1px dashed #D97706',
                borderBottom: '1px dashed #D97706',
                padding: '6px 2px',
              }}
            >
              10^26 FLOP Compute Limit &bull; 50-Lawyer Filing Requirement &bull; Felony Penalties
            </div>

            {/* Bottom Hazard Caution Stripe */}
            <div
              style={{
                width: '100%',
                height: '6px',
                background: 'repeating-linear-gradient(45deg, #D97706, #D97706 6px, #0A131F 6px, #0A131F 12px)',
              }}
            />
          </div>

          {/* TIER III: LOCKED OUT (Challengers & Open Source) */}
          <div
            style={{
              backgroundColor: '#FEF2F2', // Crisp pale rose tint
              border: '2px solid #B91C1C',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              position: 'relative',
              boxShadow: '0 2px 8px rgba(185, 28, 28, 0.15)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1.5px solid #FECACA', paddingBottom: '6px' }}>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#B91C1C',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                }}
              >
                TIER III: LOCKED OUT
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '9px',
                  fontWeight: 800,
                  backgroundColor: '#B91C1C',
                  color: '#FFFFFF',
                  padding: '2px 6px',
                }}
              >
                MARKET EXCLUSION
              </span>
            </div>

            <div
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: '15px',
                fontWeight: 700,
                color: '#991B1B',
              }}
            >
              Startups &bull; LLaMA &bull; Academic Labs &bull; Open Source
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#1F2937', lineHeight: 1.35 }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: '#B91C1C', fontWeight: 900 }}>[-]</span>
                <span>Zero budget for 50-lawyer federal compliance submissions</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: '#B91C1C', fontWeight: 900 }}>[-]</span>
                <span>Open weights criminalized under frontier national security mandates</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: '#B91C1C', fontWeight: 900 }}>[-]</span>
                <span><strong style={{ color: '#B91C1C' }}>Challengers outlawed before ever reaching scale</strong></span>
              </div>
            </div>

            {/* Slammed Declassified Red Rubber Stamp */}
            <div
              style={{
                position: 'absolute',
                bottom: 10,
                right: 12,
                transform: `scale(${stampScale}) rotate(-8deg)`,
                opacity: stampOpacity,
                border: '3px solid #DC2626',
                color: '#DC2626',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                padding: '4px 10px',
                textAlign: 'center',
                boxShadow: '0 0 15px rgba(220, 38, 38, 0.35)',
                fontFamily: "'Space Mono', monospace",
                fontSize: '11px',
                fontWeight: 900,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
              }}
            >
              ACCESS DENIED
            </div>
          </div>
        </div>

        {/* Bottom Verdict Line */}
        <div
          style={{
            borderTop: '2px solid #0A131F',
            paddingTop: '8px',
            fontSize: '13px',
            color: '#1C1917',
            fontFamily: "'Georgia', 'Playfair Display', serif",
            fontStyle: 'italic',
            textAlign: 'center',
          }}
        >
          &ldquo;The fastest way to defeat open-source competition is to lobby the government to outlaw it in the name of safety.&rdquo;
        </div>
      </div>
    </div>
  );
};
