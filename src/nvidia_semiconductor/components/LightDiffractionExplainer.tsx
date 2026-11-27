import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { NvidiaLogo, AsmlLogo } from './BrandLogos';

export interface LightDiffractionExplainerProps {
  durationInFrames?: number;
  title?: string;
}

export const LightDiffractionExplainer: React.FC<LightDiffractionExplainerProps> = ({
  durationInFrames = 120, // 4.0s @ 30fps
  title = 'THE 2NM OPTICAL DIFFRACTION LIMIT',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Disney spring entrance: stiffness 220, damping 18
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 220, damping: 18 },
  });

  // Animated spring exit in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitSpring = spring({
    frame: Math.max(0, frame - exitStart),
    fps,
    config: { stiffness: 220, damping: 18 },
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * interpolate(exitSpring, [0, 1], [1, 0]);
  const translateY = interpolate(enterSpring, [0, 1], [40, 0]) + interpolate(exitSpring, [0, 1], [0, -20]);
  const scale = interpolate(enterSpring, [0, 1], [0.95, 1]) * interpolate(exitSpring, [0, 1], [1, 0.96]);

  // Continuous light ray animation offset
  const rayOffset = (frame * 3) % 40;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly clears bottom 160px YouTube CC safe zone
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 1540,
          backgroundColor: 'rgba(8, 14, 28, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: 24,
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(118, 185, 0, 0.15)',
          padding: '32px 44px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#76B900',
                boxShadow: '0 0 16px #76B900',
                transform: `scale(${1 + Math.sin(frame * 0.25) * 0.25})`,
              }}
            />
            <span
              style={{
                color: '#FFFFFF',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 48, // Mobile-first headline requirement >= 48px
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              {title}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <AsmlLogo size={34} />
            <div style={{ width: 1, height: 28, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
            <NvidiaLogo size={36} />
          </div>
        </div>

        {/* 2-Column Comparison Layout: Side A vs Side B */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 80px 1fr',
            gap: 20,
            alignItems: 'stretch',
          }}
        >
          {/* ==============================================================
              SIDE A: CONVENTIONAL EUV (Square Mask -> Distorted Red Puddle)
             ============================================================== */}
          <div
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.05)',
              borderRadius: 20,
              border: '1.5px solid rgba(239, 68, 68, 0.35)',
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {/* Side A Header */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    color: '#EF4444',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                  }}
                >
                  CONVENTIONAL OPTICAL EUV
                </span>
                <span
                  style={{
                    backgroundColor: 'rgba(239, 68, 68, 0.2)',
                    color: '#FCA5A5',
                    padding: '4px 12px',
                    borderRadius: 8,
                    fontSize: 16,
                    fontFamily: 'ui-monospace, monospace',
                    fontWeight: 700,
                  }}
                >
                  WITHOUT cuLitho
                </span>
              </div>
              <span
                style={{
                  color: '#F87171',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 34, // Mobile-first >= 32px
                  fontWeight: 900,
                  letterSpacing: '-0.01em',
                }}
              >
                BLURRY 13.5NM LIGHT
              </span>
            </div>

            {/* Diagram Area: Square Mask -> Diffracting Rays -> Red Puddle */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '160px 1fr 180px',
                alignItems: 'center',
                gap: 16,
                backgroundColor: 'rgba(0, 0, 0, 0.45)',
                borderRadius: 16,
                padding: '20px 16px',
                border: '1px solid rgba(239, 68, 68, 0.2)',
              }}
            >
              {/* Photomask: Clean Square Cutout */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    color: '#94A3B8',
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  SQUARE MASK
                </span>
                <div
                  style={{
                    width: 90,
                    height: 90,
                    backgroundColor: '#1E293B',
                    borderRadius: 8,
                    border: '2px solid #64748B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'inset 0 0 12px rgba(0,0,0,0.8)',
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 0 14px rgba(255, 255, 255, 0.8)',
                    }}
                  />
                </div>
                <span style={{ color: '#E2E8F0', fontSize: 13, fontWeight: 600 }}>Pure Square Hole</span>
              </div>

              {/* Light Transmission & Diffraction Wave vector */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <svg width="100%" height="70" viewBox="0 0 180 70" fill="none">
                  {/* Diffracting wave arcs */}
                  <path
                    d="M10 35 H 40"
                    stroke="#EF4444"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    strokeDashoffset={-rayOffset}
                  />
                  <path
                    d="M50 15 C 80 20, 110 5, 170 8"
                    stroke="#EF4444"
                    strokeWidth="2.5"
                    opacity="0.8"
                  />
                  <path
                    d="M50 35 H 170"
                    stroke="#EF4444"
                    strokeWidth="3.5"
                    strokeDasharray="8 4"
                    strokeDashoffset={-rayOffset}
                  />
                  <path
                    d="M50 55 C 80 50, 110 65, 170 62"
                    stroke="#EF4444"
                    strokeWidth="2.5"
                    opacity="0.8"
                  />
                  {/* Diffused scatter arcs */}
                  <circle cx="150" cy="35" r="28" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
                <span
                  style={{
                    color: '#EF4444',
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: '0.05em',
                  }}
                >
                  WAVELENGTH DIFFRACTION
                </span>
              </div>

              {/* Wafer Result: Distorted Red Puddle */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    color: '#94A3B8',
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  WAFER RESULT
                </span>
                <div
                  style={{
                    width: 90,
                    height: 90,
                    backgroundColor: '#0F172A',
                    borderRadius: 8,
                    border: '1.5px solid rgba(239, 68, 68, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Distorted melted red puddle blob */}
                  <svg width="74" height="74" viewBox="0 0 80 80" fill="none">
                    <path
                      d="M24 16C36 12 58 18 64 28C70 38 68 56 56 64C44 72 26 70 16 58C6 46 12 20 24 16Z"
                      fill="#EF4444"
                      opacity="0.85"
                      style={{
                        filter: 'drop-shadow(0 0 10px rgba(239, 68, 68, 0.9))',
                      }}
                    />
                    <ellipse cx="40" cy="40" rx="18" ry="14" fill="#FCA5A5" opacity="0.9" />
                  </svg>
                </div>
                <span
                  style={{
                    color: '#EF4444',
                    fontFamily: 'system-ui, sans-serif',
                    fontSize: 14,
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                >
                  DISTORTED PUDDLE
                </span>
              </div>
            </div>

            {/* Bottom Failure Pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px 16px',
                borderRadius: 12,
                backgroundColor: 'rgba(239, 68, 68, 0.16)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
              }}
            >
              <span
                style={{
                  color: '#FCA5A5',
                  fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                }}
              >
                CRITICAL DEFECT · TRANSISTOR SHORT CIRCUITS
              </span>
            </div>
          </div>

          {/* ==============================================================
              CENTER VS DIVIDER
             ============================================================== */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <div style={{ width: 1, flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '2px solid rgba(255, 255, 255, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(0, 0, 0, 0.8)',
              }}
            >
              <span
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                VS
              </span>
            </div>
            <div style={{ width: 1, flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />
          </div>

          {/* ==============================================================
              SIDE B: NVIDIA CULITHO (Warped Squiggle -> Sharp Green Square)
             ============================================================== */}
          <div
            style={{
              backgroundColor: 'rgba(118, 185, 0, 0.06)',
              borderRadius: 20,
              border: '1.5px solid rgba(118, 185, 0, 0.45)',
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              boxShadow: '0 0 35px rgba(118, 185, 0, 0.12)',
            }}
          >
            {/* Side B Header */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <NvidiaLogo size={24} />
                  <span
                    style={{
                      color: '#76B900',
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontSize: 20,
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                    }}
                  >
                    NVIDIA cuLitho OPC ENGINE
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: 'rgba(118, 185, 0, 0.22)',
                    color: '#A3E635',
                    padding: '4px 12px',
                    borderRadius: 8,
                    fontSize: 16,
                    fontFamily: 'ui-monospace, monospace',
                    fontWeight: 800,
                  }}
                >
                  40X ACCELERATED
                </span>
              </div>
              <span
                style={{
                  color: '#A3E635',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 34, // Mobile-first >= 32px
                  fontWeight: 900,
                  letterSpacing: '-0.01em',
                  textShadow: '0 0 20px rgba(163, 230, 53, 0.4)',
                }}
              >
                WARPED SQUIGGLE MASK
              </span>
            </div>

            {/* Diagram Area: Curvy Squiggle Mask -> Inverted Wavefront -> Sharp Square */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '160px 1fr 180px',
                alignItems: 'center',
                gap: 16,
                backgroundColor: 'rgba(0, 0, 0, 0.45)',
                borderRadius: 16,
                padding: '20px 16px',
                border: '1px solid rgba(118, 185, 0, 0.3)',
              }}
            >
              {/* Photomask: Inverse Squiggle Pattern */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    color: '#94A3B8',
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  SQUIGGLE MASK
                </span>
                <div
                  style={{
                    width: 90,
                    height: 90,
                    backgroundColor: '#1E293B',
                    borderRadius: 8,
                    border: '2px solid rgba(118, 185, 0, 0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 18px rgba(118, 185, 0, 0.25)',
                  }}
                >
                  {/* Curvy Inverse Mask Pattern */}
                  <svg width="56" height="56" viewBox="0 0 60 60" fill="none">
                    <path
                      d="M10 15 C 20 8, 40 8, 50 15 C 44 24, 44 36, 50 45 C 40 52, 20 52, 10 45 C 16 36, 16 24, 10 15 Z"
                      fill="#FFFFFF"
                    />
                    <circle cx="30" cy="30" r="6" fill="#1E293B" />
                  </svg>
                </div>
                <span style={{ color: '#A3E635', fontSize: 13, fontWeight: 700 }}>Inverse OPC Math</span>
              </div>

              {/* Inverse Wavefront Compensation vector */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <svg width="100%" height="70" viewBox="0 0 180 70" fill="none">
                  {/* Compensated converging green rays */}
                  <path
                    d="M10 35 H 40"
                    stroke="#76B900"
                    strokeWidth="3.5"
                    strokeDasharray="6 4"
                    strokeDashoffset={-rayOffset}
                  />
                  <path
                    d="M45 10 C 85 20, 120 28, 170 32"
                    stroke="#A3E635"
                    strokeWidth="2.5"
                    opacity="0.9"
                  />
                  <path
                    d="M45 35 H 170"
                    stroke="#76B900"
                    strokeWidth="4"
                    strokeDasharray="8 4"
                    strokeDashoffset={-rayOffset}
                  />
                  <path
                    d="M45 60 C 85 50, 120 42, 170 38"
                    stroke="#A3E635"
                    strokeWidth="2.5"
                    opacity="0.9"
                  />
                  {/* Focus focal point */}
                  <circle cx="170" cy="35" r="4" fill="#A3E635" />
                </svg>
                <span
                  style={{
                    color: '#76B900',
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: '0.05em',
                  }}
                >
                  INVERSE DIFFRACTION FOCUS
                </span>
              </div>

              {/* Wafer Result: Sharp Green Transistor Square */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    color: '#94A3B8',
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  WAFER RESULT
                </span>
                <div
                  style={{
                    width: 90,
                    height: 90,
                    backgroundColor: '#0F172A',
                    borderRadius: 8,
                    border: '2px solid #76B900',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 25px rgba(118, 185, 0, 0.4)',
                  }}
                >
                  {/* Sharp, perfect transistor gate square */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      backgroundColor: '#76B900',
                      border: '2px solid #A3E635',
                      boxShadow: '0 0 20px #76B900, inset 0 0 10px #A3E635',
                      borderRadius: 2,
                    }}
                  />
                </div>
                <span
                  style={{
                    color: '#A3E635',
                    fontFamily: 'system-ui, sans-serif',
                    fontSize: 14,
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                >
                  SHARP 2NM SQUARE
                </span>
              </div>
            </div>

            {/* Bottom Success Pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px 16px',
                borderRadius: 12,
                backgroundColor: 'rgba(118, 185, 0, 0.2)',
                border: '1px solid rgba(118, 185, 0, 0.4)',
              }}
            >
              <span
                style={{
                  color: '#A3E635',
                  fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                }}
              >
                100% PERFECT TRANSISTOR GATE · SUB-NANOMETER PRECISION
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
