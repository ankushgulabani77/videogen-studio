import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  staticFile,
  Img,
} from 'remotion';

interface AnthropicCloudLoopProps {
  enterFrame?: number;
}

// Design tokens
const CORAL = '#FF6B4A';
const AMBER = '#FF9900';
const AZURE = '#38BDF8';
const GOOGLE_BLUE = '#4285F4';
const EMERALD = '#10B981';
const WHITE = '#FFFFFF';
const DARK_GLASS = 'rgba(255, 255, 255, 0.22)';

export const AnthropicCloudLoop: React.FC<AnthropicCloudLoopProps> = ({
  enterFrame = 0,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = rawFrame - enterFrame;

  // ─── BEAT TIMINGS (within 590 frames = 19.67s) ───
  // Beat 1: 0 - 214 (Amazon $8B into Anthropic)
  // Beat 2: 214 - 379 (AWS Compute Loop)
  // Beat 3: 379 - 490 (Google $2B into Anthropic)
  // Beat 4: 490 - 590 (Macro Industry Triad)

  const isMacroBeat = frame >= 490;

  // Beat 1 transitions
  const amazonSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const anthropicSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const pipeAmazonDraw = interpolate(frame, [30, 90], [500, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badge8bSpring = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  // Beat 2 transitions (AWS emerges, return compute pipeline)
  const awsSpring = spring({
    frame: Math.max(0, frame - 214),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const pipeAwsDraw = interpolate(frame, [240, 300], [500, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const awsBadgeSpring = spring({
    frame: Math.max(0, frame - 270),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  // Beat 3 transitions (Google emerges, parallel injection & cloud contract)
  const googleSpring = spring({
    frame: Math.max(0, frame - 379),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const pipeGoogleDraw = interpolate(frame, [400, 450], [500, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const googleBadgeSpring = spring({
    frame: Math.max(0, frame - 430),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  // Beat 4 transitions (Macro Triad zoom out)
  const macroSpring = spring({
    frame: Math.max(0, frame - 490),
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  // Particle flow along Amazon -> Anthropic
  const particleAmazonT = (frame % 45) / 45;
  // Particle flow along Anthropic -> AWS
  const particleAwsT = (frame % 45) / 45;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#040812',
        overflow: 'hidden',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Background cinematic grid & subtle radial glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 50% 45%, rgba(255, 107, 74, 0.08) 0%, transparent 65%),
            radial-gradient(circle at 20% 50%, rgba(255, 153, 0, 0.07) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(66, 133, 244, 0.07) 0%, transparent 50%),
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 60px 60px, 60px 60px',
        }}
      />

      {/* Top documentary telemetry bar */}
      <div
        style={{
          position: 'absolute',
          top: 45,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          paddingBottom: 16,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              backgroundColor: CORAL,
              color: WHITE,
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: '0.08em',
              padding: '4px 12px',
              borderRadius: 6,
            }}
          >
            HYPERSCALER PLAYBOOK
          </div>
          <span
            style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}
          >
            {isMacroBeat
              ? 'THE INDUSTRY ARCHITECTURE · $23B+ CAPITAL ROUND-TRIPPING'
              : 'CASE FILE 02 · Big Tech Replicates the Microsoft Loop'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ color: 'rgba(255, 255, 255, 0.60)', fontSize: 13, fontWeight: 600 }}>
            SEC Filings & Official Corporate Disclosures
          </span>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              padding: '4px 10px',
              borderRadius: 4,
              fontSize: 12,
              color: EMERALD,
              fontWeight: 700,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: EMERALD }} />
            VERIFIED
          </div>
        </div>
      </div>

      {/* ─── STAGE A: BEATS 1, 2, 3 (Amazon, AWS, Google, Anthropic Interaction) ─── */}
      {!isMacroBeat && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            top: 100,
            bottom: 160, // Clear bottom 160px safe zone
          }}
        >
          {/* SVG Pipelines & Arrows */}
          <svg
            width={1920}
            height={820}
            viewBox="0 0 1920 820"
            style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible' }}
          >
            <defs>
              <marker id="arrow-amber" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={AMBER} />
              </marker>
              <marker id="arrow-azure" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={AZURE} />
              </marker>
              <marker id="arrow-google" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={GOOGLE_BLUE} />
              </marker>
            </defs>

            {/* PIPELINE 1: Amazon -> Anthropic ($8B Capital) */}
            <path
              d="M 460 210 Q 760 140 1060 210"
              stroke={AMBER}
              strokeWidth={4}
              fill="none"
              strokeDasharray={500}
              strokeDashoffset={pipeAmazonDraw}
              markerEnd="url(#arrow-amber)"
              style={{ filter: `drop-shadow(0 0 8px ${AMBER})` }}
            />
            {/* Particle along Pipeline 1 */}
            {frame > 50 && (
              <circle
                cx={460 + (1060 - 460) * particleAmazonT}
                cy={210 + Math.sin(particleAmazonT * Math.PI) * -45}
                r={6}
                fill={WHITE}
                style={{ filter: `drop-shadow(0 0 10px ${AMBER})` }}
              />
            )}

            {/* PIPELINE 2: Anthropic -> AWS (Exclusive Compute Return) */}
            {frame >= 214 && (
              <>
                <path
                  d="M 1060 290 Q 760 380 460 480"
                  stroke={AZURE}
                  strokeWidth={4}
                  fill="none"
                  strokeDasharray={500}
                  strokeDashoffset={pipeAwsDraw}
                  markerEnd="url(#arrow-azure)"
                  style={{ filter: `drop-shadow(0 0 8px ${AZURE})` }}
                />
                {frame > 260 && (
                  <circle
                    cx={1060 + (460 - 1060) * particleAwsT}
                    cy={290 + (480 - 290) * particleAwsT + Math.sin(particleAwsT * Math.PI) * 20}
                    r={6}
                    fill={WHITE}
                    style={{ filter: `drop-shadow(0 0 10px ${AZURE})` }}
                  />
                )}
              </>
            )}

            {/* PIPELINE 3: Google -> Anthropic ($2B Injection & Cloud Contract) */}
            {frame >= 379 && (
              <>
                <path
                  d="M 1460 480 Q 1310 330 1160 290"
                  stroke={GOOGLE_BLUE}
                  strokeWidth={4}
                  fill="none"
                  strokeDasharray={500}
                  strokeDashoffset={pipeGoogleDraw}
                  markerEnd="url(#arrow-google)"
                  style={{ filter: `drop-shadow(0 0 8px ${GOOGLE_BLUE})` }}
                />
              </>
            )}
          </svg>

          {/* NODE 1: Amazon (Top Left) */}
          <div
            style={{
              position: 'absolute',
              left: 140,
              top: 130,
              width: 320,
              padding: '24px 28px',
              borderRadius: 20,
              backgroundColor: DARK_GLASS,
              border: `1.5px solid rgba(255, 153, 0, 0.45)`,
              borderLeft: `6px solid ${AMBER}`,
              transform: `scale(${amazonSpring})`,
              transformOrigin: 'center left',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 14,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                }}
              >
                <Img
                  src={staticFile('ai_bubble/logos/amazon_logo.svg')}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <span style={{ color: AMBER, fontSize: 11, fontWeight: 900, letterSpacing: '0.08em' }}>
                  HYPERSCALER INVESTOR
                </span>
                <h3 style={{ color: WHITE, fontSize: 22, fontWeight: 900, margin: '2px 0 0 0' }}>
                  AMAZON
                </h3>
                <span style={{ color: 'rgba(255, 255, 255, 0.70)', fontSize: 13, fontWeight: 600 }}>
                  $1.9 Trillion Giant
                </span>
              </div>
            </div>
          </div>

          {/* PIPE 1 BADGE: +$8.0 BILLION */}
          {frame >= 60 && (
            <div
              style={{
                position: 'absolute',
                left: 640,
                top: 110,
                transform: `scale(${badge8bSpring}) translate(-50%, -50%)`,
                backgroundColor: 'rgba(255, 153, 0, 0.18)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: `1.5px solid ${AMBER}`,
                borderRadius: 14,
                padding: '12px 24px',
                textAlign: 'center',
                boxShadow: 'none',
              }}
            >
              <div style={{ color: AMBER, fontSize: 10, fontWeight: 900, letterSpacing: '0.08em' }}>
                CAPITAL INJECTION
              </div>
              <div style={{ color: WHITE, fontSize: 26, fontWeight: 900, letterSpacing: '0.02em' }}>
                +$8.0 BILLION
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: 11, fontWeight: 600 }}>
                Tranches I & II (2023–2024)
              </div>
            </div>
          )}

          {/* NODE 2: Anthropic (Center Right) */}
          <div
            style={{
              position: 'absolute',
              left: 1060,
              top: 180,
              width: 360,
              padding: '24px 28px',
              borderRadius: 20,
              backgroundColor: DARK_GLASS,
              border: `1.5px solid rgba(255, 255, 255, 0.35)`,
              borderLeft: `6px solid ${CORAL}`,
              transform: `scale(${anthropicSpring})`,
              transformOrigin: 'center right',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 14,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                }}
              >
                <Img
                  src={staticFile('ai_bubble/logos/anthropic_logo.svg')}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <span style={{ color: CORAL, fontSize: 11, fontWeight: 900, letterSpacing: '0.08em' }}>
                  AI FRONTIER LAB
                </span>
                <h3 style={{ color: WHITE, fontSize: 22, fontWeight: 900, margin: '2px 0 0 0' }}>
                  ANTHROPIC
                </h3>
                <span style={{ color: 'rgba(255, 255, 255, 0.70)', fontSize: 13, fontWeight: 600 }}>
                  Makers of Claude AI
                </span>
              </div>
            </div>
          </div>

          {/* NODE 3: AWS Cloud Infrastructure (Bottom Left - emerges Beat 2) */}
          {frame >= 214 && (
            <div
              style={{
                position: 'absolute',
                left: 140,
                top: 410,
                width: 320,
                padding: '22px 28px',
                borderRadius: 20,
                backgroundColor: DARK_GLASS,
                border: `1.5px solid rgba(56, 189, 248, 0.45)`,
                borderLeft: `6px solid ${AZURE}`,
                transform: `scale(${awsSpring})`,
                transformOrigin: 'center left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 14,
                    backgroundColor: '#1E293B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 8,
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <Img
                    src={staticFile('ai_bubble/logos/aws_logo.svg')}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <span style={{ color: AZURE, fontSize: 13, fontWeight: 900, letterSpacing: '0.08em' }}>
                    PRIMARY CLOUD BACKBONE
                  </span>
                  <h3 style={{ color: WHITE, fontSize: 24, fontWeight: 900, margin: '2px 0 0 0' }}>
                    AMAZON AWS
                  </h3>
                  <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: 16, fontWeight: 600 }}>
                    Trainium & Hyperscale Clusters
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* PIPE 2 BADGE: AWS COMPUTE MANDATE */}
          {frame >= 270 && (
            <div
              style={{
                position: 'absolute',
                left: 720,
                top: 390,
                transform: `scale(${awsBadgeSpring}) translate(-50%, -50%)`,
                backgroundColor: 'rgba(56, 189, 248, 0.22)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: `1.5px solid ${AZURE}`,
                borderRadius: 14,
                padding: '14px 28px',
                textAlign: 'center',
                boxShadow: 'none',
              }}
            >
              <div style={{ color: AZURE, fontSize: 12, fontWeight: 900, letterSpacing: '0.08em' }}>
                EXCLUSIVE COMPUTE RETURN
              </div>
              <div style={{ color: WHITE, fontSize: 26, fontWeight: 900, letterSpacing: '0.02em' }}>
                100% REVENUE RETURN
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.90)', fontSize: 14, fontWeight: 600 }}>
                Operations Locked to AWS Compute
              </div>
            </div>
          )}

          {/* NODE 4: Google & Google Cloud (Bottom Right - emerges Beat 3) */}
          {frame >= 379 && (
            <div
              style={{
                position: 'absolute',
                left: 1440,
                top: 410,
                width: 360,
                padding: '24px 30px',
                borderRadius: 20,
                backgroundColor: DARK_GLASS,
                border: `1.5px solid rgba(66, 133, 244, 0.45)`,
                borderLeft: `6px solid ${GOOGLE_BLUE}`,
                transform: `scale(${googleSpring})`,
                transformOrigin: 'center right',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 14,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 8,
                  }}
                >
                  <Img
                    src={staticFile('ai_bubble/logos/google_logo.svg')}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <span style={{ color: GOOGLE_BLUE, fontSize: 13, fontWeight: 900, letterSpacing: '0.08em' }}>
                    CO-INVESTOR & CLOUD
                  </span>
                  <h3 style={{ color: WHITE, fontSize: 24, fontWeight: 900, margin: '2px 0 0 0' }}>
                    GOOGLE CLOUD
                  </h3>
                  <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: 16, fontWeight: 600 }}>
                    +$2.0B Capital + Compute Lock-In
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* PIPE 3 BADGE: GOOGLE +$2.0B */}
          {frame >= 430 && (
            <div
              style={{
                position: 'absolute',
                left: 1320,
                top: 330,
                transform: `scale(${googleBadgeSpring}) translate(-50%, -50%)`,
                backgroundColor: 'rgba(66, 133, 244, 0.22)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: `1.5px solid ${GOOGLE_BLUE}`,
                borderRadius: 14,
                padding: '12px 24px',
                textAlign: 'center',
                boxShadow: 'none',
              }}
            >
              <div style={{ color: GOOGLE_BLUE, fontSize: 12, fontWeight: 900, letterSpacing: '0.08em' }}>
                CO-INVESTMENT
              </div>
              <div style={{ color: WHITE, fontSize: 24, fontWeight: 900 }}>
                +$2.0 BILLION
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── STAGE B: BEAT 4 (Macro Unified Hyperscaler Triad) ─── */}
      {isMacroBeat && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            top: 110,
            bottom: 160,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${macroSpring})`,
            transformOrigin: 'center center',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              marginBottom: 32,
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: 'rgba(255, 107, 74, 0.2)',
                border: `1px solid ${CORAL}`,
                borderRadius: 6,
                padding: '4px 14px',
                color: CORAL,
                fontSize: 12,
                fontWeight: 900,
                letterSpacing: '0.08em',
                marginBottom: 8,
              }}
            >
              CLOSED-LOOP VALUATION SYSTEM
            </div>
            <h2
              style={{
                color: WHITE,
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: '-0.02em',
                margin: 0,
                textShadow: '0 2px 14px rgba(0,0,0,0.8)',
              }}
            >
              THE THREE ROUND-TRIP HYPERSCALER LOOPS
            </h2>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.75)',
                fontSize: 16,
                fontWeight: 500,
                margin: '6px 0 0 0',
              }}
            >
              $23.0+ Billion Invested by Cloud Providers — Returning Directly as Booked Cloud Revenue
            </p>
          </div>

          {/* The 3 Loops Grid */}
          <div
            style={{
              display: 'flex',
              gap: 32,
              justifyContent: 'center',
              width: '100%',
              maxWidth: 1600,
            }}
          >
            {/* LOOP 1: Microsoft x OpenAI */}
            <div
              style={{
                flex: 1,
                backgroundColor: DARK_GLASS,
                borderRadius: 20,
                border: `1.5px solid rgba(56, 189, 248, 0.45)`,
                borderTop: `6px solid ${AZURE}`,
                padding: '28px 24px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, padding: 6, backgroundColor: WHITE, borderRadius: 10 }}>
                  <Img src={staticFile('ai_bubble/logos/microsoft_logo.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ width: 44, height: 44, padding: 6, backgroundColor: WHITE, borderRadius: 10 }}>
                  <Img src={staticFile('ai_bubble/logos/openai_logo.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
              </div>
              <h4 style={{ color: WHITE, fontSize: 22, fontWeight: 900, margin: 0 }}>
                MICROSOFT · OPENAI
              </h4>
              <div style={{ color: AZURE, fontSize: 32, fontWeight: 900, margin: '8px 0' }}>
                $13.0 BILLION
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: 16, lineHeight: 1.45 }}>
                Capital injected <span style={{ color: WHITE, fontWeight: 700 }}>→</span> Exclusively booked back into <span style={{ color: AZURE, fontWeight: 700 }}>Azure Cloud</span>
              </div>
            </div>

            {/* LOOP 2: Amazon x Anthropic */}
            <div
              style={{
                flex: 1,
                backgroundColor: DARK_GLASS,
                borderRadius: 20,
                border: `1.5px solid rgba(255, 153, 0, 0.45)`,
                borderTop: `6px solid ${AMBER}`,
                padding: '28px 24px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, padding: 6, backgroundColor: WHITE, borderRadius: 10 }}>
                  <Img src={staticFile('ai_bubble/logos/amazon_logo.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ width: 44, height: 44, padding: 6, backgroundColor: WHITE, borderRadius: 10 }}>
                  <Img src={staticFile('ai_bubble/logos/anthropic_logo.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
              </div>
              <h4 style={{ color: WHITE, fontSize: 22, fontWeight: 900, margin: 0 }}>
                AMAZON · ANTHROPIC
              </h4>
              <div style={{ color: AMBER, fontSize: 32, fontWeight: 900, margin: '8px 0' }}>
                $8.0 BILLION
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: 16, lineHeight: 1.45 }}>
                Capital injected <span style={{ color: WHITE, fontWeight: 700 }}>→</span> Exclusively booked back into <span style={{ color: AMBER, fontWeight: 700 }}>AWS Cloud</span>
              </div>
            </div>

            {/* LOOP 3: Google x Anthropic */}
            <div
              style={{
                flex: 1,
                backgroundColor: DARK_GLASS,
                borderRadius: 20,
                border: `1.5px solid rgba(66, 133, 244, 0.45)`,
                borderTop: `6px solid ${GOOGLE_BLUE}`,
                padding: '28px 24px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, padding: 6, backgroundColor: WHITE, borderRadius: 10 }}>
                  <Img src={staticFile('ai_bubble/logos/google_logo.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ width: 44, height: 44, padding: 6, backgroundColor: WHITE, borderRadius: 10 }}>
                  <Img src={staticFile('ai_bubble/logos/anthropic_logo.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
              </div>
              <h4 style={{ color: WHITE, fontSize: 22, fontWeight: 900, margin: 0 }}>
                GOOGLE · ANTHROPIC
              </h4>
              <div style={{ color: GOOGLE_BLUE, fontSize: 32, fontWeight: 900, margin: '8px 0' }}>
                $2.0 BILLION
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: 16, lineHeight: 1.45 }}>
                Capital injected <span style={{ color: WHITE, fontWeight: 700 }}>→</span> Exclusively booked back into <span style={{ color: GOOGLE_BLUE, fontWeight: 700 }}>Google Cloud</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export default AnthropicCloudLoop;
