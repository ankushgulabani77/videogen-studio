import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface DecisionVerdictMatrixProps {
  /** Product or model name under review (e.g. "CLAUDE 3.7 SONNET" or "M5 PRO MACBOOK") */
  productName?: string;
  /** High-level verdict descriptor (e.g. "The Autonomous Software Engineer Standard") */
  tagline?: string;
  /** Rating score out of maxScore (e.g. 9.4) */
  score?: number;
  /** Maximum rating score (default 10) */
  maxScore?: number;
  /** Pill badge label (default "FINAL VERDICT") */
  badge?: string;
  /** Price or availability pill (e.g. "$20 / MO PRO TIER" or "$2,199 AS TESTED") */
  priceLabel?: string;
  /** Array of 3-4 strengths / pros */
  pros?: string[];
  /** Array of 2-3 weaknesses / cons */
  cons?: string[];
  /** Concrete guidance on who should immediately purchase/deploy */
  whoShouldBuy?: string;
  /** Concrete guidance on who should pass/wait for the next generation */
  whoShouldSkip?: string;
  /** Total lifespan in frames (default 180 = 6s @ 30fps) */
  durationInFrames?: number;
  /** Theme selection */
  theme?: MotionTheme;
}

export const DecisionVerdictMatrix: React.FC<DecisionVerdictMatrixProps> = ({
  productName = 'M5 PRO 14-INCH',
  tagline = 'The Uncompromised Local AI & Engineering Workstation',
  score = 9.4,
  maxScore = 10,
  badge = 'FINAL VERDICT',
  priceLabel = '$2,199 AS TESTED',
  pros = [
    '+32% Single-Core IPC & Neural Engine Bandwidth',
    'Whisper-Quiet Thermals Under Continuous Heavy LLM Quantization',
    'Class-Leading 22-Hour Battery Runtime in Real Dev Workloads',
  ],
  cons = [
    '$2,199 Base Entry Barrier with Non-Upgradeable Unified Memory',
    'External Display Output Still Artificially Limited on Base Binned Chips',
  ],
  whoShouldBuy = 'Full-stack engineers, researchers running 32B+ quantized models locally, and creative pros upgrading from M1/M2.',
  whoShouldSkip = 'Existing M4 Pro owners or everyday knowledge workers whose daily tasks never exceed 16GB memory ceilings.',
  durationInFrames = 180,
  theme = THEMES.anthropicObsidian,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // 1. ENTRANCE SPRINGS
  const baseEntrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const entranceScale = interpolate(baseEntrance, [0, 1], [0.95, 1.0]);
  const entranceOpacity = interpolate(baseEntrance, [0, 0.4, 1], [0, 0.85, 1]);

  // 2. CONTINUOUS CAMERA DRIFT (Zero Static Holds Rule)
  const driftY = interpolate(frame, [0, durationInFrames], [0, -6]);
  const driftScale = interpolate(frame, [0, durationInFrames], [1.0, 1.02]);

  // 3. EXIT ANIMATION (Last 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitY = interpolate(exitProgress, [0, 1], [0, -20]);

  // 4. CIRCULAR RATING RING ANIMATION
  const circleRadius = 52;
  const circumference = 2 * Math.PI * circleRadius;
  const ratingProgress = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const scorePercent = Math.min(1, Math.max(0, score / maxScore));
  const strokeOffset = circumference - ratingProgress * scorePercent * circumference;

  // Animated ticking score number
  const displayedScore = (ratingProgress * score).toFixed(1);

  // Staggered reveals for pros & cons
  const prosSpring = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const recommendationsSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 16, stiffness: 170 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 80px',
        pointerEvents: 'none',
        zIndex: 40,
        transform: `translateY(${driftY + exitY}px) scale(${driftScale * entranceScale})`,
        opacity: entranceOpacity * exitOpacity,
      }}
    >
      {/* Frosted Container Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 1420,
          borderRadius: 24,
          backgroundColor: theme.isLight
            ? 'rgba(255, 255, 255, 0.94)'
            : 'rgba(14, 16, 22, 0.90)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: theme.cardBorder,
          boxShadow: theme.cardShadow,
          padding: '40px 48px',
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
        }}
      >
        {/* HEADER ZONE: BADGE, TITLE, CIRCULAR SCORE */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
            paddingBottom: 28,
          }}
        >
          {/* TITLE & TAGLINE */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 9999,
                  backgroundColor: theme.pillBg,
                  border: theme.pillBorder,
                  fontFamily: theme.fontMono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: theme.accent,
                }}
              >
                {badge}
              </div>

              {priceLabel && (
                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: 9999,
                    backgroundColor: theme.isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
                    fontFamily: theme.fontMono,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: theme.textSecondary,
                  }}
                >
                  {priceLabel}
                </div>
              )}
            </div>

            <div
              style={{
                fontFamily: theme.fontSans,
                fontSize: 48,
                fontWeight: 900,
                color: theme.textPrimary,
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
              }}
            >
              {productName}
            </div>

            <div
              style={{
                fontFamily: theme.fontSans,
                fontSize: 20,
                color: theme.textSecondary,
                fontWeight: 500,
              }}
            >
              {tagline}
            </div>
          </div>

          {/* CIRCULAR VERDICT SCORE */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              flexShrink: 0,
            }}
          >
            <div style={{ position: 'relative', width: 130, height: 130 }}>
              <svg width="130" height="130" viewBox="0 0 130 130">
                {/* Background Track Circle */}
                <circle
                  cx="65"
                  cy="65"
                  r={circleRadius}
                  fill="none"
                  stroke={theme.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}
                  strokeWidth="8"
                />
                {/* Animated Progress Arc */}
                <circle
                  cx="65"
                  cy="65"
                  r={circleRadius}
                  fill="none"
                  stroke={theme.accent}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 65 65)"
                  style={{
                    filter: `drop-shadow(0 0 10px ${theme.accentGlow})`,
                  }}
                />
              </svg>

              {/* Centered Rating Number */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: 34,
                    fontWeight: 900,
                    color: theme.textPrimary,
                    lineHeight: 1.0,
                  }}
                >
                  {displayedScore}
                </span>
                <span
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: theme.textMuted,
                    letterSpacing: '0.04em',
                    marginTop: 2,
                  }}
                >
                  / {maxScore}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: theme.accent,
                  letterSpacing: '0.12em',
                }}
              >
                STUDIO RATING
              </span>
              <span
                style={{
                  fontFamily: theme.fontSans,
                  fontSize: 16,
                  color: theme.textSecondary,
                  fontWeight: 600,
                }}
              >
                Editorial Consensus
              </span>
            </div>
          </div>
        </div>

        {/* MIDDLE ZONE: PROS & CONS SPLIT */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: 36,
            opacity: prosSpring,
            transform: `translateY(${interpolate(prosSpring, [0, 1], [16, 0])}px)`,
          }}
        >
          {/* PROS COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 14,
                fontWeight: 800,
                color: theme.trafficLights.maximize,
                letterSpacing: '0.14em',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span>KEY STRENGTHS</span>
              <span style={{ fontSize: 11, opacity: 0.7 }}>({pros.length})</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {pros.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 10,
                    backgroundColor: theme.isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)'}`,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  >
                    <circle cx="12" cy="12" r="10" fill={theme.trafficLights.maximize} fillOpacity="0.18" />
                    <path
                      d="M8 12.5L10.5 15L16 9.5"
                      stroke={theme.trafficLights.maximize}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily: theme.fontSans,
                      fontSize: 16,
                      fontWeight: 600,
                      color: theme.textPrimary,
                      lineHeight: 1.35,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CONS COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 14,
                fontWeight: 800,
                color: theme.trafficLights.close,
                letterSpacing: '0.14em',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span>CAVEATS & TRADE-OFFS</span>
              <span style={{ fontSize: 11, opacity: 0.7 }}>({cons.length})</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {cons.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 10,
                    backgroundColor: theme.isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)'}`,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  >
                    <circle cx="12" cy="12" r="10" fill={theme.trafficLights.close} fillOpacity="0.18" />
                    <path
                      d="M8 12H16"
                      stroke={theme.trafficLights.close}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily: theme.fontSans,
                      fontSize: 16,
                      fontWeight: 600,
                      color: theme.textPrimary,
                      lineHeight: 1.35,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM ZONE: WHO SHOULD BUY / WHO SHOULD SKIP RECOMMENDATIONS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            borderTop: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
            paddingTop: 24,
            opacity: recommendationsSpring,
            transform: `translateY(${interpolate(recommendationsSpring, [0, 1], [14, 0])}px)`,
          }}
        >
          {/* WHO SHOULD BUY */}
          <div
            style={{
              padding: '18px 22px',
              borderRadius: 14,
              backgroundColor: theme.isLight ? 'rgba(39, 201, 63, 0.05)' : 'rgba(39, 201, 63, 0.06)',
              border: `1px solid ${theme.trafficLights.maximize}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 13,
                fontWeight: 800,
                color: theme.trafficLights.maximize,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              ✓ WHO SHOULD BUY
            </div>
            <div
              style={{
                fontFamily: theme.fontSans,
                fontSize: 15,
                color: theme.textSecondary,
                lineHeight: 1.45,
                fontWeight: 500,
              }}
            >
              {whoShouldBuy}
            </div>
          </div>

          {/* WHO SHOULD SKIP */}
          <div
            style={{
              padding: '18px 22px',
              borderRadius: 14,
              backgroundColor: theme.isLight ? 'rgba(255, 95, 86, 0.05)' : 'rgba(255, 95, 86, 0.06)',
              border: `1px solid ${theme.trafficLights.close}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 13,
                fontWeight: 800,
                color: theme.trafficLights.close,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              ✕ WHO SHOULD SKIP
            </div>
            <div
              style={{
                fontFamily: theme.fontSans,
                fontSize: 15,
                color: theme.textSecondary,
                lineHeight: 1.45,
                fontWeight: 500,
              }}
            >
              {whoShouldSkip}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
