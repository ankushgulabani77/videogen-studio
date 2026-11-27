import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface ChyronBadgeProps {
  category: string;
  headline: string;
  subline: string;
  delayFrames?: number;
}

export const ChyronBadge: React.FC<ChyronBadgeProps> = ({
  category,
  headline,
  subline,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delayFrames);

  const entrance = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });

  const slideY = interpolate(entrance, [0, 1], [40, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 90,
        transform: `translateY(${slideY}px)`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 50,
      }}
    >
      {/* Category Pill — Flat Anthropic Terracotta (Zero Drop Shadows) */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          backgroundColor: '#CC5A2B',
          padding: '6px 18px',
          borderRadius: 20,
          border: '1px solid rgba(255, 255, 255, 0.2)',
          alignSelf: 'flex-start',
        }}
      >
        <span
          style={{
            fontSize: 16,
            color: '#FFFFFF',
            lineHeight: 1,
          }}
        >
          ✻
        </span>
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontSize: 18,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {category}
        </span>
      </div>

      {/* Main Card — Flat Anthropic Warm Obsidian (Zero Shadows, Clean 1px Hairline) */}
      <div
        style={{
          backgroundColor: '#181816',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderLeft: '4px solid #CC5A2B',
          padding: '16px 26px',
          borderRadius: 12,
          minWidth: 460,
          maxWidth: 860,
        }}
      >
        <div
          style={{
            fontFamily: '"Tiempos Headline", "Canela", Georgia, "Times New Roman", serif',
            fontSize: 38,
            fontWeight: 700,
            color: '#FBF9F5',
            letterSpacing: '-0.01em',
            marginBottom: 4,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontSize: 22,
            fontWeight: 500,
            color: '#A1A19A',
            letterSpacing: '-0.01em',
          }}
        >
          {subline}
        </div>
      </div>
    </div>
  );
};
