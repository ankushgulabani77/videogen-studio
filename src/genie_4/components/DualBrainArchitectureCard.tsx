import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import {
  AudioWaveIcon,
  DeepMindLogo,
  DualBrainIcon,
  GeminiEmblem,
  LatencyClockIcon,
} from './BrandLogos';

export interface DualBrainArchitectureCardProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * DualBrainArchitectureCard
 * 
 * Production architecture card visualizing Google DeepMind's Dual-Tier cognitive system:
 * - Brain 1: Gemini 3.8 Flash "Dungeon Master" Memory Ledger & Cognitive Director.
 * - Central Bridge: Interleaved 41.6ms bidirectional control & observation loop.
 * - Brain 2: Genie Diffusion Sensorium (Omni Flash 24 FPS photorealism + native audio).
 * 
 * Rule Enforcement:
 * - Anti-AI Design Doctrine: ZERO neon glows, zero CSS filter:blur(), zero procedural lasers, zero emojis.
 * - Deep obsidian/slate backing: rgba(10, 15, 25, 0.90) with 1px border rgba(255, 255, 255, 0.12).
 * - Mobile readability: primary headlines >= 32px, bold legible bullet items, high contrast.
 * - Docked at bottom: 180px, height ~350px, width 1320px.
 */
export const DualBrainArchitectureCard: React.FC<DualBrainArchitectureCardProps> = ({
  startFrame = 0,
  durationInFrames = 210, // 7.0s @ 30fps
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Master Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
  const masterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // Staggered reveals for Brain 1, Bridge, and Brain 2
  const brain1Spring = spring({
    frame: Math.max(0, localFrame - 4),
    fps,
    config: SPR.calm,
  });

  const bridgeSpring = spring({
    frame: Math.max(0, localFrame - 12),
    fps,
    config: SPR.calm,
  });

  const brain2Spring = spring({
    frame: Math.max(0, localFrame - 20),
    fps,
    config: SPR.calm,
  });

  // 2. Exit slide & fade (final 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const opacity = masterSpring * (1 - exitProgress);
  const translateY =
    interpolate(masterSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // Subtle pulsing flow for the central bridge
  const bridgeFlow = (localFrame * 2) % 40;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1320,
        height: 350,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        background: 'rgba(10, 15, 25, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 24,
        padding: '24px 30px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Header Band */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <DualBrainIcon size={32} color="#A78BFA" />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.01em',
                lineHeight: 1,
              }}
            >
              DUAL-BRAIN ARCHITECTURE
            </span>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                color: '#8AB4F8',
                fontWeight: 700,
                letterSpacing: '0.08em',
              }}
            >
              DECOUPLED COGNITION & SENSORIUM
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            padding: '4px 12px',
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 600,
            }}
          >
            GOOGLE DEEPMIND HYBRID PIPELINE
          </span>
        </div>
      </div>

      {/* Main 3-Column Diagram (Brain 1 | Interleaved Bridge | Brain 2) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 0.8fr 1.4fr',
          gap: 20,
          alignItems: 'stretch',
          marginTop: 14,
          flex: 1,
        }}
      >
        {/* Brain 1: Cognitive Director */}
        <div
          style={{
            opacity: brain1Spring,
            transform: `translateY(${interpolate(brain1Spring, [0, 1], [15, 0])}px)`,
            backgroundColor: 'rgba(15, 22, 38, 0.85)',
            border: '1px solid rgba(138, 180, 248, 0.25)',
            borderRadius: 16,
            padding: '18px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Card Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <GeminiEmblem size={34} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                BRAIN 1: COGNITIVE DIRECTOR
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontFamily: 'ui-monospace, monospace',
                  color: '#9B72CB',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                }}
              >
                GEMINI 3.8 FLASH / 4 ARGON
              </span>
            </div>
          </div>

          {/* Core Responsibilities */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '10px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#9B72CB' }} />
              <span style={{ fontSize: 13, color: '#E2E8F0', fontWeight: 600 }}>
                Spatial Memory Ledger (Object Permanence)
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#9B72CB' }} />
              <span style={{ fontSize: 13, color: '#E2E8F0', fontWeight: 600 }}>
                Causal Intent Decomposition & Sub-Tasks
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#9B72CB' }} />
              <span style={{ fontSize: 13, color: '#E2E8F0', fontWeight: 600 }}>
                Real-Time NPC Speech & Mind Generation
              </span>
            </div>
          </div>

          {/* Footer Badge */}
          <div
            style={{
              padding: '4px 10px',
              backgroundColor: 'rgba(155, 114, 203, 0.15)',
              borderRadius: 8,
              border: '1px solid rgba(155, 114, 203, 0.3)',
              width: 'fit-content',
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                color: '#C4B5FD',
                fontWeight: 700,
              }}
            >
              SUB-100MS STREAMING COGNITION
            </span>
          </div>
        </div>

        {/* Central Bidirectional Synapse Bridge */}
        <div
          style={{
            opacity: bridgeSpring,
            transform: `scale(${interpolate(bridgeSpring, [0, 1], [0.94, 1])})`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 12,
            padding: '10px 8px',
          }}
        >
          {/* Top Forward Steering Arrow */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 10,
              padding: '6px 8px',
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                color: '#93C5FD',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textAlign: 'center',
              }}
            >
              INTERLEAVED PROMPT STEERING ➔
            </span>
          </div>

          {/* Central Loop Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              backgroundColor: 'rgba(66, 133, 244, 0.15)',
              border: '1px solid rgba(66, 133, 244, 0.4)',
              borderRadius: 20,
            }}
          >
            <LatencyClockIcon size={16} color="#4285F4" />
            <span
              style={{
                fontSize: 13,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              41.6ms SYNC
            </span>
          </div>

          {/* Bottom Reverse Observation Arrow */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 10,
              padding: '6px 8px',
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                color: '#A78BFA',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textAlign: 'center',
              }}
            >
              ⮜ 24 FPS STATE OBSERVATION
            </span>
          </div>
        </div>

        {/* Brain 2: Physical Sensorium */}
        <div
          style={{
            opacity: brain2Spring,
            transform: `translateY(${interpolate(brain2Spring, [0, 1], [15, 0])}px)`,
            backgroundColor: 'rgba(15, 22, 38, 0.85)',
            border: '1px solid rgba(66, 133, 244, 0.3)',
            borderRadius: 16,
            padding: '18px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Card Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <DeepMindLogo size={34} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                BRAIN 2: PHYSICAL SENSORIUM
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontFamily: 'ui-monospace, monospace',
                  color: '#60A5FA',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                }}
              >
                GENIE 4 DIFFUSION MODEL
              </span>
            </div>
          </div>

          {/* Core Responsibilities */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '10px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#60A5FA' }} />
              <span style={{ fontSize: 13, color: '#E2E8F0', fontWeight: 600 }}>
                24 FPS Real-Time Diffusion Pixel Synthesis
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#60A5FA' }} />
              <span style={{ fontSize: 13, color: '#E2E8F0', fontWeight: 600 }}>
                Joint Audio Modeling (Foley + Ambience + Voice)
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#60A5FA' }} />
              <span style={{ fontSize: 13, color: '#E2E8F0', fontWeight: 600 }}>
                6-DoF Egocentric POV & First-Person Hands
              </span>
            </div>
          </div>

          {/* Footer Badge */}
          <div
            style={{
              padding: '4px 10px',
              backgroundColor: 'rgba(66, 133, 244, 0.15)',
              borderRadius: 8,
              border: '1px solid rgba(66, 133, 244, 0.3)',
              width: 'fit-content',
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                color: '#93C5FD',
                fontWeight: 700,
              }}
            >
              OMNI FLASH 35MM RETINA LATENTS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
