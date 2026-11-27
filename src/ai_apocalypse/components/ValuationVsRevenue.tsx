import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';

const DEFAULT_VALUATION_BG_PHOTOS = [
  'ai_apocalypse/assets/images/wiki_nyse.jpg',
  'ai_apocalypse/assets/images/cartel_market_cap_duopoly_chart.jpg',
  'ai_apocalypse/assets/images/cnbc_market_banner.jpg',
  'ai_apocalypse/assets/images/sacks_cnbc_duopoly_chyron.jpg',
  'ai_apocalypse/assets/images/antitrust_monopoly_court_graphic.jpg',
  'ai_apocalypse/assets/images/datacenter_megawatt_transformers.jpg',
  'ai_apocalypse/assets/images/datacenter_server_corridor_glow.jpg',
  'ai_apocalypse/assets/images/altman_senate_wide.jpg',
  'ai_apocalypse/assets/images/datacenter_exterior_aerial_campus.jpg',
  'ai_apocalypse/assets/images/ftc_doj_court_docket.jpg',
];

interface ValuationVsRevenueProps {
  delay?: number;
  duration?: number;
  bgImage?: string;
  bgPhotos?: string[];
}

export const ValuationVsRevenue: React.FC<ValuationVsRevenueProps> = ({
  delay = 5,
  duration = 150,
  bgImage,
  bgPhotos,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const towerAnim = spring({
    frame: Math.max(0, frame - delay - 10),
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const stampAnim = spring({
    frame: Math.max(0, frame - delay - 22),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.8 },
  });

  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(anim, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, -20]);
  const opacity = interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);

  // Skyscraper column height (max 180px so it sits cleanly on baseline)
  const valTowerHeight = interpolate(towerAnim, [0, 1], [0, 175]);
  const revTowerHeight = interpolate(towerAnim, [0, 1], [0, 8]);

  // Animated numbers
  const valNumber = Math.round(interpolate(towerAnim, [0, 1], [0, 965]));
  const revNumber = interpolate(towerAnim, [0, 1], [0, 1.0]).toFixed(1);

  // Stamp slam physics
  const stampScale = interpolate(stampAnim, [0, 1], [2.4, 1.0]);
  const stampOpacity = interpolate(stampAnim, [0, 1], [0, 1]);

  // Rapid background photo tick sequence (0.8s per photo)
  const photos = bgPhotos && bgPhotos.length > 0 ? bgPhotos : (bgImage ? [bgImage] : DEFAULT_VALUATION_BG_PHOTOS);
  const perPhotoDuration = 24;
  const relFrame = Math.max(0, frame - delay);
  const photoIdx = Math.floor(relFrame / perPhotoDuration);
  const currentBgPhoto = photos[photoIdx % photos.length];
  const photoFrame = relFrame % perPhotoDuration;
  const isEven = photoIdx % 2 === 0;
  const bgScale = isEven
    ? interpolate(photoFrame, [0, perPhotoDuration], [1.02, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : interpolate(photoFrame, [0, perPhotoDuration], [1.08, 1.02], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
      {/* 1. Full-Bleed Rapid Photo Montage Background with Continuous Camera Drift (ZERO Black Edges) */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#070C16' }}>
        <Img
          src={staticFile(currentBgPhoto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.48) contrast(1.18) saturate(0.95)',
            transform: `scale(${bgScale})`,
          }}
        />
        {/* Subtle Archival Focus Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, rgba(10, 16, 26, 0.35) 0%, rgba(6, 11, 20, 0.70) 100%)',
          }}
        />
      </div>

      {/* 2. Authentic Financial Times / Wall Street Journal Printed Investigative Ledger */}
      <div
        style={{
          width: 1100,
          opacity,
          transform: `translateY(${translateY}px)`,
          backgroundColor: '#FFF1E5', // Iconic FT Salmon / Wall Street Ledger Paper
          border: '2.5px solid #0A131F',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.88), 0 4px 15px rgba(0, 0, 0, 0.40)',
          padding: '24px 38px 20px 38px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          position: 'relative',
          marginBottom: '25px', // Above bottom 160px CC safe zone
        }}
      >
        {/* Masthead Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            borderBottom: '2.5px solid #0A131F',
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
                  backgroundColor: '#991B1B', // Oxblood classification tag
                  padding: '3px 8px',
                  textTransform: 'uppercase',
                }}
              >
                FINANCIAL INTELLIGENCE DOSSIER
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '11px',
                  color: '#78716C',
                  letterSpacing: '1px',
                }}
              >
                // VALUATION GAP ANALYSIS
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
              The AI Speculative Bubble: Implied Valuation vs. Real Cash Flow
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
              BLOOMBERG TERMINAL &bull; Q3 2026 FORENSICS
            </span>
          </div>
        </div>

        {/* The Comparison Arena: Towering Skyscraper Column vs Grounded Baseline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 220px 1fr',
            alignItems: 'end',
            gap: '28px',
            height: '270px',
            padding: '10px 20px 0 20px',
            borderBottom: '2.5px solid #0A131F',
            position: 'relative',
          }}
        >
          {/* LEFT: Towering Wall Street Skyscraper ($965B Valuation) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              height: '100%',
              justifyContent: 'flex-end',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div
                style={{
                  fontFamily: "'Space Mono', 'Courier New', monospace",
                  fontSize: '44px',
                  fontWeight: 900,
                  color: '#991B1B', // Oxblood ink
                  lineHeight: 1,
                  letterSpacing: '-1.5px',
                }}
              >
                ${valNumber}B
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#0A131F',
                  letterSpacing: '1.2px',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
              >
                ANTHROPIC &bull; IMPLIED ENTERPRISE VALUE
              </div>
              <div
                style={{
                  fontFamily: "'Georgia', serif",
                  fontStyle: 'italic',
                  fontSize: '11px',
                  color: '#78716C',
                  marginTop: '2px',
                }}
              >
                +96,400% Premium Over Current Fundamentals
              </div>
            </div>

            {/* Skyscraper Column Structure with Antique Gold & Oxblood Ledger Ticks */}
            <div
              style={{
                width: '100%',
                maxWidth: '220px',
                height: `${valTowerHeight}px`,
                background: 'linear-gradient(180deg, #D97706 0%, #991B1B 100%)',
                border: '2px solid #0A131F',
                borderBottom: 'none', // Sits flush on baseline rule
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.25)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-evenly',
              }}
            >
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: '100%',
                    height: '1px',
                    backgroundColor: 'rgba(255, 255, 255, 0.45)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0 6px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '7px',
                      fontFamily: "'Space Mono', monospace",
                      color: 'rgba(255, 255, 255, 0.85)',
                      lineHeight: '1px',
                    }}
                  >
                    --
                  </span>
                  <span
                    style={{
                      fontSize: '7px',
                      fontFamily: "'Space Mono', monospace",
                      color: 'rgba(255, 255, 255, 0.85)',
                      lineHeight: '1px',
                    }}
                  >
                    --
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CENTER: Stamped Declassified Rubber Seal (965x VALUATION MULTIPLE) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              paddingBottom: '24px',
            }}
          >
            <div
              style={{
                transform: `scale(${stampScale}) rotate(-6deg)`,
                opacity: stampOpacity,
                border: '3px solid #DC2626',
                color: '#DC2626',
                backgroundColor: 'rgba(220, 38, 38, 0.08)',
                padding: '10px 14px',
                textAlign: 'center',
                boxShadow: '0 0 20px rgba(220, 38, 38, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '9px',
                  fontWeight: 900,
                  letterSpacing: '1.5px',
                  color: '#DC2626',
                  textTransform: 'uppercase',
                }}
              >
                HISTORIC ANOMALY
              </span>
              <span
                style={{
                  fontFamily: "'Impact', 'Bebas Neue', sans-serif",
                  fontSize: '34px',
                  fontWeight: 900,
                  letterSpacing: '1px',
                  color: '#DC2626',
                  lineHeight: 1,
                }}
              >
                965x
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '9px',
                  fontWeight: 900,
                  letterSpacing: '1px',
                  color: '#DC2626',
                  textTransform: 'uppercase',
                }}
              >
                VALUATION MULTIPLE
              </span>
            </div>

            <div
              style={{
                marginTop: '10px',
                fontFamily: "'Space Mono', monospace",
                fontSize: '10px',
                fontWeight: 700,
                color: '#57534E',
                textAlign: 'center',
                letterSpacing: '0.5px',
              }}
            >
              DOT-COM HISTORIC PEAK: ~65x
            </div>
          </div>

          {/* RIGHT: Stark Grounded Baseline ($1.0B Actual Revenue) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              height: '100%',
              justifyContent: 'flex-end',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div
                style={{
                  fontFamily: "'Space Mono', 'Courier New', monospace",
                  fontSize: '36px',
                  fontWeight: 900,
                  color: '#15803D', // Currency Green ink
                  lineHeight: 1,
                  letterSpacing: '-0.5px',
                }}
              >
                ~${revNumber}B
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#0A131F',
                  letterSpacing: '1.2px',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
              >
                ACTUAL ANNUALIZED RUN-RATE
              </div>
              <div
                style={{
                  fontFamily: "'Georgia', serif",
                  fontStyle: 'italic',
                  fontSize: '11px',
                  color: '#15803D',
                  marginTop: '2px',
                  marginBottom: '6px',
                  textAlign: 'center',
                }}
              >
                Equivalent to a single regional community hospital
              </div>
            </div>

            {/* Grounded Currency Green Footing */}
            <div
              style={{
                width: '100%',
                maxWidth: '220px',
                height: `${Math.max(revTowerHeight, 8)}px`,
                backgroundColor: '#15803D',
                border: '2px solid #0A131F',
                borderBottom: 'none', // Sits flush on baseline rule
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
              }}
            />
          </div>
        </div>

        {/* Forensic Verdict Subtext (FT / WSJ Investigative Typography) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '13px',
            color: '#1C1917',
            fontFamily: "'Georgia', 'Playfair Display', serif",
            fontStyle: 'italic',
            paddingTop: '2px',
          }}
        >
          <span>
            &ldquo;To justify these valuations, the current economy must be completely reorganized around AI software.&rdquo;
          </span>
          <span
            style={{
              fontFamily: "'Space Mono', 'Courier New', monospace",
              fontStyle: 'normal',
              fontSize: '10px',
              fontWeight: 800,
              color: '#991B1B',
              letterSpacing: '0.8px',
            }}
          >
            DISCLOSURE: ANTHROPIC &bull; OPENAI COMPARABLES
          </span>
        </div>
      </div>
    </div>
  );
};
