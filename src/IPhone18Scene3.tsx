import React from 'react';
import { useCurrentFrame, useVideoConfig, Sequence, AbsoluteFill, Img, staticFile, spring, interpolate } from 'remotion';

const SubSceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const priceSpring = spring({ frame, fps, config: { damping: 10, stiffness: 300 } });
  const priceScale = interpolate(priceSpring, [0, 0.8, 1], [0.3, 1.15, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const priceOpacity = interpolate(priceSpring, [0, 0.3, 1], [0, 1, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const topSlide = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 180 } });
  const bottomSlide = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 14, stiffness: 180 } });
  const card1 = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 14, stiffness: 180 } });
  const card2 = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 14, stiffness: 180 } });
  const card3 = spring({ frame: Math.max(0, frame - 110), fps, config: { damping: 14, stiffness: 180 } });
  const imgAnim = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 14, stiffness: 180 } });
  const imgScaleVal = interpolate(imgAnim, [0, 1], [0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const imgRotate = interpolate(imgAnim, [0, 1], [-2, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const tickerText = 'Pre-order: September 12, 2026  •  Ships: September 19, 2026  •  ';
  const tickerOffset = -(frame * 1.5) % (tickerText.length * 18);

  const cards = [
    { model: 'iPhone 18', price: '$899', size: '6.1"', chip: 'A20', accent: '#00E5FF', delay: card1 },
    { model: 'iPhone 18 Pro', price: '$1099', size: '6.3"', chip: 'A20 Pro', accent: '#FFD700', delay: card2 },
    { model: 'iPhone 18 Ultra', price: '$1299', size: '6.7"', chip: 'A20 Ultra', accent: '#FF3B30', delay: card3 },
  ];

  return (
    <AbsoluteFill style={{ background: '#0A0A0A', overflow: 'hidden' }}>
      {/* Red corner gradient */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '800px', height: '800px', background: 'radial-gradient(circle at top right, #FF3B3030 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* TOP HALF: Price reveal */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', zIndex: 2 }}>
        <span style={{
          fontSize: '40px', fontWeight: '500', color: '#888', letterSpacing: '8px', textTransform: 'uppercase',
          transform: `translateY(${interpolate(topSlide, [0, 1], [-60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          opacity: Math.min(1, topSlide),
        }}>STARTING AT</span>

        <span style={{
          fontSize: '160px', fontWeight: '900', color: '#FFF', letterSpacing: '-8px', lineHeight: 1,
          transform: `scale(${priceScale})`, opacity: priceOpacity,
          textShadow: '0 0 80px rgba(255, 59, 48, 0.6), 0 0 160px rgba(255, 59, 48, 0.3)',
        }}>$899</span>

        <span style={{
          fontSize: '40px', fontWeight: '600', color: '#FF3B30', letterSpacing: '4px',
          transform: `translateY(${interpolate(bottomSlide, [0, 1], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          opacity: Math.min(1, bottomSlide),
        }}>UP TO $1,299 (Pro Max)</span>
      </div>

      {/* BOTTOM HALF: Cards + Phone */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', display: 'flex', padding: '20px 80px 70px', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
        <div style={{ width: '50%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {cards.map((card, i) => (
            <div key={i} style={{
              transform: `scale(${interpolate(card.delay, [0, 1], [0.85, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}) translateY(${interpolate(card.delay, [0, 1], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
              opacity: Math.min(1, card.delay),
              background: 'rgba(20, 20, 20, 0.95)', border: `1px solid ${card.accent}55`,
              borderRadius: '16px', padding: '20px 28px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              boxShadow: `0 0 30px ${card.accent}15`,
            }}>
              <div>
                <div style={{ fontSize: '30px', fontWeight: '700', color: '#FFF' }}>{card.model}</div>
                <div style={{ fontSize: '18px', color: '#888', marginTop: '4px' }}>{card.size} · {card.chip}</div>
              </div>
              <div style={{ fontSize: '42px', fontWeight: '800', color: card.accent, textShadow: `0 0 20px ${card.accent}` }}>{card.price}</div>
            </div>
          ))}
        </div>

        <div style={{ width: '38%', display: 'flex', justifyContent: 'flex-end' }}>
          <Img src={staticFile('iphone7.jpg')} style={{
            width: '100%', maxWidth: '420px', height: 'auto',
            transform: `scale(${imgScaleVal}) rotate(${imgRotate}deg)`,
            borderRadius: '24px', boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
          }} />
        </div>
      </div>

      {/* Bottom ticker */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '50px', background: 'rgba(255,215,0,0.1)', display: 'flex', alignItems: 'center', overflow: 'hidden', whiteSpace: 'nowrap', borderTop: '1px solid rgba(255,215,0,0.2)' }}>
        <div style={{ display: 'inline-flex', transform: `translateX(${tickerOffset}px)` }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} style={{ fontSize: '22px', fontWeight: '600', color: '#FFD700', paddingRight: '80px' }}>{tickerText}</span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SubSceneB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const buySpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const skipSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });

  const reasonsLeft = ["→ You're on iPhone 14 or older", "→ You need the camera upgrade", "→ You want Apple Intelligence AI"];
  const reasonsRight = ["→ You have iPhone 16 or 17", "→ Budget is tight this year", "→ Waiting for iPhone 19 foldable"];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Left green half */}
      <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '50%', background: '#041A04' }} />
      {/* Right red half */}
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '50%', background: '#1A0404' }} />
      {/* Dividing line */}
      <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '3px', background: '#FFF', boxShadow: '0 0 30px #FFF', transform: 'translateX(-50%)' }} />

      <div style={{ position: 'relative', display: 'flex', height: '100%', zIndex: 2 }}>
        {/* LEFT: Buy It */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '50px 40px', gap: '24px' }}>
          <span style={{ fontSize: '60px', fontWeight: '800', color: '#00FF88', textShadow: '0 0 40px #00FF88', letterSpacing: '4px', opacity: Math.min(1, buySpring) }}>
            ✅ BUY IT
          </span>
          <Img src={staticFile('iphone5.jpg')} style={{ width: '200px', height: 'auto', borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
            {reasonsLeft.map((reason, i) => {
              const sv = spring({ frame: Math.max(0, frame - 40 - i * 30), fps, config: { damping: 14, stiffness: 180 } });
              return (
                <div key={i} style={{
                  transform: `translateX(${interpolate(sv, [0, 1], [-60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
                  opacity: Math.min(1, sv),
                  fontSize: '26px', fontWeight: '500', color: '#FFF',
                  padding: '12px 20px', background: 'rgba(0, 255, 136, 0.08)',
                  borderLeft: '4px solid #00FF88', borderRadius: '0 8px 8px 0',
                }}>{reason}</div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Skip It */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '50px 40px', gap: '24px' }}>
          <span style={{ fontSize: '60px', fontWeight: '800', color: '#FF3B30', textShadow: '0 0 40px #FF3B30', letterSpacing: '4px', opacity: Math.min(1, skipSpring) }}>
            ❌ SKIP IT
          </span>
          <Img src={staticFile('iphone6.jpg')} style={{ width: '200px', height: 'auto', borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
            {reasonsRight.map((reason, i) => {
              const sv = spring({ frame: Math.max(0, frame - 40 - i * 30), fps, config: { damping: 14, stiffness: 180 } });
              return (
                <div key={i} style={{
                  transform: `translateX(${interpolate(sv, [0, 1], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
                  opacity: Math.min(1, sv),
                  fontSize: '26px', fontWeight: '500', color: '#FFF',
                  padding: '12px 20px', background: 'rgba(255, 59, 48, 0.08)',
                  borderRight: '4px solid #FF3B30', borderRadius: '8px 0 0 8px', textAlign: 'right',
                }}>{reason}</div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SubSceneC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 10, stiffness: 250 } });
  const subtitleOpacity = Math.min(1, spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 14, stiffness: 180 } }));
  const stat1 = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 14, stiffness: 180 } });
  const stat2 = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 14, stiffness: 180 } });
  const stat3 = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 14, stiffness: 180 } });
  const stats = [
    { value: '2.1M', label: 'Subscribers', s: stat1 },
    { value: '847K', label: 'Views/Video', s: stat2 },
    { value: '4.9★', label: 'Rating', s: stat3 },
  ];

  const pulseScale = 1 + Math.sin(frame * 0.1) * 0.03;
  const ringScale = 1 + Math.sin(frame * 0.1 + 1) * 0.08;
  const ringOpacity = 0.4 + 0.3 * Math.sin(frame * 0.1 + 1);

  return (
    <AbsoluteFill style={{ background: '#05051A', overflow: 'hidden' }}>
      {/* Twinkling stars */}
      {Array.from({ length: 20 }, (_, i) => {
        const x = (i * 97 + 123) % 1920;
        const y = (i * 173 + 456) % 1080;
        const twinkle = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame * 0.1 + i * 0.7));
        return <div key={i} style={{ position: 'absolute', left: `${x}px`, top: `${y}px`, width: '3px', height: '3px', borderRadius: '50%', background: '#FFF', opacity: twinkle }} />;
      })}

      {/* Ghost phone background */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.15 }}>
        <Img src={staticFile('iphone7.jpg')} style={{ height: '100%', width: 'auto', objectFit: 'contain' }} />
      </div>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '36px' }}>
        <span style={{
          fontSize: '80px', fontWeight: '900', color: '#FFF', letterSpacing: '-2px',
          transform: `scale(${interpolate(titleSpring, [0, 0.7, 1], [0.5, 1.1, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
          opacity: Math.min(1, titleSpring),
          textShadow: '0 0 60px rgba(255,59,48,0.5)',
        }}>WANT MORE LEAKS?</span>

        <span style={{ fontSize: '32px', fontWeight: '400', color: '#AAA', maxWidth: '800px', textAlign: 'center', lineHeight: 1.4, opacity: subtitleOpacity }}>
          We cover every Apple rumor before anyone else.
        </span>

        {/* Pulsing subscribe button */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Ripple ring */}
          <div style={{
            position: 'absolute', width: '620px', height: '110px',
            border: '3px solid #FF3B30', borderRadius: '55px',
            transform: `scale(${ringScale})`, opacity: ringOpacity,
            boxShadow: '0 0 60px #FF3B30',
          }} />
          {/* Button */}
          <div style={{
            width: '600px', height: '100px', borderRadius: '50px',
            background: 'linear-gradient(90deg, #FF3B30, #FF8C00)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 80px rgba(255, 59, 48, 0.5), 0 20px 60px rgba(0,0,0,0.4)',
            transform: `scale(${pulseScale})`,
          }}>
            <span style={{ fontSize: '44px', fontWeight: '800', color: '#FFF', letterSpacing: '2px' }}>🔔 SUBSCRIBE NOW</span>
          </div>
        </div>

        {/* Social proof stats */}
        <div style={{ display: 'flex', gap: '80px', marginTop: '20px' }}>
          {stats.map((item, i) => (
            <div key={i} style={{
              transform: `translateY(${interpolate(item.s, [0, 1], [50, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
              opacity: Math.min(1, item.s), textAlign: 'center',
            }}>
              <div style={{ fontSize: '42px', fontWeight: '800', color: '#FFD700', textShadow: '0 0 20px #FFD700' }}>{item.value}</div>
              <div style={{ fontSize: '22px', fontWeight: '400', color: '#888', marginTop: '4px' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const IPhone18Scene3: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0A', fontFamily: 'sans-serif' }}>
      <Sequence from={0} durationInFrames={200}>
        <SubSceneA />
      </Sequence>
      <Sequence from={200} durationInFrames={200}>
        <SubSceneB />
      </Sequence>
      <Sequence from={400} durationInFrames={200}>
        <SubSceneC />
      </Sequence>
    </AbsoluteFill>
  );
};

