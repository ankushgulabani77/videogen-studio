import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';

const CORAL = '#FF6B4A';
const WHITE = '#FFFFFF';

export const ZuckPortraitStage: React.FC<{
  headline?: string;
  subheadline?: string;
  tag?: string;
  delay?: number;
  duration?: number;
}> = ({
  headline = 'THE CREATOR OF THE FEED',
  subheadline = 'Why Mark Zuckerberg is sacrificing the $130B ad model for autonomous agents',
  tag = 'STRATEGIC INVESTIGATION · MARK ZUCKERBERG',
  delay = 0,
  duration = 300,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  const entrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const zoom = interpolate(relFrame, [0, duration], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#060C1A',
        overflow: 'hidden',
        opacity: entrance,
      }}
    >
      {/* Background Atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 35% 50%, rgba(255, 107, 74, 0.18) 0%, transparent 65%)',
        }}
      />

      {/* Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* High-res Cutout of Mark Zuckerberg */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '4%',
          height: '92%',
          width: '52%',
          transform: `scale(${zoom})`,
          transformOrigin: 'bottom center',
          filter:
            'drop-shadow(0 20px 40px rgba(0,0,0,0.9)) drop-shadow(0 0 35px rgba(255, 107, 74, 0.35))',
        }}
      >
        <Img
          src={staticFile('meta_muse/assets/images/zuck_cutout.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'bottom center',
          }}
        />
      </div>

      {/* Right Column: Editorial Text Card */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: 90,
          transform: 'translateY(-50%)',
          width: 720,
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.35)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 16,
          padding: '36px 44px',
          boxShadow: '0 30px 70px rgba(0,0,0,0.8)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: CORAL,
            borderRadius: 20,
            padding: '4px 14px',
            marginBottom: 16,
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: WHITE }} />
          <span
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 11,
              fontWeight: 800,
              color: WHITE,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {tag}
          </span>
        </div>

        <div
          style={{
            fontFamily: '"Bebas Neue", Impact, sans-serif',
            fontSize: 54,
            color: WHITE,
            letterSpacing: '0.04em',
            lineHeight: 1.05,
            marginBottom: 16,
            textShadow: '0 2px 14px rgba(0,0,0,0.9)',
          }}
        >
          {headline}
        </div>

        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 16,
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.6,
            marginBottom: 24,
          }}
        >
          {subheadline}
        </div>

        <div
          style={{
            display: 'flex',
            gap: 20,
            borderTop: '1px solid rgba(255,255,255,0.15)',
            paddingTop: 18,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              ANNUAL META CAPEX
            </div>
            <div
              style={{
                fontFamily: '"Bebas Neue", Impact, sans-serif',
                fontSize: 26,
                color: WHITE,
              }}
            >
              $140 BILLION
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              CURRENT AD REVENUE
            </div>
            <div
              style={{
                fontFamily: '"Bebas Neue", Impact, sans-serif',
                fontSize: 26,
                color: WHITE,
              }}
            >
              $134 BILLION
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              AGENTIC MONETIZATION
            </div>
            <div
              style={{
                fontFamily: '"Bebas Neue", Impact, sans-serif',
                fontSize: 26,
                color: CORAL,
              }}
            >
              COMMERCE TOLL (30%)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
