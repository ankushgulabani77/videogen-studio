import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';
import { THEME } from './constants';
import { GlyphScrambleCounter } from '../motion_master/shared/GlyphScrambleCounter';

interface HUDOverlayCardProps {
  badge: string;
  toolName: string;
  headline: string;
  metricLabel: string;
  metricValue: string;
  costLabel: string;
  costValue: string;
  logoComponent?: React.ReactNode;
}

export const HUDOverlayCard: React.FC<HUDOverlayCardProps> = ({
  badge,
  toolName,
  headline,
  metricLabel,
  metricValue,
  costLabel,
  costValue,
  logoComponent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy Disney spring entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const translateY = interpolate(enterSpring, [0, 1], [-40, 0]);
  const opacity = interpolate(enterSpring, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 60,
        left: 70,
        zIndex: 50,
        transform: `translateY(${translateY}px)`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        pointerEvents: 'none',
      }}
    >
      {/* Top Badge & Tool Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          backgroundColor: THEME.surfaceFrosted,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: `1px solid ${THEME.borderHairline}`,
          borderRadius: 14,
          padding: '10px 22px',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        }}
      >
        {logoComponent && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {logoComponent}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: THEME.cyan,
              textTransform: 'uppercase',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            {badge}
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: THEME.textPrimary,
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            {toolName}
          </div>
        </div>
      </div>

      {/* Metric Pill Card */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          backgroundColor: 'rgba(15, 18, 26, 0.88)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: `1px solid ${THEME.borderHairline}`,
          borderRadius: 14,
          padding: '12px 24px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: THEME.textMuted, letterSpacing: '0.04em' }}>
            {metricLabel}
          </span>
          <GlyphScrambleCounter
            value={metricValue}
            startFrame={6}
            durationFrames={22}
            fontSize={24}
            color={THEME.cyan}
          />
        </div>

        <div style={{ width: 1, height: 32, backgroundColor: THEME.borderHairline }} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: THEME.textMuted, letterSpacing: '0.04em' }}>
            {costLabel}
          </span>
          <GlyphScrambleCounter
            value={costValue}
            startFrame={12}
            durationFrames={22}
            fontSize={24}
            color={THEME.green}
          />
        </div>
      </div>
    </div>
  );
};
