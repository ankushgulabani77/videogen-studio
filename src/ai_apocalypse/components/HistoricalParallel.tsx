import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';

interface HistoricalParallelProps {
  delay?: number;
  duration?: number;
  bgImage?: string;
  transparentBg?: boolean;
}

export const HistoricalParallel: React.FC<HistoricalParallelProps> = ({
  delay = 5,
  duration = 180,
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

  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(anim, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, -20]);
  const opacity = interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);

  const exhibits = [
    {
      caseId: 'EXHIBIT 1830-A',
      year: '1830',
      tech: 'STEAM RAILROADS',
      photo: 'ai_apocalypse/assets/images/steam_train_1830.jpg',
      filter: 'brightness(1.25) contrast(1.15) sepia(0.20)',
      panic: '“Human brains will suffer concussion at 30 mph; farm cows will stop producing milk.”',
      outcome: 'Foundation of modern industrial commerce and continental logistics.',
      rotation: -1.5,
      stampDelay: 18,
    },
    {
      caseId: 'EXHIBIT 1880-B',
      year: '1880',
      tech: 'AC ELECTRICITY',
      photo: 'ai_apocalypse/assets/images/wiki_war_of_currents.jpg',
      filter: 'contrast(1.2) grayscale(60%)',
      panic: '“Deadly home current will murder children in their beds; public menace.”',
      outcome: 'Electrification of the civilized world and 20th-century productivity.',
      rotation: 0.8,
      stampDelay: 24,
    },
    {
      caseId: 'EXHIBIT 1980-C',
      year: '1980',
      tech: 'SPREADSHEETS (VISICALC)',
      photo: 'ai_apocalypse/assets/images/spreadsheet_pc_1980.jpg',
      filter: 'contrast(1.15) saturate(0.85)',
      panic: '“50 million white-collar accounting jobs permanently destroyed overnight.”',
      outcome: 'Accountant jobs doubled; global financial industry expanded tenfold.',
      rotation: -0.8,
      stampDelay: 30,
    },
  ];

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
              filter: 'brightness(0.48) contrast(1.15) saturate(0.85)',
              transform: `scale(${interpolate(frame - delay, [0, duration], [1.02, 1.08])}) translate(${interpolate(
                frame - delay,
                [0, duration],
                [0, -10]
              )}px, 0)`,
            }}
          />
        )}
        {/* Archival Museum Vignette over footage */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, rgba(10, 16, 26, 0.35) 0%, rgba(6, 11, 20, 0.72) 100%)',
          }}
        />
      </div>

      {/* 2. Main Archival Exhibition Mount (Aged Linen Board) */}
      <div
        style={{
          width: 1180,
          opacity,
          transform: `translateY(${translateY}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
          position: 'relative',
          marginBottom: '25px', // Above bottom 160px CC zone
        }}
      >
        {/* Exhibition Header Strip */}
        <div
          style={{
            width: '100%',
            backgroundColor: '#FAF7F0',
            border: '2px solid #0A131F',
            padding: '8px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.65)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '11px',
                fontWeight: 900,
                color: '#FFFFFF',
                backgroundColor: '#991B1B',
                padding: '2px 8px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
              }}
            >
              ARCHIVAL FORENSICS
            </span>
            <span
              style={{
                fontFamily: "'Playfair Display', 'Georgia', serif",
                fontSize: '17px',
                fontWeight: 800,
                color: '#0A131F',
                letterSpacing: '-0.2px',
              }}
            >
              Three Centuries of Manufactured Extinction Claims
            </span>
          </div>

          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '10px',
              fontWeight: 700,
              color: '#57534E',
              letterSpacing: '0.8px',
            }}
          >
            CONGRESSIONAL RECORD HISTORICAL EXHIBIT
          </span>
        </div>

        {/* 3 Physical Archival Photograph Exhibits */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '18px',
            width: '100%',
          }}
        >
          {exhibits.map((ex, i) => {
            const slideAnim = spring({
              frame: Math.max(0, frame - delay - i * 6),
              fps,
              config: { damping: 15, stiffness: 140 },
            });

            const stampAnim = spring({
              frame: Math.max(0, frame - delay - ex.stampDelay),
              fps,
              config: { damping: 12, stiffness: 220, mass: 0.75 },
            });

            const slideY = interpolate(slideAnim, [0, 1], [30, 0]);
            const slideOpacity = interpolate(slideAnim, [0, 1], [0, 1]);

            const stampScale = interpolate(stampAnim, [0, 1], [2.4, 1.0]);
            const stampOpacity = interpolate(stampAnim, [0, 1], [0, 1]);

            return (
              <div
                key={ex.year}
                style={{
                  transform: `translateY(${slideY}px) rotate(${ex.rotation}deg)`,
                  opacity: slideOpacity,
                  backgroundColor: '#F4EFE6', // Aged Linen Board
                  border: '2px solid #0A131F',
                  boxShadow: '0 20px 45px rgba(0, 0, 0, 0.80), 0 2px 8px rgba(0, 0, 0, 0.35)',
                  padding: '16px 18px 14px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  position: 'relative',
                }}
              >
                {/* Exhibit Header */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1.5px solid #D6D0C4',
                    paddingBottom: '6px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '10px',
                      fontWeight: 800,
                      color: '#78716C',
                      letterSpacing: '1px',
                    }}
                  >
                    {ex.caseId}
                  </span>

                  <span
                    style={{
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                      fontSize: '22px',
                      fontWeight: 900,
                      color: '#0A131F',
                      letterSpacing: '-0.5px',
                    }}
                  >
                    {ex.year}
                  </span>
                </div>

                {/* Actual Historical Archival Photograph */}
                <div
                  style={{
                    width: '100%',
                    height: '115px',
                    overflow: 'hidden',
                    border: '1.5px solid #0A131F',
                    backgroundColor: '#000',
                  }}
                >
                  <Img
                    src={staticFile(ex.photo)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: ex.filter,
                    }}
                  />
                </div>

                {/* Technology Pill */}
                <div
                  style={{
                    alignSelf: 'flex-start',
                    backgroundColor: '#E7E2D8',
                    border: '1px solid #A8A29E',
                    padding: '2px 8px',
                    fontSize: '9px',
                    fontFamily: "'Space Mono', monospace",
                    fontWeight: 800,
                    color: '#292524',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                  }}
                >
                  {ex.tech}
                </div>

                {/* Historical Panic Claim */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span
                    style={{
                      fontSize: '9px',
                      fontFamily: "'Space Mono', monospace",
                      fontWeight: 900,
                      color: '#991B1B', // Oxblood label
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                    }}
                  >
                    HISTORICAL APOCALYPSE CLAIM
                  </span>
                  <div
                    style={{
                      fontFamily: "'Georgia', 'Playfair Display', serif",
                      fontStyle: 'italic',
                      fontSize: '12px',
                      lineHeight: 1.35,
                      color: '#1C1917',
                    }}
                  >
                    {ex.panic}
                  </div>
                </div>

                {/* Historical Outcome */}
                <div
                  style={{
                    marginTop: 'auto',
                    borderTop: '1px dashed #D6D0C4',
                    paddingTop: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '9px',
                      fontFamily: "'Space Mono', monospace",
                      fontWeight: 900,
                      color: '#15803D',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                    }}
                  >
                    HISTORICAL OUTCOME
                  </span>
                  <span
                    style={{
                      fontFamily: "'Georgia', sans-serif",
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#15803D',
                      lineHeight: 1.3,
                    }}
                  >
                    {ex.outcome}
                  </span>
                </div>

                {/* Slammed Red Debunk Rubber Stamp */}
                <div
                  style={{
                    position: 'absolute',
                    top: '46%',
                    left: '50%',
                    transform: `translate(-50%, -50%) scale(${stampScale}) rotate(-12deg)`,
                    opacity: stampOpacity,
                    border: '3px solid #DC2626',
                    color: '#DC2626',
                    backgroundColor: 'rgba(255, 255, 255, 0.94)',
                    padding: '6px 12px',
                    textAlign: 'center',
                    boxShadow: '0 0 20px rgba(220, 38, 38, 0.40)',
                    fontFamily: "'Impact', 'Bebas Neue', sans-serif",
                    fontSize: '14px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                  }}
                >
                  APOCALYPSE PREDICTION: FAILED
                </div>
              </div>
            );
          })}
        </div>

        {/* Spanning Museum Brass Plaque */}
        <div
          style={{
            width: '100%',
            backgroundColor: '#0A131F',
            border: '1.5px solid rgba(255, 255, 255, 0.20)',
            borderLeft: '5px solid #D97706',
            padding: '10px 28px',
            color: '#FAF7F0',
            fontSize: '13px',
            fontFamily: "'Georgia', 'Playfair Display', serif",
            fontStyle: 'italic',
            letterSpacing: '0.2px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.75)',
            textAlign: 'center',
          }}
        >
          &ldquo;Every transformative technology in human history has been accompanied by a well-funded lobby claiming it will destroy the world.&rdquo;
        </div>
      </div>
    </div>
  );
};
