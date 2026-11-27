import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Img,
  staticFile,
} from 'remotion';

// ─── CSS iPHONE FRAME ─────────────────────────────────────────────────────────
// FIX: Added `style` prop so callers can pass transform/boxShadow overrides
const PhoneMockup: React.FC<{
  children: React.ReactNode;
  glowColor: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({ children, glowColor, width = 260, height = 520, style: extraStyle }) => {
  const frame = useCurrentFrame();
  const pulse = 40 + Math.sin(frame * 0.08) * 20;
  return (
    <div style={{
      width: `${width}px`, height: `${height}px`, borderRadius: '40px',
      background: '#1A1A2E', border: '8px solid #2D2D44',
      position: 'relative', overflow: 'hidden', flexShrink: 0,
      boxShadow: `0 40px 100px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.06), 0 0 ${pulse}px ${glowColor}44`,
      ...extraStyle,  // ← callers can override/extend styles
    }}>
      {/* Notch */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80px', height: '24px', background: '#1A1A2E', borderRadius: '0 0 16px 16px', zIndex: 10 }} />
      {/* Status bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', fontSize: '9px', color: '#fff', zIndex: 9, fontFamily: 'system-ui, sans-serif' }}>
        <span>9:41</span><span>▲◀◼</span>
      </div>
      {/* Screen content */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: '32px' }}>
        {children}
      </div>
    </div>
  );
};

// ─── PHONE CARD ───────────────────────────────────────────────────────────────
const PhoneCard: React.FC<{
  image: string; width: number; height: number;
  glowColor: string; label: string; price: string; priceColor: string;
  delay: number; frame: number; fps: number;
}> = ({ image, width, height, glowColor, label, price, priceColor, delay, frame, fps }) => {
  const sv = spring({ frame: Math.max(0, frame - delay), fps, config: { stiffness: 160, damping: 16 } });
  const translateY = interpolate(sv, [0, 1], [-400, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '32px', marginBottom: '24px', transform: `translateY(${translateY}px)`, opacity: Math.min(1, sv) }}>
      <PhoneMockup glowColor={glowColor} width={width} height={height}>
        <Img src={staticFile(image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </PhoneMockup>
      <div style={{ textAlign: 'left' }}>
        <div style={{ fontSize: '24px', color: '#fff', fontWeight: 600, fontFamily: 'system-ui, sans-serif', marginBottom: '8px' }}>{label}</div>
        <div style={{ fontSize: '40px', color: priceColor, fontWeight: 900, fontFamily: 'system-ui, sans-serif', textShadow: `0 0 30px ${priceColor}88` }}>{price}</div>
      </div>
    </div>
  );
};

// ─── PRICE SLAM ───────────────────────────────────────────────────────────────
const PriceSlam: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const sv1 = spring({ frame: Math.max(0, frame - 20), fps, config: { stiffness: 200, damping: 20 } });
  const sv2 = spring({ frame: Math.max(0, frame - 40), fps, config: { stiffness: 400, damping: 8 } });
  const sv3 = spring({ frame: Math.max(0, frame - 80), fps, config: { stiffness: 200, damping: 18 } });
  return (
    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
      <div style={{ transform: `translateY(${interpolate(sv1, [0, 1], [-100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`, opacity: Math.min(1, sv1), fontSize: '36px', color: '#888', letterSpacing: '6px', textTransform: 'uppercase', fontFamily: 'system-ui, sans-serif', marginBottom: '24px' }}>
        STARTING AT
      </div>
      <div style={{ transform: `scale(${interpolate(sv2, [0, 1], [2.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`, opacity: Math.min(1, sv2), fontSize: '180px', fontWeight: 900, color: '#fff', fontFamily: 'system-ui, sans-serif', lineHeight: 1, textShadow: '0 0 80px rgba(255,59,48,0.7), 0 0 160px rgba(255,59,48,0.3)', letterSpacing: '-4px' }}>
        $899
      </div>
      <div style={{ transform: `translateY(${interpolate(sv3, [0, 1], [100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`, opacity: Math.min(1, sv3), fontSize: '36px', color: '#FF3B30', fontWeight: 700, fontFamily: 'system-ui, sans-serif', marginTop: '16px' }}>
        UP TO $1,299 (Pro Max)
      </div>
    </div>
  );
};

// ─── SCROLLING TICKER ─────────────────────────────────────────────────────────
const ScrollingTicker: React.FC<{ frame: number; text: string; color: string; speed: number }> = ({ frame, text, color, speed }) => {
  const charWidth = 16;
  const tickerLength = text.length * charWidth;
  const offset = -(frame * speed) % tickerLength;
  return (
    <div style={{ position: 'absolute', bottom: '30px', left: 0, width: '100%', overflow: 'hidden', whiteSpace: 'nowrap' }}>
      <div style={{ display: 'inline-flex', transform: `translateX(${offset}px)` }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} style={{ fontSize: '22px', color, fontFamily: 'system-ui, sans-serif', letterSpacing: '2px', paddingRight: '60px' }}>{text}</span>
        ))}
      </div>
    </div>
  );
};

// ─── VERDICT SIDE ─────────────────────────────────────────────────────────────
const VerdictSide: React.FC<{
  title: string; titleColor: string; phoneImage: string; phoneGlow: string;
  reasons: string[]; borderColor: string; isLeft: boolean;
  frame: number; fps: number; baseDelay: number;
}> = ({ title, titleColor, phoneImage, phoneGlow, reasons, borderColor, isLeft, frame, fps, baseDelay }) => {
  const titleSpring = spring({ frame: Math.max(0, frame - baseDelay), fps, config: { stiffness: 180, damping: 18 } });
  const phoneSpring = spring({ frame: Math.max(0, frame - baseDelay - 30), fps, config: { stiffness: 180, damping: 16 } });
  return (
    <div style={{
      position: 'absolute', top: 0, bottom: 0,
      [isLeft ? 'left' : 'right']: 0, width: '50%',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px',
    }}>
      <div style={{ opacity: Math.min(1, titleSpring), fontSize: '64px', fontWeight: 900, color: titleColor, fontFamily: 'system-ui, sans-serif', textShadow: `0 0 40px ${titleColor}88`, marginBottom: '32px' }}>
        {title}
      </div>
      <div style={{ transform: `scale(${interpolate(phoneSpring, [0, 1], [0.8, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`, opacity: Math.min(1, phoneSpring) }}>
        <PhoneMockup glowColor={phoneGlow} width={180} height={360}>
          <Img src={staticFile(phoneImage)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </PhoneMockup>
      </div>
      <div style={{ marginTop: '32px', width: '100%', maxWidth: '520px' }}>
        {reasons.map((reason, i) => {
          const rs = spring({ frame: Math.max(0, frame - baseDelay - 40 - i * 25), fps, config: { stiffness: 200, damping: 18 } });
          return (
            <div key={i} style={{
              transform: `translateX(${interpolate(rs, [0, 1], [isLeft ? -80 : 80, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
              opacity: Math.min(1, rs), marginBottom: '14px', padding: '10px 16px',
              background: 'rgba(255,255,255,0.03)', borderRadius: '8px',
              borderLeft: isLeft ? `4px solid ${borderColor}` : 'none',
              borderRight: isLeft ? 'none' : `4px solid ${borderColor}`,
              textAlign: isLeft ? 'left' : 'right',
              fontSize: '24px', color: '#fff', fontWeight: 500, fontFamily: 'system-ui, sans-serif',
            }}>{reason}</div>
          );
        })}
      </div>
    </div>
  );
};

// ─── SUBSCRIBE BUTTON ─────────────────────────────────────────────────────────
const SubscribeButton: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 440) return null;
  // FIX: Math.max(0, ...) prevents negative t which caused jittery first frames
  const t = Math.max(0, frame - 450);
  const outerScale = 1 + Math.sin(t * 0.1 + 1) * 0.09;
  const outerOpacity = 0.3 + 0.3 * Math.sin(t * 0.1 + 1);
  const innerScale = 1 + Math.sin(t * 0.1) * 0.03;
  return (
    <div style={{ position: 'absolute', bottom: '120px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Ripple ring */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${outerScale})`,
        width: '640px', height: '110px', borderRadius: '55px',
        border: '3px solid #FF3B30', opacity: outerOpacity,
        boxShadow: '0 0 60px #FF3B30', pointerEvents: 'none',
      }} />
      {/* Button */}
      <div style={{
        position: 'relative', zIndex: 1, width: '620px', height: '100px', borderRadius: '50px',
        background: 'linear-gradient(90deg, #FF3B30, #FF6B00)',
        transform: `scale(${innerScale})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 100px rgba(255,59,48,0.5)',
      }}>
        <span style={{ fontSize: '46px', color: '#fff', fontWeight: 800, letterSpacing: '2px', fontFamily: 'system-ui, sans-serif' }}>🔔 SUBSCRIBE NOW</span>
      </div>
    </div>
  );
};

// ─── STAT ITEM ────────────────────────────────────────────────────────────────
const StatItem: React.FC<{ label: string; value: string; delay: number; frame: number; fps: number }> = ({ label, value, delay, frame, fps }) => {
  const sv = spring({ frame: Math.max(0, frame - delay), fps, config: { stiffness: 180, damping: 18 } });
  return (
    <div style={{ transform: `translateY(${interpolate(sv, [0, 1], [80, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`, opacity: Math.min(1, sv), textAlign: 'center', minWidth: '260px' }}>
      <div style={{ fontSize: '42px', color: '#FFD700', fontWeight: 800, fontFamily: 'system-ui, sans-serif', textShadow: '0 0 20px #FFD70088' }}>{value}</div>
      <div style={{ fontSize: '18px', color: '#888', fontFamily: 'system-ui, sans-serif', marginTop: '6px' }}>{label}</div>
    </div>
  );
};

// ─── MAIN ASSEMBLY ─────────────────────────────────────────────────────────────
export const IPhone18V2Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stars = Array.from({ length: 24 }, (_, i) => ({
    x: (i * 97 * 13) % 1920,
    y: (i * 97 * 7) % 1080,
    delay: i * 0.6,
  }));

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>

      {/* ── SUB-SCENE A: PRICE REVEAL (global frames 0–199) ── */}
      <Sequence from={0} durationInFrames={200}>
        <AbsoluteFill style={{ background: '#0A0A0A' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 95% 5%, rgba(255,59,48,0.25) 0%, transparent 50%)', pointerEvents: 'none' }} />

          {/* LEFT: 3 phone cards dropping in */}
          <div style={{ position: 'absolute', top: '50%', left: '8%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <PhoneCard image="iphone4.jpg" width={160} height={320} glowColor="#00E5FF" label="iPhone 18" price="$899" priceColor="#00E5FF" delay={0} frame={frame} fps={fps} />
            <PhoneCard image="iphone7.jpg" width={180} height={360} glowColor="#FFD700" label="iPhone 18 Pro" price="$1,099" priceColor="#FFD700" delay={30} frame={frame} fps={fps} />
            <PhoneCard image="iphone5.jpg" width={160} height={320} glowColor="#FF3B30" label="iPhone 18 Ultra" price="$1,299" priceColor="#FF3B30" delay={60} frame={frame} fps={fps} />
          </div>

          {/* RIGHT: Centered price slam */}
          <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: '50%' }}>
            <PriceSlam frame={frame} fps={fps} />
          </div>

          {/* Bottom ticker */}
          <ScrollingTicker frame={frame} text="Pre-order: Sept 12, 2026  •  Ships: Sept 19, 2026  •  " color="#FFD700" speed={1.5} />
        </AbsoluteFill>
      </Sequence>

      {/* ── SUB-SCENE B: BUY vs SKIP VERDICT (global frames 200–399) ── */}
      <Sequence from={200} durationInFrames={200}>
        <AbsoluteFill>
          {/* Split backgrounds */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '50%', background: '#041A04' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%', background: '#1A0404' }} />
          {/* Glowing divider */}
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '4px', marginLeft: '-2px', background: '#fff', boxShadow: '0 0 30px #FFF, 0 0 60px #FFF' }} />

          <VerdictSide title="✅ BUY IT" titleColor="#00FF88" phoneImage="iphone7.jpg" phoneGlow="#00FF88"
            reasons={["→ iPhone 14 or older? Upgrade NOW", "→ Camera & AI both make the jump", "→ Biggest chip leap in 4 years"]}
            borderColor="#00FF88" isLeft={true} frame={frame} fps={fps} baseDelay={200} />

          <VerdictSide title="❌ SKIP IT" titleColor="#FF3B30" phoneImage="iphone6.jpg" phoneGlow="#FF3B30"
            reasons={["→ iPhone 16 or 17? You're fine", "→ Wait for iPhone 19 foldable", "→ Budget better spent on accessories"]}
            borderColor="#FF3B30" isLeft={false} frame={frame} fps={fps} baseDelay={200} />
        </AbsoluteFill>
      </Sequence>

      {/* ── SUB-SCENE C: SUBSCRIBE CTA (global frames 400–599) ── */}
      <Sequence from={400} durationInFrames={200}>
        <AbsoluteFill style={{ background: '#05051A' }}>
          {/* Twinkling stars */}
          {stars.map((star, i) => {
            const opacity = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(Math.max(0, frame - 400 - star.delay) * 0.12));
            return (
              <div key={i} style={{ position: 'absolute', left: `${star.x}px`, top: `${star.y}px`, width: '2px', height: '2px', background: '#fff', borderRadius: '50%', opacity, pointerEvents: 'none' }} />
            );
          })}

          {/* Text headline above phone */}
          <div style={{
            position: 'absolute', top: '80px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', pointerEvents: 'none',
            opacity: Math.min(1, spring({ frame: Math.max(0, frame - 420), fps, config: { stiffness: 200, damping: 16 } })),
          }}>
            <div style={{ fontSize: '72px', color: '#fff', fontWeight: 900, fontFamily: 'system-ui, sans-serif', lineHeight: 1, marginBottom: '12px', textShadow: '0 0 60px rgba(255,59,48,0.5)' }}>
              WANT MORE LEAKS?
            </div>
            <div style={{ fontSize: '28px', color: '#AAA', fontFamily: 'system-ui, sans-serif', opacity: Math.min(1, spring({ frame: Math.max(0, frame - 430), fps, config: { stiffness: 150, damping: 20 } })) }}>
              We cover every Apple rumor before anyone else.
            </div>
          </div>

          {/* Large phone — center stage with rotation and dynamic glow */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
            <PhoneMockup
              glowColor="#00E5FF"
              width={320}
              height={640}
              style={{
                // FIX: Now works because PhoneMockup accepts style prop
                transform: `rotate(${Math.sin(Math.max(0, frame - 400) * 0.03) * 1.5}deg)`,
                boxShadow: `0 0 ${80 + Math.sin(Math.max(0, frame - 400) * 0.08) * 30}px rgba(0,229,255,${0.4 + Math.sin(Math.max(0, frame - 400) * 0.08) * 0.15}), 0 40px 100px rgba(0,0,0,0.5)`,
              }}
            >
              <Img
                src={staticFile('iphone7.jpg')}
                style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  transform: `scale(${interpolate(Math.max(0, frame - 400), [0, 200], [1.0, 1.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}) translateX(${interpolate(Math.max(0, frame - 400), [0, 200], [0, -30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
                }}
              />
            </PhoneMockup>
          </div>

          {/* Subscribe button with ripple */}
          <SubscribeButton frame={frame} />

          {/* Social proof stats */}
          <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '80px' }}>
            <StatItem label="Subscribers" value="2.1M" delay={480} frame={frame} fps={fps} />
            <StatItem label="Views/Video" value="847K" delay={510} frame={frame} fps={fps} />
            <StatItem label="Rating" value="4.9★" delay={540} frame={frame} fps={fps} />
          </div>
        </AbsoluteFill>
      </Sequence>

    </AbsoluteFill>
  );
};

