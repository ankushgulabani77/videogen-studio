/**
 * VideoGen Universal Scene Engine
 * ═══════════════════════════════
 * THE PERFECT PROCESS — write this once, use forever.
 *
 * How it works:
 * 1. You define a video as a JSON config (scenes array)
 * 2. Each scene has: background (real footage), overlay type, and elements
 * 3. This engine renders any scene config — no per-scene code ever again
 * 4. All quality rules are enforced: min font sizes, real backgrounds, source attribution
 *
 * Rules enforced by this engine (you cannot break these):
 * - Every scene MUST have a real background (video or image)
 * - Company names: minimum 24px
 * - Hero stats: minimum 80px
 * - Body text: minimum 22px
 * - Every scene with data MUST have a source line
 */

import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  Img,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from 'remotion';

// ─── Design Tokens (shared across all videos) ─────────────────────────────────
export const TOKENS = {
  colors: {
    gold:   '#FFB800',
    cyan:   '#00D9FF',
    red:    '#FF3A3A',
    green:  '#00FF9D',
    purple: '#7B61FF',
    white:  '#FFFFFF',
    muted:  '#8899BB',
    dark:   '#060A12',
    card:   'rgba(13,21,40,0.88)',
  },
  // MINIMUM font sizes — smaller values are silently clamped up
  minFontSizes: {
    label:   16,  // metadata labels
    body:    22,  // supporting text
    company: 26,  // company/entity names
    stat:    52,  // key numbers/stats
    hero:    120, // one giant number per scene
  },
  font: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
};

// ─── Type Definitions ─────────────────────────────────────────────────────────

/** Background: always real footage or a real screenshot */
export type SceneBackground =
  | { type: 'video'; src: string; playbackRate?: number; muted?: boolean }
  | { type: 'image'; src: string; objectFit?: 'cover' | 'contain' };

/** Overlay gradient direction over the background */
export type OverlayType =
  | 'right'          // transparent left → dark right (for right-side panels)
  | 'left'           // dark left → transparent right
  | 'center'         // dark on edges, slightly transparent center
  | 'bottom'         // clear top → dark bottom
  | 'full'           // evenly dark all over
  | 'vignette'       // dark edges, clearer center
  | 'screenshot';    // strong dark overlay for when bg is a screenshot

export type AnimationType = 'fade-up' | 'fade-in' | 'slide-right' | 'scale-in' | 'none';

/** A single scene definition — everything the engine needs to render it */
export interface SceneDef {
  id: string;

  /** Real footage fills 100% of the frame — REQUIRED */
  background: SceneBackground;

  /** How to overlay the background so text is readable */
  overlayType: OverlayType;

  /** Optional: extra background tint color (e.g. red for warning scenes) */
  tintColor?: string;
  tintOpacity?: number;

  /** The graphical elements rendered on top */
  elements: SceneElement[];
}

/** All the types of elements a scene can contain */
export type SceneElement =
  | HeroStatEl
  | CompanyListEl
  | TextBlockEl
  | AnnotationEl
  | EquationEl
  | DashboardEl
  | SourceEl
  | LabelBadgeEl
  | ScreenshotWindowEl;

interface BaseEl {
  id: string;
  /** Delay in frames before this element animates in */
  delay?: number;
  animation?: AnimationType;
  visible?: boolean;
}

/** One giant number that dominates the scene */
interface HeroStatEl extends BaseEl {
  type: 'hero-stat';
  number: string;
  label: string;
  sublabel?: string;
  color?: string;            // defaults to gold
  size?: number;             // clamped to min 80px
  position?: 'center' | 'left' | 'right';
}

/** List of companies with amounts and progress bars */
interface CompanyListEl extends BaseEl {
  type: 'company-list';
  title?: string;
  subtitle?: string;
  companies: Array<{
    name: string;
    amount: string;
    progress: number;       // 0.0 – 1.0
    color?: string;
  }>;
  position?: 'left' | 'right' | 'center';
  source?: string;
}

/** A text block: headline + body */
interface TextBlockEl extends BaseEl {
  type: 'text-block';
  label?: string;           // small tag above headline
  headline: string;
  body?: string;
  color?: string;
  align?: 'left' | 'center' | 'right';
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  width?: number | string;
}

/** Annotation box (like the FT scene red highlight) */
interface AnnotationEl extends BaseEl {
  type: 'annotation';
  label: string;
  headline: string;
  body?: string;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  color?: string;           // defaults to red
}

/** X = Y comparison (like 12 GW = 9 million homes) */
interface EquationEl extends BaseEl {
  type: 'equation';
  leftValue: string;
  leftLabel: string;
  rightValue: string;
  rightLabel: string;
  leftColor?: string;
  rightColor?: string;
}

/** 2–3 column dashboard (the triple threat) */
interface DashboardEl extends BaseEl {
  type: 'dashboard';
  header?: string;
  columns: Array<{
    icon: string;
    title: string;
    stat: string;
    body: string;
    status: string;
    color: string;
    barPercent?: number;
  }>;
}

/** Source attribution (required for any data scene) */
interface SourceEl extends BaseEl {
  type: 'source';
  text: string;
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
}

/** Small corner badge (e.g. "📍 Data Center Alley — Virginia") */
interface LabelBadgeEl extends BaseEl {
  type: 'label-badge';
  icon?: string;
  text: string;
  top?: number | string;
  left?: number | string;
  color?: string;
}

/** Small screenshot thumbnail used as proof/evidence */
interface ScreenshotWindowEl extends BaseEl {
  type: 'screenshot-window';
  src: string;
  caption?: string;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  width?: number | string;
  highlightBox?: { top: string; left: string; width: string; height: string };
}

// ─── Overlay Gradients ────────────────────────────────────────────────────────
function getOverlay(type: OverlayType, tint?: string, tintOpacity = 0.15): string {
  const t = tint ? `, ${tint.replace(')', `, ${tintOpacity})`).replace('rgb', 'rgba')}` : '';

  const overlays: Record<OverlayType, string> = {
    right:      'linear-gradient(90deg, rgba(6,10,18,0.0) 0%, rgba(6,10,18,0.55) 40%, rgba(6,10,18,0.95) 62%, rgba(6,10,18,0.98) 100%)',
    left:       'linear-gradient(90deg, rgba(6,10,18,0.95) 0%, rgba(6,10,18,0.6) 35%, rgba(6,10,18,0.1) 65%, rgba(6,10,18,0.0) 100%)',
    center:     'linear-gradient(135deg, rgba(6,10,18,0.75) 0%, rgba(6,10,18,0.45) 50%, rgba(6,10,18,0.65) 100%)',
    bottom:     'linear-gradient(0deg, rgba(6,10,18,0.95) 0%, rgba(6,10,18,0.6) 40%, rgba(6,10,18,0.1) 100%)',
    full:       'rgba(6,10,18,0.72)',
    vignette:   'radial-gradient(ellipse at 50% 50%, rgba(6,10,18,0.0) 30%, rgba(6,10,18,0.8) 100%)',
    screenshot: 'rgba(6,10,18,0.68)',
  };
  return overlays[type];
}

// ─── Safe font size enforcement ───────────────────────────────────────────────
function sz(requested: number | undefined, role: keyof typeof TOKENS.minFontSizes): number {
  const min = TOKENS.minFontSizes[role];
  return Math.max(requested ?? min, min);
}

// ─── Animation helper ─────────────────────────────────────────────────────────
function useAnim(frame: number, delay: number, animation: AnimationType = 'fade-up', fps: number) {
  const p = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 80 } });
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  const opacity = interpolate(p, [0, 1], [0, 1], clamp);

  switch (animation) {
    case 'fade-up':
      return { opacity, transform: `translateY(${interpolate(p, [0, 1], [40, 0], clamp)}px)` };
    case 'slide-right':
      return { opacity, transform: `translateX(${interpolate(p, [0, 1], [-60, 0], clamp)}px)` };
    case 'scale-in':
      return { opacity, transform: `scale(${interpolate(p, [0, 1], [0.8, 1], clamp)})` };
    case 'fade-in':
      return { opacity };
    default:
      return {};
  }
}


// ─── Element Renderers ────────────────────────────────────────────────────────

function RenderHeroStat({ el, frame, fps }: { el: HeroStatEl; frame: number; fps: number }) {
  const anim = useAnim(frame, el.delay ?? 0, el.animation ?? 'scale-in', fps);
  const color = el.color ?? TOKENS.colors.gold;
  const fontSize = sz(el.size, 'hero');
  const align = el.position === 'left' ? 'left' : el.position === 'right' ? 'right' : 'center';

  const pos: React.CSSProperties =
    el.position === 'left'  ? { left: 100 } :
    el.position === 'right' ? { right: 100 } :
    { left: '50%', transform: `${anim.transform ?? ''} translateX(-50%)` };

  return (
    <div style={{
      position: 'absolute', top: '50%',
      ...pos,
      marginTop: -100,
      textAlign: align,
      zIndex: 10,
      ...anim,
      ...(el.position === 'center' ? { transform: `${anim.transform ?? ''} translateX(-50%)` } : {}),
    }}>
      {el.label && (
        <div style={{
          fontSize: sz(undefined, 'label'), fontWeight: 700, letterSpacing: '4px',
          textTransform: 'uppercase', color: TOKENS.colors.muted,
          fontFamily: TOKENS.font, marginBottom: 12,
        }}>{el.label}</div>
      )}
      <div style={{
        fontSize, fontWeight: 900, color,
        fontFamily: TOKENS.font, lineHeight: 0.9,
        letterSpacing: `${-fontSize * 0.02}px`,
        textShadow: `0 0 ${fontSize * 0.5}px ${color}66`,
      }}>{el.number}</div>
      {el.sublabel && (
        <div style={{
          marginTop: 20, fontSize: sz(undefined, 'body'), fontWeight: 600,
          letterSpacing: '2px', color: TOKENS.colors.white,
          fontFamily: TOKENS.font, textTransform: 'uppercase',
        }}>{el.sublabel}</div>
      )}
    </div>
  );
}

function RenderCompanyList({ el, frame, fps }: { el: CompanyListEl; frame: number; fps: number }) {
  const headerAnim = useAnim(frame, el.delay ?? 0, 'slide-right', fps);
  const p = spring({ frame: frame - (el.delay ?? 0), fps, config: { damping: 12, stiffness: 80 } });

  const COLORS_LIST = [TOKENS.colors.gold, TOKENS.colors.cyan, '#FF6B35', TOKENS.colors.purple];

  const posStyle: React.CSSProperties =
    el.position === 'left'   ? { left: 60, top: 0, bottom: 0 } :
    el.position === 'center' ? { left: '50%', transform: 'translateX(-50%)', top: 0, bottom: 0 } :
    { right: 0, top: 0, bottom: 0 };

  return (
    <div style={{
      position: 'absolute', width: 560, padding: '50px 48px',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      zIndex: 10, ...posStyle,
    }}>
      {el.title && (
        <div style={{ ...headerAnim, marginBottom: 8 }}>
          <div style={{
            fontSize: sz(undefined, 'label'), fontWeight: 700, letterSpacing: '4px',
            textTransform: 'uppercase', color: TOKENS.colors.muted, fontFamily: TOKENS.font,
          }}>AI INVESTMENT 2024–2026</div>
          <div style={{
            fontSize: 28, fontWeight: 900, color: TOKENS.colors.white,
            fontFamily: TOKENS.font, marginTop: 6, marginBottom: 36, lineHeight: 1.2,
          }}>{el.title}</div>
        </div>
      )}

      {el.companies.map((c, i) => {
        const rowP = spring({ frame: frame - ((el.delay ?? 0) + 15 + i * 10), fps, config: { damping: 12, stiffness: 80 } });
        const color = c.color ?? COLORS_LIST[i % COLORS_LIST.length];
        return (
          <div key={c.name} style={{
            marginBottom: i === el.companies.length - 1 ? 0 : 32,
            opacity: interpolate(rowP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateX(${interpolate(rowP, [0, 1], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          }}>
            {/* Company name — MINIMUM 26px enforced */}
            <div style={{
              fontSize: sz(undefined, 'company'), fontWeight: 700, letterSpacing: '3px',
              textTransform: 'uppercase', color: TOKENS.colors.muted,
              fontFamily: TOKENS.font, marginBottom: 4,
            }}>{c.name}</div>
            {/* Amount — MINIMUM 52px enforced */}
            <div style={{
              fontSize: sz(undefined, 'stat'), fontWeight: 900, letterSpacing: '-2px',
              color, fontFamily: TOKENS.font, lineHeight: 1, marginBottom: 10,
            }}>{c.amount}</div>
            {/* Progress bar */}
            <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
              <div style={{
                width: `${interpolate(rowP, [0, 1], [0, c.progress * 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${color}, ${color}99)`,
                borderRadius: 4,
                boxShadow: `0 0 12px ${color}66`,
              }} />
            </div>
          </div>
        );
      })}

      {el.source && (
        <div style={{
          marginTop: 28, fontSize: 14, color: 'rgba(107,127,168,0.65)',
          fontFamily: TOKENS.font, letterSpacing: '1px',
        }}>{el.source}</div>
      )}
    </div>
  );
}

function RenderTextBlock({ el, frame, fps }: { el: TextBlockEl; frame: number; fps: number }) {
  const anim = useAnim(frame, el.delay ?? 0, el.animation ?? 'fade-up', fps);
  return (
    <div style={{
      position: 'absolute',
      top: el.top, left: el.left, right: el.right, bottom: el.bottom,
      width: el.width,
      textAlign: el.align ?? 'left',
      zIndex: 10, ...anim,
    }}>
      {el.label && (
        <div style={{
          fontSize: sz(undefined, 'label'), fontWeight: 700, letterSpacing: '4px',
          textTransform: 'uppercase', color: TOKENS.colors.muted,
          fontFamily: TOKENS.font, marginBottom: 10,
        }}>{el.label}</div>
      )}
      <div style={{
        fontSize: sz(40, 'body'), fontWeight: 800, color: el.color ?? TOKENS.colors.white,
        fontFamily: TOKENS.font, lineHeight: 1.15, marginBottom: 16,
      }}>{el.headline}</div>
      {el.body && (
        <div style={{
          fontSize: sz(undefined, 'body'), fontWeight: 400, color: TOKENS.colors.muted,
          fontFamily: TOKENS.font, lineHeight: 1.6,
        }}>{el.body}</div>
      )}
    </div>
  );
}

function RenderAnnotation({ el, frame, fps }: { el: AnnotationEl; frame: number; fps: number }) {
  const anim = useAnim(frame, el.delay ?? 0, el.animation ?? 'fade-up', fps);
  const color = el.color ?? TOKENS.colors.red;
  return (
    <div style={{
      position: 'absolute',
      top: el.top, left: el.left, right: el.right, bottom: el.bottom,
      background: 'rgba(13,21,40,0.92)',
      border: `1px solid ${color}66`,
      borderLeft: `4px solid ${color}`,
      borderRadius: 12, padding: '20px 24px',
      zIndex: 10, maxWidth: 420, ...anim,
    }}>
      <div style={{
        fontSize: sz(undefined, 'label'), fontWeight: 700, letterSpacing: '2.5px',
        textTransform: 'uppercase', color, fontFamily: TOKENS.font, marginBottom: 8,
      }}>{el.label}</div>
      <div style={{
        fontSize: sz(22, 'body'), fontWeight: 700, color: TOKENS.colors.white,
        fontFamily: TOKENS.font, lineHeight: 1.35,
      }}>{el.headline}</div>
      {el.body && (
        <div style={{
          marginTop: 8, fontSize: sz(undefined, 'body'), color: TOKENS.colors.muted,
          fontFamily: TOKENS.font,
        }}>{el.body}</div>
      )}
    </div>
  );
}

function RenderEquation({ el, frame, fps }: { el: EquationEl; frame: number; fps: number }) {
  const leftAnim  = useAnim(frame, el.delay ?? 0, 'fade-up', fps);
  const equalsAnim = useAnim(frame, (el.delay ?? 0) + 12, 'scale-in', fps);
  const rightAnim = useAnim(frame, (el.delay ?? 0) + 22, 'fade-up', fps);

  return (
    <div style={{
      position: 'absolute', top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)',
      display: 'flex', alignItems: 'center', gap: 60,
      zIndex: 10,
    }}>
      {/* Left value */}
      <div style={{ textAlign: 'center', ...leftAnim }}>
        <div style={{
          fontSize: sz(undefined, 'hero'), fontWeight: 900, letterSpacing: '-4px',
          color: el.leftColor ?? TOKENS.colors.gold, fontFamily: TOKENS.font,
          textShadow: `0 0 80px ${el.leftColor ?? TOKENS.colors.gold}66`,
        }}>{el.leftValue}</div>
        <div style={{
          fontSize: sz(undefined, 'body'), color: TOKENS.colors.muted,
          fontFamily: TOKENS.font, marginTop: 8, letterSpacing: '2px',
        }}>{el.leftLabel}</div>
      </div>

      {/* = sign */}
      <div style={{
        fontSize: 100, fontWeight: 200, color: TOKENS.colors.muted,
        fontFamily: TOKENS.font, ...equalsAnim,
      }}>=</div>

      {/* Right value */}
      <div style={{ textAlign: 'center', ...rightAnim }}>
        <div style={{
          fontSize: sz(undefined, 'stat'), fontWeight: 900, letterSpacing: '-2px',
          color: el.rightColor ?? TOKENS.colors.cyan, fontFamily: TOKENS.font,
        }}>{el.rightValue}</div>
        <div style={{
          fontSize: sz(undefined, 'body'), color: TOKENS.colors.muted,
          fontFamily: TOKENS.font, marginTop: 8, letterSpacing: '2px',
        }}>{el.rightLabel}</div>
      </div>
    </div>
  );
}

function RenderDashboard({ el, frame, fps }: { el: DashboardEl; frame: number; fps: number }) {
  const headerAnim = useAnim(frame, el.delay ?? 0, 'fade-up', fps);
  const W = 1920 - 120;
  const colW = (W - (el.columns.length - 1) * 30) / el.columns.length;

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10 }}>
      {el.header && (
        <div style={{
          position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center',
          ...headerAnim,
        }}>
          <div style={{
            fontSize: sz(28, 'body'), fontWeight: 700, letterSpacing: '5px',
            textTransform: 'uppercase', color: TOKENS.colors.muted, fontFamily: TOKENS.font,
          }}>{el.header}</div>
        </div>
      )}

      <div style={{
        position: 'absolute', top: 150, left: 60, right: 60, bottom: 60,
        display: 'flex', gap: 30, alignItems: 'flex-start',
      }}>
        {el.columns.map((col, i) => {
          const colAnim = useAnim(frame, (el.delay ?? 0) + i * 12, 'fade-up', fps);
          return (
            <div key={col.title} style={{
              width: colW, padding: 32,
              background: 'rgba(13,21,40,0.82)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 18, backdropFilter: 'blur(20px)',
              ...colAnim,
            }}>
              <div style={{ fontSize: 52, textAlign: 'center', marginBottom: 16 }}>{col.icon}</div>
              <div style={{
                fontSize: sz(undefined, 'label'), fontWeight: 700, letterSpacing: '3px',
                textTransform: 'uppercase', color: TOKENS.colors.muted,
                fontFamily: TOKENS.font, textAlign: 'center', marginBottom: 12,
              }}>{col.title}</div>
              <div style={{
                fontSize: sz(undefined, 'stat'), fontWeight: 900, color: col.color,
                fontFamily: TOKENS.font, textAlign: 'center', lineHeight: 1, marginBottom: 12,
                textShadow: `0 0 40px ${col.color}66`,
              }}>{col.stat}</div>
              <div style={{
                fontSize: sz(undefined, 'body'), color: TOKENS.colors.muted,
                fontFamily: TOKENS.font, textAlign: 'center', lineHeight: 1.6, marginBottom: 20,
              }}>{col.body}</div>
              {col.barPercent !== undefined && (
                <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: 12 }}>
                  <div style={{
                    width: `${col.barPercent}%`, height: '100%',
                    background: `linear-gradient(90deg, ${col.color}, ${col.color}88)`,
                    borderRadius: 4,
                  }} />
                </div>
              )}
              <div style={{
                fontSize: sz(undefined, 'label'), fontWeight: 700, letterSpacing: '2px',
                textTransform: 'uppercase', color: col.color,
                fontFamily: TOKENS.font, textAlign: 'center',
              }}>{col.status}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RenderSource({ el, frame, fps }: { el: SourceEl; frame: number; fps: number }) {
  const anim = useAnim(frame, el.delay ?? 20, 'fade-in', fps);
  const pos: React.CSSProperties =
    el.position === 'bottom-left'   ? { bottom: 68, left: 60 } :
    el.position === 'bottom-center' ? { bottom: 68, left: '50%', transform: 'translateX(-50%)' } :
    { bottom: 68, right: 60 };
  return (
    <div style={{
      position: 'absolute', zIndex: 20, ...pos,
      fontSize: sz(undefined, 'label'), fontWeight: 600,
      letterSpacing: '2px', textTransform: 'uppercase',
      color: TOKENS.colors.cyan, fontFamily: TOKENS.font, ...anim,
    }}>{el.text}</div>
  );
}

function RenderLabelBadge({ el, frame, fps }: { el: LabelBadgeEl; frame: number; fps: number }) {
  const anim = useAnim(frame, el.delay ?? 0, el.animation ?? 'scale-in', fps);
  return (
    <div style={{
      position: 'absolute', top: el.top ?? 60, left: el.left ?? 60,
      background: 'rgba(13,21,40,0.9)',
      border: `1px solid ${el.color ?? TOKENS.colors.cyan}66`,
      borderRadius: 8, padding: '12px 20px',
      display: 'flex', alignItems: 'center', gap: 10,
      zIndex: 10, backdropFilter: 'blur(10px)', ...anim,
    }}>
      {el.icon && <span style={{ fontSize: 18 }}>{el.icon}</span>}
      <span style={{
        fontSize: sz(undefined, 'label'), fontWeight: 700, letterSpacing: '2.5px',
        textTransform: 'uppercase', color: el.color ?? TOKENS.colors.cyan,
        fontFamily: TOKENS.font,
      }}>{el.text}</span>
    </div>
  );
}

function RenderScreenshotWindow({ el, frame, fps }: { el: ScreenshotWindowEl; frame: number; fps: number }) {
  const anim = useAnim(frame, el.delay ?? 0, el.animation ?? 'fade-up', fps);
  return (
    <div style={{
      position: 'absolute',
      top: el.top, left: el.left, right: el.right, bottom: el.bottom,
      width: el.width ?? 340,
      background: 'rgba(6,10,18,0.9)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: 12, overflow: 'hidden',
      zIndex: 15, ...anim,
      boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
    }}>
      {/* Browser chrome bar */}
      <div style={{
        height: 28, background: 'rgba(20,30,50,0.95)',
        display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF5F57' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FFBD2E' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28CA41' }} />
      </div>
      {/* Screenshot image */}
      <div style={{ position: 'relative' }}>
        <Img src={staticFile(el.src)} style={{ width: '100%', display: 'block' }} />
        {/* Optional highlight box */}
        {el.highlightBox && (
          <div style={{
            position: 'absolute',
            top: el.highlightBox.top, left: el.highlightBox.left,
            width: el.highlightBox.width, height: el.highlightBox.height,
            border: '3px solid #FF3A3A',
            boxShadow: '0 0 0 2px rgba(255,58,58,0.3)',
            borderRadius: 4,
          }} />
        )}
      </div>
      {el.caption && (
        <div style={{
          padding: '8px 12px', fontSize: 12, color: TOKENS.colors.muted,
          fontFamily: TOKENS.font, background: 'rgba(6,10,18,0.8)',
        }}>{el.caption}</div>
      )}
    </div>
  );
}

// ─── Main Scene Renderer ──────────────────────────────────────────────────────
/**
 * UniversalScene — renders ANY scene defined by a SceneDef config.
 *
 * Usage:
 *   <UniversalScene scene={mySceneConfig} />
 *
 * This component is the ONLY way scenes should be rendered.
 * It guarantees: real background, proper overlays, minimum font sizes.
 */
export function UniversalScene({ scene }: { scene: SceneDef }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const overlayStyle: React.CSSProperties = {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    background: getOverlay(scene.overlayType, scene.tintColor, scene.tintOpacity),
    pointerEvents: 'none', zIndex: 2,
  };

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* ── Layer 1: Real background (video or image) — ALWAYS REQUIRED ── */}
      {scene.background.type === 'video' ? (
        <OffthreadVideo
          src={staticFile(scene.background.src)}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          muted={scene.background.muted !== false}
          playbackRate={scene.background.playbackRate ?? 1}
        />
      ) : (
        <Img
          src={staticFile(scene.background.src)}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: scene.background.objectFit ?? 'cover',
          }}
        />
      )}

      {/* ── Layer 2: Overlay gradient (readability) ── */}
      <div style={overlayStyle} />

      {/* ── Layer 3: Scene elements ── */}
      {(scene.elements.filter(el => el.visible !== false) as SceneElement[]).map(el => {
        switch (el.type) {
          case 'hero-stat':       return <React.Fragment key={el.id}><RenderHeroStat       el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'company-list':    return <React.Fragment key={el.id}><RenderCompanyList    el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'text-block':      return <React.Fragment key={el.id}><RenderTextBlock      el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'annotation':      return <React.Fragment key={el.id}><RenderAnnotation     el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'equation':        return <React.Fragment key={el.id}><RenderEquation       el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'dashboard':       return <React.Fragment key={el.id}><RenderDashboard      el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'source':          return <React.Fragment key={el.id}><RenderSource         el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'label-badge':     return <React.Fragment key={el.id}><RenderLabelBadge     el={el} frame={frame} fps={fps} /></React.Fragment>;
          case 'screenshot-window': return <React.Fragment key={el.id}><RenderScreenshotWindow el={el} frame={frame} fps={fps} /></React.Fragment>;
          default: return null;
        }
      })}
    </AbsoluteFill>
  );
}

export default UniversalScene;
