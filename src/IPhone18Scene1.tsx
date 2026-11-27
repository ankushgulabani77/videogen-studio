import React from 'react';
import { useCurrentFrame, useVideoConfig, Sequence, AbsoluteFill, Img, staticFile, spring, interpolate } from 'remotion';

const SubSceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const text1Spring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const text1X = interpolate(text1Spring, [0, 1], [-400, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const text2Spring = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 180 } });
  const text2X = interpolate(text2Spring, [0, 1], [-400, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const text3Spring = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 14, stiffness: 180 } });
  const text3X = interpolate(text3Spring, [0, 1], [-400, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const phoneScale = interpolate(frame, [0, 200], [1.0, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const badgePulse = 1 + 0.05 * Math.sin(frame * 0.15);

  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 85% 90%, #0A1A3A 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{ display: 'flex', height: '100%', width: '100%' }}>
        {/* LEFT: Text */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '120px', zIndex: 2 }}>
          <div style={{ transform: `translateX(${text1X}px)`, opacity: Math.min(1, text1Spring) }}>
            <span style={{ fontSize: '120px', fontWeight: '900', color: '#FFF', lineHeight: 1.1, letterSpacing: '-2px' }}>iPHONE 18</span>
          </div>
          <div style={{ transform: `translateX(${text2X}px)`, opacity: Math.min(1, text2Spring), marginTop: '16px' }}>
            <span style={{ fontSize: '80px', fontWeight: '700', color: '#888', lineHeight: 1.1, letterSpacing: '-1px' }}>IS IT WORTH</span>
          </div>
          <div style={{ transform: `translateX(${text3X}px)`, opacity: Math.min(1, text3Spring), marginTop: '16px' }}>
            <span style={{
              fontSize: '100px', fontWeight: '800', color: '#00E5FF', lineHeight: 1.1, letterSpacing: '-1px',
              textShadow: '0 0 40px #00E5FF, 0 0 80px #00E5FF',
            }}>
              THE HYPE?
            </span>
          </div>
        </div>
        {/* RIGHT: Phone image */}
        <div style={{ flex: '0 0 55%', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          <Img
            src={staticFile('iphone7.jpg')}
            style={{
              width: '100%', height: '100%', objectFit: 'contain',
              transform: `scale(${phoneScale})`, transformOrigin: 'center right',
            }}
          />
        </div>
      </div>
      {/* Badge */}
      <div style={{
        position: 'absolute', bottom: '60px', left: '120px',
        transform: `scale(${badgePulse})`, transformOrigin: 'left center', zIndex: 3,
      }}>
        <div style={{
          background: '#FF3B30', color: '#FFF', fontSize: '28px', fontWeight: '800',
          padding: '12px 32px', borderRadius: '50px', letterSpacing: '2px',
          textTransform: 'uppercase', boxShadow: '0 0 40px rgba(255, 59, 48, 0.6)',
        }}>
          LEAKED SPECS INSIDE
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SubSceneB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { text: '🔲 Thinner Bezels — 1.2mm', color: '#FFF', glow: false },
    { text: '📐 Titanium Frame V2', color: '#FFF', glow: false },
    { text: '🌈 5 New Color Options', color: '#FFF', glow: false },
    { text: '📸 Under-Display Camera', color: '#00E5FF', glow: true },
  ];

  const headerSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ background: '#111', overflow: 'hidden' }}>
      {/* Diagonal grid */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }}
        viewBox="0 0 1920 1080" preserveAspectRatio="none">
        <defs>
          <pattern id="diagonalGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 80 M -40 40 L 40 -40 M 120 40 L 40 120" stroke="#00E5FF" strokeWidth="1" fill="none" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#diagonalGrid)" />
      </svg>

      {/* Header */}
      <div style={{ position: 'absolute', top: '60px', left: 0, right: 0, textAlign: 'center', zIndex: 2 }}>
        <span style={{
          fontSize: '28px', fontWeight: '700', color: '#00E5FF', letterSpacing: '6px',
          textTransform: 'uppercase', opacity: Math.min(1, headerSpring),
        }}>
          DESIGN CHANGES
        </span>
      </div>

      <div style={{ display: 'flex', height: '100%', paddingTop: '140px' }}>
        {/* LEFT: Phone image with spotlight */}
        <div style={{ flex: '0 0 45%', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', paddingRight: '40px' }}>
          <div style={{
            position: 'absolute', inset: '-20px',
            background: 'linear-gradient(135deg, #00E5FF, #0066FF)',
            borderRadius: '32px', opacity: 0.3,
          }} />
          <div style={{
            position: 'relative', width: '75%', borderRadius: '28px',
            overflow: 'hidden',
            boxShadow: '0 0 0 3px rgba(0, 229, 255, 0.4), 0 0 80px rgba(0, 229, 255, 0.3)',
          }}>
            <Img src={staticFile('iphone1.jpg')} style={{ width: '100%', height: 'auto', objectFit: 'cover', opacity: 0.6 }} />
            {/* Spotlight highlight */}
            <div style={{
              position: 'absolute', top: '15%', left: '15%', width: '70%', height: '70%',
              borderRadius: '16px',
              boxShadow: '0 0 80px 30px rgba(0, 229, 255, 0.5)',
              pointerEvents: 'none',
            }} />
          </div>
        </div>

        {/* RIGHT: Feature list */}
        <div style={{ flex: '0 0 55%', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '80px', gap: '32px' }}>
          {items.map((item, index) => {
            const itemSpring = spring({ frame: Math.max(0, frame - index * 30), fps, config: { damping: 14, stiffness: 180 } });
            const itemX = interpolate(itemSpring, [0, 1], [-80, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={index} style={{
                transform: `translateX(${itemX}px)`, opacity: Math.min(1, itemSpring),
                fontSize: '36px', fontWeight: '600', color: item.color, lineHeight: 1.3,
                textShadow: item.glow ? '0 0 30px #00E5FF, 0 0 60px #00E5FF' : 'none',
              }}>
                {item.text}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SubSceneC: React.FC = () => {
  const frame = useCurrentFrame();

  const satellites = ['48% Faster', 'Neural Engine 2.0', '6GB RAM', 'USB 4.0'];
  const rotation = frame * 0.01;
  const radius = 280;

  const tickerText = 'iPhone 18  •  iPhone 18 Pro  •  iPhone 18 Ultra  •  September 2026  •  Starting $899  •  ';
  const tickerOffset = -(frame * 2) % (tickerText.length * 18);

  return (
    <AbsoluteFill style={{ background: '#0A0A2E', overflow: 'hidden' }}>
      {/* Floating particles */}
      {Array.from({ length: 6 }, (_, i) => {
        const offset = i * (Math.PI * 2) / 6;
        const x = 960 + Math.cos(frame * 0.02 + offset) * 400;
        const y = 540 + Math.sin(frame * 0.02 + offset) * 200;
        const size = 4 + Math.sin(frame * 0.05 + offset) * 2;
        const opacity = 0.3 + Math.sin(frame * 0.08 + offset) * 0.2;
        return (
          <div key={i} style={{
            position: 'absolute', left: `${x}px`, top: `${y}px`,
            width: `${size}px`, height: `${size}px`,
            borderRadius: '50%', background: '#00E5FF',
            opacity, boxShadow: `0 0 ${size * 3}px #00E5FF`,
          }} />
        );
      })}

      {/* Central badge */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: 'translate(-50%, -50%)',
        width: '400px', height: '400px', borderRadius: '50%',
        border: '3px solid #00E5FF',
        boxShadow: '0 0 60px rgba(0, 229, 255, 0.5), inset 0 0 60px rgba(0, 229, 255, 0.1)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px',
        zIndex: 2,
      }}>
        <span style={{ fontSize: '72px', fontWeight: '900', color: '#FFF', letterSpacing: '-1px' }}>A20 CHIP</span>
        <span style={{ fontSize: '32px', fontWeight: '600', color: '#00E5FF', letterSpacing: '2px' }}>3nm Process</span>
      </div>

      {/* Orbiting satellite labels */}
      {satellites.map((sat, i) => {
        const angle = rotation + (i * Math.PI * 2) / 4;
        const x = 960 + Math.cos(angle) * radius;
        const y = 540 + Math.sin(angle) * radius;
        return (
          <div key={i} style={{
            position: 'absolute', left: `${x}px`, top: `${y}px`,
            transform: 'translate(-50%, -50%)',
            background: 'rgba(10, 10, 46, 0.95)', border: '1.5px solid #00E5FF',
            borderRadius: '30px', padding: '8px 20px',
            fontSize: '22px', fontWeight: '700', color: '#00E5FF',
            whiteSpace: 'nowrap', boxShadow: '0 0 30px rgba(0, 229, 255, 0.4)', zIndex: 1,
          }}>
            {sat}
          </div>
        );
      })}

      {/* Scrolling ticker */}
      <div style={{ position: 'absolute', bottom: '40px', left: 0, width: '100%', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div style={{ display: 'inline-flex', transform: `translateX(${tickerOffset}px)` }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} style={{ fontSize: '26px', fontWeight: '600', color: 'rgba(255,255,255,0.7)', paddingRight: '60px' }}>
              {tickerText}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const IPhone18Scene1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000', fontFamily: 'sans-serif' }}>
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

