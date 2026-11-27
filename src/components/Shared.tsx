import React from 'react';
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  interpolate,
  Easing,
  Video,
} from 'remotion';
import { loadFont as loadBebasNeue } from '@remotion/google-fonts/BebasNeue';
import { loadFont as loadSourceSans3 } from '@remotion/google-fonts/SourceSans3';

// ── REAL FONT LOADING ─────────────────────────────────────────────────────────
// Without this, every FONT_HEAD/FONT_BODY reference silently falls back to
// a generic system sans-serif. This is the single biggest "AI-generated" tell.
const { fontFamily: bebasFamily } = loadBebasNeue();
const { fontFamily: sourceSansFamily } = loadSourceSans3();

export const FONT_HEAD = bebasFamily;   // Bebas Neue — condensed, tall caps
export const FONT_BODY = sourceSansFamily; // Source Sans Pro — clean documentary body

// ── GLOBAL COLOR GRADE ────────────────────────────────────────────────────────
// hue-rotate intentionally excluded — causes unnatural color casts on real footage.
// Only safe filmic operators: brightness / contrast / saturate stacking.
export const Grade: React.FC<{ children: React.ReactNode; extraFilter?: string }> = ({
  children,
  extraFilter = '',
}) => (
  <AbsoluteFill
    style={{ filter: `saturate(0.90) contrast(1.04) brightness(0.99) ${extraFilter}`.trim() }}
  >
    {children}
  </AbsoluteFill>
);

// ── REAL VIDEO CUT WITH KEN BURNS ─────────────────────────────────────────────
// Added 'static' direction for editorial rhythm variety — some clips barely move.
// Slightly reduced default intensity & scale to avoid the over-pushed zoom look.
export const VideoCut: React.FC<{
  src: string;
  durationInFrames: number;
  direction?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'pan-up' | 'pan-down' | 'static';
  intensity?: number;
}> = ({ src, durationInFrames, direction = 'zoom-in', intensity = 0.06 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let scale = 1.03;
  let tx = 0;
  let ty = 0;

  if (direction === 'zoom-in')       scale = 1.02 + intensity * p;
  else if (direction === 'zoom-out') scale = 1.02 + intensity - intensity * p;
  else if (direction === 'pan-left')  { scale = 1.06; tx = -2.5 * p; }
  else if (direction === 'pan-right') { scale = 1.06; tx =  2.5 * p; }
  else if (direction === 'pan-up')    { scale = 1.06; ty = -2.5 * p; }
  else if (direction === 'pan-down')  { scale = 1.06; ty =  2.5 * p; }
  else if (direction === 'static')    { scale = 1.015; }

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#000' }}>
      <Video
        src={staticFile(src)}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${tx}%, ${ty}%)`,
          transformOrigin: 'center center',
        }}
      />
    </AbsoluteFill>
  );
};

// ── FADE-IN WRAPPER ───────────────────────────────────────────────────────────
export const FadeIn: React.FC<{
  from?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ from = 10, children, style }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, from], [0, 1], { extrapolateRight: 'clamp' });
  return <div style={{ opacity, ...style }}>{children}</div>;
};

// ── ANIMATED COUNT-UP ─────────────────────────────────────────────────────────
export const TickCounter: React.FC<{
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  startFrame?: number;
  durationFrames?: number;
  style?: React.CSSProperties;
  formatThousands?: boolean;
}> = ({
  from = 0,
  to,
  prefix = '',
  suffix = '',
  startFrame = 10,
  durationFrames = 30,
  style,
  formatThousands = false,
}) => {
  const frame = useCurrentFrame();
  const value = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [from, to],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const rounded = Math.round(value);
  const display = formatThousands ? rounded.toLocaleString('en-US') : String(rounded);
  return <span style={style}>{prefix}{display}{suffix}</span>;
};

// ── SOURCE BADGE (top-left citation) ─────────────────────────────────────────
export const SourceBadge: React.FC<{ text: string; start?: number }> = ({
  text,
  start = 8,
}) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <FadeIn from={start} style={{ position: 'absolute', top: 40, left: 60 }}>
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.65)',
          padding: '6px 16px',
          borderRadius: 3,
          fontFamily: FONT_BODY,
          fontSize: 14,
          color: '#BBBBBB',
          letterSpacing: 2,
          textTransform: 'uppercase',
        }}
      >
        {text}
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── GRADIENT SCRIM — real broadcast-graphic legibility trick ──────────────────
// Text sits directly on video. A soft gradient behind it keeps it readable
// without making it look like a UI dialog / floating card.
// This is how BBC / Netflix / Vox actually handle on-screen type legibility.
export const GradientScrim: React.FC<{
  position?: 'bottom' | 'top';
  heightPct?: number;
}> = ({ position = 'bottom', heightPct = 45 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        [position]: 0,
        height: `${heightPct}%`,
        background:
          position === 'bottom'
            ? 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.78) 100%)'
            : 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.78) 100%)',
      }}
    />
  </AbsoluteFill>
);

// ── KINETIC STAT — full-bleed, edge-anchored, replaces the floating box ───────
// Stats/numbers sit directly on footage (edge-anchored, not center-floating).
// This is what separates broadcast graphics from template-video "card" design.
export const KineticStat: React.FC<{
  value: React.ReactNode;
  label: string;
  subLabel?: string;
  align?: 'left' | 'right' | 'center';
  accent?: string;
}> = ({ value, label, subLabel, align = 'left', accent = '#FFFFFF' }) => {
  const alignItems =
    align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center';
  const textAlign = align as React.CSSProperties['textAlign'];
  const padding =
    align === 'left'
      ? { paddingLeft: 90 }
      : align === 'right'
      ? { paddingRight: 90 }
      : {};

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems,
        pointerEvents: 'none',
        paddingBottom: 130,
        ...padding,
      }}
    >
      <div style={{ textAlign }}>
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: 130,
            color: accent,
            lineHeight: 0.95,
            textShadow: '0 4px 24px rgba(0,0,0,0.8)',
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            color: '#EEEEEE',
            marginTop: 8,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          {label}
        </div>
        {subLabel && (
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 14,
              color: '#999999',
              marginTop: 6,
              letterSpacing: 1,
            }}
          >
            {subLabel}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ── FILM GRAIN ────────────────────────────────────────────────────────────────
// Fixed: was `frame % 8` which repeats the same 8-pattern loop every ~267ms,
// creating a visible stutter artifact. Raw frame number gives continuous,
// non-repeating turbulence — closer to how real film grain behaves.
export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.08 }}
    >
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <filter id="grain-filter-shared">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves={4}
            seed={frame}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-filter-shared)" />
      </svg>
    </AbsoluteFill>
  );
};

// ── VIGNETTE ──────────────────────────────────────────────────────────────────
export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background:
        'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)',
    }}
  />
);

// ── CAPTION ENGINE ────────────────────────────────────────────────────────────
export type CaptionLine = { text: string; start: number; end: number };

export const Captions: React.FC<{ lines: CaptionLine[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const active = lines.find((c) => frame >= c.start && frame < c.end);
  if (!active) return null;
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 80,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.65)',
          padding: '12px 34px',
          borderRadius: 4,
          maxWidth: '82%',
          textAlign: 'center',
          fontFamily: FONT_BODY,
          fontSize: 34,
          fontWeight: 700,
          color: '#FFFFFF',
          textShadow: '0 2px 8px rgba(0,0,0,0.9)',
          lineHeight: 1.3,
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
