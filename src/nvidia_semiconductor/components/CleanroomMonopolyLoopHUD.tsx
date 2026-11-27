import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { NvidiaLogo, AsmlLogo, TsmcLogo } from './BrandLogos';

export interface CleanroomMonopolyLoopHUDProps {
  durationInFrames?: number;
}

export const CleanroomMonopolyLoopHUD: React.FC<CleanroomMonopolyLoopHUDProps> = ({
  durationInFrames = 120, // 4.0s @ 30fps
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

  // Active loop step highlighter (cycles 0 -> 1 -> 2 -> 3)
  const activeIndex = Math.floor((frame / 20) % 4);

  // Animated dashed stroke offset for closed loop flow
  const dashOffset = -frame * 3;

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
          width: 1560,
          backgroundColor: 'rgba(8, 14, 28, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: 24,
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(118, 185, 0, 0.18)',
          padding: '32px 44px',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 16,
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
                fontSize: 48, // Mobile-first headline >= 48px
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              CLOSED-LOOP SILICON ECOSYSTEM
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <NvidiaLogo size={32} />
            <div style={{ width: 1, height: 24, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
            <AsmlLogo size={32} />
            <div style={{ width: 1, height: 24, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
            <TsmcLogo size={32} />
          </div>
        </div>

        {/* Central Tagline Banner */}
        <div
          style={{
            backgroundColor: 'rgba(118, 185, 0, 0.12)',
            borderRadius: 14,
            border: '1.5px solid rgba(118, 185, 0, 0.45)',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 0 25px rgba(118, 185, 0, 0.15)',
          }}
        >
          <span
            style={{
              color: '#A3E635',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 32, // Mobile-first badge/banner >= 32px
              fontWeight: 900,
              letterSpacing: '0.04em',
              textShadow: '0 0 15px rgba(163, 230, 53, 0.4)',
            }}
          >
            THE SILICON OUROBOROS · AI MANUFACTURING AI
          </span>

          <span
            style={{
              color: '#F8FAFC',
              fontFamily: 'ui-monospace, monospace',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            RECURSIVE CYCLE · 100% CAPTIVE LOOP
          </span>
        </div>

        {/* 4-Node Closed Loop Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
            position: 'relative',
          }}
        >
          {/* Node 1: NVIDIA Tensor Core GPUs */}
          <div
            style={{
              backgroundColor: activeIndex === 0 ? 'rgba(118, 185, 0, 0.18)' : 'rgba(255, 255, 255, 0.04)',
              borderRadius: 18,
              border: activeIndex === 0 ? '2px solid #76B900' : '1px solid rgba(255, 255, 255, 0.14)',
              padding: '20px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: activeIndex === 0 ? '0 0 25px rgba(118, 185, 0, 0.35)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <NvidiaLogo size={36} />
              <span
                style={{
                  backgroundColor: '#76B900',
                  color: '#020617',
                  padding: '3px 10px',
                  borderRadius: 6,
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                NODE 01
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 24,
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}
              >
                NVIDIA TENSOR GPUS
              </span>
              <span style={{ color: '#A3E635', fontSize: 16, fontWeight: 700, fontFamily: 'ui-monospace, monospace' }}>
                cuLitho & Physics AI
              </span>
            </div>

            <p style={{ color: '#94A3B8', fontSize: 15, margin: 0, lineHeight: 1.4 }}>
              Computes inverse lithography optical proximity 40X faster than legacy CPU farms.
            </p>
          </div>

          {/* Node 2: ASML EUV Scanners */}
          <div
            style={{
              backgroundColor: activeIndex === 1 ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.04)',
              borderRadius: 18,
              border: activeIndex === 1 ? '2px solid #FFFFFF' : '1px solid rgba(255, 255, 255, 0.14)',
              padding: '20px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: activeIndex === 1 ? '0 0 25px rgba(255, 255, 255, 0.3)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <AsmlLogo size={36} />
              <span
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#020617',
                  padding: '3px 10px',
                  borderRadius: 6,
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                NODE 02
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 24,
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}
              >
                ASML EUV SCANNERS
              </span>
              <span style={{ color: '#E2E8F0', fontSize: 16, fontWeight: 700, fontFamily: 'ui-monospace, monospace' }}>
                High-NA 13.5nm Optics
              </span>
            </div>

            <p style={{ color: '#94A3B8', fontSize: 15, margin: 0, lineHeight: 1.4 }}>
              Integrates cuLitho algorithms directly into Twinscan High-NA optical stepper firmware.
            </p>
          </div>

          {/* Node 3: TSMC Cleanroom Fabs */}
          <div
            style={{
              backgroundColor: activeIndex === 2 ? 'rgba(220, 38, 38, 0.18)' : 'rgba(255, 255, 255, 0.04)',
              borderRadius: 18,
              border: activeIndex === 2 ? '2px solid #DC2626' : '1px solid rgba(255, 255, 255, 0.14)',
              padding: '20px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: activeIndex === 2 ? '0 0 25px rgba(220, 38, 38, 0.35)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <TsmcLogo size={36} />
              <span
                style={{
                  backgroundColor: '#DC2626',
                  color: '#FFFFFF',
                  padding: '3px 10px',
                  borderRadius: 6,
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                NODE 03
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 24,
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}
              >
                TSMC CLEANROOMS
              </span>
              <span style={{ color: '#F87171', fontSize: 16, fontWeight: 700, fontFamily: 'ui-monospace, monospace' }}>
                2nm / A16 Transistor Fab
              </span>
            </div>

            <p style={{ color: '#94A3B8', fontSize: 15, margin: 0, lineHeight: 1.4 }}>
              Runs 24/7 autonomous wafer etching, defect AI scanning, and 3D CoWoS packaging.
            </p>
          </div>

          {/* Node 4: NVIDIA Next-Gen Silicon */}
          <div
            style={{
              backgroundColor: activeIndex === 3 ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.04)',
              borderRadius: 18,
              border: activeIndex === 3 ? '2px solid #38BDF8' : '1px solid rgba(255, 255, 255, 0.14)',
              padding: '20px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: activeIndex === 3 ? '0 0 25px rgba(56, 189, 248, 0.35)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <NvidiaLogo size={36} color="#38BDF8" />
              <span
                style={{
                  backgroundColor: '#38BDF8',
                  color: '#020617',
                  padding: '3px 10px',
                  borderRadius: 6,
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                NODE 04
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 24,
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}
              >
                NEXT-GEN SILICON
              </span>
              <span style={{ color: '#38BDF8', fontSize: 16, fontWeight: 700, fontFamily: 'ui-monospace, monospace' }}>
                Blackwell & Rubin Chips
              </span>
            </div>

            <p style={{ color: '#94A3B8', fontSize: 15, margin: 0, lineHeight: 1.4 }}>
              Powers the next AI supercomputers that design and simulate future fab lithography.
            </p>
          </div>
        </div>

        {/* Bottom Feedback Loop Flow Vector */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            padding: '10px 20px',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            borderRadius: 12,
            border: '1px dashed rgba(118, 185, 0, 0.5)',
          }}
        >
          {/* Animated circular return arrow vector */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path
              d="M14 4 A 10 10 0 1 1 6 8"
              stroke="#76B900"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="6 3"
              strokeDashoffset={dashOffset}
            />
            <path d="M6 3 V 9 H 12" stroke="#76B900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span
            style={{
              color: '#A3E635',
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            FEEDBACK CONTINUUM: NODE 04 DIRECTLY RE-FEEDS NODE 01 TO EXPONENTIALLY ACCELERATE NEXT PROCESS NODE
          </span>
        </div>
      </div>
    </div>
  );
};
