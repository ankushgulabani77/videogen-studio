import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg:       '#050A14',
  accent:   '#00F5FF',   // electric cyan
  gold:     '#FFD700',
  red:      '#FF3B3B',
  green:    '#00FF88',
  white:    '#FFFFFF',
  dim:      'rgba(255,255,255,0.55)',
  card:     'rgba(0,245,255,0.07)',
  cardBorder:'rgba(0,245,255,0.22)',
};

// fps = 30, total = 450 frames = 15 seconds
// Beat map:
//  Scene 0: HOOK        0–90   (3s)  — Shocking stat counter
//  Scene 1: DATA        90–210 (4s)  — 3 animated data bars
//  Scene 2: REVEAL      210–330(4s)  — Timeline / before-after
//  Scene 3: CTA         330–450(4s)  — Call to action

// ─── UTILITIES ────────────────────────────────────────────────────────────────

/** Fade opacity in/out */
const useFade = (inAt: number, outAt: number, dur: number = 15) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [inAt, inAt + dur, outAt - dur, outAt], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

/** Spring-in from 0→1 */
const useSpringIn = (delay: number = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(frame - delay, 0), fps, config: { damping: 14, stiffness: 180 } });
};

// ─── SHARED BACKGROUND ────────────────────────────────────────────────────────
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame * 0.04), [-1, 1], [0.85, 1.0]);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {/* Animated gradient orb */}
      <div style={{
        position: 'absolute',
        top: -200, left: -200,
        width: 800, height: 800,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(0,245,255,${0.06 * pulse}) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: -100, right: -100,
        width: 600, height: 600,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255,215,0,${0.05 * pulse}) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      {/* Scanline overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 4px)',
        pointerEvents: 'none',
      }} />
      {/* Top + bottom gradient fade */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 12%, transparent 88%, rgba(0,0,0,0.6) 100%)',
        pointerEvents: 'none',
      }} />
    </AbsoluteFill>
  );
};

// ─── ANIMATED COUNTER ─────────────────────────────────────────────────────────
const AnimatedCounter: React.FC<{ target: number; prefix?: string; suffix?: string; delay?: number }> = ({
  target, prefix = '', suffix = '', delay = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(Math.max(frame - delay, 0), [0, 60], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const value = Math.round(progress * target);
  return (
    <span>{prefix}{value.toLocaleString()}{suffix}</span>
  );
};

// ─── SCENE 0: HOOK (0–90f) ────────────────────────────────────────────────────
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = useFade(0, 90, 12);
  const titleSpring = useSpringIn(0);
  const numSpring = useSpringIn(10);
  const subSpring = useSpringIn(25);

  // Flicker effect for the number
  const flicker = frame < 20 ? (Math.random() > 0.3 ? 1 : 0.4) : 1;

  return (
    <AbsoluteFill style={{ opacity, justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>

      {/* Top label */}
      <div style={{
        opacity: interpolate(titleSpring, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(titleSpring, [0, 1], [30, 0])}px)`,
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 28,
        letterSpacing: 8,
        color: C.accent,
        marginBottom: 24,
        textTransform: 'uppercase',
      }}>
        🤖 AI IS REPLACING JOBS
      </div>

      {/* Giant number */}
      <div style={{
        opacity: interpolate(numSpring, [0, 1], [0, 1]) * flicker,
        transform: `scale(${interpolate(numSpring, [0, 1], [0.5, 1])})`,
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 160,
        color: C.gold,
        lineHeight: 1,
        textShadow: `0 0 60px ${C.gold}88, 0 0 120px ${C.gold}44`,
      }}>
        <AnimatedCounter target={1200000} prefix="" suffix="" delay={8} />
      </div>

      {/* Label under number */}
      <div style={{
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 38,
        color: C.white,
        letterSpacing: 3,
        marginTop: 8,
        opacity: interpolate(numSpring, [0, 1], [0, 1]),
      }}>
        JOBS GONE IN 2026
      </div>

      {/* Sub-caption */}
      <div style={{
        opacity: interpolate(subSpring, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(subSpring, [0, 1], [20, 0])}px)`,
        marginTop: 36,
        fontFamily: 'Arial, sans-serif',
        fontSize: 24,
        color: C.dim,
        textAlign: 'center',
        maxWidth: 900,
        letterSpacing: 1,
      }}>
        McKinsey Global Institute • 2026 Automation Report
      </div>

      {/* Pulsing red dot — live data indicator */}
      <div style={{
        position: 'absolute',
        top: 60, right: 60,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          background: C.red,
          boxShadow: `0 0 ${12 + Math.sin(frame * 0.3) * 6}px ${C.red}`,
          opacity: 0.7 + Math.sin(frame * 0.3) * 0.3,
        }} />
        <span style={{ fontFamily: 'Arial', fontSize: 20, color: C.dim, letterSpacing: 2 }}>LIVE DATA</span>
      </div>

    </AbsoluteFill>
  );
};

// ─── SCENE 1: DATA BARS (90–210f) ─────────────────────────────────────────────
const DATA = [
  { label: 'Manufacturing',  pct: 78, color: C.red,   icon: '🏭' },
  { label: 'Data Entry',     pct: 92, color: C.gold,  icon: '📊' },
  { label: 'Customer Service', pct: 61, color: C.accent, icon: '🎧' },
];

const DataBar: React.FC<{ item: typeof DATA[0]; index: number }> = ({ item, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = index * 12;

  const barSpring = spring({
    frame: Math.max(frame - delay, 0),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const rowOpacity = interpolate(Math.max(frame - delay, 0), [0, 15], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const rowY = interpolate(Math.max(frame - delay, 0), [0, 15], [30, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const barWidth = interpolate(barSpring, [0, 1], [0, item.pct]);

  return (
    <div style={{
      opacity: rowOpacity,
      transform: `translateY(${rowY}px)`,
      marginBottom: 42,
      width: '100%',
    }}>
      {/* Row header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
        <span style={{ fontFamily: '"Anton", Impact, sans-serif', fontSize: 32, color: C.white }}>
          {item.icon}  {item.label}
        </span>
        <span style={{
          fontFamily: '"Anton", Impact, sans-serif',
          fontSize: 40,
          color: item.color,
          textShadow: `0 0 20px ${item.color}88`,
        }}>
          {Math.round(barWidth)}%
        </span>
      </div>
      {/* Bar track */}
      <div style={{
        width: '100%', height: 18, borderRadius: 9,
        background: 'rgba(255,255,255,0.08)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          width: `${barWidth}%`,
          height: '100%',
          borderRadius: 9,
          background: `linear-gradient(90deg, ${item.color}88, ${item.color})`,
          boxShadow: `0 0 20px ${item.color}66`,
          transition: 'none',
        }} />
      </div>
      <div style={{ fontSize: 20, color: C.dim, marginTop: 6, fontFamily: 'Arial, sans-serif' }}>
        at risk of full automation
      </div>
    </div>
  );
};

const SceneData: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = useFade(0, 120, 12);

  const titleSpring = spring({ frame, fps: 30, config: { damping: 16, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ opacity, justifyContent: 'center', alignItems: 'center', padding: '0 80px' }}>
      {/* Section title */}
      <div style={{
        position: 'absolute',
        top: 70,
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 30,
        color: C.accent,
        letterSpacing: 6,
        textTransform: 'uppercase',
        opacity: interpolate(titleSpring, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(titleSpring, [0, 1], [-20, 0])}px)`,
      }}>
        ⚡ WHICH JOBS ARE NEXT?
      </div>

      {/* Data bars */}
      <div style={{ width: '100%', marginTop: 60 }}>
        {DATA.map((d, i) => (
          <DataBar key={d.label} item={d} index={i} />
        ))}
      </div>

      {/* Source */}
      <div style={{
        position: 'absolute', bottom: 50,
        fontFamily: 'Arial', fontSize: 18, color: C.dim, letterSpacing: 1,
      }}>
        Source: World Economic Forum Future of Jobs 2026
      </div>
    </AbsoluteFill>
  );
};

// ─── SCENE 2: BEFORE/AFTER REVEAL (210–330f) ──────────────────────────────────
const TIMELINE = [
  { year: '2020', jobs: '3.2B',  color: C.accent, note: 'Safe' },
  { year: '2023', jobs: '2.8B',  color: C.gold,   note: 'Warning' },
  { year: '2026', jobs: '1.9B',  color: C.red,     note: 'Crisis' },
];

const SceneReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = useFade(0, 120, 12);

  return (
    <AbsoluteFill style={{ opacity, justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '0 70px' }}>

      {/* Title */}
      <div style={{
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 46,
        color: C.white,
        textAlign: 'center',
        marginBottom: 60,
        lineHeight: 1.1,
      }}>
        THE TIMELINE <span style={{ color: C.red }}>NOBODY</span> TALKS ABOUT
      </div>

      {/* Timeline cards */}
      <div style={{ display: 'flex', gap: 32, width: '100%', justifyContent: 'center' }}>
        {TIMELINE.map((item, i) => {
          const cardSpring = spring({
            frame: Math.max(frame - i * 15, 0),
            fps: 30,
            config: { damping: 16, stiffness: 160 },
          });
          return (
            <div key={item.year} style={{
              flex: 1,
              background: C.card,
              border: `2px solid ${item.color}44`,
              borderRadius: 20,
              padding: '32px 20px',
              textAlign: 'center',
              opacity: interpolate(cardSpring, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(cardSpring, [0, 1], [60, 0])}px) scale(${interpolate(cardSpring, [0, 1], [0.85, 1])})`,
              boxShadow: `0 0 30px ${item.color}22`,
            }}>
              <div style={{ fontFamily: '"Anton", Impact, sans-serif', fontSize: 28, color: C.dim, marginBottom: 8 }}>
                {item.year}
              </div>
              <div style={{
                fontFamily: '"Anton", Impact, sans-serif',
                fontSize: 54,
                color: item.color,
                lineHeight: 1,
                textShadow: `0 0 30px ${item.color}66`,
              }}>
                {item.jobs}
              </div>
              <div style={{ fontFamily: 'Arial', fontSize: 18, color: C.dim, marginTop: 10 }}>
                global workers
              </div>
              <div style={{
                marginTop: 16,
                padding: '6px 16px',
                borderRadius: 20,
                background: `${item.color}22`,
                border: `1px solid ${item.color}66`,
                display: 'inline-block',
                fontFamily: '"Anton", Impact, sans-serif',
                fontSize: 18,
                color: item.color,
                letterSpacing: 2,
              }}>
                {item.note}
              </div>
            </div>
          );
        })}
      </div>

      {/* Arrow down indicator */}
      <div style={{
        marginTop: 40,
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 22,
        color: C.accent,
        letterSpacing: 3,
        opacity: 0.5 + Math.sin(frame * 0.25) * 0.5,
      }}>
        ▼ 40% WORKFORCE AT RISK ▼
      </div>
    </AbsoluteFill>
  );
};

// ─── SCENE 3: CTA (330–450f) ──────────────────────────────────────────────────
const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useFade(0, 120, 15);

  const titleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const subSpring   = spring({ frame: Math.max(frame - 18, 0), fps, config: { damping: 14, stiffness: 160 } });
  const btnSpring   = spring({ frame: Math.max(frame - 35, 0), fps, config: { damping: 12, stiffness: 140 } });

  // Pulsing glow on the CTA button
  const btnGlow = 20 + Math.sin(frame * 0.2) * 12;

  return (
    <AbsoluteFill style={{ opacity, justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '0 80px' }}>

      {/* Question */}
      <div style={{
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 52,
        color: C.white,
        textAlign: 'center',
        lineHeight: 1.1,
        marginBottom: 24,
        opacity: interpolate(titleSpring, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(titleSpring, [0, 1], [40, 0])}px)`,
        maxWidth: 1000,
      }}>
        IS YOUR JOB <span style={{ color: C.red }}>SAFE</span>?
      </div>

      {/* Sub */}
      <div style={{
        fontFamily: 'Arial, sans-serif',
        fontSize: 28,
        color: C.dim,
        textAlign: 'center',
        marginBottom: 52,
        opacity: interpolate(subSpring, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(subSpring, [0, 1], [30, 0])}px)`,
        maxWidth: 860,
        lineHeight: 1.5,
      }}>
        We break down EVERY industry — and what to do about it.
      </div>

      {/* CTA Button */}
      <div style={{
        opacity: interpolate(btnSpring, [0, 1], [0, 1]),
        transform: `scale(${interpolate(btnSpring, [0, 1], [0.7, 1])})`,
        background: `linear-gradient(135deg, ${C.accent}, #0088FF)`,
        borderRadius: 50,
        padding: '22px 60px',
        fontFamily: '"Anton", Impact, sans-serif',
        fontSize: 34,
        color: '#000',
        letterSpacing: 3,
        boxShadow: `0 0 ${btnGlow}px ${C.accent}88, 0 0 ${btnGlow * 2}px ${C.accent}44`,
        cursor: 'pointer',
        textTransform: 'uppercase',
      }}>
        🔔 SUBSCRIBE FOR THE FULL LIST
      </div>

      {/* Stats row */}
      <div style={{
        position: 'absolute',
        bottom: 60,
        display: 'flex',
        gap: 50,
        opacity: interpolate(btnSpring, [0, 1], [0, 1]),
      }}>
        {[
          { val: '12M+', label: 'Jobs Analyzed' },
          { val: '54',   label: 'Industries' },
          { val: '2026', label: 'Updated Data' },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: '"Anton", Impact, sans-serif',
              fontSize: 36,
              color: C.gold,
              textShadow: `0 0 20px ${C.gold}66`,
            }}>
              {stat.val}
            </div>
            <div style={{ fontFamily: 'Arial', fontSize: 18, color: C.dim, marginTop: 4 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

    </AbsoluteFill>
  );
};

// ─── SCENE TRANSITION WIPE ────────────────────────────────────────────────────
const Wipe: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - at, 0), fps, config: { damping: 40, stiffness: 400 } });
  const x = interpolate(spr, [0, 1], [-1920, 1920]);
  if (Math.abs(x) > 1940) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 99,
      background: `linear-gradient(90deg, transparent, ${C.accent}33 50%, transparent)`,
      transform: `translateX(${x}px)`,
    }} />
  );
};

// ─── BRAND BAR (persistent) ───────────────────────────────────────────────────
const BrandBar: React.FC = () => (
  <div style={{
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 56,
    background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, transparent)',
    display: 'flex',
    alignItems: 'center',
    paddingLeft: 40,
    paddingRight: 40,
    justifyContent: 'space-between',
    zIndex: 100,
    pointerEvents: 'none',
  }}>
    <div style={{
      fontFamily: '"Anton", Impact, sans-serif',
      fontSize: 22,
      color: C.accent,
      letterSpacing: 4,
      textTransform: 'uppercase',
    }}>
      AI WATCH
    </div>
    <div style={{ fontFamily: 'Arial', fontSize: 17, color: C.dim, letterSpacing: 2 }}>
      Data-Driven • Updated 2026
    </div>
  </div>
);

// ─── ROOT COMPOSITION: AIJobsShort15s ─────────────────────────────────────────
// 450 frames @ 30fps = 15 seconds | 1920×1080 widescreen
export const AIJobsShort15s: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      {/* Layer 0: Background */}
      <Background />

      {/* Layer 1: Scenes */}
      <Sequence from={0}   durationInFrames={95}  layout="none"><SceneHook   /></Sequence>
      <Sequence from={90}  durationInFrames={125} layout="none"><SceneData   /></Sequence>
      <Sequence from={210} durationInFrames={125} layout="none"><SceneReveal /></Sequence>
      <Sequence from={330} durationInFrames={120} layout="none"><SceneCTA    /></Sequence>

      {/* Layer 2: Transition wipes */}
      <Wipe at={88} />
      <Wipe at={208} />
      <Wipe at={328} />

      {/* Layer 3: Persistent brand bar */}
      <BrandBar />
    </AbsoluteFill>
  );
};
