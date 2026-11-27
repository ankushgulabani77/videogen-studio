import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  OffthreadVideo,
  Img,
  staticFile,
} from 'remotion';
import React from 'react';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const FONT = '"Inter", -apple-system, BlinkMacSystemFont, sans-serif';

const GOLD = '#FFB800';
const CYAN = '#00D9FF';
const RED = '#FF3A3A';
const WHITE = '#FFFFFF';
const MUTED = '#8899BB';
const DARK_BG = '#060A12';
const CARD_BG = 'rgba(13,21,40,0.88)';

const TOTAL_FRAMES = 225;
const FPS = 30;

// ── LAYER 4: PARTICLE FIELD (memoized, non-animated parent) ──
const ParticleField = React.memo(({ style }: { style?: React.CSSProperties }) => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: 15 }, (_, i) => {
    const x = (Math.sin(i * 1.3 + frame * 0.008) * 0.5 + 0.5) * 1920;
    const y = (Math.cos(i * 0.9 + frame * 0.006) * 0.5 + 0.5) * 900;
    const opacity = (Math.sin(frame * 0.04 + i) * 0.5 + 0.5) * 0.18;
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: 2,
          height: 2,
          borderRadius: '50%',
          backgroundColor: GOLD,
          opacity,
          pointerEvents: 'none',
          transform: 'translate(-50%, -50%)',
        } as React.CSSProperties}
      />
    );
  });
  return <div style={{ ...ABSOLUTE_FULL, ...style }}>{particles}</div>;
});

const ABSOLUTE_FULL: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
};

// ── LAYER 7: SCREENSHOT PROOF WINDOW (memoized) ──
const ScreenshotWindow = React.memo(({ frame }: { frame: number }) => {
  const opacity = interpolate(frame, [120, 150], [0, 1], CLAMP);
  if (opacity <= 0) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 110,
        left: 60,
        width: 340,
        opacity,
        transform: `translateY(${interpolate(frame, [120, 150], [30, 0], CLAMP)}px)`,
        backgroundColor: 'rgba(6,10,18,0.92)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 10,
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
        pointerEvents: 'none',
      } as React.CSSProperties}
    >
      {/* Browser chrome bar */}
      <div
        style={{
          height: 28,
          backgroundColor: 'rgba(20,30,50,0.96)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px',
          gap: 6,
        } as React.CSSProperties}
      >
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FF5F57' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#28CA41' }} />
        <div
          style={{
            flex: 1,
            fontFamily: FONT,
            fontSize: 11,
            color: MUTED,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          iea.org · Data Centres &amp; AI 2026
        </div>
      </div>

      {/* Screenshot image */}
      <Img
        src={staticFile('assets/screenshots/screenshot_iea_power.jpg')}
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          objectFit: 'cover',
        } as React.CSSProperties}
      />

      {/* Caption */}
      <div
        style={{
          padding: '8px 12px',
          fontFamily: FONT,
          fontSize: 12,
          color: MUTED,
        } as React.CSSProperties}
      >
        IEA: Global data centre power demand 2026
      </div>
    </div>
  );
});

// ── MAIN SCENE COMPONENT ──
export function Scene1_TheAddress() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── SPRING ANIMATIONS ──
  const lineAProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const lineBProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 8, stiffness: 60 },
  });
  const counterProgress = spring({
    frame: frame - 90,
    fps,
    config: { damping: 6, stiffness: 30 },
  });
  const lineDProgress = spring({
    frame: frame - 150,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const lineEProgress = spring({
    frame: frame - 170,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const badgeProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const sourceProgress = spring({
    frame: frame - 180,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // ── INTERPOLATED VALUES ──
  // Line A: fade-up (translateY 40→0, opacity 0→1)
  const lineATranslateY = interpolate(lineAProgress, [0, 1], [40, 0], CLAMP);
  const lineAOpacity = interpolate(lineAProgress, [0, 1], [0, 1], CLAMP);

  // Line B: scale-in (0.8→1.0) + opacity 0→1 + glow pulse
  const lineBScale = interpolate(lineBProgress, [0, 1], [0.8, 1], CLAMP);
  const lineBOpacity = interpolate(lineBProgress, [0, 1], [0, 1], CLAMP);
  const glowA = (Math.sin(frame * 0.12) + 1) / 2;
  const glowIntensity = 0.3 + glowA * 0.5;

  // Counter: 0 → 132
  const displayGW = Math.round(interpolate(counterProgress, [0, 1], [0, 132], CLAMP));

  // Line D: fade-up
  const lineDTranslateY = interpolate(lineDProgress, [0, 1], [30, 0], CLAMP);
  const lineDOpacity = interpolate(lineDProgress, [0, 1], [0, 1], CLAMP);

  // Line E: fade-up
  const lineETranslateY = interpolate(lineEProgress, [0, 1], [20, 0], CLAMP);
  const lineEOpacity = interpolate(lineEProgress, [0, 1], [0, 1], CLAMP);

  // Badge: scale-in
  const badgeScale = interpolate(badgeProgress, [0, 1], [0.8, 1], CLAMP);
  const badgeOpacity = interpolate(badgeProgress, [0, 1], [0, 1], CLAMP);

  // Source: fade-in
  const sourceOpacity = interpolate(sourceProgress, [0, 1], [0, 1], CLAMP);

  // Scan line texture movement
  const scanLineOffset = interpolate(frame, [0, TOTAL_FRAMES - 1], [0, 200], CLAMP);

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      {/* ── LAYER 1: VIDEO BACKGROUND ── */}
      <OffthreadVideo
        src={staticFile('assets/broll/broll_datacenter_aerial.mp4')}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        } as React.CSSProperties}
        muted
      />

      {/* ── LAYER 2: GRADIENT OVERLAY ── */}
      <div
        style={{
          ...ABSOLUTE_FULL,
          zIndex: 2,
          background: 'linear-gradient(135deg, rgba(6,10,18,0.75) 0%, rgba(6,10,18,0.45) 50%, rgba(6,10,18,0.70) 100%)',
        } as React.CSSProperties}
      />

      {/* ── LAYER 3: SCAN LINE TEXTURE ── */}
      <div
        style={{
          ...ABSOLUTE_FULL,
          zIndex: 3,
          opacity: 0.008,
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.15) 2px, rgba(255,255,255,0.15) 4px)`,
          backgroundPositionY: `${scanLineOffset}px`,
          backgroundSize: '100% 4px',
        } as React.CSSProperties}
      />

      {/* ── LAYER 4: PARTICLE FIELD ── */}
      <ParticleField style={{ zIndex: 4 }} />

      {/* ── LAYER 5: CORNER BADGE ── */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 32,
          zIndex: 10,
          transform: `scale(${badgeScale})`,
          opacity: badgeOpacity,
          transformOrigin: 'top left',
          backgroundColor: 'rgba(13,21,40,0.90)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(0,217,255,0.4)',
          borderRadius: 8,
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        } as React.CSSProperties}
      >
        <span style={{ fontSize: 18 }}>📡</span>
        <span
          style={{
            fontFamily: FONT,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            color: CYAN,
          } as React.CSSProperties}
        >
          AI INFRASTRUCTURE CRISIS · JULY 2026
        </span>
      </div>

      {/* ── LAYER 6: MAIN TEXT BLOCK ── */}
      <div
        style={{
          ...ABSOLUTE_FULL,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 80px',
        } as React.CSSProperties}
      >
        {/* Line A: "THE CLOUD ISN'T IN THE SKY." */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 36,
            fontWeight: 500,
            color: 'rgba(255,255,255,0.75)',
            transform: `translateY(${lineATranslateY}px)`,
            opacity: lineAOpacity,
            lineHeight: 1.2,
            marginBottom: 8,
          } as React.CSSProperties}
        >
          THE CLOUD ISN&apos;T IN THE SKY.
        </div>

        {/* Line B: "IT'S RIGHT HERE." with glow pulse */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 52,
            fontWeight: 900,
            color: GOLD,
            transform: `scale(${lineBScale})`,
            opacity: lineBOpacity,
            textShadow: `0 0 80px rgba(255,184,0,${glowIntensity})`,
            lineHeight: 1.1,
            marginBottom: 24,
          } as React.CSSProperties}
        >
          IT&apos;S RIGHT HERE.
        </div>

        {/* Line C: Animated Counter "132 GW" with gradient text + glow behind */}
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 16 }}>
          {/* Glow behind (non-clipped) */}
          <div
            style={{
              position: 'absolute',
              inset: -20,
              zIndex: -1,
              pointerEvents: 'none',
              filter: 'blur(40px)',
              background: 'linear-gradient(90deg, #FFB800, #FF9500)',
              opacity: 0.4,
              borderRadius: 8,
            } as React.CSSProperties}
          />
          {/* Gradient text counter */}
          <div
            style={{
              fontFamily: FONT,
              fontSize: 160,
              fontWeight: 900,
              letterSpacing: -4,
              lineHeight: 1,
              background: 'linear-gradient(90deg, #FFB800 0%, #FF9500 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 120px rgba(255,184,0,0.4)',
            } as React.CSSProperties}
          >
            {displayGW} GW
          </div>
        </div>

        {/* Line D: "= ENTIRE POWER CAPACITY OF GERMANY" */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 24,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.8)',
            letterSpacing: 2,
            transform: `translateY(${lineDTranslateY}px)`,
            opacity: lineDOpacity,
            marginBottom: 8,
          } as React.CSSProperties}
        >
          = ENTIRE POWER CAPACITY OF GERMANY
        </div>

        {/* Line E: "ADDED IN 24 MONTHS. JUST FOR AI." */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 20,
            fontWeight: 400,
            color: MUTED,
            transform: `translateY(${lineETranslateY}px)`,
            opacity: lineEOpacity,
          } as React.CSSProperties}
        >
          ADDED IN 24 MONTHS. JUST FOR AI.
        </div>
      </div>

      {/* ── LAYER 7: SCREENSHOT PROOF WINDOW ── */}
      <ScreenshotWindow frame={frame} />

      {/* ── LAYER 8: SOURCE ATTRIBUTION ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 68,
          right: 60,
          zIndex: 20,
          opacity: sourceOpacity,
          fontFamily: FONT,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          color: `rgba(0,217,255,0.7)`,
        } as React.CSSProperties}
      >
        Source: Gartner / IEA — Data Centres &amp; AI Report 2026
      </div>
    </div>
  );
}
