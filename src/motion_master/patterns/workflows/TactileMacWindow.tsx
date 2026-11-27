import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { ClaudeLogo, TerminalIcon } from './Icons';

export interface MacWindowItem {
  num: number;
  name: string;
  desc: string;
  active?: boolean;
}

export interface TactileMacWindowProps {
  theme?: MotionTheme;
  title?: string;
  activeItem?: string;
  items?: MacWindowItem[];
}

export const TactileMacWindow: React.FC<TactileMacWindowProps> = ({
  theme = THEMES.anthropicObsidian,
  title = 'AUTONOMOUS WORKFLOWS // MASTER REPOSITORY',
  activeItem = 'Claude Code — Autonomous Terminal Agent',
  items,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Spring entrance for the entire 3D window
  const windowEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });

  // 2. Continuous camera drift (Z-axis push: scale 1.0 -> 1.05, subtle tilt)
  const cameraPush = interpolate(frame, [0, 240], [1.0, 1.05], { extrapolateRight: 'clamp' });
  const cameraTiltX = interpolate(frame, [0, 240], [-2.5, -3.8]);
  const cameraTiltY = interpolate(frame, [0, 240], [7.5, 6.0]);
  const translateZ = interpolate(frame, [0, 240], [0, 60]);

  // 3. Ambient lighting breathing
  const glowPulse = Math.sin((frame / fps) * 2.5) * 0.15 + 0.85;

  // Default items if none passed
  const displayItems: MacWindowItem[] = items || [
    { num: 1, name: activeItem, active: true, desc: 'Direct local file execution, codebase parsing, full app builds' },
    { num: 2, name: 'Local File & Repository Mastery', active: false, desc: 'Zero upload limits, instant AST symbol navigation' },
    { num: 3, name: 'Zero-Code Fullstack App Deployment', active: false, desc: 'React, Node, SQLite, live Vite dev servers' },
    { num: 4, name: 'Token Economics & 95% Caching Math', active: false, desc: 'Prompt caching discounts and subagent orchestration' },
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

      {/* 3D Window Container with Continuous Motion */}
      <div
        style={{
          width: 1180,
          transform: `
            scale(${windowEntrance * cameraPush})
            rotateX(${cameraTiltX}deg)
            rotateY(${cameraTiltY}deg)
            translateZ(${translateZ}px)
          `,
          transformStyle: 'preserve-3d',
          borderRadius: 24,
          background: theme.cardBg,
          backdropFilter: 'blur(32px)',
          border: theme.cardBorder,
          boxShadow: `${theme.cardShadow}, 0 0 45px ${theme.accentGlow}`,
          overflow: 'hidden',
        }}
      >
        {/* macOS Window Title Bar */}
        <div
          style={{
            height: 58,
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            background: 'rgba(255, 255, 255, 0.03)',
          }}
        >
          {/* Traffic Lights */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: theme.trafficLights.close,
                boxShadow: `0 0 8px ${theme.trafficLights.close}80`,
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: theme.trafficLights.minimize,
                boxShadow: `0 0 8px ${theme.trafficLights.minimize}80`,
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: theme.trafficLights.maximize,
                boxShadow: `0 0 8px ${theme.trafficLights.maximize}80`,
              }}
            />

            {/* Nav Arrows */}
            <div style={{ display: 'flex', gap: 4, marginLeft: 20 }}>
              <div
                style={{
                  width: 28,
                  height: 24,
                  borderRadius: 6,
                  background: 'rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: theme.textMuted,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                ‹
              </div>
              <div
                style={{
                  width: 28,
                  height: 24,
                  borderRadius: 6,
                  background: 'rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: theme.textMuted,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                ›
              </div>
            </div>
          </div>

          {/* Window Title Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 16px',
              borderRadius: 20,
              background: theme.pillBg,
              border: theme.pillBorder,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: theme.textSecondary,
            }}
          >
            <ClaudeLogo size={16} color={theme.accent} />
            {title}
          </div>

          {/* Right Window Control Icons */}
          <div style={{ display: 'flex', gap: 8, color: theme.textMuted, fontSize: 13 }}>
            <span style={{ padding: '4px 8px', borderRadius: 4, background: 'rgba(255, 255, 255, 0.04)' }}>⌘K</span>
            <span
              style={{
                padding: '4px 8px',
                borderRadius: 4,
                background: theme.pillBg,
                color: theme.accent,
                fontWeight: 700,
              }}
            >
              LIVE
            </span>
          </div>
        </div>

        {/* Window Body: Interactive Feature List with Blurred Curiosity Loops */}
        <div style={{ padding: '36px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {displayItems.map((t, idx) => {
            const staggerDelay = 12 + idx * 12;
            const progress = spring({
              frame: frame - staggerDelay,
              fps,
              config: { damping: 13, stiffness: 105 },
            });
            const translateY = interpolate(progress, [0, 1], [36, 0]);
            const opacity = interpolate(progress, [0, 1], [0, t.active ? 1 : 0.45]);

            return (
              <div
                key={t.num}
                style={{
                  transform: `translateY(${translateY}px)`,
                  opacity,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px 28px',
                  borderRadius: 18,
                  background: t.active
                    ? `linear-gradient(90deg, ${theme.pillBg} 0%, ${theme.cardBg} 100%)`
                    : 'rgba(255, 255, 255, 0.03)',
                  border: t.active
                    ? `1.5px solid ${theme.accent}`
                    : '1px solid rgba(255, 255, 255, 0.05)',
                  boxShadow: t.active
                    ? `0 12px 30px ${theme.accentGlow}, 0 1px 1px rgba(255, 255, 255, 0.2) inset`
                    : 'none',
                  // Blurred curiosity loops on inactive items
                  filter: t.active ? 'none' : 'blur(2.5px)',
                  transition: 'border 0.3s ease, filter 0.3s ease',
                }}
              >
                {/* Left: Tool Icon + Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: t.active ? theme.pillBg : 'rgba(255, 255, 255, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: t.active ? `1px solid ${theme.accent}` : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {t.active ? (
                      <ClaudeLogo size={30} color={theme.accent} />
                    ) : (
                      <TerminalIcon size={26} color={theme.textMuted} />
                    )}
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        color: t.active ? theme.textPrimary : theme.textSecondary,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: t.active ? theme.accent : theme.textMuted,
                        marginTop: 4,
                        fontWeight: 500,
                      }}
                    >
                      {t.desc}
                    </div>
                  </div>
                </div>

                {/* Right: Big Stylized Numeral */}
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    fontStyle: 'italic',
                    color: t.active ? theme.accent : 'rgba(255, 255, 255, 0.1)',
                    textShadow: t.active ? `0 0 20px ${theme.accentGlow}` : 'none',
                  }}
                >
                  {t.num}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
