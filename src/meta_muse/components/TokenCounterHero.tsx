import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

const CORAL = '#FF6B4A';
const CYAN = '#38BDF8';
const WHITE = '#FFFFFF';

export const TokenCounterHero: React.FC<{
  delay?: number;
  duration?: number;
}> = ({ delay = 0, duration = 300 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  const entrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const count = Math.floor(
    interpolate(relFrame, [0, 60], [0, 100000000], {
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#060C1A',
        overflow: 'hidden',
        opacity: entrance,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {relFrame === 0 && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.6} />
      )}

      {/* Radial Glow */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 500,
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(255, 107, 74, 0.2)',
          border: `1.5px solid ${CORAL}`,
          borderRadius: 30,
          padding: '8px 24px',
          marginBottom: 20,
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: CORAL }} />
        <span
          style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: 13,
            fontWeight: 800,
            color: WHITE,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          SEMANALYSIS // INFRASTRUCTURE COST AUDIT
        </span>
      </div>

      <div
        style={{
          fontFamily: '"Bebas Neue", Impact, sans-serif',
          fontSize: 120,
          color: WHITE,
          letterSpacing: '0.04em',
          textShadow: '0 0 50px rgba(56, 189, 248, 0.6), 0 4px 20px rgba(0,0,0,0.9)',
          lineHeight: 1.0,
          marginBottom: 12,
        }}
      >
        {count.toLocaleString()}
      </div>

      <div
        style={{
          fontFamily: '"Montserrat", sans-serif',
          fontSize: 24,
          fontWeight: 800,
          color: CYAN,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          marginBottom: 24,
        }}
      >
        FREE TOKENS · EVERY SINGLE WEEK · ZERO DOLLARS
      </div>

      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: 50,
          padding: '12px 36px',
          fontFamily: '"Space Mono", monospace',
          fontSize: 14,
          color: WHITE,
          letterSpacing: '0.06em',
        }}
      >
        EQUIVALENT TO <span style={{ color: CORAL, fontWeight: 700 }}>12,000 FULL-LENGTH NOVELS</span> OF ADVANCED COMPUTE PER PERSON
      </div>
    </div>
  );
};
