import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { ClaudeLogo, GoogleDocsLogo, CursorArrow } from './Icons';

export interface FlyoverMetric {
  title: string;
  value: string;
  subtext: string;
  accentColor?: string;
}

export interface InteractiveCursorFlyoverProps {
  theme?: MotionTheme;
  workflowTitle?: string;
  systemPrompt?: string;
  buttonLabel?: string;
  buttonSuccessLabel?: string;
  metrics?: FlyoverMetric[];
}

export const InteractiveCursorFlyover: React.FC<InteractiveCursorFlyoverProps> = ({
  theme = THEMES.anthropicObsidian,
  workflowTitle = 'Autonomous AI Extension // Live Generation',
  systemPrompt = 'Tighten executive summary, format KPI table, and generate 4 roadmap milestones',
  buttonLabel = 'Execute Agent Pipeline',
  buttonSuccessLabel = '✓ Action Executed',
  metrics,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Spring camera entrance
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });

  // 2. Continuous camera drift
  const cameraScale = interpolate(frame, [0, 240], [1.0, 1.05], { extrapolateRight: 'clamp' });
  const cameraTiltX = interpolate(frame, [0, 240], [-2.0, -3.2]);
  const cameraTiltY = interpolate(frame, [0, 240], [3.5, 1.8]);

  // 3. Eased Bezier cursor flight path
  // Smoothly curves from bottom-right (420, 240) to button target (0, 0)
  const cursorFlight = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 75, mass: 0.8 },
  });

  // Cubic Bezier interpolation: P0(420, 240) -> P1(320, 40) -> P2(120, -20) -> P3(0, 0)
  const t = Math.max(0, Math.min(1, cursorFlight));
  const t1 = 1 - t;
  const cursorX = t1 * t1 * t1 * 420 + 3 * t1 * t1 * t * 320 + 3 * t1 * t * t * 120;
  const cursorY = t1 * t1 * t1 * 240 + 3 * t1 * t1 * t * 40 + 3 * t1 * t * t * -20;

  // 4. Click action occurs at frame 48
  const clickFrame = 48;
  const isClicked = frame >= clickFrame;
  const clickRecoil = interpolate(
    frame,
    [clickFrame - 2, clickFrame, clickFrame + 4, clickFrame + 8],
    [1.0, 0.84, 1.06, 1.0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // 80px ring ripple wave animation
  const rippleProgress = interpolate(frame, [clickFrame, clickFrame + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.25, 2.2]);
  const rippleOpacity = interpolate(rippleProgress, [0, 0.2, 1], [0, 0.85, 0]);

  // 5. Result materialization (the synthesized output morphs and slides up)
  const resultProgress = spring({
    frame: frame - (clickFrame + 4),
    fps,
    config: { damping: 13, stiffness: 100 },
  });

  const displayMetrics: FlyoverMetric[] = metrics || [
    {
      title: 'REVENUE LEVER',
      value: '+314%',
      subtext: 'Workflow throughput',
      accentColor: theme.accentSecondary,
    },
    {
      title: 'SUBSCRIPTION SAVINGS',
      value: '$1,420',
      subtext: 'Monthly SaaS eliminated',
      accentColor: theme.accent,
    },
    {
      title: 'ENGINEERING LATENCY',
      value: '0.38s',
      subtext: 'Average execution turnaround',
      accentColor: theme.trafficLights.minimize,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        perspective: 1600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: theme.fontSans,
      }}
    >
      {/* Background Studio Light Scrim */}
      <div
        style={{
          position: 'absolute',
          width: 1400,
          height: 900,
          background: theme.bgGradient,
          pointerEvents: 'none',
        }}
      />

      {/* 3D Tactile Floating Card */}
      <div
        style={{
          position: 'relative',
          width: 1140,
          minHeight: 640,
          transform: `
            scale(${cardEntrance * cameraScale})
            rotateX(${cameraTiltX}deg)
            rotateY(${cameraTiltY}deg)
          `,
          transformStyle: 'preserve-3d',
          borderRadius: 32,
          background: theme.cardBg,
          backdropFilter: 'blur(32px)',
          border: theme.cardBorder,
          boxShadow: `${theme.cardShadow}, 0 0 50px ${theme.accentGlow}`,
          padding: '48px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Floating Glass Pill Badge */}
        <div
          style={{
            position: 'absolute',
            top: -24,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 24px',
            borderRadius: 30,
            background: theme.cardBg,
            backdropFilter: 'blur(20px)',
            border: `1.5px solid ${theme.accent}`,
            boxShadow: `0 8px 24px rgba(0, 0, 0, 0.6), 0 0 20px ${theme.accentGlow}`,
            fontSize: 16,
            fontWeight: 800,
            color: theme.textPrimary,
            letterSpacing: '0.02em',
          }}
        >
          <GoogleDocsLogo size={22} />
          <span>{workflowTitle}</span>
        </div>

        {/* Prompt Input Box */}
        <div
          style={{
            marginTop: 18,
            padding: '24px 28px',
            borderRadius: 20,
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ClaudeLogo size={28} color={theme.accent} />
            <div>
              <div
                style={{
                  color: theme.textMuted,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                }}
              >
                AUTONOMOUS SYSTEM PROMPT
              </div>
              <div
                style={{
                  color: theme.textPrimary,
                  fontSize: 18,
                  fontWeight: 600,
                  marginTop: 4,
                }}
              >
                "{systemPrompt}"
              </div>
            </div>
          </div>

          {/* Interactive Action Button (Target of Cursor Flight) */}
          <div
            style={{
              position: 'relative',
              padding: '14px 28px',
              borderRadius: 14,
              background: isClicked
                ? `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`
                : 'linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 15,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              boxShadow: isClicked
                ? `0 8px 24px ${theme.accentGlow}`
                : '0 8px 24px rgba(14, 165, 233, 0.45)',
              transform: `scale(${clickRecoil})`,
              transition: 'background 0.25s ease',
              whiteSpace: 'nowrap',
            }}
          >
            {/* 80px Click Ring Ripple */}
            {frame >= clickFrame && frame < clickFrame + 26 && (
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 80,
                  height: 80,
                  marginTop: -40,
                  marginLeft: -40,
                  borderRadius: '50%',
                  border: `2px solid ${theme.accent}`,
                  transform: `scale(${rippleScale})`,
                  opacity: rippleOpacity,
                  pointerEvents: 'none',
                }}
              />
            )}
            <span>{isClicked ? buttonSuccessLabel : buttonLabel}</span>
          </div>
        </div>

        {/* Dynamic Materialized Output Area with Real-Time UI Morphing */}
        <div
          style={{
            marginTop: 24,
            padding: '28px 32px',
            borderRadius: 20,
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            minHeight: 280,
            transform: `translateY(${interpolate(resultProgress, [0, 1], [30, 0])}px)`,
            opacity: resultProgress,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              paddingBottom: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: theme.accent,
                  boxShadow: `0 0 8px ${theme.accent}`,
                }}
              />
              <span style={{ color: theme.textPrimary, fontWeight: 800, fontSize: 18 }}>
                Executive Briefing — AI Automation Audit
              </span>
            </div>
            <span style={{ color: theme.textMuted, fontSize: 13, fontWeight: 600 }}>
              Live Telemetry Sync · 0.28s
            </span>
          </div>

          {/* 3 Metric Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginTop: 20 }}>
            {displayMetrics.map((metric, i) => (
              <div
                key={i}
                style={{
                  padding: '18px 22px',
                  borderRadius: 14,
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <div style={{ color: theme.textMuted, fontSize: 12, fontWeight: 700, letterSpacing: '0.04em' }}>
                  {metric.title}
                </div>
                <div
                  style={{
                    color: metric.accentColor || theme.accent,
                    fontSize: 32,
                    fontWeight: 900,
                    marginTop: 4,
                  }}
                >
                  {metric.value}
                </div>
                <div style={{ color: theme.textSecondary, fontSize: 12, marginTop: 2 }}>
                  {metric.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Animated Moving SVG Cursor with Eased Flight and Recoil */}
        <div
          style={{
            position: 'absolute',
            top: 130,
            right: 140,
            transform: `translate(${cursorX}px, ${cursorY}px) scale(${clickRecoil})`,
            pointerEvents: 'none',
            zIndex: 100,
            filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.7))',
          }}
        >
          <CursorArrow size={42} color={theme.cardBg} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
