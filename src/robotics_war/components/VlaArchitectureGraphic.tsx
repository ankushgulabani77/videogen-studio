import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface VlaArchitectureGraphicProps {
  startFrame?: number;
  durationFrames?: number;
  modelName?: string;
  accentColor?: string;
  theme?: 'glass' | 'cream';
}

export const VlaArchitectureGraphic: React.FC<VlaArchitectureGraphicProps> = ({
  startFrame = 0,
  durationFrames = 180,
  modelName = 'GEMINI ROBOTICS 2 · VLA ARCHITECTURE',
  accentColor = '#FACC15',
  theme = 'glass',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - startFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  // Spring entrance with smooth damping
  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  // Smooth exit fade in last 20 frames
  const exitFade = interpolate(relFrame, [durationFrames - 20, durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enterSpring, [0, 1], [30, 0]);
  const opacity = enterSpring * exitFade;

  // Dynamic flow wave for pipeline data arrows
  const flowProgress = (relFrame * 0.15) % 4;

  const isCream = theme === 'cream';
  const effectiveAccent = accentColor || '#FACC15';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strict compliance: safely above bottom 160px safe zone
        left: 80,
        maxWidth: 880, // compact bottom dock: leaves 50%+ of screen visible
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,600&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');
      `}</style>

      <div
        style={{
          background: isCream
            ? '#FAF7F0'
            : 'linear-gradient(135deg, rgba(10, 16, 26, 0.84) 0%, rgba(15, 23, 42, 0.76) 100%)',
          backdropFilter: 'blur(28px) saturate(190%)',
          WebkitBackdropFilter: 'blur(28px) saturate(190%)',
          border: isCream ? '1.5px solid #0A131F' : '1.5px solid rgba(255, 255, 255, 0.22)',
          borderLeft: `5px solid ${effectiveAccent}`,
          borderRadius: 14,
          padding: '18px 24px',
          boxShadow: isCream
            ? '0 20px 50px rgba(0, 0, 0, 0.65)'
            : '0 20px 50px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.20), 0 0 25px rgba(250, 204, 21, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: 13,
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: isCream
              ? '1px solid rgba(10, 19, 31, 0.15)'
              : '1px solid rgba(255, 255, 255, 0.14)',
            paddingBottom: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            {/* SVG Neural Node Icon */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={effectiveAccent} strokeWidth="2.5">
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="12" r="3" />
              <line x1="8.5" y1="7.5" x2="15.5" y2="10.5" />
              <line x1="8.5" y1="16.5" x2="15.5" y2="13.5" />
            </svg>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: isCream ? '#0A131F' : '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              {modelName}
            </span>
          </div>

          {/* High-Contrast Closed-Loop Badge */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(10, 19, 31, 0.08)'
                : 'rgba(250, 204, 21, 0.16)',
              border: isCream
                ? '1px solid #0A131F'
                : '1px solid rgba(250, 204, 21, 0.50)',
              color: isCream ? '#0A131F' : '#FACC15',
              padding: '2px 8px',
              borderRadius: 4,
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>50 HZ CLOSED LOOP</span>
            <span>·</span>
            <span>END-TO-END</span>
          </div>
        </div>

        {/* 4-Stage Horizontal Connected Pipeline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12,
            position: 'relative',
          }}
        >
          {/* Stage 1: Vision Perception */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(2, 132, 199, 0.06)'
                : 'rgba(56, 189, 248, 0.08)',
              border: isCream
                ? '1px solid rgba(2, 132, 199, 0.25)'
                : '1.5px solid rgba(56, 189, 248, 0.35)',
              borderRadius: 8,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9.5,
                color: isCream ? '#0369A1' : '#38BDF8',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              01 · PERCEPTION
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                fontSize: 20,
                fontWeight: 900,
                color: isCream ? '#0A131F' : '#FFFFFF',
                letterSpacing: '0.03em',
                lineHeight: 1.1,
              }}
            >
              DUAL RGB STREAM
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                color: isCream ? '#0A131F' : '#E2E8F0',
              }}
            >
              30 FPS · ViT Tokens
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 11,
                color: isCream ? '#64748B' : '#93C5FD',
                marginTop: 2,
              }}
            >
              Spatial stereo depth
            </div>
          </div>

          {/* Stage 2: VLA Backbone (Hero Component) */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(250, 204, 21, 0.14)'
                : 'rgba(250, 204, 21, 0.12)',
              border: isCream
                ? '1.5px solid #FACC15'
                : '1.5px solid rgba(250, 204, 21, 0.55)',
              borderLeft: `4px solid ${effectiveAccent}`,
              borderRadius: 8,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              boxShadow: isCream ? 'none' : '0 0 16px rgba(250, 204, 21, 0.15)',
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9.5,
                color: isCream ? '#B45309' : '#FACC15',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              02 · VLA BACKBONE
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                fontSize: 20,
                fontWeight: 900,
                color: isCream ? '#0A131F' : effectiveAccent,
                letterSpacing: '0.03em',
                lineHeight: 1.1,
              }}
            >
              MULTIMODAL VLA
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                color: isCream ? '#0A131F' : '#FFFFFF',
              }}
            >
              27B Param Transformer
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 11,
                color: isCream ? '#78350F' : '#FEF08A',
                marginTop: 2,
              }}
            >
              Direct visual grounding
            </div>
          </div>

          {/* Stage 3: Policy Engine */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(147, 51, 234, 0.06)'
                : 'rgba(167, 139, 250, 0.08)',
              border: isCream
                ? '1px solid rgba(147, 51, 234, 0.25)'
                : '1.5px solid rgba(167, 139, 250, 0.35)',
              borderRadius: 8,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9.5,
                color: isCream ? '#6B21A8' : '#C084FC',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              03 · POLICY ENGINE
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                fontSize: 20,
                fontWeight: 900,
                color: isCream ? '#0A131F' : '#FFFFFF',
                letterSpacing: '0.03em',
                lineHeight: 1.1,
              }}
            >
              FLOW MATCHING
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                color: isCream ? '#0A131F' : '#E2E8F0',
              }}
            >
              16-Step Action Chunks
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 11,
                color: isCream ? '#581C87' : '#E9D5FF',
                marginTop: 2,
              }}
            >
              Diffusion trajectory solving
            </div>
          </div>

          {/* Stage 4: Motor Actuation */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(16, 185, 129, 0.06)'
                : 'rgba(16, 185, 129, 0.08)',
              border: isCream
                ? '1px solid rgba(16, 185, 129, 0.25)'
                : '1.5px solid rgba(16, 185, 129, 0.35)',
              borderLeft: '4px solid #10B981',
              borderRadius: 8,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9.5,
                color: isCream ? '#065F46' : '#34D399',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              04 · ACTUATION
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                fontSize: 20,
                fontWeight: 900,
                color: isCream ? '#0A131F' : '#34D399',
                letterSpacing: '0.03em',
                lineHeight: 1.1,
              }}
            >
              50 HZ TORQUES
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                color: isCream ? '#0A131F' : '#FFFFFF',
              }}
            >
              Sub-mm Precision
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 11,
                color: isCream ? '#047857' : '#A7F3D0',
                marginTop: 2,
              }}
            >
              Real-time joint compliance
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: isCream ? '1px solid rgba(10, 19, 31, 0.12)' : '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: 8,
          }}
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: isCream ? '#475569' : '#E2E8F0',
              textTransform: 'uppercase',
              textShadow: isCream ? 'none' : '0 1px 4px rgba(0,0,0,0.8)',
            }}
          >
            INFERENCE LATENCY: 20 ms · CLOSED LOOP FREQUENCY: 50 Hz · ZERO TELEOPERATION
          </span>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              color: isCream ? '#B91C1C' : effectiveAccent,
            }}
          >
            CONTINUOUS AUTONOMY
          </span>
        </div>
      </div>
    </div>
  );
};
