import React from 'react';
import { useCurrentFrame, useVideoConfig, Sequence, AbsoluteFill, Img, staticFile, spring, interpolate } from 'remotion';

const SubSceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // FIX: Math.max(0, ...) to prevent negative frames crashing spring
  const bar1 = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 180 } });
  const bar2 = spring({ frame: Math.max(0, frame - 45), fps, config: { damping: 14, stiffness: 180 } });
  const bar3 = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 14, stiffness: 180 } });
  const bars = [bar1, bar2, bar3];

  const imgScale = interpolate(frame, [0, 200], [1, 1.1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const imgTranslateX = interpolate(frame, [0, 200], [0, -20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#0D0800', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 15% 90%, #3D2A00 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      {/* TOP: Camera comparison table */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 120px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div style={{ width: '25%' }} />
          <div style={{ width: '20%', textAlign: 'center' }}>
            <span style={{ fontSize: '32px', fontWeight: '700', color: '#888', letterSpacing: '2px' }}>iPhone 17</span>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ width: '20%', textAlign: 'center' }}>
            <span style={{ fontSize: '32px', fontWeight: '800', color: '#FFD700', letterSpacing: '2px', textShadow: '0 0 30px #FFD700' }}>iPhone 18</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {[
            { label: 'Main Camera', v1: '48MP', v2: '108MP', bar: bars[0] },
            { label: 'Zoom', v1: '5x', v2: '10x', bar: bars[1] },
            { label: 'Video', v1: '8K', v2: '12K', bar: bars[2] },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '40px', height: '60px' }}>
              <div style={{ width: '25%', fontSize: '28px', fontWeight: '600', color: '#CCC' }}>{row.label}</div>
              <div style={{ width: '15%', fontSize: '28px', fontWeight: '500', color: '#FFF', textAlign: 'center' }}>{row.v1}</div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ width: '100%', height: '12px', background: '#222', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${interpolate(row.bar, [0, 1], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #FFD700, #FFA500)',
                    borderRadius: '6px',
                    boxShadow: '0 0 20px #FFD700',
                  }} />
                </div>
                <span style={{ fontSize: '28px', fontWeight: '700', color: '#FFD700', minWidth: '100px', textAlign: 'right', textShadow: '0 0 20px #FFD700' }}>
                  {row.v2}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM: Image + headline */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', display: 'flex', padding: '20px 120px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: '40%' }}>
          <Img src={staticFile('iphone2.jpg')} style={{
            width: '100%', height: 'auto', borderRadius: '24px',
            transform: `scale(${imgScale}) translateX(${imgTranslateX}px)`,
            transformOrigin: 'center left',
          }} />
        </div>
        <div style={{ width: '55%', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '40px' }}>
          <span style={{ fontSize: '70px', fontWeight: '900', color: '#FFD700', lineHeight: 1.1, letterSpacing: '-2px', textShadow: '0 0 40px #FFD700, 0 0 80px #FFD700' }}>
            108MP PERISCOPE
          </span>
          <span style={{ fontSize: '36px', fontWeight: '400', color: '#FFF', marginTop: '16px', fontStyle: 'italic', letterSpacing: '1px' }}>
            Shoot the moon. Literally.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SubSceneB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });

  const benchmarks = [
    { label: 'Geekbench Single', v1: 3200, v2: 4800, color: '#00FF88' },
    { label: 'Geekbench Multi', v1: 8100, v2: 11200, color: '#00FF88' },
    { label: 'GPU Score', v1: 15000, v2: 22000, color: '#FFD700' },
  ];

  const imgScale = interpolate(frame, [0, 200], [1, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const badgeRotate = frame * 0.5;

  return (
    <AbsoluteFill style={{ background: '#0A0A0A', overflow: 'hidden' }}>
      {/* Matrix vertical lines */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {Array.from({ length: 8 }, (_, i) => {
          const h = 100 + Math.sin(frame * 0.1 + i * 0.8) * 200;
          return (
            <div key={i} style={{
              position: 'absolute', left: `${120 + i * 220}px`, bottom: '0',
              width: '2px', height: `${h}px`,
              background: 'linear-gradient(to top, #00FF88, transparent)', opacity: 0.6,
            }} />
          );
        })}
      </div>

      {/* Header */}
      <div style={{ position: 'absolute', top: '60px', left: 0, right: 0, textAlign: 'center', zIndex: 2 }}>
        <span style={{ fontSize: '50px', fontWeight: '700', color: '#00E5FF', letterSpacing: '8px', textTransform: 'uppercase', opacity: Math.min(1, headerSpring) }}>
          BENCHMARK SCORES
        </span>
      </div>

      {/* Benchmark bars */}
      <div style={{ position: 'absolute', top: '160px', left: '10%', right: '10%', display: 'flex', flexDirection: 'column', gap: '50px', justifyContent: 'center', paddingTop: '40px' }}>
        {benchmarks.map((bm, i) => {
          const barProgress = spring({ frame: Math.max(0, frame - 30 - i * 40), fps, config: { damping: 14, stiffness: 180 } });
          const currentV2 = interpolate(barProgress, [0, 1], [bm.v1, bm.v2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const barWidth = interpolate(barProgress, [0, 1], [0, 90], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '28px', color: '#AAA' }}>
                <span style={{ color: '#FFF', fontWeight: '600' }}>{bm.label}</span>
                <span style={{ fontFamily: 'monospace', color: '#666' }}>{bm.v1.toLocaleString()}</span>
                <span style={{ fontFamily: 'monospace', color: bm.color, fontWeight: '800', textShadow: `0 0 15px ${bm.color}` }}>{Math.round(currentV2).toLocaleString()}</span>
              </div>
              <div style={{ height: '18px', background: '#1A1A1A', borderRadius: '9px', overflow: 'hidden' }}>
                <div style={{
                  width: `${barWidth}%`, height: '100%',
                  background: `linear-gradient(90deg, ${bm.color}, ${bm.color}88)`,
                  borderRadius: '9px', boxShadow: `0 0 30px ${bm.color}`,
                }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom right: Phone image */}
      <div style={{ position: 'absolute', bottom: '60px', right: '60px', width: '28%', borderRadius: '20px', overflow: 'hidden' }}>
        <Img src={staticFile('iphone3.jpg')} style={{ width: '100%', height: 'auto', transform: `scale(${imgScale})`, transformOrigin: 'center' }} />
      </div>

      {/* Bottom left: Rotating badge */}
      <div style={{ position: 'absolute', bottom: '60px', left: '60px', transform: `rotate(${badgeRotate}deg)`, transformOrigin: 'center' }}>
        <div style={{
          width: '260px', height: '260px', borderRadius: '50%',
          border: '3px solid #00FF88',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(10, 10, 10, 0.9)', boxShadow: '0 0 60px rgba(0, 255, 136, 0.3)',
        }}>
          <span style={{ fontSize: '20px', fontWeight: '800', color: '#00FF88', letterSpacing: '4px', textTransform: 'uppercase', writingMode: 'vertical-lr' }}>
            FASTEST iPHONE EVER
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SubSceneC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const batteryFill = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 180 } });
  const fillWidth = interpolate(batteryFill, [0, 1], [0, 85], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const tiles = [
    { icon: '📡', label: 'Satellite SOS 2.0', border: '#00E5FF' },
    { icon: '🤖', label: 'Apple Intelligence+', border: '#FFD700' },
    { icon: '💧', label: 'IP68 + Dust 2.0', border: '#0099FF' },
    { icon: '🔊', label: 'Spatial Audio 3D', border: '#BF5FFF' },
  ];

  return (
    <AbsoluteFill style={{ background: '#120A20', overflow: 'hidden' }}>
      {/* Floating hexagons */}
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i * Math.PI * 2) / 8;
        const cx = 480 + Math.cos(angle) * 300;
        const cy = 540 + Math.sin(angle) * 300;
        const floatY = Math.sin(frame * 0.02 + i) * 15;
        return (
          <svg key={i} style={{ position: 'absolute', left: `${cx - 60}px`, top: `${cy - 60 + floatY}px`, width: '120px', height: '120px', opacity: 0.15 }} viewBox="0 0 120 120">
            <polygon points="60,10 113,25 113,95 60,110 7,95 7,25" fill="none" stroke="#BF5FFF" strokeWidth="2" />
          </svg>
        );
      })}

      <div style={{ display: 'flex', height: '100%', padding: '80px 120px', gap: '80px', alignItems: 'center' }}>
        {/* LEFT: Battery */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
          <div style={{ width: '300px', height: '140px', border: '4px solid #FFF', borderRadius: '16px', position: 'relative', background: 'rgba(0,0,0,0.3)' }}>
            <div style={{ position: 'absolute', top: '10px', left: '10px', right: '10px', bottom: '10px', background: '#222', borderRadius: '8px', overflow: 'hidden' }}>
              <div style={{
                width: `${fillWidth}%`, height: '100%',
                background: 'linear-gradient(90deg, #BF5FFF, #00E5FF)',
                borderRadius: '8px', boxShadow: '0 0 40px #BF5FFF',
              }} />
            </div>
            <div style={{ position: 'absolute', right: '-14px', top: '50%', transform: 'translateY(-50%)', width: '14px', height: '50px', background: '#FFF', borderRadius: '0 4px 4px 0' }} />
          </div>
          <span style={{ fontSize: '72px', fontWeight: '900', color: '#FFF', letterSpacing: '-2px' }}>4500 mAh</span>
          <span style={{ fontSize: '36px', fontWeight: '600', color: '#BF5FFF' }}>45W Fast Charge</span>
          <span style={{ fontSize: '28px', fontWeight: '400', color: '#888' }}>MagSafe 25W</span>
        </div>

        {/* RIGHT: Feature grid */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '30px', height: '80%' }}>
          {tiles.map((tile, i) => {
            const tileSpring = spring({ frame: Math.max(0, frame - 30 - i * 25), fps, config: { damping: 14, stiffness: 180 } });
            const scale = interpolate(tileSpring, [0, 1], [0.8, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={i} style={{
                transform: `scale(${scale})`, opacity: Math.min(1, tileSpring),
                background: 'rgba(0,0,0,0.5)', border: `2px solid ${tile.border}`,
                borderRadius: '20px', padding: '30px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                boxShadow: `0 0 40px ${tile.border}44`,
              }}>
                <span style={{ fontSize: '44px', marginBottom: '16px' }}>{tile.icon}</span>
                <span style={{ fontSize: '26px', fontWeight: '600', color: '#FFF', lineHeight: 1.3 }}>{tile.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom left: Small phone thumbnail */}
      <div style={{ position: 'absolute', bottom: '30px', left: '60px' }}>
        <Img src={staticFile('iphone4.jpg')} style={{ width: '220px', height: 'auto', borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }} />
      </div>
    </AbsoluteFill>
  );
};

export const IPhone18Scene2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0D0800', fontFamily: 'sans-serif' }}>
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

