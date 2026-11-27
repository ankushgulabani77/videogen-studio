import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import {
  ClaudeLogo,
  TerminalIcon,
  VercelLogo,
  SupabaseLogo,
  GitHubLogo,
  LinearLogo,
  ReactLogo,
  DockerLogo,
  CodeIcon,
  BrainIcon,
  RocketIcon,
  SparklesIcon,
} from './Icons';

export interface ToolBadgeConfig {
  name: string;
  icon: React.ReactNode;
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
}

export interface ParallaxToolOrbitProps {
  theme?: MotionTheme;
  heroTitle?: string;
  heroSubtitle?: string;
  pillBadgeText?: string;
  stats?: Array<{
    value: string;
    label: string;
    color?: string;
  }>;
  customBadges?: ToolBadgeConfig[];
}

export const ParallaxToolOrbit: React.FC<ParallaxToolOrbitProps> = ({
  theme = THEMES.anthropicObsidian,
  heroTitle = 'AUTONOMOUS AGENT OS',
  heroSubtitle = '100+ AI Tools Tested. Only 1 Replaces the Entire Stack.',
  pillBadgeText = 'THE #1 POWER LEVER',
  stats,
  customBadges,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Spring camera entrance
  const cameraEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90, mass: 0.9 },
  });

  // 2. Continuous camera forward push & orbit drift
  const cameraPush = interpolate(frame, [0, 240], [1.0, 1.09], { extrapolateRight: 'clamp' });
  const cameraRotX = interpolate(frame, [0, 240], [-2.0, -4.0]);
  const cameraRotY = interpolate(frame, [0, 240], [4.0, -3.0]);

  // 3. Floating cloud of 12+ tool badges in 3D parallax space
  const badges: ToolBadgeConfig[] = customBadges || [
    { name: 'Claude', icon: <ClaudeLogo size={32} color={theme.accent} />, x: -430, y: -220, z: -80, speed: 1.2, phase: 0.2 },
    { name: 'Terminal', icon: <TerminalIcon size={28} color={theme.accentSecondary} />, x: 440, y: -240, z: -120, speed: 0.9, phase: 1.1 },
    { name: 'Vercel', icon: <VercelLogo size={28} color="#FFFFFF" />, x: -470, y: 180, z: 60, speed: 1.4, phase: 2.3 },
    { name: 'Supabase', icon: <SupabaseLogo size={28} />, x: 480, y: 160, z: -40, speed: 1.1, phase: 3.4 },
    { name: 'GitHub', icon: <GitHubLogo size={28} color="#FFFFFF" />, x: -280, y: -310, z: -160, speed: 0.8, phase: 4.1 },
    { name: 'Linear', icon: <LinearLogo size={28} color="#5E6AD2" />, x: 300, y: -300, z: 90, speed: 1.3, phase: 0.7 },
    { name: 'React', icon: <ReactLogo size={28} color="#61DAFB" />, x: -530, y: -30, z: 40, speed: 1.0, phase: 1.9 },
    { name: 'Docker', icon: <DockerLogo size={28} color="#2496ED" />, x: 540, y: -30, z: -100, speed: 1.5, phase: 2.8 },
    { name: 'AST Parser', icon: <CodeIcon size={26} color={theme.trafficLights.minimize} />, x: -220, y: 310, z: -60, speed: 0.9, phase: 3.9 },
    { name: 'Reasoning', icon: <BrainIcon size={26} color={theme.accent} />, x: 240, y: 310, z: 70, speed: 1.2, phase: 4.6 },
    { name: 'Fleet Deploy', icon: <RocketIcon size={26} color={theme.accentSecondary} />, x: -140, y: -230, z: 110, speed: 1.6, phase: 1.5 },
    { name: 'Intelligence', icon: <SparklesIcon size={26} color={theme.trafficLights.maximize} />, x: 150, y: -210, z: -140, speed: 1.0, phase: 2.1 },
  ];

  // Center display stats
  const displayStats = stats || [
    { value: '94%', label: 'Workflow automated', color: theme.accent },
    { value: '$0', label: 'Extra SaaS fees', color: theme.accentSecondary },
    { value: '12x', label: 'Execution speed', color: theme.trafficLights.minimize },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        perspective: 1400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: theme.fontSans,
      }}
    >
      {/* Background Deep Space Scrim */}
      <div
        style={{
          position: 'absolute',
          width: 1600,
          height: 1000,
          background: theme.bgGradient,
          pointerEvents: 'none',
        }}
      />

      {/* 3D Parallax Space Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `
            scale(${cameraEntrance * cameraPush})
            rotateX(${cameraRotX}deg)
            rotateY(${cameraRotY}deg)
          `,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Floating 3D Tool Squircle Badges */}
        {badges.map((b, i) => {
          // Floating sinusoidal hover motion
          const floatY = Math.sin((frame / fps) * b.speed + b.phase) * 16;
          const floatX = Math.cos((frame / fps) * b.speed * 0.7 + b.phase) * 10;
          const rotateZ = Math.sin((frame / fps) * 0.5 + b.phase) * 4;

          // Depth of field blur calculation
          const blurAmount = Math.abs(b.z) > 100 ? 2.5 : 0;
          const opacityAmount = interpolate(Math.abs(b.z), [0, 200], [0.88, 0.45]);

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                transform: `
                  translate3d(${b.x + floatX}px, ${b.y + floatY}px, ${b.z}px)
                  rotateZ(${rotateZ}deg)
                `,
                width: 96,
                height: 96,
                borderRadius: 26,
                background: theme.cardBg,
                backdropFilter: 'blur(20px)',
                border: theme.cardBorder,
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.7), 0 1px 1px rgba(255, 255, 255, 0.15) inset',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                filter: `blur(${blurAmount}px)`,
                opacity: opacityAmount,
                pointerEvents: 'none',
              }}
            >
              {b.icon}
              <span
                style={{
                  color: theme.textSecondary,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                {b.name}
              </span>
            </div>
          );
        })}

        {/* Center Hero Spotlight Card (The 1 Tool Breaking Through the Noise) */}
        <div
          style={{
            zIndex: 10,
            transform: 'translateZ(180px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '48px 64px',
            borderRadius: 36,
            background: theme.cardBg,
            backdropFilter: 'blur(36px)',
            border: `2px solid ${theme.accent}`,
            boxShadow: `${theme.cardShadow}, 0 0 60px ${theme.accentGlow}`,
          }}
        >
          {/* Top Pill Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 22px',
              borderRadius: 24,
              background: theme.pillBg,
              border: theme.pillBorder,
              color: theme.accent,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.08em',
              marginBottom: 20,
            }}
          >
            <ClaudeLogo size={18} color={theme.accent} />
            <span>{pillBadgeText}</span>
          </div>

          <div
            style={{
              fontSize: 70,
              fontWeight: 900,
              letterSpacing: '-0.04em',
              color: theme.textPrimary,
              lineHeight: 1.05,
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.6)',
            }}
          >
            {heroTitle}
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: theme.textSecondary,
              marginTop: 16,
              maxWidth: 620,
              lineHeight: 1.45,
            }}
          >
            {heroSubtitle}
          </div>

          {/* Bottom Live Metric Proof */}
          <div
            style={{
              display: 'flex',
              gap: 36,
              marginTop: 32,
              paddingTop: 24,
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {displayStats.map((st, idx) => (
              <div key={idx}>
                <div
                  style={{
                    color: st.color || theme.accent,
                    fontSize: 34,
                    fontWeight: 900,
                  }}
                >
                  {st.value}
                </div>
                <div style={{ color: theme.textMuted, fontSize: 13, fontWeight: 600 }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
