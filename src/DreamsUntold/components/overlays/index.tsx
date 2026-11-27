// src/DreamsUntold/components/overlays/index.tsx
// PACKAGE C — TRANSITION & OVERLAY ENGINE
// Color grades, vignettes, company cards, title cards, process diagrams

import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Video,
  Img,
} from 'remotion';
import { COLORS, FONTS, FONT_SIZES, ANIM } from '../../design';

// ─── 1. VIGNETTE ─────────────────────────────────────────────────────────
// Dark edge overlay for cinematic feel — always on top of video
interface VignetteProps {
  intensity?: number; // 0-1, default 0.6
}

export const Vignette: React.FC<VignetteProps> = ({ intensity = 0.6 }) => (
  <div style={{
    position: 'absolute', inset: 0, pointerEvents: 'none',
    background: `radial-gradient(ellipse at center,
      transparent 30%,
      rgba(0,0,0,${intensity * 0.4}) 65%,
      rgba(0,0,0,${intensity * 0.85}) 100%
    )`,
  }} />
);

// ─── 2. COLOR GRADE ───────────────────────────────────────────────────────
// CSS filter overlay — teal for AI, amber for human, desaturated for crisis
type GradeType = 'teal' | 'amber' | 'desaturated' | 'dark' | 'warm';

interface ColorGradeProps {
  grade: GradeType;
  opacity?: number;
}

export const ColorGrade: React.FC<ColorGradeProps> = ({ grade, opacity = 0.25 }) => {
  const gradeStyles: Record<GradeType, React.CSSProperties> = {
    teal: {
      background: `linear-gradient(160deg, ${COLORS.teal}22 0%, transparent 60%)`,
      mixBlendMode: 'screen',
    },
    amber: {
      background: `linear-gradient(160deg, ${COLORS.amber}33 0%, transparent 60%)`,
      mixBlendMode: 'screen',
    },
    desaturated: {
      background: 'rgba(0,0,0,0)',
      filter: 'saturate(0.3) brightness(0.85)',
    },
    dark: {
      background: 'rgba(0,0,0,0.4)',
    },
    warm: {
      background: `linear-gradient(160deg, rgba(245,166,35,0.2) 0%, rgba(255,100,50,0.1) 100%)`,
      mixBlendMode: 'multiply',
    },
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      opacity,
      ...gradeStyles[grade],
    }} />
  );
};

// ─── 3. VIDEO LAYER (with Netflix slow-zoom effect) ───────────────────────
// Wraps Remotion Video with automatic slow zoom — the "Ken Burns" effect
interface VideoLayerProps {
  src: string;
  startFrom?: number;
  zoomDirection?: 'in' | 'out' | 'none';
  zoomAmount?: number; // percent, e.g. 5 = zoom from 100% to 105%
  opacity?: number;
}

export const VideoLayer: React.FC<VideoLayerProps> = ({
  src,
  startFrom = 0,
  zoomDirection = 'in',
  zoomAmount = 5,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = frame / durationInFrames;

  let scale = 1;
  if (zoomDirection === 'in') {
    scale = 1 + (zoomAmount / 100) * progress;
  } else if (zoomDirection === 'out') {
    scale = 1 + (zoomAmount / 100) - (zoomAmount / 100) * progress;
  }

  const isImage = src.endsWith('.jpg') || src.endsWith('.png');
  const mediaStyle = {
    width: '100%', height: '100%',
    objectFit: 'cover' as const,
    transform: `scale(${scale})`,
    transformOrigin: 'center center',
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden',
      opacity,
    }}>
      {isImage ? (
        <Img src={src} style={mediaStyle} />
      ) : (
        <Video src={src} startFrom={startFrom} style={mediaStyle} />
      )}
    </div>
  );
};

// ─── 4. COMPANY CARD ─────────────────────────────────────────────────────
// Logo + 3 bullet stats — for Qure.ai, Niramai, eSanjeevani
interface CompanyCardProps {
  logoSrc: string;
  name: string;
  stats: string[];
  accentColor?: 'teal' | 'amber';
  startFrame?: number;
  position?: 'topRight' | 'center';
}

export const CompanyCard: React.FC<CompanyCardProps> = ({
  logoSrc,
  name,
  stats,
  accentColor = 'teal',
  startFrame = 0,
  position = 'topRight',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = accentColor === 'teal' ? COLORS.teal : COLORS.amber;

  const progress = spring({
    fps,
    frame: frame - startFrame,
    config: { damping: 20, stiffness: 120 },
    durationInFrames: ANIM.cardEnter,
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const scale = interpolate(progress, [0, 1], [0.92, 1]);

  const posStyle: React.CSSProperties = position === 'topRight'
    ? { position: 'absolute', top: 60, right: 60, width: 360 }
    : { position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%, -50%)`, width: 460 };

  return (
    <div style={{
      ...posStyle,
      opacity,
      transform: `${posStyle.transform ?? ''} scale(${scale})`.trim(),
      background: COLORS.cardBg,
      borderRadius: 16,
      border: `1px solid ${accent}44`,
      padding: '20px 24px',
      backdropFilter: 'blur(16px)',
      boxShadow: `0 4px 32px rgba(0,0,0,0.5), 0 0 16px ${accent}22`,
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 14 }}>
        <img src={logoSrc} style={{ height: 40, objectFit: 'contain', maxWidth: '100%' }} alt={name} />
      </div>
      {/* Divider */}
      <div style={{ height: 1, background: `${accent}44`, marginBottom: 14 }} />
      {/* Stats */}
      {stats.map((stat, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          marginBottom: i < stats.length - 1 ? 10 : 0,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent, flexShrink: 0 }} />
          <span style={{
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.source,
            color: COLORS.textPrimary,
            lineHeight: 1.4,
          }}>
            {stat}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── 5. FULL TITLE CARD (Opening) ─────────────────────────────────────────
// The animated title for the documentary with line reveal
interface TitleCardProps {
  titleLine1: string;
  titleLine2?: string;
  subtitle?: string;
  channelName?: string;
  startFrame?: number;
}

export const TitleCard: React.FC<TitleCardProps> = ({
  titleLine1,
  titleLine2,
  subtitle,
  channelName = 'DREAMS UNTOLD',
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ fps, frame: frame - startFrame, config: { damping: 20, stiffness: 80 }, durationInFrames: 20 });
  const p2 = spring({ fps, frame: frame - startFrame - 8, config: { damping: 20, stiffness: 80 }, durationInFrames: 20 });
  const p3 = spring({ fps, frame: frame - startFrame - 18, config: { damping: 20, stiffness: 80 }, durationInFrames: 20 });

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: COLORS.bgPrimary,
    }}>
      {/* Channel name */}
      <div style={{
        fontFamily: FONTS.body,
        fontSize: FONT_SIZES.source,
        color: COLORS.teal,
        letterSpacing: '6px',
        textTransform: 'uppercase',
        marginBottom: 24,
        opacity: interpolate(p1, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(p1, [0, 1], [16, 0])}px)`,
      }}>
        {channelName}
      </div>

      {/* Main title */}
      <div style={{
        fontFamily: FONTS.headline,
        fontSize: 88,
        fontWeight: 900,
        color: COLORS.textPrimary,
        letterSpacing: '-3px',
        textAlign: 'center',
        lineHeight: 1.05,
        maxWidth: 1300,
        opacity: interpolate(p2, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(p2, [0, 1], [24, 0])}px)`,
      }}>
        {titleLine1}
        {titleLine2 && <><br />{titleLine2}</>}
      </div>

      {/* Animated line */}
      <div style={{
        width: interpolate(p3, [0, 1], [0, 200]),
        height: 3,
        background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.amber})`,
        borderRadius: 2,
        marginTop: 32,
        marginBottom: subtitle ? 20 : 0,
      }} />

      {/* Subtitle */}
      {subtitle && (
        <div style={{
          fontFamily: FONTS.body,
          fontSize: FONT_SIZES.lowerThird,
          color: COLORS.textSecondary,
          letterSpacing: '1px',
          opacity: interpolate(p3, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(p3, [0, 1], [16, 0])}px)`,
        }}>
          {subtitle}
        </div>
      )}
    </div>
  );
};

// ─── 6. PROCESS DIAGRAM ───────────────────────────────────────────────────
// Flow chart: Case → AI → Doctor → Diagnosis (for Section 3)
interface ProcessStep {
  label: string;
  icon?: string; // emoji or text
  color?: string;
}

interface ProcessDiagramProps {
  steps: ProcessStep[];
  startFrame?: number;
}

export const ProcessDiagram: React.FC<ProcessDiagramProps> = ({ steps, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{
      position: 'absolute',
      left: '50%', top: '50%',
      transform: 'translate(-50%, -50%)',
      display: 'flex', flexDirection: 'row',
      alignItems: 'center', gap: 0,
    }}>
      {steps.map((step, i) => {
        const stepStart = startFrame + i * 18;
        const progress = spring({
          fps,
          frame: frame - stepStart,
          config: { damping: 20, stiffness: 120 },
          durationInFrames: 15,
        });

        const opacity = interpolate(progress, [0, 1], [0, 1]);
        const scale = interpolate(progress, [0, 1], [0.8, 1]);
        const stepColor = step.color ?? COLORS.teal;

        return (
          <React.Fragment key={i}>
            <div style={{
              opacity, transform: `scale(${scale})`,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 12,
            }}>
              {/* Circle */}
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: `${stepColor}22`,
                border: `2px solid ${stepColor}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
                boxShadow: `0 0 20px ${stepColor}44`,
              }}>
                {step.icon}
              </div>
              <div style={{
                fontFamily: FONTS.body,
                fontSize: FONT_SIZES.source,
                color: COLORS.textPrimary,
                textAlign: 'center',
                maxWidth: 120,
                lineHeight: 1.3,
                fontWeight: 600,
              }}>
                {step.label}
              </div>
            </div>

            {/* Arrow connector */}
            {i < steps.length - 1 && (
              <div style={{
                opacity: interpolate(
                  spring({ fps, frame: frame - startFrame - i * 18 - 10, config: { damping: 20, stiffness: 120 }, durationInFrames: 10 }),
                  [0, 1], [0, 1]
                ),
                display: 'flex', alignItems: 'center',
                padding: '0 16px', marginBottom: 36,
              }}>
                <div style={{ width: 40, height: 2, background: COLORS.teal }} />
                <div style={{
                  width: 0, height: 0,
                  borderTop: '6px solid transparent',
                  borderBottom: '6px solid transparent',
                  borderLeft: `10px solid ${COLORS.teal}`,
                }} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
