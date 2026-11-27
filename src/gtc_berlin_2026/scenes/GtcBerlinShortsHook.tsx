import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { NvidiaLogo } from '../components/BrandLogos';

/**
 * NVIDIA GTC Berlin 2026: The Master Keynote Hook
 * "How NVIDIA Locked Down the Next Decade of AI"
 * YouTube Shorts Native 9:16 Edition (1080x1920)
 *
 * Safe Zones:
 * - Top Clearance: 240px (clears header, sound button)
 * - Bottom Clearance: 500px (clears video title, channel avatar, subscribe button)
 * - Right Clearance: 140px (clears like, comment, share, remix buttons)
 * - Usable Width: Max 880px centered horizontally
 */

export const GTC_BERLIN_SHORTS_DURATION = 1350; // 45.0 seconds @ 30fps

export const GtcBerlinShortsHook: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;

  // Header entrance spring
  const headerSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  // Keynote Hero HUD Spring (15 - 270)
  const keynoteSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 200 },
  });
  const keynoteOpacity = interpolate(
    frame,
    [15, 30, 250, 270],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Offline AI HUD Spring (330 - 520)
  const offlineAiSpring = spring({
    frame: frame - 330,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const offlineAiOpacity = interpolate(
    frame,
    [330, 345, 500, 520],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Pillar 1 Vera Rubin Spring (750 - 1020)
  const rubinSpring = spring({
    frame: frame - 750,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const rubinOpacity = interpolate(
    frame,
    [750, 765, 1000, 1020],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Pillar 2 MicroDuck Spring (1050 - 1330)
  const microduckSpring = spring({
    frame: frame - 1050,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const microduckOpacity = interpolate(
    frame,
    [1050, 1065, 1310, 1330],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070D', width: 1080, height: 1920 }}>
      {/* =========================================================================
          PART 1: [00:00 - 00:24.50 | frames 0 - 735] DIRECT UNMUTED KEYNOTE HERO LAUNCH
          Jensen Huang reveals RTX Spark PC on Berlin Tempodrom stage
          Framing: Jensen is positioned at x=28% on stage, so we anchor objectPosition at 28%
          ========================================================================= */}
      <Sequence from={0} durationInFrames={735}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/11_rtx_spark_laptop_1petaflop_dgx1_openai.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '28% 30%',
            transform: 'scale(1.18)',
            transformOrigin: '28% 30%',
          }}
          volume={1.0}
        />

        {/* Card 1A: Keynote Hero HUD (Frames 15 - 270) */}
        <div
          style={{
            position: 'absolute',
            bottom: 500,
            left: '50%',
            transform: `translateX(-50%) translateY(${interpolate(keynoteSpring, [0, 1], [25, 0])}px)`,
            width: '88%',
            maxWidth: 880,
            opacity: keynoteOpacity,
            zIndex: 60,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(8, 12, 22, 0.95)',
              backdropFilter: 'blur(24px)',
              padding: '24px 28px',
              borderRadius: 14,
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              borderLeft: '6px solid #76B900',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
            }}
          >
            <div
              style={{
                color: '#76B900',
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              LIVE KEYNOTE DEMO · BERLIN TEMPODROM
            </div>
            <div
              style={{
                color: '#FFFFFF',
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 38,
                fontWeight: 900,
                lineHeight: 1.2,
                marginBottom: 16,
              }}
            >
              RTX Spark Revealed: 1 Petaflop in Hand
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                paddingTop: 14,
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  padding: '10px 14px',
                  borderRadius: 8,
                }}
              >
                <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>UNIFIED MEMORY</div>
                <div style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 900 }}>128GB LPDDR5X</div>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  padding: '10px 14px',
                  borderRadius: 8,
                }}
              >
                <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>POWER CONSUMPTION</div>
                <div style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 900 }}>95 WATTS PEAK</div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 1B: Offline Local AI Spec Pill (Frames 330 - 520) */}
        <div
          style={{
            position: 'absolute',
            bottom: 500,
            left: '50%',
            transform: `translateX(-50%) translateY(${interpolate(offlineAiSpring, [0, 1], [25, 0])}px)`,
            width: '88%',
            maxWidth: 880,
            opacity: offlineAiOpacity,
            zIndex: 60,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(8, 12, 22, 0.95)',
              backdropFilter: 'blur(24px)',
              padding: '24px 28px',
              borderRadius: 14,
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              borderLeft: '6px solid #3B82F6',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
            }}
          >
            <div
              style={{
                color: '#3B82F6',
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              COMMERCIAL PRODUCTION SILICON
            </div>
            <div
              style={{
                color: '#FFFFFF',
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 36,
                fontWeight: 900,
                lineHeight: 1.2,
                marginBottom: 16,
              }}
            >
              100% Offline Local 70B AI
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                paddingTop: 14,
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  padding: '10px 14px',
                  borderRadius: 8,
                }}
              >
                <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>CLOUD DEPENDENCY</div>
                <div style={{ color: '#10B981', fontSize: 22, fontWeight: 900 }}>ZERO CLOUD APIS</div>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  padding: '10px 14px',
                  borderRadius: 8,
                }}
              >
                <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>PRIVACY MODEL</div>
                <div style={{ color: '#10B981', fontSize: 22, fontWeight: 900 }}>100% AIR-GAPPED</div>
              </div>
            </div>
          </div>
        </div>
      </Sequence>

      {/* =========================================================================
          PART 2: [00:24.50 - 00:45.00 | frames 735 - 1350] NARRATOR 2-PILLAR BLITZ
          ========================================================================= */}
      <Sequence from={735} durationInFrames={615}>
        <Audio
          src={staticFile('gtc_berlin/assets/audio/act0_part2.mp3')}
          volume={1.0}
        />

        {/* CUT 1: [0 - 300f / 735 - 1035] Vera Rubin Blade Teardown */}
        <Sequence from={0} durationInFrames={300}>
          <OffthreadVideo
            src={staticFile('gtc_berlin/assets/footage/broll/broll_03_hardware_blades_liquid_cooling.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            volume={0.05}
          />

          {/* Pillar 1 Card (Native 9:16) */}
          <div
            style={{
              position: 'absolute',
              bottom: 500,
              left: '50%',
              transform: `translateX(-50%) translateY(${interpolate(rubinSpring, [0, 1], [25, 0])}px)`,
              width: '88%',
              maxWidth: 880,
              opacity: rubinOpacity,
              zIndex: 60,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(8, 12, 22, 0.95)',
                backdropFilter: 'blur(24px)',
                padding: '24px 28px',
                borderRadius: 14,
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                borderLeft: '6px solid #76B900',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
              }}
            >
              <div
                style={{
                  color: '#76B900',
                  fontFamily: 'system-ui, Inter, sans-serif',
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: 6,
                }}
              >
                PILLAR 1: SILICON ARCHITECTURE
              </div>
              <div
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'system-ui, Inter, sans-serif',
                  fontSize: 36,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  marginBottom: 16,
                }}
              >
                Vera Rubin NVL72 Blade
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  paddingTop: 14,
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    padding: '10px 14px',
                    borderRadius: 8,
                  }}
                >
                  <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>COOLING SYSTEM</div>
                  <div style={{ color: '#38BDF8', fontSize: 20, fontWeight: 900 }}>100% DIRECT LIQUID</div>
                </div>
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    padding: '10px 14px',
                    borderRadius: 8,
                  }}
                >
                  <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>CABLING DESIGN</div>
                  <div style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 900 }}>ZERO WIRES / CABLES</div>
                </div>
              </div>
            </div>
          </div>
        </Sequence>

        {/* CUT 2: [300 - 615f / 1035 - 1350] MicroDuck Robot in Isaac Sim */}
        <Sequence from={300} durationInFrames={315}>
          <OffthreadVideo
            src={staticFile('gtc_berlin/assets/footage/broll/broll_14_microduck_isaac_sim_simulation.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '20% center',
            }}
            volume={0.05}
          />

          {/* Pillar 2 Card (Native 9:16) */}
          <div
            style={{
              position: 'absolute',
              bottom: 500,
              left: '50%',
              transform: `translateX(-50%) translateY(${interpolate(microduckSpring, [0, 1], [25, 0])}px)`,
              width: '88%',
              maxWidth: 880,
              opacity: microduckOpacity,
              zIndex: 60,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(8, 12, 22, 0.95)',
                backdropFilter: 'blur(24px)',
                padding: '24px 28px',
                borderRadius: 14,
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                borderLeft: '6px solid #F59E0B',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
              }}
            >
              <div
                style={{
                  color: '#F59E0B',
                  fontFamily: 'system-ui, Inter, sans-serif',
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: 6,
                }}
              >
                PILLAR 2: PHYSICAL AI &amp; ROBOTICS
              </div>
              <div
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'system-ui, Inter, sans-serif',
                  fontSize: 36,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  marginBottom: 16,
                }}
              >
                Pollen MicroDuck · Sim-to-Real
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  paddingTop: 14,
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    padding: '10px 14px',
                    borderRadius: 8,
                  }}
                >
                  <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>SYNTHETIC TRAINING</div>
                  <div style={{ color: '#F59E0B', fontSize: 20, fontWeight: 900 }}>ISAAC SIM SIM-TO-REAL</div>
                </div>
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    padding: '10px 14px',
                    borderRadius: 8,
                  }}
                >
                  <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>PHYSICAL ADAPTATION</div>
                  <div style={{ color: '#10B981', fontSize: 20, fontWeight: 900 }}>ZERO CODE REWRITE</div>
                </div>
              </div>
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* Scrim Overlay */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(5,7,13,0.7) 0%, transparent 22%, transparent 62%, rgba(5,7,13,0.85) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* =========================================================================
          TOP HEADER BADGE (Native 9:16 Centered Safe Zone)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(headerSpring, [0, 1], [-20, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: '14px 24px',
          backgroundColor: 'rgba(10, 15, 25, 0.94)',
          backdropFilter: 'blur(20px)',
          borderRadius: 10,
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderLeft: '5px solid #76B900',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
          opacity: interpolate(headerSpring, [0, 1], [0, 1]),
          zIndex: 60,
        }}
      >
        <NvidiaLogo size={32} />
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          NVIDIA GTC BERLIN · SPECIAL INVESTIGATION
        </span>
      </div>
    </AbsoluteFill>
  );
};
