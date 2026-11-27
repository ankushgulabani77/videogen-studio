import {
  AbsoluteFill,
  Sequence,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  OffthreadVideo,
  Easing,
  staticFile,
} from 'remotion';
import React, { useMemo } from 'react';
import CFG from './chunk01-config.json';

const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 30;
const DURATION_IN_FRAMES = 1350; // 45 seconds (6 scenes)

const COLORS = {
  bg_deep:       CFG.colors.bg,
  bg_card:       '#0D1528',
  accent_gold:   CFG.colors.gold,
  accent_cyan:   CFG.colors.cyan,
  accent_red:    CFG.colors.red,
  accent_green:  CFG.colors.green,
  text_primary:  '#FFFFFF',
  text_secondary:'#8899BB',
  grid_line:     'rgba(255,255,255,0.06)',
  glow_gold:     `rgba(255,184,0,0.3)`,
};

// ── FIX: Never use ...AbsoluteFill spread in style objects ──
const ABSOLUTE_FILL: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
};

const GRADIENT_OVERLAY_VIDEO: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'linear-gradient(135deg, rgba(6,10,18,0.7) 0%, rgba(6,10,18,0.3) 50%, rgba(6,10,18,0.6) 100%)',
  pointerEvents: 'none',
};

const FONT = '"Inter", -apple-system, BlinkMacSystemFont, sans-serif';

const TICKER_TEXT = CFG.ticker;

// ─────────────────────────────────────────────────────────────
// ANIMATED BACKGROUND — fills every pure Remotion scene
// ─────────────────────────────────────────────────────────────
function AnimatedBackground({ frame }: { frame: number }) {
  const glow1X = interpolate(frame, [0, DURATION_IN_FRAMES], [200, 1700], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glow1Y = interpolate(frame, [0, DURATION_IN_FRAMES], [150, 900], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glow2X = interpolate(frame, [0, DURATION_IN_FRAMES], [1600, 300], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glow2Y = interpolate(frame, [0, DURATION_IN_FRAMES], [900, 200], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glow1Op = interpolate(frame, [0, 60, DURATION_IN_FRAMES - 60, DURATION_IN_FRAMES], [0.08, 0.13, 0.13, 0.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glow2Op = interpolate(frame, [0, 60, DURATION_IN_FRAMES - 60, DURATION_IN_FRAMES], [0.06, 0.11, 0.11, 0.06], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ ...ABSOLUTE_FILL, background: COLORS.bg_deep, overflow: 'hidden' }}>
      {/* Dot + line grid */}
      <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="dots" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="1" fill={COLORS.grid_line} opacity="0.5" />
          </pattern>
          <pattern id="lines" width="300" height="300" patternUnits="userSpaceOnUse">
            <line x1="0" y1="150" x2="300" y2="150" stroke={COLORS.grid_line} strokeWidth="0.5" />
            <line x1="150" y1="0" x2="150" y2="300" stroke={COLORS.grid_line} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
        <rect width="100%" height="100%" fill="url(#lines)" />
      </svg>
      {/* Animated glows */}
      <div style={{ ...ABSOLUTE_FILL, background: `radial-gradient(ellipse 600px 400px at ${glow1X}px ${glow1Y}px, rgba(255,184,0,${glow1Op}) 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ ...ABSOLUTE_FILL, background: `radial-gradient(ellipse 500px 350px at ${glow2X}px ${glow2Y}px, rgba(0,217,255,${glow2Op}) 0%, transparent 70%)`, pointerEvents: 'none' }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// FILM GRAIN — subtle organic texture over everything
// ─────────────────────────────────────────────────────────────
function FilmGrain() {
  return (
    <svg style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', opacity: 0.035, zIndex: 999 }}>
      <defs>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// TICKER BAR — persistent gold news ticker at bottom
// ─────────────────────────────────────────────────────────────
function TickerBar({ frame }: { frame: number }) {
  // Loop the ticker endlessly
  const charsPerSecond = 18;
  const totalChars = TICKER_TEXT.length;
  const totalFrames = totalChars * (FPS / charsPerSecond);
  const loopFrame = frame % totalFrames;
  const x = interpolate(loopFrame, [0, totalFrames], [0, -totalChars * 13.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, width: WIDTH, height: 48, background: 'rgba(255,184,0,0.97)', overflow: 'hidden', zIndex: 1000 }}>
      {/* Double text for seamless loop */}
      <div style={{ position: 'absolute', top: 0, left: x, height: '100%', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: 16, fontWeight: 700, fontFamily: FONT, color: '#060A12', letterSpacing: '1.5px' }}>
          {TICKER_TEXT}{TICKER_TEXT}
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCENE 1 — The Money Hook (frames 0–120, 4s)
// ─────────────────────────────────────────────────────────────
function Scene1_MoneyHook({ frame }: { frame: number }) {
  const cornerIn = spring({ frame: frame - 10, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const counterP = interpolate(frame, [20, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const counterVal = Math.round(counterP * CFG.scene1.counterMax);
  const subtitleOp = interpolate(frame, [50, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const lineScale  = interpolate(frame, [60, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ ...ABSOLUTE_FILL, overflow: 'hidden' }}>
      <OffthreadVideo src={staticFile('assets/broll/broll_money.mp4')} style={{ ...ABSOLUTE_FILL, objectFit: 'cover' }} muted playbackRate={1} />
      <div style={GRADIENT_OVERLAY_VIDEO} />

      {CFG.visibility.s1.cornerLabel && (
      <div style={{ position: 'absolute', top: 60, left: 60, zIndex: 10,
        transform: `translateX(${interpolate(cornerIn, [0, 1], [-220, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        opacity: interpolate(cornerIn, [0, 0.3, 1], [0, 0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', color: COLORS.accent_cyan, fontFamily: FONT }}>
          {CFG.scene1.cornerLabel}
        </div>
      </div>
      )}

      {CFG.visibility.s1.counter && (
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', zIndex: 10 }}>
        <div style={{ fontSize: CFG.fontSizes.s1_counter, fontWeight: 900, letterSpacing: '-4px',
          color: COLORS.accent_gold, fontFamily: FONT, textShadow: '0 0 60px rgba(255,184,0,0.8)',
          opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}>
          ${counterVal} {CFG.scene1.counterUnit}
        </div>
        {CFG.visibility.s1.subtitle && (
        <div style={{ marginTop: 20, fontSize: CFG.fontSizes.s1_subtitle, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT, opacity: subtitleOp }}>
          {CFG.scene1.subtitle}
        </div>
        )}
      </div>
      )}

      {CFG.visibility.s1.goldLine && (
      <div style={{ position: 'absolute', bottom: 100, left: '10%', width: '80%', height: 2,
        background: COLORS.accent_gold, zIndex: 10,
        transform: `scaleX(${lineScale})`, transformOrigin: 'left center',
      }} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCENE 2 — The Threat / FT Screenshot (frames 120–300, 6s)
// ─────────────────────────────────────────────────────────────
function Scene2_TheThreat({ frame }: { frame: number }) {
  const kenScale   = interpolate(frame, [120, 300], [1.0, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const kenY       = interpolate(frame, [120, 300], [0, -20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const highlightP = spring({ frame: frame - 140, fps: FPS, config: { damping: 15, stiffness: 100 } });
  const underlineP = spring({ frame: frame - 180, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const annotateP  = spring({ frame: frame - 200, fps: FPS, config: { damping: 12, stiffness: 80 } });

  // SVG rect perimeter for draw-on animation
  const perimeter = 2 * (580 + 110);
  const dashOffset = interpolate(highlightP, [0, 1], [perimeter, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ ...ABSOLUTE_FILL, overflow: 'hidden', background: COLORS.bg_deep }}>
      {/* ── SCREENSHOT: FT article with Ken Burns zoom ── */}
      <div style={{ ...ABSOLUTE_FILL, transform: `scale(${kenScale}) translateY(${kenY}px)`, transformOrigin: 'center center' }}>
        <img
          src={staticFile('assets/screenshots/screenshot_ft_article.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{ ...ABSOLUTE_FILL, background: 'rgba(6,10,18,0.4)', pointerEvents: 'none' }} />

      {/* Animated highlight box draws around headline */}
      <svg style={{ position: 'absolute', top: 160, left: 640, width: 580, height: 110, zIndex: 10, pointerEvents: 'none' }}>
        <rect
          x="2" y="2" width="576" height="106"
          fill="none" stroke={COLORS.accent_red} strokeWidth="3"
          strokeDasharray={perimeter} strokeDashoffset={dashOffset}
          rx="6" style={{ filter: 'drop-shadow(0 0 20px rgba(255,58,58,0.6))' }}
        />
      </svg>

      {/* Underline sweeps under "bust" */}
      <div style={{
        position: 'absolute', top: 252, left: 860, width: 140, height: 3,
        background: COLORS.accent_red, zIndex: 10,
        transform: `scaleX(${interpolate(underlineP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
        transformOrigin: 'left center',
      }} />

      {/* Annotation card slides in from right */}
      <div style={{
        position: 'absolute', bottom: 120, right: 60, zIndex: 10,
        transform: `translateX(${interpolate(annotateP, [0, 1], [320, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        opacity: interpolate(annotateP, [0, 0.3, 1], [0, 0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <div style={{ background: 'rgba(13,21,40,0.92)', border: '1px solid rgba(255,58,58,0.4)', borderRadius: 12, padding: '20px 24px', backdropFilter: 'blur(10px)', minWidth: 300 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: COLORS.accent_red, fontFamily: FONT, marginBottom: 8 }}>
            {CFG.scene2.annotationLabel}
          </div>
          <div style={{ fontSize: CFG.fontSizes.s2_headline, fontWeight: 700, color: COLORS.text_primary, fontFamily: FONT, lineHeight: 1.4 }}>
            {CFG.scene2.headline}
          </div>
        </div>
        <div style={{ marginTop: 10, fontSize: 12, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: COLORS.accent_cyan, fontFamily: FONT }}>
          {CFG.scene2.sourceText}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCENE 3 — Power Equation (frames 300–540, 8s)
// ─────────────────────────────────────────────────────────────
function Scene3_PowerEquation({ frame }: { frame: number }) {
  const statP      = spring({ frame: frame - 310, fps: FPS, config: { damping: 8, stiffness: 50 } });
  const statVal    = Math.round(interpolate(statP, [0, 1], [0, CFG.scene3.gwValue], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const equalsP    = spring({ frame: frame - 370, fps: FPS, config: { damping: 8, stiffness: 30 } });
  const housesP    = spring({ frame: frame - 400, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const lineP      = spring({ frame: frame - 440, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const totalFrameRange = 240;
  const tickerX    = interpolate(frame - 300, [0, totalFrameRange], [0, -WIDTH * 1.8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const HouseIcon = () => (
    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={COLORS.accent_cyan} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );

  return (
    <div style={{ ...ABSOLUTE_FILL, overflow: 'hidden' }}>
      <AnimatedBackground frame={frame} />

      {/* LEFT: GW stat */}
      <div style={{ position: 'absolute', top: 140, left: 120, zIndex: 10, opacity: interpolate(frame, [310, 340], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', color: COLORS.text_secondary, fontFamily: FONT, marginBottom: 16 }}>
          {CFG.scene3.label}
        </div>
        <div style={{ fontSize: CFG.fontSizes.s3_gw, fontWeight: 900, letterSpacing: '-4px', color: COLORS.accent_gold, fontFamily: FONT, textShadow: '0 0 80px rgba(255,184,0,0.6)', lineHeight: 1 }}>
          {statVal} GW
        </div>
        <div style={{ marginTop: 12, fontSize: 24, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT }}>
          {CFG.scene3.gwSubtitle}
        </div>
      </div>

      {/* CENTER: = sign */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${interpolate(equalsP, [0, 1], [0.7, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
        zIndex: 10, opacity: interpolate(frame, [370, 400], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <div style={{ fontSize: 100, fontWeight: 200, color: COLORS.text_secondary, fontFamily: FONT }}>
          =
        </div>
      </div>

      {/* Dashed connecting line */}
      <div style={{
        position: 'absolute', top: '50%', left: 440, right: 510, height: 3,
        background: `repeating-linear-gradient(90deg, ${COLORS.accent_gold}, ${COLORS.accent_gold} 12px, transparent 12px, transparent 24px)`,
        transform: `scaleX(${interpolate(lineP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
        transformOrigin: 'left center', zIndex: 10,
      }} />

      {/* RIGHT: houses + 9 million homes */}
      <div style={{ position: 'absolute', top: 160, right: 120, textAlign: 'right', zIndex: 10, opacity: interpolate(frame, [400, 430], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 16, marginBottom: 28, maxWidth: 340 }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} style={{
              opacity: interpolate(housesP, [i * 0.08, i * 0.08 + 0.18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              transform: `scale(${interpolate(housesP, [i * 0.08, i * 0.08 + 0.18], [0.4, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
              transformOrigin: 'center',
            }}>
              <HouseIcon />
            </div>
          ))}
        </div>
        <div style={{ fontSize: CFG.fontSizes.s3_homes, fontWeight: 900, letterSpacing: '-2px', color: COLORS.accent_cyan, fontFamily: FONT, lineHeight: 1 }}>
          {CFG.scene3.homesValue}
        </div>
        <div style={{ marginTop: 8, fontSize: 22, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT }}>
          {CFG.scene3.homesSubtitle}
        </div>
      </div>

      {/* Scrolling info text above ticker */}
      <div style={{ position: 'absolute', bottom: 56, left: 0, zIndex: 10, whiteSpace: 'nowrap' }}>
        <span style={{ display: 'inline-block', transform: `translateX(${tickerX}px)`, fontSize: 18, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT }}>
          {CFG.scene3.scrollText} &nbsp;&nbsp;&nbsp; {CFG.scene3.scrollText}
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCENE 4 — The Scale (frames 540–810, 9s)
// ─────────────────────────────────────────────────────────────
function Scene4_TheScale({ frame }: { frame: number }) {
  const locationP = spring({ frame: frame - 550, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const panelP    = spring({ frame: frame - 580, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const L         = CFG.layout;
  const companies = CFG.scene4.companies;

  return (
    <div style={{ ...ABSOLUTE_FILL, overflow: 'hidden' }}>
      {/* ── B-ROLL: Data center aerial ── */}
      <OffthreadVideo
        src={staticFile('assets/broll/broll_datacenter_aerial.mp4')}
        style={{ ...ABSOLUTE_FILL, objectFit: 'cover' }}
        muted
        playbackRate={1}
      />
      <div style={{ ...ABSOLUTE_FILL, background: 'linear-gradient(0deg, rgba(6,10,18,0.55) 0%, rgba(6,10,18,0.1) 60%, rgba(6,10,18,0.35) 100%)', pointerEvents: 'none' }} />

      {CFG.visibility.s4.locationBadge && (
      <div style={{ position: 'absolute', top: L.s4_badge_top, left: L.s4_badge_left, zIndex: 10,
        transform: `scale(${interpolate(locationP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
        transformOrigin: 'top left',
        opacity: interpolate(locationP, [0, 0.3, 1], [0, 0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <div style={{ background: 'rgba(13,21,40,0.9)', border: '1px solid rgba(0,217,255,0.4)', borderRadius: 8, padding: '12px 20px', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 18 }}>📍</span>
          <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: COLORS.accent_cyan, fontFamily: FONT }}>
            {CFG.scene4.locationLabel}
          </span>
        </div>
      </div>
      )}

      {/* Right-side gradient so text is always readable over the aerial footage */}
      <div style={{ ...ABSOLUTE_FILL, background: 'linear-gradient(90deg, transparent 30%, rgba(6,10,18,0.92) 58%, rgba(6,10,18,0.97) 100%)', pointerEvents: 'none', zIndex: 5 }} />

      {CFG.visibility.s4.dataPanel && (
      <div style={{ position: 'absolute', top: 0, right: 0, width: L.s4_panel_width || 560,
        height: '100%', padding: '50px 48px', zIndex: 10,
        transform: `translateX(${interpolate(panelP, [0, 1], [600, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        opacity: interpolate(panelP, [0, 0.2, 1], [0, 0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
      }}>
        {/* Panel header */}
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '4px', textTransform: 'uppercase', color: COLORS.text_secondary, fontFamily: FONT, marginBottom: 8 }}>2024–2026 INVESTMENT</div>
        <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.5px', color: COLORS.text_primary, fontFamily: FONT, marginBottom: 40, lineHeight: 1.1 }}>AI Infrastructure<br/>Spending Race</div>
        {companies.map((c, i) => (
          <div key={c.name} style={{
            marginBottom: i === 3 ? 0 : 36,
            opacity: interpolate(panelP, [0.15 + i * 0.12, 0.45 + i * 0.12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateX(${interpolate(panelP, [0.15 + i * 0.12, 0.45 + i * 0.12], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          }}>
            {/* Company name — was 14px (unreadable), now 26px */}
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: COLORS.text_secondary, fontFamily: FONT, marginBottom: 6 }}>{c.name}</div>
            {/* Amount — was 30px, now 52px */}
            <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: '-2px', color: COLORS.accent_gold, fontFamily: FONT, lineHeight: 1, marginBottom: 12 }}>{c.amount}</div>
            {/* Progress bar */}
            <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
              <div style={{
                width: `${interpolate(panelP, [0, 1], [0, c.progress * 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`,
                height: '100%',
                background: i === 0
                  ? `linear-gradient(90deg, ${COLORS.accent_gold}, #FF9500)`
                  : i === 1
                  ? `linear-gradient(90deg, ${COLORS.accent_cyan}, #0099CC)`
                  : i === 2
                  ? `linear-gradient(90deg, #FF6B35, ${COLORS.accent_gold})`
                  : `linear-gradient(90deg, #7B61FF, ${COLORS.accent_cyan})`,
                borderRadius: 4,
              }} />
            </div>
          </div>
        ))}
        <div style={{ marginTop: 32, fontSize: 14, color: 'rgba(107,127,168,0.7)', fontFamily: FONT, letterSpacing: '1px' }}>Source: Company earnings reports 2024–25</div>
      </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCENE 5 — The Warning / 25 Cancellations (frames 810–1050, 8s)
// ─────────────────────────────────────────────────────────────
function Scene5_TheWarning({ frame }: { frame: number }) {
  const preTextP  = spring({ frame: frame - 820, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const mainStatP = spring({ frame: frame - 860, fps: FPS, config: { damping: 8,  stiffness: 60 } });
  const labelP    = spring({ frame: frame - 910, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const subtextP  = spring({ frame: frame - 950, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const sourceP   = spring({ frame: frame - 990, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const scanLineY = interpolate(frame, [810, 1050], [0, HEIGHT], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ ...ABSOLUTE_FILL, overflow: 'hidden' }}>
      <div style={{ ...ABSOLUTE_FILL, background: COLORS.bg_deep }}>
        <div style={{ ...ABSOLUTE_FILL, background: 'radial-gradient(ellipse 600px 400px at 50% 0%, rgba(255,58,58,0.14) 0%, transparent 55%), radial-gradient(ellipse 400px 200px at 20% 100%, rgba(255,184,0,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
        {/* Subtle scanline effect */}
        <div style={{ ...ABSOLUTE_FILL, background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.007) 3px, rgba(255,255,255,0.007) 4px)', transform: `translateY(${scanLineY}px)`, pointerEvents: 'none' }} />
      </div>

      {/* Center content */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', zIndex: 10 }}>
        <div style={{
          fontSize: 32, fontWeight: 700, letterSpacing: '8px', textTransform: 'uppercase',
          color: COLORS.accent_red, fontFamily: FONT,
          opacity: interpolate(preTextP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          transform: `translateY(${interpolate(preTextP, [0, 1], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        }}>
          {CFG.scene5.preText}
        </div>

        <div style={{
          fontSize: CFG.fontSizes.s5_number, fontWeight: 900, letterSpacing: '-6px', color: COLORS.accent_red,
          fontFamily: FONT, textShadow: '0 0 120px rgba(255,58,58,0.5)', lineHeight: 0.9, marginTop: 10,
          opacity: interpolate(mainStatP, [0, 0.3, 1], [0, 0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          transform: `scale(${interpolate(mainStatP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
        }}>
          {CFG.scene5.mainNumber}
        </div>

        <div style={{
          marginTop: 24, fontSize: CFG.fontSizes.s5_label, fontWeight: 700, letterSpacing: '2px', color: COLORS.text_primary, fontFamily: FONT,
          opacity: interpolate(labelP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          transform: `translateY(${interpolate(labelP, [0, 1], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        }}>
          {CFG.scene5.mainLabel}
        </div>

        <div style={{
          marginTop: 14, fontSize: 24, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT,
          opacity: interpolate(subtextP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}>
          {CFG.scene5.subText}
        </div>
      </div>

      {/* ── FIX: Source badge is OUTSIDE the centered container ── */}
      <div style={{
        position: 'absolute', bottom: 68, right: 60, zIndex: 10,
        opacity: interpolate(sourceP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: COLORS.accent_cyan, fontFamily: FONT }}>
          {CFG.scene5.source}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCENE 6 — Triple Threat Dashboard (frames 1050–1350, 10s)
// ─────────────────────────────────────────────────────────────
function Scene6_TripleThreat({ frame }: { frame: number }) {
  const headerP = spring({ frame: frame - 1055, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const col1P   = spring({ frame: frame - 1100, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const col2P   = spring({ frame: frame - 1140, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const col3P   = spring({ frame: frame - 1180, fps: FPS, config: { damping: 12, stiffness: 80 } });
  const bottomP = spring({ frame: frame - 1300, fps: FPS, config: { damping: 12, stiffness: 80 } });

  // Pulsing icon scale
  const pulseBase = Math.sin((frame / FPS) * Math.PI * 2);
  const iconScale = 1 + pulseBase * 0.06;

  const colW = (WIDTH - 180) / 3;

  // ── FIX: strokeDasharray interpolation uses numbers, not strings ──
  const waterDashOffset  = interpolate(col2P, [0, 1], [314, 314 * 0.75], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // 61% of circumference = 191.6, so dashoffset = 314 - 191.6 = 122.4
  const oppDashOffset    = interpolate(col3P, [0, 1], [314, 314 - 191.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const CardBase: React.CSSProperties = {
    width: colW, padding: 28,
    background: 'rgba(13,21,40,0.75)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 18, backdropFilter: 'blur(20px)',
  };

  return (
    <div style={{ ...ABSOLUTE_FILL, overflow: 'hidden' }}>
      <AnimatedBackground frame={frame} />

      {/* Header */}
      <div style={{ position: 'absolute', top: 72, left: 0, right: 0, textAlign: 'center', zIndex: 10, opacity: interpolate(headerP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '5px', textTransform: 'uppercase', color: COLORS.text_secondary, fontFamily: FONT }}>
          {CFG.scene6.header}
        </div>
      </div>

      {/* 3 Columns */}
      <div style={{ position: 'absolute', top: 160, left: 60, right: 60, bottom: 60, display: 'flex', gap: 30, zIndex: 10, alignItems: 'flex-start' }}>

        {/* COLUMN 1 — Energy */}
        <div style={{ ...CardBase, opacity: interpolate(col1P, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), transform: `translateY(${interpolate(col1P, [0, 1], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)` }}>
          <div style={{ fontSize: 60, textAlign: 'center', marginBottom: 16, transform: `scale(${iconScale})` }}>⚡</div>
          <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', color: COLORS.text_secondary, fontFamily: FONT, textAlign: 'center', marginBottom: 14 }}>{CFG.scene6.energy.title}</div>
          <div style={{ fontSize: CFG.fontSizes.s6_stat, fontWeight: 900, letterSpacing: '-2px', color: COLORS.accent_gold, fontFamily: FONT, textAlign: 'center', lineHeight: 1, marginBottom: 14, textShadow: '0 0 40px rgba(255,184,0,0.4)' }}>{CFG.scene6.energy.stat}</div>
          <div style={{ fontSize: CFG.fontSizes.s6_desc, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT, textAlign: 'center', lineHeight: 1.6, marginBottom: 22 }}>{CFG.scene6.energy.desc}</div>
          <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: 12 }}>
            <div style={{ width: `${interpolate(col1P, [0, 1], [0, CFG.scene6.energy.barPercent], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`, height: '100%', background: `linear-gradient(90deg, ${COLORS.accent_gold}, ${COLORS.accent_red})`, borderRadius: 4 }} />
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: COLORS.accent_red, fontFamily: FONT, textAlign: 'center' }}>{CFG.scene6.energy.status}</div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, background: 'rgba(255,255,255,0.08)', alignSelf: 'stretch', marginTop: 20 }} />

        {/* COLUMN 2 — Water */}
        <div style={{ ...CardBase, opacity: interpolate(col2P, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), transform: `translateY(${interpolate(col2P, [0, 1], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)` }}>
          <div style={{ fontSize: 60, textAlign: 'center', marginBottom: 16, transform: `scale(${iconScale})` }}>💧</div>
          <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', color: COLORS.text_secondary, fontFamily: FONT, textAlign: 'center', marginBottom: 14 }}>{CFG.scene6.water.title}</div>
          <div style={{ fontSize: CFG.fontSizes.s6_stat, fontWeight: 900, letterSpacing: '-2px', color: COLORS.accent_cyan, fontFamily: FONT, textAlign: 'center', lineHeight: 1, marginBottom: 14, textShadow: '0 0 40px rgba(0,217,255,0.4)' }}>{CFG.scene6.water.stat}</div>
          <div style={{ fontSize: CFG.fontSizes.s6_desc, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT, textAlign: 'center', lineHeight: 1.6, marginBottom: 22 }}>{CFG.scene6.water.desc}</div>
          {/* Circular progress */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <svg width="100" height="100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
              <circle cx="50" cy="50" r="42" fill="none" stroke={COLORS.accent_cyan} strokeWidth="7"
                strokeLinecap="round" strokeDasharray="264"
                strokeDashoffset={waterDashOffset}
                transform="rotate(-90 50 50)"
                style={{ filter: 'drop-shadow(0 0 10px rgba(0,217,255,0.5))' }}
              />
            </svg>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: COLORS.accent_cyan, fontFamily: FONT, textAlign: 'center' }}>{CFG.scene6.water.status}</div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, background: 'rgba(255,255,255,0.08)', alignSelf: 'stretch', marginTop: 20 }} />

        {/* COLUMN 3 — Opposition */}
        <div style={{ ...CardBase, opacity: interpolate(col3P, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), transform: `translateY(${interpolate(col3P, [0, 1], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)` }}>
          <div style={{ fontSize: 60, textAlign: 'center', marginBottom: 16, transform: `scale(${iconScale})` }}>✊</div>
          <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', color: COLORS.text_secondary, fontFamily: FONT, textAlign: 'center', marginBottom: 14 }}>{CFG.scene6.opposition.title}</div>
          <div style={{ fontSize: CFG.fontSizes.s6_stat, fontWeight: 900, letterSpacing: '-2px', color: COLORS.accent_red, fontFamily: FONT, textAlign: 'center', lineHeight: 1, marginBottom: 14, textShadow: '0 0 40px rgba(255,58,58,0.4)' }}>{CFG.scene6.opposition.stat}</div>
          <div style={{ fontSize: CFG.fontSizes.s6_desc, fontWeight: 400, color: COLORS.text_secondary, fontFamily: FONT, textAlign: 'center', lineHeight: 1.6, marginBottom: 22 }}>{CFG.scene6.opposition.desc}</div>
          {/* ── FIX: strokeDasharray uses number, not string interpolation ── */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <svg width="100" height="100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
              <circle cx="50" cy="50" r="42" fill="none" stroke={COLORS.accent_red} strokeWidth="7"
                strokeLinecap="round" strokeDasharray="264"
                strokeDashoffset={oppDashOffset}
                transform="rotate(-90 50 50)"
                style={{ filter: 'drop-shadow(0 0 10px rgba(255,58,58,0.5))' }}
              />
            </svg>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: COLORS.accent_red, fontFamily: FONT, textAlign: 'center' }}>SUPPORT: ONLY 24%</div>
        </div>
      </div>

      {/* Sources strip */}
      <div style={{
        position: 'absolute', bottom: 48, left: 0, right: 0, height: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(6,10,18,0.92)', borderTop: `1px solid ${COLORS.grid_line}`, zIndex: 10,
        opacity: interpolate(bottomP, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      }}>
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', color: COLORS.accent_gold, fontFamily: FONT }}>
          SOURCES: IEA / QUINNIPIAC UNIVERSITY / UCR RESEARCH / HEATMAP.NEWS
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN COMPOSITION — Chunk01Hook
// ─────────────────────────────────────────────────────────────
export function Chunk01Hook() {
  const frame = useCurrentFrame(); // global frame — passed to ALL scenes

  // Fade in/out helper — uses global frame for smooth cross-scene transitions
  const opacity = (start: number, end: number) => {
    const fadeIn  = interpolate(frame, [start, start + 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const fadeOut = interpolate(frame, [end - 15, end],     [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return Math.min(fadeIn, fadeOut);
  };

  return (
    <AbsoluteFill style={{ background: COLORS.bg_deep }}>
      {/* ── SCENE 1: Money Hook (0–4s) ── */}
      <Sequence from={0} durationInFrames={135}>
        <div style={{ ...ABSOLUTE_FILL, opacity: opacity(0, 120) }}>
          <Scene1_MoneyHook frame={frame} />
        </div>
      </Sequence>
      {/* ── SCENE 2: FT Screenshot (4–10s) ── */}
      <Sequence from={120} durationInFrames={195}>
        <div style={{ ...ABSOLUTE_FILL, opacity: opacity(120, 300) }}>
          <Scene2_TheThreat frame={frame} />
        </div>
      </Sequence>
      {/* ── SCENE 3: Power Equation (10–18s) ── */}
      <Sequence from={300} durationInFrames={255}>
        <div style={{ ...ABSOLUTE_FILL, opacity: opacity(300, 540) }}>
          <Scene3_PowerEquation frame={frame} />
        </div>
      </Sequence>
      {/* ── SCENE 4: The Scale / Data Center Aerial (18–27s) ── */}
      <Sequence from={540} durationInFrames={285}>
        <div style={{ ...ABSOLUTE_FILL, opacity: opacity(540, 810) }}>
          <Scene4_TheScale frame={frame} />
        </div>
      </Sequence>
      {/* ── SCENE 5: The Warning / 25 Cancellations (27–35s) ── */}
      <Sequence from={810} durationInFrames={255}>
        <div style={{ ...ABSOLUTE_FILL, opacity: opacity(810, 1050) }}>
          <Scene5_TheWarning frame={frame} />
        </div>
      </Sequence>
      {/* ── SCENE 6: Triple Threat Dashboard (35–45s) ── */}
      <Sequence from={1050} durationInFrames={300}>
        <div style={{ ...ABSOLUTE_FILL, opacity: opacity(1050, 1350) }}>
          <Scene6_TripleThreat frame={frame} />
        </div>
      </Sequence>
      {/* ── Always on top: film grain + ticker ── */}
      <FilmGrain />
      <TickerBar frame={frame} />
      {/* ── CUSTOM OVERLAYS added via the visual editor ── */}
      {(CFG.overlays as Array<{
        id: string; scene: number; visible: boolean;
        text: string; top: number; left: number;
        fontSize: number; color: string; fontWeight: number;
        bgColor: string; padding: number; borderRadius: number;
      }>).map((ov) => {
        const ranges: Record<number, [number, number]> = {
          1:[0,135], 2:[120,315], 3:[300,555], 4:[540,825], 5:[810,1065], 6:[1050,1350],
        };
        const [from, to] = ranges[ov.scene] ?? [0, DURATION_IN_FRAMES];
        if (!ov.visible || frame < from || frame >= to) return null;
        return (
          <div key={ov.id} style={{
            position: 'absolute', top: ov.top, left: ov.left, zIndex: 500,
            background: ov.bgColor || 'transparent',
            padding: ov.padding || 0, borderRadius: ov.borderRadius || 0,
            fontSize: ov.fontSize, fontWeight: ov.fontWeight || 700,
            color: ov.color, fontFamily: FONT, maxWidth: 800, lineHeight: 1.4,
          }}>
            {ov.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

export default Chunk01Hook;
