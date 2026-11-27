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

// ─── CSS iPHONE FRAME ──────────────────────────────────────────────────────────
const PhoneMockup: React.FC<{
  children: React.ReactNode;
  glowColor: string;
  width?: number;
  height?: number;
}> = ({ children, glowColor, width = 260, height = 520 }) => {
  const frame = useCurrentFrame();
  const pulse = 40 + Math.sin(frame * 0.08) * 20;
  return (
    <div style={{
      width: `${width}px`, height: `${height}px`, borderRadius: '40px',
      background: '#1A1A2E', border: '8px solid #2D2D44',
      position: 'relative', overflow: 'hidden', flexShrink: 0,
      boxShadow: `0 40px 100px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.06), 0 0 ${pulse}px ${glowColor}44`,
    }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80px', height: '24px', background: '#1A1A2E', borderRadius: '0 0 16px 16px', zIndex: 10 }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', fontSize: '9px', color: '#fff', zIndex: 9, fontFamily: 'system-ui, sans-serif' }}>
        <span>9:41</span><span>▲◀◼</span>
      </div>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: '32px' }}>
        {children}
      </div>
    </div>
  );
};

// ─── SUB-SCENE A: CAMERA BATTLE (local frames 0–299) ─────────────────────────
const SubSceneA: React.FC = () => {
  // NOTE: frame is LOCAL (0–299) because this renders inside <Sequence from={0}>
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // LEFT phone slides in from left — no Sequence wrapper needed
  const leftSpring = spring({ frame, fps, config: { stiffness: 160, damping: 16 } });
  const leftX = interpolate(leftSpring, [0, 1], [-600, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // RIGHT phone slides in from right
  const rightSpring = spring({ frame: Math.max(0, frame - 20), fps, config: { stiffness: 160, damping: 16 } });
  const rightX = interpolate(rightSpring, [0, 1], [600, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Ken Burns on right phone
  const kbScale = interpolate(frame, [0, 299], [1.0, 1.1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const kbPan = interpolate(frame, [0, 299], [0, -15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Comparison rows — staggered LOCAL delays
  const row1 = spring({ frame: Math.max(0, frame - 100), fps, config: { stiffness: 200, damping: 20 } });
  const row2 = spring({ frame: Math.max(0, frame - 130), fps, config: { stiffness: 200, damping: 20 } });
  const row3 = spring({ frame: Math.max(0, frame - 160), fps, config: { stiffness: 200, damping: 20 } });

  // Verdict badge at LOCAL delay 250
  const verdictSpring = spring({ frame: Math.max(0, frame - 250), fps, config: { stiffness: 200, damping: 12 } });
  const verdictY = interpolate(verdictSpring, [0, 1], [-120, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const rows = [
    { left: '5x Zoom', right: '10x Zoom', s: row1, color: '#FFD700', top: 740, fill: 0.9 },
    { left: '8K Video', right: '12K Video', s: row2, color: '#00E5FF', top: 840, fill: 0.85 },
    { left: 'f/1.78', right: 'f/1.48', s: row3, color: '#00FF88', top: 940, fill: 0.78 },
  ];

  return (
    <AbsoluteFill style={{ background: '#0A0A0A', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 0% 100%, #2A1500 0%, transparent 50%)', pointerEvents: 'none' }} />

      {/* VERDICT BADGE — drops from top at frame 250 */}
      <div style={{
        position: 'absolute', top: '28px', left: '50%',
        transform: `translateX(-50%) translateY(${verdictY}px)`,
        opacity: Math.min(1, verdictSpring),
        background: 'linear-gradient(135deg, #FFD700, #FFA500)',
        color: '#1A1A1A', fontSize: '30px', fontWeight: 800,
        padding: '14px 36px', borderRadius: '50px',
        fontFamily: 'system-ui, sans-serif', whiteSpace: 'nowrap',
        boxShadow: '0 20px 60px rgba(255,215,0,0.4)',
      }}>
        📸 BIGGEST CAMERA UPGRADE EVER
      </div>

      {/* LEFT PHONE — iPhone 17 (loser) */}
      <div style={{ position: 'absolute', top: '130px', left: '160px', transform: `translateX(${leftX}px)` }}>
        <div style={{ textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
          <div style={{ fontSize: '28px', color: '#666', fontWeight: 700, marginBottom: '14px' }}>iPHONE 17</div>
          <PhoneMockup glowColor="#555" width={220} height={440}>
            <Img src={staticFile('iphone2.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {/* Dimming overlay — inside frame content div, position relative to PhoneMockup */}
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' }} />
          </PhoneMockup>
          <div style={{ fontSize: '52px', color: '#888', fontWeight: 900, marginTop: '14px', textAlign: 'center' }}>
            48 MP
          </div>
          <div style={{ fontSize: '22px', color: '#555', marginTop: '4px' }}>5x Optical Zoom</div>
        </div>
      </div>

      {/* RIGHT PHONE — iPhone 18 (winner) */}
      <div style={{ position: 'absolute', top: '100px', right: '160px', transform: `translateX(${rightX}px)` }}>
        <div style={{ textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
          <div style={{ fontSize: '32px', color: '#00E5FF', fontWeight: 800, marginBottom: '14px', textShadow: '0 0 30px #00E5FF' }}>iPHONE 18</div>
          <PhoneMockup glowColor="#00E5FF" width={260} height={520}>
            <Img src={staticFile('iphone7.jpg')} style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transform: `scale(${kbScale}) translateX(${kbPan}px)`,
            }} />
          </PhoneMockup>
          <div style={{ fontSize: '68px', color: '#FFD700', fontWeight: 900, marginTop: '14px', textShadow: '0 0 40px #FFD70088' }}>
            108 MP
          </div>
          <div style={{ fontSize: '22px', color: '#FFD700', opacity: 0.7, marginTop: '4px' }}>10x Periscope Zoom</div>
        </div>
      </div>

      {/* COMPARISON ROWS — each at explicit vertical position */}
      {rows.map((row, i) => (
        <div key={i} style={{
          position: 'absolute', top: `${row.top}px`, left: '50%',
          transform: 'translateX(-50%)', width: '1300px',
          display: 'flex', alignItems: 'center', gap: '32px',
          opacity: Math.min(1, row.s),
        }}>
          <div style={{ width: '180px', textAlign: 'right', color: '#666', fontSize: '22px', fontWeight: 600, fontFamily: 'system-ui, sans-serif' }}>{row.left}</div>
          <div style={{ flex: 1, height: '12px', background: '#222', borderRadius: '6px', overflow: 'hidden' }}>
            <div style={{
              width: `${interpolate(row.s, [0, 1], [0, row.fill * 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${row.color}, ${row.color}88)`,
              borderRadius: '6px',
              boxShadow: `0 0 16px ${row.color}`,
            }} />
          </div>
          <div style={{ width: '200px', fontSize: '30px', fontWeight: 900, color: row.color, textShadow: `0 0 20px ${row.color}`, fontFamily: 'system-ui, sans-serif' }}>{row.right}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ─── SUB-SCENE B: CHIP PERFORMANCE (local frames 0–299) ───────────────────────
const SubSceneB: React.FC = () => {
  // NOTE: frame is LOCAL (0–299) because this renders inside <Sequence from={300}>
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chipScale = 1 + Math.sin(frame * 0.06) * 0.01;

  // Benchmark spring — LOCAL delays (40, 80, 120)
  const bench1 = spring({ frame: Math.max(0, frame - 40), fps, config: { stiffness: 180, damping: 18 } });
  const bench2 = spring({ frame: Math.max(0, frame - 80), fps, config: { stiffness: 180, damping: 18 } });
  const bench3 = spring({ frame: Math.max(0, frame - 120), fps, config: { stiffness: 180, damping: 18 } });

  // Small phone slides in from right — LOCAL delay 20
  const smallPhoneSpring = spring({ frame: Math.max(0, frame - 20), fps, config: { stiffness: 200, damping: 16 } });
  const smallPhoneX = interpolate(smallPhoneSpring, [0, 1], [400, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const benchmarks = [
    { label: 'GEEKBENCH SINGLE', old: 3200, new: 4800, fill: 0.68, s: bench1, color: '#00FF88', gradEnd: '#00AAFF', top: 350 },
    { label: 'GEEKBENCH MULTI', old: 8100, new: 11200, fill: 0.75, s: bench2, color: '#FFD700', gradEnd: '#FFA500', top: 480 },
    { label: 'GPU METAL', old: 15000, new: 22000, fill: 0.82, s: bench3, color: '#AA00FF', gradEnd: '#FFD700', top: 610 },
  ];

  // Circuit lines: [x1, y1, x2, y2, delay]
  const circuitLines: [number, number, number, number, number][] = [
    [0, 200, 400, 200, 0], [1920, 400, 1400, 400, 10],
    [0, 600, 500, 600, 20], [1920, 800, 1300, 800, 30],
    [0, 900, 300, 900, 40], [1920, 100, 1600, 100, 50],
    [300, 0, 300, 280, 5], [600, 1080, 600, 800, 15],
    [900, 0, 900, 250, 25], [1200, 1080, 1200, 700, 35],
    [1500, 0, 1500, 200, 45], [1700, 1080, 1700, 880, 55],
  ];

  return (
    <AbsoluteFill style={{ background: '#050505', overflow: 'hidden' }}>
      {/* Animated circuit board lines */}
      {circuitLines.map(([x1, y1, x2, y2, delay], i) => {
        const isH = y1 === y2;
        const opacity = Math.max(0, 0.15 + Math.sin(Math.max(0, frame - delay) * 0.05) * 0.15);
        return (
          <div key={i} style={{
            position: 'absolute',
            left: `${Math.min(x1, x2)}px`, top: `${Math.min(y1, y2)}px`,
            width: isH ? `${Math.abs(x2 - x1)}px` : '1px',
            height: isH ? '1px' : `${Math.abs(y2 - y1)}px`,
            background: '#00FF88', opacity, pointerEvents: 'none',
          }} />
        );
      })}

      {/* CSS CHIP — center stage */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${chipScale})`,
        width: '240px', height: '240px',
        border: '2px solid #00FF88', borderRadius: '8px',
        boxShadow: '0 0 80px rgba(0,255,136,0.4), 0 0 160px rgba(0,255,136,0.15)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Inner ring */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '180px', height: '180px', border: '1px solid #00FF88', borderRadius: '4px' }} />
        {/* Connection stubs */}
        {[-90, 0, 90, 180].map((angle, i) => (
          <div key={i} style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-130px)`,
            width: '20px', height: '2px', background: '#00FF88', opacity: 0.6,
          }} />
        ))}
        <div style={{ position: 'relative', zIndex: 1, fontSize: '80px', fontWeight: 900, color: '#00FF88', fontFamily: 'system-ui, sans-serif', lineHeight: 1 }}>A20</div>
        <div style={{ position: 'relative', zIndex: 1, fontSize: '24px', color: '#00FF88', opacity: 0.7, fontFamily: 'system-ui, sans-serif', marginTop: '8px' }}>3nm TSMC</div>
      </div>

      {/* BENCHMARK ROWS — each at explicit vertical position */}
      {benchmarks.map((bm, i) => {
        const progress = Math.min(1, bm.s);
        const currentScore = Math.round(interpolate(progress, [0, 1], [bm.old, bm.new], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
        const barFill = interpolate(progress, [0, 1], [0, bm.fill * 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div key={i} style={{
            position: 'absolute', top: `${bm.top}px`, left: '50%',
            transform: 'translateX(-50%)', width: '1200px',
            display: 'flex', alignItems: 'center', gap: '32px',
            opacity: progress,
          }}>
            <div style={{ width: '380px', textAlign: 'left' }}>
              <div style={{ fontSize: '22px', color: '#777', fontWeight: 600, fontFamily: 'system-ui, sans-serif', marginBottom: '4px' }}>{bm.label}</div>
              <div style={{ fontSize: '30px', color: '#444', fontWeight: 700, fontFamily: 'system-ui, sans-serif' }}>{bm.old.toLocaleString()}</div>
            </div>
            <div style={{ flex: 1, height: '16px', background: '#111', borderRadius: '8px', overflow: 'hidden' }}>
              <div style={{
                width: `${barFill}%`, height: '100%',
                background: `linear-gradient(90deg, ${bm.color}, ${bm.gradEnd})`,
                borderRadius: '8px', boxShadow: `0 0 20px ${bm.color}88`,
              }} />
            </div>
            <div style={{ width: '120px', textAlign: 'right' }}>
              <div style={{ fontSize: '44px', color: bm.color, fontWeight: 900, fontFamily: 'system-ui, sans-serif', textShadow: `0 0 30px ${bm.color}` }}>
                {currentScore.toLocaleString()}
              </div>
            </div>
          </div>
        );
      })}

      {/* SMALL PHONE — top right, slides in */}
      <div style={{
        position: 'absolute', top: '80px', right: '80px',
        transform: `translateX(${smallPhoneX}px)`,
        opacity: Math.min(1, smallPhoneSpring),
      }}>
        <PhoneMockup glowColor="#00FF88" width={180} height={360}>
          <Img src={staticFile('iphone3.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </PhoneMockup>
      </div>

      {/* ROTATING BADGE — bottom left, LOCAL delay 40 */}
      {frame >= 40 && (
        <div style={{
          position: 'absolute', bottom: '80px', left: '80px',
          width: '240px', height: '240px',
          border: '2px solid #00FF88', borderRadius: '50%',
          transform: `rotate(${(frame - 40) * 0.6}deg)`,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px',
          boxShadow: '0 0 40px rgba(0,255,136,0.2)',
        }}>
          {['FASTEST', 'iPHONE', 'EVER'].map((t, i) => (
            <div key={i} style={{ fontSize: '20px', fontWeight: 800, color: '#00FF88', fontFamily: 'system-ui, sans-serif', textShadow: '0 0 10px #00FF88' }}>{t}</div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── MAIN ASSEMBLY ─────────────────────────────────────────────────────────────
export const IPhone18V2Scene2: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#0A0A0A', fontFamily: 'system-ui, sans-serif' }}>
      <Sequence from={0} durationInFrames={300}>
        <SubSceneA />
      </Sequence>
      <Sequence from={300} durationInFrames={300}>
        <SubSceneB />
      </Sequence>
    </AbsoluteFill>
  );
};

