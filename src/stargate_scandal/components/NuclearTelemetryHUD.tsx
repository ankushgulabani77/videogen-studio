import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';
import { TOKENS } from '../types';

interface NuclearTelemetryHUDProps {
  delay?: number;
  duration?: number;
}

export const NuclearTelemetryHUD: React.FC<NuclearTelemetryHUDProps> = ({
  delay = 10,
  duration = 120,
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
    config: { damping: 16, stiffness: 85 },
  });

  if (frame < delay) return null;

  // Exit transition in final 15 frames
  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -40]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  const translateY = interpolate(entrance, [0, 1], [-40, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  const mwVal = Math.floor(interpolate(countSpring, [0, 1], [0, 5000]));

  return (
    <div
      style={{
        position: 'absolute',
        top: 70,
        left: 80,
        width: 460,
        backgroundColor: 'rgba(6, 12, 26, 0.88)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: '1.5px solid rgba(255, 255, 255, 0.25)',
        borderLeft: '6px solid ' + TOKENS.PEACH,
        borderRadius: 16,
        padding: '14px 22px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        transform: 'translateY(' + translateY + 'px)',
        opacity,
        zIndex: 20,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
      }}
    >
      {frame === delay && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.4} />
      )}

      {/* Header Tag */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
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
          Thermodynamic Bottleneck
        </span>
        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: 700 }}>
          Continuous 24/7 Grid Draw
        </span>
      </div>

      {/* Main Metric Row */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 34,
            fontWeight: 900,
            fontFamily: 'Inter, system-ui, sans-serif',
            letterSpacing: '-1px',
          }}
        >
          {mwVal.toLocaleString()}
        </span>
        <span
          style={{
            color: TOKENS.PEACH,
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: '0.5px',
          }}
        >
          MEGAWATTS
        </span>
      </div>

      {/* Benchmark Sub-row */}
      <div
        style={{
          marginTop: 4,
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.2px',
        }}
      >
        Equal to 5 Full-Scale Nuclear Reactors · 4M Homes
      </div>
    </div>
  );
};
