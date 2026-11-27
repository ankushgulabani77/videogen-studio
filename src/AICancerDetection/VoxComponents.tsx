// VoxComponents.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// VOX SIGNATURE REUSABLE COMPONENTS (LIGHT MODE)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';
import { VOX } from './VoxDesignSystem';

// ── 1. VOX YELLOW UNDERLINE REVEAL (ANIM 01) ──
export const VoxUnderline: React.FC<{
  text: string;
  delay?: number;
  color?: string;
  underlineColor?: string;
  fontSize?: number;
  fontWeight?: number;
  fontFamily?: string;
}> = ({
  text,
  delay = 15,
  color = VOX.colors.textPrimary,
  underlineColor = VOX.colors.yellow,
  fontSize = VOX.fontSizes.subhead,
  fontWeight = 700,
  fontFamily = VOX.fonts.headline,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const underlineProgress = spring({
    frame: localFrame,
    fps,
    config: VOX.easing.underline,
    durationInFrames: 14,
  });

  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ fontFamily, fontSize, fontWeight, color }}>{text}</span>
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: 2,
          height: 5,
          width: `${underlineProgress * 100}%`,
          backgroundColor: underlineColor,
          borderRadius: 2,
          pointerEvents: 'none',
        }}
      />
      {localFrame === 0 && delay > 0 && (
        <span data-sfx="marker_draw" style={{ display: 'none' }} />
      )}
    </span>
  );
};

// ── 2. VOX WHITE CARD CONTAINER ──
export const VoxCard: React.FC<{
  children: React.ReactNode;
  padding?: string;
  width?: string | number;
  height?: string | number;
  borderColor?: string;
  shadow?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  padding = '24px 36px',
  width,
  height,
  borderColor = VOX.colors.borderLight,
  shadow = VOX.shadows.card,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const appear = spring({
    frame: localFrame,
    fps,
    config: VOX.easing.cardUp,
    durationInFrames: 12,
  });

  const translateY = (1 - appear) * 40;

  return (
    <div
      style={{
        backgroundColor: VOX.colors.bgPure,
        border: `2px solid ${borderColor}`,
        borderRadius: 12,
        boxShadow: shadow,
        padding,
        width,
        height,
        opacity: appear,
        transform: `translateY(${translateY}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ── 3. VOX CHAPTER TITLE CARD ──
export const VoxChapterCard: React.FC<{
  chapterNum: string;
  title: string;
  color?: string;
}> = ({ chapterNum, title, color = VOX.colors.red }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineDraw = spring({ frame, fps, config: VOX.easing.standard, durationInFrames: 14 });
  const titleAppear = spring({ frame: Math.max(0, frame - 8), fps, config: VOX.easing.standard });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: VOX.colors.bgBlue,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 120px',
        textAlign: 'center',
      }}
    >
      {/* Top Accent Line */}
      <div
        style={{
          width: `${lineDraw * 100}%`,
          maxWidth: 900,
          height: 4,
          backgroundColor: color,
          borderRadius: 2,
          marginBottom: 24,
        }}
      />

      <div
        style={{
          fontFamily: VOX.fonts.body,
          fontSize: 22,
          fontWeight: 800,
          color,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          marginBottom: 16,
          opacity: lineDraw,
        }}
      >
        {chapterNum}
      </div>

      <div
        style={{
          fontFamily: VOX.fonts.headline,
          fontSize: VOX.fontSizes.headline,
          fontWeight: 800,
          color: VOX.colors.textPrimary,
          lineHeight: 1.25,
          opacity: titleAppear,
          transform: `translateY(${(1 - titleAppear) * 20}px)`,
        }}
      >
        {title}
      </div>

      {/* Bottom Accent Line */}
      <div
        style={{
          width: `${lineDraw * 100}%`,
          maxWidth: 900,
          height: 4,
          backgroundColor: color,
          borderRadius: 2,
          marginTop: 28,
        }}
      />
    </div>
  );
};

// ── 4. VOX SPLIT SCREEN LAYOUT ──
export const VoxSplitScreen: React.FC<{
  leftContent: React.ReactNode;
  rightMedia: React.ReactNode;
  leftBg?: string;
  rightBg?: string;
}> = ({
  leftContent,
  rightMedia,
  leftBg = VOX.colors.bgPure,
  rightBg = VOX.colors.bgOff,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const divider = spring({ frame: Math.max(0, frame - 4), fps, config: VOX.easing.standard, durationInFrames: 12 });

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '880px 1fr' }}>
      {/* Left Panel */}
      <div
        style={{
          backgroundColor: leftBg,
          padding: '80px 60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 20,
          zIndex: 10,
        }}
      >
        {leftContent}
      </div>

      {/* Right Panel */}
      <div
        style={{
          backgroundColor: rightBg,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {rightMedia}
      </div>

      {/* Center Divider Line */}
      <div
        style={{
          position: 'absolute',
          left: 880,
          top: 0,
          bottom: 0,
          width: 2,
          backgroundColor: VOX.colors.borderLight,
          transform: `scaleY(${divider})`,
          transformOrigin: 'top center',
          zIndex: 20,
        }}
      />
    </div>
  );
};

// ── 5. VOX STAT CARD ──
export const VoxStatCard: React.FC<{
  number: string;
  label: string;
  color?: string;
  subtext?: string;
  delay?: number;
}> = ({ number, label, color = VOX.colors.red, subtext, delay = 0 }) => {
  return (
    <VoxCard delay={delay} padding="28px 40px" style={{ textAlign: 'center', minWidth: 260 }}>
      <div
        style={{
          fontFamily: VOX.fonts.display,
          fontSize: VOX.fontSizes.statNum,
          fontWeight: 900,
          color,
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        {number}
      </div>
      <div
        style={{
          fontFamily: VOX.fonts.body,
          fontSize: 20,
          fontWeight: 700,
          color: VOX.colors.textPrimary,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        {label}
      </div>
      {subtext && (
        <div style={{ fontFamily: VOX.fonts.body, fontSize: 15, color: VOX.colors.textTertiary, marginTop: 6 }}>
          {subtext}
        </div>
      )}
    </VoxCard>
  );
};

// ── 6. CITATION CAPTION (ALWAYS LOCKED AT BOTTOM Y: 920px) ──
export const VoxCitation: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: 'absolute',
      bottom: 40,
      left: 80,
      fontFamily: VOX.fonts.body,
      fontSize: 16,
      fontStyle: 'italic',
      color: VOX.colors.textTertiary,
      zIndex: 100,
    }}
  >
    Source: {text}
  </div>
);
