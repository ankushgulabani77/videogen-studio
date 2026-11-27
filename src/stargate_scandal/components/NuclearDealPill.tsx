import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';
import { TOKENS } from '../types';

interface NuclearDealPillProps {
  delay?: number;
  duration?: number;
}

export const NuclearDealPill: React.FC<NuclearDealPillProps> = ({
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

  if (frame < delay) return null;

  // Exit transition in final 15 frames
  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 50]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  const translateY = interpolate(entrance, [0, 1], [50, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        width: 500,
        backgroundColor: 'rgba(6, 12, 26, 0.88)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: '1.5px solid rgba(255, 255, 255, 0.25)',
        borderLeft: '6px solid ' + TOKENS.CYAN,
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
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <span
          style={{
            backgroundColor: TOKENS.CYAN,
            color: '#060C1A',
            fontSize: 10,
            fontWeight: 900,
            letterSpacing: '1px',
            padding: '2px 8px',
            borderRadius: 10,
            textTransform: 'uppercase',
          }}
        >
          20-Year Power Contract
        </span>
        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: 700 }}>
          Crane Clean Energy Center
        </span>
      </div>

      <div
        style={{
          color: '#FFFFFF',
          fontSize: 18,
          fontWeight: 900,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        Three Mile Island Unit 1 Reactor Restart
      </div>

      <div
        style={{
          marginTop: 4,
          color: TOKENS.CYAN,
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: '0.3px',
        }}
      >
        835 MW 100% Dedicated to Microsoft Azure Cloud
      </div>
    </div>
  );
};
