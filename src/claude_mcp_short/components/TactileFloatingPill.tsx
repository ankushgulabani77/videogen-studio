import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface TactileFloatingPillProps {
  ordinalText: string; // e.g. "First is", "Second is"
  title: string;       // e.g. "PERPLEXITY MCP"
  badgeIcon: React.ReactNode;
  badgeBg?: string;
  delay?: number;
}

export const TactileFloatingPill: React.FC<TactileFloatingPillProps> = ({
  ordinalText,
  title,
  badgeIcon,
  badgeBg = '#111111',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  // Smooth entrance spring
  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: {
      damping: 14,
      stiffness: 150,
      mass: 0.9,
    },
  });

  const scale = interpolate(spr, [0, 1], [0.85, 1]);
  const opacity = interpolate(adjustedFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(spr, [0, 1], [40, 0]);

  // Subtle floating float after reveal
  const idleFloat = Math.sin((adjustedFrame - 15) * 0.08) * 4;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${translateY + (adjustedFrame > 15 ? idleFloat : 0)}px) scale(${scale})`,
        zIndex: 50,
      }}
    >
      {/* Ordinal text above pill (e.g. "First is") */}
      <div
        style={{
          fontSize: 78,
          fontWeight: 800,
          color: '#18181B',
          letterSpacing: '-0.02em',
          marginBottom: 40,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        {ordinalText}
      </div>

      {/* 3D Glossy Floating Beveled Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#FFFFFF',
          padding: '20px 52px 20px 24px',
          borderRadius: 52,
          boxShadow:
            '0 36px 76px rgba(0, 0, 0, 0.16), 0 10px 24px rgba(0, 0, 0, 0.08), inset 0 2px 3px rgba(255, 255, 255, 1), inset 0 -3px 6px rgba(0, 0, 0, 0.08)',
          border: '1.5px solid rgba(255, 255, 255, 0.95)',
          position: 'relative',
        }}
      >
        {/* Left Dark Badge with Icon */}
        <div
          style={{
            width: 86,
            height: 86,
            borderRadius: 24,
            backgroundColor: badgeBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 28,
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
          }}
        >
          {badgeIcon}
        </div>

        {/* Title Text */}
        <span
          style={{
            fontSize: 54,
            fontWeight: 800,
            color: '#18181B',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          }}
        >
          {title}
        </span>
      </div>
    </div>
  );
};
