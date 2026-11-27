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

// ─── REUSABLE: CSS iPHONE FRAME ──────────────────────────────────────────────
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
      position: 'relative', overflow: 'hidden',
      boxShadow: `0 40px 100px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.06), 0 0 ${pulse}px ${glowColor}44`,
      flexShrink: 0,
    }}>
      {/* Notch */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80px', height: '24px', background: '#1A1A2E', borderRadius: '0 0 16px 16px', zIndex: 10 }} />
      {/* Status bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', fontSize: '9px', color: '#fff', zIndex: 9, fontFamily: 'system-ui, sans-serif' }}>
        <span>9:41</span><span>▲◀◼</span>
      </div>
      {/* Screen */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: '32px' }}>
        {children}
      </div>
    </div>
  );
};

// ─── REUSABLE: SVG ANIMATED ARROW ─────────────────────────────────────────────
// NOTE: Uses useCurrentFrame() — delay must be LOCAL frame within its Sequence
const AnimatedArrow: React.FC<{
  fromX: number; fromY: number; toX: number; toY: number;
  delay: number; color?: string; strokeWidth?: number;
}> = ({ fromX, fromY, toX, toY, delay, color = '#0066CC', strokeWidth = 2 }) => {
  const frame = useCurrentFrame();
  const dx = toX - fromX;
  const dy = toY - fromY;
  const pathLength = Math.sqrt(dx * dx + dy * dy);
  const drawProgress = interpolate(Math.max(0, frame - delay), [0, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const left = Math.min(fromX, toX) - 4;
  const top = Math.min(fromY, toY) - 4;
  return (
    <svg style={{ position: 'absolute', left, top, width: Math.abs(dx) + 20, height: Math.abs(dy) + 20, overflow: 'visible', pointerEvents: 'none' }}>
      <line
        x1={fromX - left} y1={fromY - top} x2={toX - left} y2={toY - top}
        stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={pathLength} strokeDashoffset={pathLength * (1 - drawProgress)}
        strokeLinecap="round"
      />
      {/* Arrow head dot at end */}
      <circle
        cx={toX - left} cy={toY - top} r={4}
        fill={color}
        opacity={drawProgress > 0.9 ? 1 : 0}
      />
    </svg>
  );
};

// ─── REUSABLE: LABEL CARD ──────────────────────────────────────────────────────
// NOTE: Uses useCurrentFrame() — delay must be LOCAL frame within its Sequence
const LabelCard: React.FC<{
  children: React.ReactNode; x: number; y: number;
  delay: number; accentColor?: string; darkMode?: boolean;
}> = ({ children, x, y, delay, accentColor, darkMode = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sv = spring({ frame: Math.max(0, frame - delay), fps, config: { stiffness: 280, damping: 18 } });
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `translateY(${interpolate(sv, [0, 1], [16, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
      opacity: Math.min(1, sv),
      background: darkMode ? 'rgba(20,20,30,0.95)' : '#F5F5F7',
      border: `1px solid ${accentColor || '#DDD'}`,
      borderRadius: '10px', padding: '10px 20px',
      fontSize: '26px', fontWeight: 600,
      color: darkMode ? '#FFF' : '#1A1A1A',
      fontFamily: 'system-ui, sans-serif',
      whiteSpace: 'nowrap',
      boxShadow: accentColor ? `0 4px 20px ${accentColor}44` : 'none',
    }}>
      {children}
    </div>
  );
};

// ─── SUB-SCENE A: COLD OPEN (frames 0-200) ────────────────────────────────────
const SubSceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone opacity fades in at frame 60
  const phoneOpacity = Math.min(1, spring({ frame: Math.max(0, frame - 60), fps, config: { stiffness: 180, damping: 20 } }));
  // Background glow fades in at frame 80
  const bgOpacity = Math.min(1, spring({ frame: Math.max(0, frame - 80), fps, config: { stiffness: 150, damping: 20 } }));
  // Phone shifts right at frame 150 to make room for text
  const phoneShift = spring({ frame: Math.max(0, frame - 150), fps, config: { stiffness: 280, damping: 16 } });
  const phoneX = interpolate(phoneShift, [0, 1], [0, 200], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // Title text springs in at frame 150
  const title1 = spring({ frame: Math.max(0, frame - 150), fps, config: { stiffness: 300, damping: 12 } });
  const title2 = spring({ frame: Math.max(0, frame - 170), fps, config: { stiffness: 280, damping: 14 } });
  // Badge pulse
  const badgeScale = 1 + 0.05 * Math.sin(frame * 0.15);
  // Ken Burns on image
  const imgScale = interpolate(frame, [0, 200], [0.85, 1.05], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      {/* Radial background glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, #0A1A3A 0%, #000 70%)',
        opacity: bgOpacity, pointerEvents: 'none',
      }} />

      {/* SVG drawing the iPhone outline (frames 0-90) */}
      {frame < 120 && (
        <svg style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '296px', height: '576px' }} viewBox="0 0 296 576">
          <rect
            x="1" y="1" width="294" height="574" rx="40" ry="40"
            fill="none" stroke="#00E5FF" strokeWidth="2"
            strokeDasharray="1740"
            strokeDashoffset={interpolate(frame, [0, 90], [1740, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            style={{ filter: 'drop-shadow(0 0 8px #00E5FF) drop-shadow(0 0 16px #00E5FF)' }}
          />
        </svg>
      )}

      {/* Single phone — positioned centrally then shifts right */}
      <div style={{
        position: 'absolute', top: '50%', left: `calc(50% + ${phoneX}px)`,
        transform: 'translate(-50%, -50%)',
        opacity: phoneOpacity,
      }}>
        <PhoneMockup glowColor="#00E5FF">
          <Img src={staticFile('iphone7.jpg')} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transform: `scale(${imgScale})`,
          }} />
        </PhoneMockup>
      </div>

      {/* Title text — appears at frame 150 from left */}
      <div style={{
        position: 'absolute', top: '240px', left: '80px',
        transform: `translateX(${interpolate(title1, [0, 1], [-500, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        opacity: Math.min(1, title1),
      }}>
        <div style={{ fontSize: '130px', fontWeight: 900, color: '#FFF', fontFamily: 'system-ui, sans-serif', lineHeight: 1, letterSpacing: '-4px' }}>
          iPHONE 18
        </div>
      </div>

      <div style={{
        position: 'absolute', top: '400px', left: '80px',
        transform: `translateX(${interpolate(title2, [0, 1], [-500, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        opacity: Math.min(1, title2),
      }}>
        <div style={{ fontSize: '40px', fontWeight: 700, color: '#00E5FF', fontFamily: 'system-ui, sans-serif', textShadow: '0 0 30px #00E5FF', letterSpacing: '2px' }}>
          THE BIGGEST LEAP IN 5 YEARS?
        </div>
      </div>

      {/* Pulsing badge — bottom left */}
      {frame >= 150 && (
        <div style={{
          position: 'absolute', bottom: '60px', left: '60px',
          transform: `scale(${badgeScale})`, transformOrigin: 'left center',
          background: 'rgba(255,59,48,0.95)', color: '#fff',
          fontSize: '22px', fontWeight: 700, padding: '10px 20px',
          borderRadius: '30px', fontFamily: 'system-ui, sans-serif',
          letterSpacing: '1px', boxShadow: '0 0 30px rgba(255,59,48,0.6)',
          opacity: Math.min(1, spring({ frame: Math.max(0, frame - 150), fps, config: { stiffness: 200, damping: 16 } })),
        }}>
          🔴 LEAKED • CONFIRMED • RUMORED
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── SUB-SCENE B: DESIGN EXPLODED DIAGRAM (frames 200-400, local 0-200) ──────
const SubSceneB: React.FC = () => {
  // IMPORTANT: frame here is LOCAL (0-199) because this is inside <Sequence from={200}>
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone tilt
  const tilt = Math.sin(frame * 0.03) * 1.5;
  // Header fade in
  const headerOpacity = Math.min(1, spring({ frame, fps, config: { stiffness: 200, damping: 18 } }));
  // Phone is at left:80, top:180 in the canvas
  // Phone outer size: 280+16=296w, 560+16=576h → spans x:80-376, y:180-756

  return (
    <AbsoluteFill style={{ background: '#F5F5F7', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ position: 'absolute', top: '60px', left: '80px', opacity: headerOpacity }}>
        <div style={{ fontSize: '26px', fontWeight: 600, color: '#666', letterSpacing: '6px', textTransform: 'uppercase', fontFamily: 'system-ui, sans-serif' }}>DESIGN CHANGES</div>
        <div style={{ fontSize: '20px', color: '#999', fontFamily: 'system-ui, sans-serif', marginTop: '8px' }}>Everything Apple changed for 2026</div>
      </div>

      {/* Phone — centered vertically, positioned left */}
      <div style={{ position: 'absolute', top: '160px', left: '80px' }}>
        <PhoneMockup glowColor="#0066CC" width={280} height={560}>
          <Img src={staticFile('iphone1.jpg')} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transform: `rotate(${tilt}deg)`,
          }} />
        </PhoneMockup>
      </div>

      {/* ── ARROWS + LABELS (delays are LOCAL frames 0-199) ── */}
      {/* Arrow 1: from top of phone → UP to label above */}
      <AnimatedArrow fromX={228} fromY={160} toX={228} toY={60} delay={20} color="#0066CC" />
      <LabelCard x={80} y={14} delay={60} accentColor="#0066CC">
        1.2mm Bezels
      </LabelCard>

      {/* Arrow 2: from right-side of phone → RIGHT to label */}
      <AnimatedArrow fromX={376} fromY={340} toX={560} toY={340} delay={55} color="#0066CC" />
      <LabelCard x={570} y={318} delay={95} accentColor="#0066CC">
        Titanium Grade 5 Frame
      </LabelCard>

      {/* Arrow 3: from camera area → diagonal upper-right to label */}
      <AnimatedArrow fromX={376} fromY={270} toX={600} toY={190} delay={90} color="#0066CC" />
      <LabelCard x={610} y={168} delay={130} accentColor="#0066CC">
        Under-Display True Depth
      </LabelCard>

      {/* Arrow 4: from bottom of phone → RIGHT+DOWN to label */}
      <AnimatedArrow fromX={376} fromY={640} toX={560} toY={640} delay={125} color="#0066CC" />
      <LabelCard x={570} y={618} delay={165} accentColor="#0066CC">
        USB 4.0 — 120Gbps
      </LabelCard>

      {/* Right side decorative text */}
      <div style={{
        position: 'absolute', right: '80px', top: '50%', transform: 'translateY(-50%)',
        textAlign: 'right', opacity: Math.min(1, spring({ frame: Math.max(0, frame - 160), fps, config: { stiffness: 180, damping: 16 } })),
      }}>
        <div style={{ fontSize: '18px', color: '#999', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'system-ui, sans-serif' }}>Apple 2026</div>
        <div style={{ fontSize: '64px', fontWeight: 900, color: '#1A1A1A', fontFamily: 'system-ui, sans-serif', lineHeight: 1 }}>4 Major</div>
        <div style={{ fontSize: '64px', fontWeight: 900, color: '#0066CC', fontFamily: 'system-ui, sans-serif', lineHeight: 1 }}>Upgrades</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── SUB-SCENE C: HERO SPEC REVEAL (frames 400-600, local 0-200) ──────────────
const SubSceneC: React.FC = () => {
  // IMPORTANT: frame here is LOCAL (0-199) inside <Sequence from={400}>
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const imgScale = interpolate(frame, [0, 200], [1.0, 1.3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const imgPanX = interpolate(frame, [0, 200], [0, -30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const specs = [
    { text: '108 MP', size: 80, color: '#FFD700', delay: 20 },
    { text: 'A20 CHIP', size: 60, color: '#FFF', delay: 50 },
    { text: '6GB RAM', size: 60, color: '#FFF', delay: 80 },
    { text: 'IP68+', size: 60, color: '#00E5FF', delay: 110 },
  ];

  const tickerText = 'iPhone 18  •  September 2026  •  Starting $899  •  ';
  const tickerOffset = -(frame * 2) % (tickerText.length * 18);

  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      {/* Ambient glow behind phone */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '800px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(255,215,0,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Large phone center-right */}
      <div style={{ position: 'absolute', top: '50%', left: '55%', transform: 'translate(-50%, -50%)' }}>
        <PhoneMockup glowColor="#FFD700" width={320} height={640}>
          <Img src={staticFile('iphone7.jpg')} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transform: `scale(${imgScale}) translateX(${imgPanX}px)`,
          }} />
        </PhoneMockup>
      </div>

      {/* SPEC SHEET label top-right */}
      <div style={{
        position: 'absolute', top: '100px', right: '100px', textAlign: 'right',
        opacity: Math.min(1, spring({ frame, fps, config: { stiffness: 180, damping: 18 } })),
      }}>
        <div style={{ fontSize: '20px', color: '#666', letterSpacing: '6px', textTransform: 'uppercase', fontFamily: 'system-ui, sans-serif' }}>SPEC SHEET</div>
        <div style={{ fontSize: '28px', color: '#888', fontFamily: 'system-ui, sans-serif', marginTop: '8px' }}>The numbers that matter</div>
      </div>

      {/* Spec list — LEFT side */}
      <div style={{ position: 'absolute', top: '200px', left: '80px', display: 'flex', flexDirection: 'column' }}>
        {specs.map((s, i) => {
          const sv = spring({ frame: Math.max(0, frame - s.delay), fps, config: { stiffness: 280, damping: 18 } });
          return (
            <div key={i} style={{
              transform: `translateX(${interpolate(sv, [0, 1], [-100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
              opacity: Math.min(1, sv),
              fontSize: `${s.size}px`, fontWeight: 900, color: s.color,
              fontFamily: 'system-ui, sans-serif', lineHeight: 1.2, marginBottom: '12px',
              textShadow: s.color === '#FFD700' ? '0 0 40px #FFD70088' : s.color === '#00E5FF' ? '0 0 30px #00E5FF88' : 'none',
            }}>
              {s.text}
            </div>
          );
        })}
      </div>

      {/* Scrolling ticker */}
      <div style={{ position: 'absolute', bottom: '40px', left: 0, width: '100%', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div style={{ display: 'inline-flex', transform: `translateX(${tickerOffset}px)` }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} style={{ fontSize: '22px', color: 'rgba(255,255,255,0.5)', fontFamily: 'system-ui, sans-serif', letterSpacing: '2px', paddingRight: '60px' }}>
              {tickerText}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── MAIN ASSEMBLY ─────────────────────────────────────────────────────────────
export const IPhone18V2Scene1: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#000', fontFamily: 'system-ui, sans-serif' }}>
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

