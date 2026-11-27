// src/DreamsUntold/components/typography/index.tsx
// PACKAGE A — KINETIC TYPOGRAPHY ENGINE
// All text animation components for Dreams Untold documentary

import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';
import { COLORS, FONTS, FONT_SIZES, ANIM } from '../../design';

// ─── HELPER: Netflix-style zoom spring ────────────────────────────────────
function useEntrySpring(startFrame = 0, delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    fps,
    frame: frame - startFrame - delay,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
    durationInFrames: ANIM.dataEnter,
  });
}

// ─── 1. SECTION TITLE ────────────────────────────────────────────────────
// Full screen, centered, large — for section transitions
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  accentColor?: 'teal' | 'amber' | 'red';
  startFrame?: number;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  accentColor = 'teal',
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    fps,
    frame: frame - startFrame,
    config: { damping: 20, stiffness: 100, mass: 1 },
    durationInFrames: ANIM.cardEnter,
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [ANIM.entryY, 0]);

  const accent = accentColor === 'teal' ? COLORS.teal
    : accentColor === 'amber' ? COLORS.amber
    : COLORS.red;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: COLORS.bgPrimary,
      opacity,
      transform: `translateY(${translateY}px)`,
    }}>
      {/* Accent line above */}
      <div style={{
        width: 60, height: 3,
        background: accent,
        borderRadius: 2,
        marginBottom: 24,
        opacity,
      }} />
      <h1 style={{
        fontFamily: FONTS.headline,
        fontSize: FONT_SIZES.sectionTitle,
        fontWeight: 900,
        color: COLORS.textPrimary,
        margin: 0,
        letterSpacing: '-2px',
        textAlign: 'center',
        maxWidth: 1400,
        lineHeight: 1.1,
      }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{
          fontFamily: FONTS.body,
          fontSize: FONT_SIZES.lowerThird,
          color: COLORS.textSecondary,
          marginTop: 16,
          letterSpacing: '0.5px',
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

// ─── 2. QUOTE PUNCH ──────────────────────────────────────────────────────
// Single powerful line, centered — for the "INFINITELY." moment etc.
interface QuotePunchProps {
  text: string;
  color?: 'teal' | 'amber' | 'red' | 'white';
  fontSize?: number;
  startFrame?: number;
}

export const QuotePunch: React.FC<QuotePunchProps> = ({
  text,
  color = 'white',
  fontSize = FONT_SIZES.statHuge,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    fps,
    frame: frame - startFrame,
    config: { damping: 14, stiffness: 150, mass: 0.6 },
    durationInFrames: ANIM.textEnter,
  });

  // Netflix-style: slight scale punch on entry
  const scale = interpolate(progress, [0, 0.6, 1], [0.85, 1.04, 1]);
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 1, 1]);

  const textColor = color === 'teal' ? COLORS.teal
    : color === 'amber' ? COLORS.amber
    : color === 'red' ? COLORS.red
    : COLORS.textPrimary;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      opacity,
      transform: `scale(${scale})`,
    }}>
      <span style={{
        fontFamily: FONTS.headline,
        fontSize,
        fontWeight: 900,
        color: textColor,
        textAlign: 'center',
        letterSpacing: '-3px',
        maxWidth: 1400,
        lineHeight: 1.05,
      }}>
        {text}
      </span>
    </div>
  );
};

// ─── 3. LOWER THIRD ──────────────────────────────────────────────────────
// Location/name card — bottom-left, teal left border
interface LowerThirdProps {
  title: string;
  subtitle?: string;
  startFrame?: number;
  accentColor?: 'teal' | 'amber';
}

export const LowerThird: React.FC<LowerThirdProps> = ({
  title,
  subtitle,
  startFrame = 0,
  accentColor = 'teal',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    fps,
    frame: frame - startFrame,
    config: { damping: 22, stiffness: 130 },
    durationInFrames: ANIM.textEnter,
  });

  const translateX = interpolate(progress, [0, 1], [-40, 0]);
  const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.9, 1]);
  const accent = accentColor === 'teal' ? COLORS.teal : COLORS.amber;

  return (
    <div style={{
      position: 'absolute',
      bottom: 120, left: 80,
      display: 'flex', flexDirection: 'row', alignItems: 'stretch',
      transform: `translateX(${translateX}px)`,
      opacity,
    }}>
      {/* Teal left border */}
      <div style={{ width: 4, background: accent, borderRadius: 2, marginRight: 16 }} />
      <div style={{
        background: COLORS.cardBg,
        borderRadius: 8,
        padding: '14px 20px',
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{
          fontFamily: FONTS.headline,
          fontSize: FONT_SIZES.lowerThird,
          fontWeight: 700,
          color: COLORS.textPrimary,
          letterSpacing: '-0.5px',
        }}>
          {title}
        </div>
        {subtitle && (
          <div style={{
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.source,
            color: COLORS.textSecondary,
            marginTop: 4,
            letterSpacing: '0.5px',
          }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── 4. SOURCE CITATION ───────────────────────────────────────────────────
// Bottom-right, small, 2-second flash of source name + URL
interface SourceCitationProps {
  sourceName: string;
  url?: string;
  startFrame?: number;
  durationFrames?: number;
}

export const SourceCitation: React.FC<SourceCitationProps> = ({
  sourceName,
  url,
  startFrame = 0,
  durationFrames = ANIM.sourceFlash,
}) => {
  const frame = useCurrentFrame();
  const relFrame = frame - startFrame;

  if (relFrame < 0 || relFrame > durationFrames) return null;

  const fadeIn = interpolate(relFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(relFrame, [durationFrames - 8, durationFrames], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div style={{
      position: 'absolute',
      bottom: 80, right: 80,
      opacity,
      display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10,
      background: COLORS.cardBg,
      borderRadius: 8,
      padding: '10px 16px',
      border: `1px solid ${COLORS.teal}33`,
    }}>
      {/* Teal dot */}
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.teal, flexShrink: 0 }} />
      <div>
        <div style={{
          fontFamily: FONTS.body,
          fontSize: FONT_SIZES.source,
          fontWeight: 600,
          color: COLORS.textPrimary,
        }}>
          {sourceName}
        </div>
        {url && (
          <div style={{
            fontFamily: FONTS.source,
            fontSize: 16,
            color: COLORS.textSecondary,
            marginTop: 2,
          }}>
            {url}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── 5. THREE POINT LIST ─────────────────────────────────────────────────
// Bullet points appearing one-by-one — for the Honest Pushback section
interface ThreePointListProps {
  points: string[];
  startFrame?: number;
  delayBetween?: number; // frames between each bullet
  accentColor?: 'teal' | 'amber' | 'red';
}

export const ThreePointList: React.FC<ThreePointListProps> = ({
  points,
  startFrame = 0,
  delayBetween = 30,
  accentColor = 'red',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = accentColor === 'teal' ? COLORS.teal
    : accentColor === 'amber' ? COLORS.amber
    : COLORS.red;

  return (
    <div style={{
      position: 'absolute',
      left: '50%', top: '50%',
      transform: 'translate(-50%, -50%)',
      display: 'flex', flexDirection: 'column', gap: 28,
      width: 900,
    }}>
      {points.map((point, i) => {
        const pointStart = startFrame + i * delayBetween;
        const progress = spring({
          fps,
          frame: frame - pointStart,
          config: { damping: 20, stiffness: 110 },
          durationInFrames: ANIM.textEnter,
        });

        const opacity = interpolate(progress, [0, 1], [0, 1]);
        const translateY = interpolate(progress, [0, 1], [ANIM.entryY, 0]);

        return (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 20,
            opacity,
            transform: `translateY(${translateY}px)`,
          }}>
            <div style={{
              width: 10, height: 10, borderRadius: '50%',
              background: accent, flexShrink: 0,
              boxShadow: `0 0 12px ${accent}88`,
            }} />
            <span style={{
              fontFamily: FONTS.body,
              fontSize: FONT_SIZES.headline,
              fontWeight: 500,
              color: COLORS.textPrimary,
              letterSpacing: '-0.5px',
            }}>
              {point}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ─── 6. STORY CARD ───────────────────────────────────────────────────────
// The "PRIYA. 41. SATNA DISTRICT, MP." card — full screen, centered
interface StoryCardProps {
  name: string;
  details: string;
  disclaimer?: string;
  startFrame?: number;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  name,
  details,
  disclaimer,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    fps,
    frame: frame - startFrame,
    config: { damping: 22, stiffness: 90, mass: 1.2 },
    durationInFrames: ANIM.cardEnter,
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [30, 0]);

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      opacity,
    }}>
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        transform: `translateY(${translateY}px)`,
      }}>
        <div style={{
          fontFamily: FONTS.headline,
          fontSize: FONT_SIZES.statHuge,
          fontWeight: 900,
          color: COLORS.textPrimary,
          letterSpacing: '-4px',
          textAlign: 'center',
        }}>
          {name}
        </div>
        {/* Amber divider line */}
        <div style={{
          width: 80, height: 3, background: COLORS.amber,
          borderRadius: 2, margin: '20px 0',
        }} />
        <div style={{
          fontFamily: FONTS.body,
          fontSize: FONT_SIZES.lowerThird,
          fontWeight: 500,
          color: COLORS.amber,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          textAlign: 'center',
        }}>
          {details}
        </div>
        {disclaimer && (
          <div style={{
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.source,
            color: COLORS.textSecondary,
            marginTop: 32,
            textAlign: 'center',
            maxWidth: 700,
            lineHeight: 1.6,
            fontStyle: 'italic',
          }}>
            {disclaimer}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── 7. SCREENSHOT FLASH (Netflix zoom effect) ────────────────────────────
// Source PNG that zooms in slightly on entry — like Netflix proof cards
interface ScreenshotFlashProps {
  src: string;
  startFrame?: number;
  durationFrames?: number;
  position?: 'bottomRight' | 'bottomLeft' | 'fullScreen' | 'center';
  label?: string;
}

export const ScreenshotFlash: React.FC<ScreenshotFlashProps> = ({
  src,
  startFrame = 0,
  durationFrames = ANIM.sourceFlash,
  position = 'bottomRight',
  label,
}) => {
  const frame = useCurrentFrame();
  const relFrame = frame - startFrame;

  if (relFrame < 0 || relFrame > durationFrames) return null;

  const fadeIn = interpolate(relFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(relFrame, [durationFrames - 10, durationFrames], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  // Netflix-style: subtle zoom in from 95% → 100% on entry
  const scale = interpolate(relFrame, [0, 20], [0.95, 1], { extrapolateRight: 'clamp' });

  const posStyles: Record<string, React.CSSProperties> = {
    bottomRight: {
      position: 'absolute', bottom: 80, right: 80,
      width: 480, height: 'auto',
    },
    bottomLeft: {
      position: 'absolute', bottom: 80, left: 80,
      width: 480, height: 'auto',
    },
    center: {
      position: 'absolute',
      top: '50%', left: '50%',
      transform: `translate(-50%, -50%) scale(${scale})`,
      width: 900, height: 'auto',
    },
    fullScreen: {
      position: 'absolute', inset: 0,
      width: '100%', height: '100%',
      objectFit: 'cover',
    },
  };

  return (
    <div style={{
      ...posStyles[position],
      opacity,
      transform: position !== 'center' ? `scale(${scale})` : undefined,
      transformOrigin: position === 'bottomRight' ? 'bottom right'
        : position === 'bottomLeft' ? 'bottom left' : 'center',
    }}>
      <div style={{
        borderRadius: 12,
        overflow: 'hidden',
        border: `2px solid ${COLORS.teal}55`,
        boxShadow: `0 8px 40px rgba(0,0,0,0.6), 0 0 20px ${COLORS.teal}22`,
      }}>
        <img
          src={src}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          alt=""
        />
        {label && (
          <div style={{
            background: COLORS.cardBg,
            padding: '8px 14px',
            fontFamily: FONTS.source,
            fontSize: FONT_SIZES.source,
            color: COLORS.textSecondary,
            borderTop: `1px solid ${COLORS.teal}33`,
          }}>
            {label}
          </div>
        )}
      </div>
    </div>
  );
};
