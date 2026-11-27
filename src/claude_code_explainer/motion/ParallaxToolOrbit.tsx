import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ClaudeLogo, TerminalIcon, VercelLogo, SupabaseLogo, GitHubLogo, LinearLogo } from './Icons';

interface BadgeConfig {
  name: string;
  icon: React.ReactNode;
  x: number; // percentage from center
  y: number; // percentage from center
  z: number; // depth px
  speed: number;
  phase: number;
}

export const ParallaxToolOrbit: React.FC<{
  heroTitle?: string;
  heroSubtitle?: string;
}> = ({
  heroTitle = "CLAUDE CODE",
  heroSubtitle = "100+ AI Tools Tested. Only 1 Replaces Them All.",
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
  const cameraPush = interpolate(frame, [0, 240], [1.0, 1.08], { extrapolateRight: 'clamp' });
  const cameraRotX = interpolate(frame, [0, 240], [-2.0, -4.0]);
  const cameraRotY = interpolate(frame, [0, 240], [4.0, -3.0]);

  // 3. Cloud of 12 tool badges positioned in 3D parallax space
  const badges: BadgeConfig[] = [
    { name: 'Claude', icon: <ClaudeLogo size={32} />, x: -420, y: -220, z: -80, speed: 1.2, phase: 0.2 },
    { name: 'Terminal', icon: <TerminalIcon size={28} />, x: 440, y: -240, z: -120, speed: 0.9, phase: 1.1 },
    { name: 'Vercel', icon: <VercelLogo size={28} />, x: -460, y: 180, z: 60, speed: 1.4, phase: 2.3 },
    { name: 'Supabase', icon: <SupabaseLogo size={28} />, x: 480, y: 160, z: -40, speed: 1.1, phase: 3.4 },
    { name: 'GitHub', icon: <GitHubLogo size={28} />, x: -280, y: -310, z: -160, speed: 0.8, phase: 4.1 },
    { name: 'Linear', icon: <LinearLogo size={28} />, x: 300, y: -300, z: 90, speed: 1.3, phase: 0.7 },
    { name: 'Next.js', icon: <VercelLogo size={28} color="#38BDF8" />, x: -520, y: -40, z: 40, speed: 1.0, phase: 1.9 },
    { name: 'Cursor', icon: <TerminalIcon size={26} color="#A855F7" />, x: 540, y: -30, z: -100, speed: 1.5, phase: 2.8 },
    { name: 'Python', icon: <TerminalIcon size={26} color="#FBBF24" />, x: -220, y: 310, z: -60, speed: 0.9, phase: 3.9 },
    { name: 'Docker', icon: <TerminalIcon size={26} color="#60A5FA" />, x: 240, y: 300, z: 70, speed: 1.2, phase: 4.6 },
    { name: 'Postgres', icon: <SupabaseLogo size={26} />, x: -140, y: -220, z: 110, speed: 1.6, phase: 1.5 },
    { name: 'OpenRouter', icon: <ClaudeLogo size={26} color="#10B981" />, x: 150, y: -200, z: -140, speed: 1.0, phase: 2.1 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070A10',
        perspective: 1400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
      }}
    >
      {/* Background Deep Space Scrim */}
      <div
        style={{
          position: 'absolute',
          width: 1600,
          height: 1000,
          background: 'radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.16) 0%, rgba(7, 10, 16, 0) 75%)',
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
        {/* Floating 3D Tool Squircle Badges (from Nate Herk frame_003s.jpg) */}
        {badges.map((b, i) => {
          // Floating sinusoidal hover motion
          const floatY = Math.sin((frame / fps) * b.speed + b.phase) * 16;
          const floatX = Math.cos((frame / fps) * b.speed * 0.7 + b.phase) * 10;
          const rotateZ = Math.sin((frame / fps) * 0.5 + b.phase) * 4;

          // Depth of field blur calculation
          const blurAmount = Math.abs(b.z) > 100 ? 2.5 : 0;
          const opacityAmount = interpolate(Math.abs(b.z), [0, 200], [0.85, 0.45]);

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
                background: 'rgba(15, 23, 42, 0.82)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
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
              <span style={{ color: '#94A3B8', fontSize: 11, fontWeight: 700, letterSpacing: '0.04em' }}>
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
            background: 'rgba(15, 23, 42, 0.92)',
            backdropFilter: 'blur(36px)',
            border: '2px solid rgba(45, 212, 191, 0.65)',
            boxShadow: `
              0 40px 100px rgba(0, 0, 0, 0.9),
              0 1px 1px rgba(255, 255, 255, 0.25) inset,
              0 0 60px rgba(20, 184, 166, 0.35)
            `,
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
              background: 'rgba(45, 212, 191, 0.14)',
              border: '1px solid rgba(45, 212, 191, 0.35)',
              color: '#2DD4BF',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.08em',
              marginBottom: 20,
            }}
          >
            <ClaudeLogo size={18} />
            <span>THE #1 POWER LEVER</span>
          </div>

          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: '-0.04em',
              color: '#FFFFFF',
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
              color: '#94A3B8',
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
              gap: 32,
              marginTop: 32,
              paddingTop: 24,
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div>
              <div style={{ color: '#2DD4BF', fontSize: 32, fontWeight: 900 }}>90%</div>
              <div style={{ color: '#64748B', fontSize: 13, fontWeight: 600 }}>Workflow automated</div>
            </div>
            <div>
              <div style={{ color: '#38BDF8', fontSize: 32, fontWeight: 900 }}>$0</div>
              <div style={{ color: '#64748B', fontSize: 13, fontWeight: 600 }}>Extra SaaS fees</div>
            </div>
            <div>
              <div style={{ color: '#FCD34D', fontSize: 32, fontWeight: 900 }}>10x</div>
              <div style={{ color: '#64748B', fontSize: 13, fontWeight: 600 }}>Execution speed</div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
