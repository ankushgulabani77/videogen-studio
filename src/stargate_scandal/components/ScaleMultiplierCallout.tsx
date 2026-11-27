import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';
import { TOKENS } from '../types';

interface ScaleMultiplierCalloutProps {
  delay?: number;
  duration?: number;
}

export const ScaleMultiplierCallout: React.FC<ScaleMultiplierCalloutProps> = ({
  delay = 10,
  duration = 135,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const countSpring = spring({
    frame: frame - delay - 10,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  if (frame < delay) return null;

  // Exit transition in final 15 frames
  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateX = interpolate(exitProgress, [0, 1], [0, -60]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  const translateX = interpolate(entrance, [0, 1], [-60, 0]) + exitTranslateX;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  const multiplierVal = Math.floor(interpolate(countSpring, [0, 1], [1, 100]));

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        width: 580,
        backgroundColor: 'rgba(6, 12, 26, 0.88)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: '1.5px solid rgba(255, 255, 255, 0.25)',
        borderLeft: '6px solid ' + TOKENS.PEACH,
        borderRadius: 16,
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transform: 'translateX(' + translateX + 'px)',
        opacity,
        zIndex: 20,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
      }}
    >
      {frame === delay && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.4} />
      )}

      {/* Left Data Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              backgroundColor: TOKENS.PEACH,
              color: '#FFFFFF',
              fontSize: 10,
              fontWeight: 900,
              letterSpacing: '1px',
              padding: '2px 8px',
              borderRadius: 10,
              textTransform: 'uppercase',
            }}
          >
            Capital Expenditure Scale
          </span>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600 }}>
            Standard vs Stargate
          </span>
        </div>

        {/* Row 1: Standard */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 700, width: 170 }}>
            Standard Hyperscale Site:
          </span>
          <span style={{ color: '#38BDF8', fontSize: 16, fontWeight: 900 }}>
            $1 Billion
          </span>
        </div>

        {/* Row 2: Stargate */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#FFFFFF', fontSize: 14, fontWeight: 800, width: 170 }}>
            Project Stargate:
          </span>
          <span style={{ color: TOKENS.PEACH, fontSize: 20, fontWeight: 900 }}>
            $100 Billion
          </span>
        </div>
      </div>

      {/* Right Multiplier Slam Badge */}
      <div
        style={{
          backgroundColor: 'rgba(255, 80, 32, 0.15)',
          border: '2px solid #FF5020',
          borderRadius: 14,
          padding: '10px 18px',
          textAlign: 'center',
          boxShadow: '0 0 25px rgba(255, 80, 32, 0.4)',
        }}
      >
        <div
          style={{
            color: '#FF5020',
            fontSize: 38,
            fontWeight: 900,
            fontFamily: 'Inter, system-ui, sans-serif',
            lineHeight: 1,
            textShadow: '0 0 20px rgba(255, 80, 32, 0.8)',
          }}
        >
          {multiplierVal}X
        </div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 10,
            fontWeight: 900,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginTop: 4,
          }}
        >
          Scale Multiplier
        </div>
      </div>
    </div>
  );
};
