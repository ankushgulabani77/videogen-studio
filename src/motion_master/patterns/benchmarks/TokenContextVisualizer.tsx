import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface ContextTier {
  tokens: number;
  tokenLabel: string;
  name: string;
  era: string;
  pagesEquivalent: string;
  codebaseEquivalent: string;
  color: string;
  isHero?: boolean;
}

export interface TokenContextVisualizerProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  categoryBadge?: string;
  targetTokens?: number;
  retrievalAccuracy?: number;
  tiers?: ContextTier[];
}

export const TokenContextVisualizer: React.FC<TokenContextVisualizerProps> = ({
  theme = THEMES.bloombergNavy,
  title = '1,000,000 TOKEN CONTEXT SCALE',
  subtitle = 'FROM 12-PAGE MEMOS TO ENTIRE ENTERPRISE CODEBASES IN DIRECT MEMORY',
  categoryBadge = 'ATTENTION ARCHITECTURE AUDIT · 2026',
  targetTokens = 1000000,
  retrievalAccuracy = 99.8,
  tiers = [
    {
      tokens: 8000,
      tokenLabel: '8,000 TOKENS',
      name: 'GPT-4 Initial Baseline',
      era: 'MARCH 2023',
      pagesEquivalent: '~16 Pages · Single Memo',
      codebaseEquivalent: '~650 Lines of Python Code',
      color: '#94A3B8',
      isHero: false,
    },
    {
      tokens: 128000,
      tokenLabel: '128,000 TOKENS',
      name: 'GPT-4o & Standard LLMs',
      era: 'MID 2024',
      pagesEquivalent: '~350 Pages · Full Book Novel',
      codebaseEquivalent: '~25,000 Lines (Single Microservice)',
      color: '#38BDF8',
      isHero: false,
    },
    {
      tokens: 1000000,
      tokenLabel: '1,000,000 TOKENS',
      name: 'Claude 3.7 & Gemini SOTA',
      era: '2026 FRONTIER',
      pagesEquivalent: '~2,800 Pages · Entire Harry Potter Series',
      codebaseEquivalent: '~750,000 Lines (Full Linux Subsystem + Dependencies)',
      color: '#F59E0B',
      isHero: true,
    },
  ],
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Master entrance
  const masterSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  // Continuous cinematic camera drift
  const cameraZoom = 1 + frame * 0.00026;
  const cameraDriftX = Math.sin(frame * 0.014) * 3;
  const cameraDriftY = Math.cos(frame * 0.014) * 3;

  const headerOpacity = interpolate(masterSpring, [0, 0.7], [0, 1], { extrapolateRight: 'clamp' });
  const headerSlide = interpolate(masterSpring, [0, 1], [-25, 0], { extrapolateRight: 'clamp' });

  // Main fill progress animation
  const fillSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 60 },
  });
  const fillProgress = interpolate(fillSpring, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Current counting tokens ticker
  const currentTokens = Math.round(interpolate(fillProgress, [0, 1], [0, targetTokens]));

  // NIAH Scanning Laser Beam (travels back and forth across reservoir to prove 99.8% retrieval)
  const laserPosPct = (Math.sin(frame * 0.05) * 0.5 + 0.5) * 100;

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        backgroundColor: theme.bg,
        backgroundImage: theme.bgGradient,
        fontFamily: theme.fontSans,
        color: theme.textPrimary,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraZoom}) translate(${cameraDriftX}px, ${cameraDriftY}px)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          padding: '36px 60px',
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 24,
            opacity: headerOpacity,
            transform: `translateY(${headerSlide}px)`,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 18px',
                borderRadius: 999,
                backgroundColor: theme.pillBg,
                border: theme.pillBorder,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: theme.accent,
                marginBottom: 8,
                fontFamily: theme.fontMono,
              }}
            >
              {categoryBadge}
            </div>

            <h1
              style={{
                fontSize: 50,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                margin: '0 0 4px 0',
                textTransform: 'uppercase',
                background: `linear-gradient(180deg, ${theme.textPrimary} 0%, ${theme.textSecondary} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {title}
            </h1>

            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: theme.textMuted,
                letterSpacing: '0.04em',
                fontFamily: theme.fontMono,
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Real-time Token Readout */}
          <div
            style={{
              padding: '12px 28px',
              borderRadius: 16,
              backgroundColor: theme.cardBg,
              border: `1px solid ${theme.accent}66`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              boxShadow: theme.cardShadow,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 800, color: theme.textMuted, fontFamily: theme.fontMono }}>
              ACTIVE IN-MEMORY CONTEXT
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontSize: 44, fontWeight: 900, color: theme.accent, fontFamily: theme.fontMono }}>
                {currentTokens.toLocaleString()}
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', fontFamily: theme.fontMono }}>
                TOKENS
              </span>
            </div>
          </div>
        </div>

        {/* MAIN VISUAL COMPARISON AREA */}
        <div style={{ flex: 1, display: 'flex', gap: 34 }}>
          {/* LEFT: MASTER HORIZONTAL RESERVOIR & NIAH SCANNER */}
          <div
            style={{
              flex: 1.1,
              position: 'relative',
              backgroundColor: theme.cardBg,
              border: theme.cardBorder,
              borderRadius: 24,
              boxShadow: theme.cardShadow,
              padding: '30px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.10em', color: theme.accent, fontFamily: theme.fontMono }}>
                  ATTENTION BUFFER CAPACITY
                </span>
                <span style={{ fontSize: 16, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                  LINEAR SCALE [0 → 1M]
                </span>
              </div>

              {/* Mega Fill Reservoir Bar */}
              <div
                style={{
                  height: 120,
                  position: 'relative',
                  borderRadius: 18,
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  overflow: 'hidden',
                  padding: 8,
                }}
              >
                {/* Active Fluid Fill */}
                <div
                  style={{
                    width: `${fillProgress * 100}%`,
                    height: '100%',
                    borderRadius: 12,
                    background: `linear-gradient(90deg, #38BDF8 0%, #F59E0B 70%, #EF4444 100%)`,
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 0 35px rgba(245, 158, 11, 0.35)',
                  }}
                >
                  {/* Subtle moving current bands */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(255, 255, 255, 0.10) 15px, rgba(255, 255, 255, 0.10) 30px)',
                      opacity: 0.7,
                    }}
                  />
                </div>

                {/* NIAH Dynamic Scanning Needle */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: `${Math.min(fillProgress * 100, laserPosPct)}%`,
                    width: 3,
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 0 14px #FFFFFF',
                    zIndex: 10,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -24,
                      left: -50,
                      width: 100,
                      textAlign: 'center',
                      fontSize: 12,
                      fontWeight: 800,
                      fontFamily: theme.fontMono,
                      color: '#FFFFFF',
                      backgroundColor: 'rgba(0,0,0,0.85)',
                      padding: '2px 4px',
                      borderRadius: 4,
                    }}
                  >
                    NIAH PROBE
                  </div>
                </div>
              </div>

              {/* Marker labels under reservoir */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                <span style={{ fontSize: 15, fontFamily: theme.fontMono, color: theme.textMuted }}>0 TOKENS</span>
                <span style={{ fontSize: 15, fontFamily: theme.fontMono, color: theme.textMuted }}>128K (12.8%)</span>
                <span style={{ fontSize: 15, fontFamily: theme.fontMono, color: theme.textMuted }}>500K (50%)</span>
                <span style={{ fontSize: 15, fontFamily: theme.fontMono, color: '#F59E0B', fontWeight: 800 }}>1,000,000 TOKENS</span>
              </div>
            </div>

            {/* NIAH Retrieval Guarantee Card */}
            <div
              style={{
                marginTop: 20,
                padding: '20px 26px',
                borderRadius: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.10)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span style={{ fontSize: 15, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                  NEEDLE-IN-A-HAYSTACK (NIAH) RETRIEVAL TEST
                </span>
                <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF', marginTop: 3 }}>
                  Zero Degradation at Full 1,000,000 Depth
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 40, fontWeight: 900, color: '#10B981', fontFamily: theme.fontMono }}>
                  {retrievalAccuracy}%
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#10B981', fontFamily: theme.fontMono }}>
                  VERIFIED RECALL
                </div>
              </div>
            </div>

            {/* Multimodal Equivalent Equivalents */}
            <div style={{ display: 'flex', gap: 14, marginTop: 14 }}>
              <div
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(245, 158, 11, 0.08)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: '#F59E0B', fontFamily: theme.fontMono }}>
                  VIDEO AUDIO EQUIVALENT
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
                  1 Hour Video / 11h Audio
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(56, 189, 248, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: '#38BDF8', fontFamily: theme.fontMono }}>
                  ENTERPRISE CODE EQUIVALENT
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
                  Full Monorepo Context
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 3-TIER COMPARISON STACK */}
          <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {tiers.map((tier, idx) => {
              const tierSpring = spring({
                frame: frame - 10 - idx * 6,
                fps,
                config: { damping: 14, stiffness: 100 },
              });
              const tierOpacity = interpolate(tierSpring, [0, 0.6], [0, 1], { extrapolateRight: 'clamp' });
              const tierSlideX = interpolate(tierSpring, [0, 1], [30, 0], { extrapolateRight: 'clamp' });

              return (
                <div
                  key={`tier-${idx}`}
                  style={{
                    flex: 1,
                    position: 'relative',
                    opacity: tierOpacity,
                    transform: `translateX(${tierSlideX}px)`,
                    backgroundColor: tier.isHero ? 'rgba(245, 158, 11, 0.08)' : theme.cardBg,
                    border: tier.isHero ? '2px solid rgba(245, 158, 11, 0.50)' : theme.cardBorder,
                    borderRadius: 20,
                    boxShadow: tier.isHero ? '0 16px 45px rgba(245, 158, 11, 0.18)' : theme.cardShadow,
                    padding: '20px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span
                          style={{
                            fontSize: 16,
                            fontWeight: 800,
                            letterSpacing: '0.10em',
                            color: tier.color,
                            fontFamily: theme.fontMono,
                          }}
                        >
                          {tier.tokenLabel}
                        </span>
                        <span style={{ fontSize: 14, color: theme.textMuted, fontFamily: theme.fontMono }}>
                          ({tier.era})
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 28,
                          fontWeight: 900,
                          color: tier.isHero ? '#FFFFFF' : theme.textPrimary,
                          marginTop: 4,
                        }}
                      >
                        {tier.name}
                      </div>
                    </div>

                    {tier.isHero && (
                      <div
                        style={{
                          padding: '6px 14px',
                          borderRadius: 8,
                          backgroundColor: '#F59E0B',
                          color: '#000000',
                          fontSize: 14,
                          fontWeight: 900,
                          fontFamily: theme.fontMono,
                          letterSpacing: '0.08em',
                        }}
                      >
                        125X EXPANSION
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 24, marginTop: 10 }}>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                        DOCUMENT SCALE
                      </span>
                      <div style={{ fontSize: 18, fontWeight: 700, color: theme.textPrimary, marginTop: 2 }}>
                        {tier.pagesEquivalent}
                      </div>
                    </div>

                    <div style={{ flex: 1.2 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                        CODEBASE REPOSITORY SCALE
                      </span>
                      <div style={{ fontSize: 18, fontWeight: 700, color: theme.textPrimary, marginTop: 2 }}>
                        {tier.codebaseEquivalent}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM CALLOUT */}
        <div
          style={{
            marginTop: 20,
            padding: '16px 36px',
            borderRadius: 14,
            backgroundColor: 'rgba(10, 15, 28, 0.90)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: theme.accent,
                boxShadow: `0 0 10px ${theme.accent}`,
              }}
            />
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: theme.textPrimary,
                fontFamily: theme.fontMono,
              }}
            >
              KEY ARCHITECTURAL SHIFT: RAG SEARCH ENGINES RENDERED REDUNDANT FOR PROJECTS UNDER 1M TOKENS
            </span>
          </div>

          <span
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: theme.accent,
              fontFamily: theme.fontMono,
            }}
          >
            NATIVE IN-ATTENTION RECALL
          </span>
        </div>
      </div>
    </div>
  );
};
