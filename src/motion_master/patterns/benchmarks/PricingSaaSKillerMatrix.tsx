import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface SaaSSubscription {
  name: string;
  category: string;
  price: number;
  period?: string;
  color?: string;
}

export interface ApiCostModel {
  name: string;
  rateLabel: string;
  actualMonthlyBill: number;
  tokensPerMonth: string;
  latency: string;
}

export interface PricingSaaSKillerMatrixProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  categoryBadge?: string;
  saasStack?: SaaSSubscription[];
  apiModel?: ApiCostModel;
}

export const PricingSaaSKillerMatrix: React.FC<PricingSaaSKillerMatrixProps> = ({
  theme = THEMES.openaiSlate,
  title = 'THE $150/MO SAAS SUBSCRIPTION TRAP',
  subtitle = 'WHY RUNNING DIRECT API CALLS SAVES DEVELOPERS THOUSANDS PER YEAR',
  categoryBadge = 'FINANCIAL ARBITRAGE AUDIT · 2026',
  saasStack = [
    { name: 'ChatGPT Plus', category: 'General Chat & Reasoning', price: 20, color: '#10A37F' },
    { name: 'Claude Pro', category: 'Artifacts & Coding Context', price: 20, color: '#D97757' },
    { name: 'Cursor Pro', category: 'IDE Tab-Autocomplete', price: 20, color: '#38BDF8' },
    { name: 'Midjourney Standard', category: 'Diffusion Image Rendering', price: 30, color: '#A855F7' },
    { name: 'Perplexity Pro', category: 'Live Web Grounding', price: 20, color: '#F59E0B' },
    { name: 'v0 / Bolt Pro Tier', category: 'Fullstack UI Prototyping', price: 20, color: '#EC4899' },
  ],
  apiModel = {
    name: 'Direct Pay-As-You-Go API Stack',
    rateLabel: '$0.002 / 1K Tokens (DeepSeek & Open Weights)',
    actualMonthlyBill: 4.80,
    tokensPerMonth: '3,200,000 Tokens (Heavy Dev)',
    latency: 'Sub-400ms Streaming',
  },
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Master entrance spring
  const masterSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  // Continuous camera drift
  const cameraZoom = 1 + frame * 0.00028;
  const cameraDriftX = Math.sin(frame * 0.015) * 3;
  const cameraDriftY = Math.cos(frame * 0.015) * 3;

  // Header animation
  const headerOpacity = interpolate(masterSpring, [0, 0.7], [0, 1], { extrapolateRight: 'clamp' });
  const headerSlide = interpolate(masterSpring, [0, 1], [-25, 0], { extrapolateRight: 'clamp' });

  // Calculate SaaS total
  const totalSaasMonthly = saasStack.reduce((sum, item) => sum + item.price, 0);
  const totalSaasYearly = totalSaasMonthly * 12;

  // Calculate API total
  const totalApiMonthly = apiModel.actualMonthlyBill;
  const totalApiYearly = totalApiMonthly * 12;

  // Monthly savings
  const monthlySavings = totalSaasMonthly - totalApiMonthly;
  const yearlySavings = totalSaasYearly - totalApiYearly;
  const costMultiplier = Math.round(totalSaasMonthly / totalApiMonthly);

  // Shredder / Strike-through trigger timing (activates after stack lands)
  const strikeFrame = 48;
  const strikeSpring = spring({
    frame: frame - strikeFrame,
    fps,
    config: { damping: 12, stiffness: 120 },
  });
  const strikeProgress = interpolate(strikeSpring, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Ticker for savings
  const savingsTickerSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 16, stiffness: 75 },
  });
  const savingsProgress = interpolate(savingsTickerSpring, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const liveMonthlySaved = interpolate(savingsProgress, [0, 1], [0, monthlySavings]);
  const liveYearlySaved = interpolate(savingsProgress, [0, 1], [0, yearlySavings]);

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
            marginBottom: 28,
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

          {/* Multiplier Badge */}
          <div
            style={{
              padding: '12px 28px',
              borderRadius: 16,
              backgroundColor: 'rgba(16, 163, 127, 0.15)',
              border: '1px solid rgba(16, 163, 127, 0.50)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 8px 30px rgba(16, 163, 127, 0.20)',
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 800, color: '#10A37F', fontFamily: theme.fontMono }}>
              ARBITRAGE ADVANTAGE
            </span>
            <span style={{ fontSize: 40, fontWeight: 900, color: '#FFFFFF', fontFamily: theme.fontMono }}>
              {costMultiplier}X CHEAPER
            </span>
          </div>
        </div>

        {/* TWO-COLUMN ARENA */}
        <div style={{ flex: 1, display: 'flex', gap: 36, position: 'relative' }}>
          {/* LEFT COLUMN: THE BLOATED SAAS STACK */}
          <div
            style={{
              flex: 1.15,
              position: 'relative',
              backgroundColor: theme.cardBg,
              border: theme.cardBorder,
              borderRadius: 24,
              boxShadow: theme.cardShadow,
              padding: '28px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            {/* Top Column Label */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: '#EF4444',
                    fontFamily: theme.fontMono,
                  }}
                >
                  THE SUBSCRIPTION RACKET
                </span>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
                  6x Monthly SaaS Accounts
                </div>
              </div>

              {/* Trash/Obsolete indicator badge */}
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.40)',
                  color: '#EF4444',
                  fontSize: 15,
                  fontWeight: 800,
                  fontFamily: theme.fontMono,
                  letterSpacing: '0.08em',
                }}
              >
                WASTED OVERHEAD
              </div>
            </div>

            {/* SaaS Item Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, position: 'relative' }}>
              {saasStack.map((sub, idx) => {
                const cardSpring = spring({
                  frame: frame - 8 - idx * 4,
                  fps,
                  config: { damping: 14, stiffness: 120 },
                });
                const cardOpacity = interpolate(cardSpring, [0, 0.6], [0, 1], { extrapolateRight: 'clamp' });
                const cardSlideY = interpolate(cardSpring, [0, 1], [-20, 0], { extrapolateRight: 'clamp' });

                return (
                  <div
                    key={`saas-${idx}`}
                    style={{
                      opacity: cardOpacity,
                      transform: `translateY(${cardSlideY}px)`,
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 20px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          backgroundColor: sub.color || '#EF4444',
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 22, fontWeight: 700, color: theme.textPrimary }}>
                          {sub.name}
                        </div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: theme.textMuted, fontFamily: theme.fontMono }}>
                          {sub.category}
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', position: 'relative' }}>
                      <span
                        style={{
                          fontSize: 26,
                          fontWeight: 900,
                          fontFamily: theme.fontMono,
                          color: '#EF4444',
                          textDecoration: strikeProgress > 0.5 ? 'line-through' : 'none',
                        }}
                      >
                        ${sub.price}.00
                      </span>
                      <span style={{ fontSize: 16, color: theme.textMuted, marginLeft: 4 }}>
                        /mo
                      </span>
                    </div>

                    {/* Animated Red Strike-through bar */}
                    {strikeProgress > 0 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: '50%',
                          width: `${strikeProgress * 100}%`,
                          height: 2,
                          backgroundColor: '#EF4444',
                          boxShadow: '0 0 8px #EF4444',
                        }}
                      />
                    )}
                  </div>
                );
              })}

              {/* DRAMATIC OBSOLETE / CANCELLED STAMP */}
              {strikeProgress > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '38%',
                    left: '50%',
                    transform: `translate(-50%, -50%) rotate(-12deg) scale(${strikeProgress})`,
                    padding: '12px 36px',
                    borderRadius: 14,
                    border: '4px solid #EF4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.88)',
                    color: '#FFFFFF',
                    fontSize: 36,
                    fontWeight: 900,
                    letterSpacing: '0.14em',
                    fontFamily: theme.fontMono,
                    boxShadow: '0 16px 50px rgba(0, 0, 0, 0.90)',
                    zIndex: 20,
                    pointerEvents: 'none',
                  }}
                >
                  SUBSCRIPTIONS CANCELLED
                </div>
              )}
            </div>

            {/* Bottom Total for SaaS */}
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: '1px solid rgba(255, 255, 255, 0.10)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span style={{ fontSize: 15, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                  TOTAL MONTHLY OUTFLOW
                </span>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#EF4444', fontFamily: theme.fontMono }}>
                  ${totalSaasMonthly}.00 <span style={{ fontSize: 20, color: theme.textMuted }}>/ MO</span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                  ANNUAL COMMITMENT
                </span>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#EF4444', fontFamily: theme.fontMono }}>
                  ${totalSaasYearly.toLocaleString()} <span style={{ fontSize: 18, color: theme.textMuted }}>/ YR</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: THE DIRECT PAY-AS-YOU-GO API SOLUTION */}
          <div
            style={{
              flex: 1.15,
              position: 'relative',
              backgroundColor: theme.cardBg,
              border: '1px solid rgba(16, 163, 127, 0.40)',
              borderRadius: 24,
              boxShadow: '0 24px 70px rgba(16, 163, 127, 0.15), 0 1px 1px rgba(255, 255, 255, 0.12) inset',
              padding: '28px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Top Column Label */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: '#10A37F',
                    fontFamily: theme.fontMono,
                  }}
                >
                  THE DEVELOPER DIRECT MODEL
                </span>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
                  Raw Inference Pay-As-You-Go
                </div>
              </div>

              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(16, 163, 127, 0.20)',
                  border: '1px solid rgba(16, 163, 127, 0.50)',
                  color: '#10A37F',
                  fontSize: 15,
                  fontWeight: 800,
                  fontFamily: theme.fontMono,
                  letterSpacing: '0.08em',
                }}
              >
                100% UTILIZATION
              </div>
            </div>

            {/* API Architecture Specifications */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(16, 163, 127, 0.08)',
                  border: '1px solid rgba(16, 163, 127, 0.25)',
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 700, color: '#10A37F', fontFamily: theme.fontMono }}>
                  RAW UNIT TOKEN RATE
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF', marginTop: 4, fontFamily: theme.fontMono }}>
                  {apiModel.rateLabel}
                </div>
              </div>

              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                  REALISTIC MONTHLY USAGE (HEAVY DEV)
                </div>
                <div style={{ fontSize: 26, fontWeight: 900, color: theme.textPrimary, marginTop: 4, fontFamily: theme.fontMono }}>
                  {apiModel.tokensPerMonth}
                </div>
              </div>

              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                  DIRECT LATENCY SPEED
                </div>
                <div style={{ fontSize: 26, fontWeight: 900, color: theme.textPrimary, marginTop: 4, fontFamily: theme.fontMono }}>
                  {apiModel.latency}
                </div>
              </div>
            </div>

            {/* Bottom Total for API */}
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: '1px solid rgba(16, 163, 127, 0.30)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span style={{ fontSize: 15, fontWeight: 700, color: '#10A37F', fontFamily: theme.fontMono }}>
                  REALISTIC MONTHLY API BILL
                </span>
                <div style={{ fontSize: 38, fontWeight: 900, color: '#10A37F', fontFamily: theme.fontMono }}>
                  ${totalApiMonthly.toFixed(2)} <span style={{ fontSize: 20, color: theme.textMuted }}>/ MO</span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                  ANNUAL COST
                </span>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF', fontFamily: theme.fontMono }}>
                  ${totalApiYearly.toFixed(2)} <span style={{ fontSize: 18, color: theme.textMuted }}>/ YR</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SAVINGS ARBITRAGE DOCK */}
        <div
          style={{
            marginTop: 24,
            padding: '20px 40px',
            borderRadius: 18,
            backgroundColor: 'rgba(10, 16, 26, 0.95)',
            border: '2px solid rgba(16, 163, 127, 0.60)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(16, 163, 127, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                backgroundColor: '#10A37F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(16, 163, 127, 0.60)',
              }}
            >
              <span style={{ fontSize: 28, color: '#FFFFFF', fontWeight: 900 }}>$</span>
            </div>

            <div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#10A37F',
                  fontFamily: theme.fontMono,
                }}
              >
                NET ANNUAL CASH SAVINGS
              </div>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  fontFamily: theme.fontMono,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                +${liveYearlySaved.toFixed(2)} / YEAR
              </div>
            </div>
          </div>

          {/* Monthly cash saved pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
                MONTHLY CAPITAL RECLAIMED
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#10A37F', fontFamily: theme.fontMono }}>
                +${liveMonthlySaved.toFixed(2)} / MO
              </div>
            </div>

            <div
              style={{
                padding: '10px 24px',
                borderRadius: 12,
                backgroundColor: '#10A37F',
                color: '#FFFFFF',
                fontSize: 20,
                fontWeight: 900,
                fontFamily: theme.fontMono,
                letterSpacing: '0.06em',
                boxShadow: '0 6px 20px rgba(16, 163, 127, 0.40)',
              }}
            >
              97% SAVED
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
