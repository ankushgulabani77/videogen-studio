import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

const Block1_Hook_Content: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // ==========================================
  // PHASE 1: LEADERBOARD (Frames 0 - 96)
  // ==========================================
  const isPhase1 = frame < 96;
  const p1Progress = interpolate(frame, [0, 96], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  
  // Card Dimensions
  const cardH = 110;
  const cardGap = 16;
  const itemH = cardH + cardGap;
  const cards = [
    { rank: 1, name: 'SET INDIA', stat: '177B Views', color: '#FF0000' },
    { rank: 2, name: 'VLAD & NIKI', stat: '84B Views', color: '#FF6B00' },
    { rank: 3, name: 'KIDS DIANA SHOW', stat: '82B Views', color: '#FFD700' },
    { rank: 4, name: 'LIKE NASTYA', stat: '76B Views', color: '#FF44AA' },
    { rank: 5, name: 'PewDiePie', stat: '28B Views', color: '#FF003C' },
    { rank: 6, name: 'MrBeast', stat: '26B Views', color: '#00F3FF' },
    { rank: 7, name: 'YOU', stat: '0 VIEWS', color: '#FF003C', isYou: true },
  ];
  const totalContentH = cards.length * itemH;
  const targetIndex = cards.length - 1; // Last card (YOU)
  const targetY = - (targetIndex * itemH) + (height / 2) - (cardH / 2);
  const scrollY = interpolate(p1Progress, [0, 0.95, 1], [0, targetY, targetY], { easing: (t) => 1 - Math.pow(1 - t, 3) }); // Ease out cubic

  // ==========================================
  // PHASE 2: TICKING CLOCK (Frames 96 - 168)
  // ==========================================
  const isPhase2 = frame >= 96 && frame < 168;
  const p2Frame = frame - 96;
  const p2Progress = interpolate(p2Frame, [0, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  
  // Timer: 1:59 (119s) -> 0:47 (47s) over 3 seconds real time (72 frames)
  const totalSecs = interpolate(p2Progress, [0, 1], [119, 47]);
  const mins = Math.floor(totalSecs / 60);
  const secs = Math.floor(totalSecs % 60);
  const timerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  
  // Gauge Needle: -90deg (left) -> 90deg (right) with jitter
  const baseNeedleAngle = interpolate(p2Progress, [0, 1], [-90, 90]);
  const needleJitter = (Math.sin(p2Frame * 0.5) + Math.sin(p2Frame * 0.7)) * 3 * p2Progress; // Increases jitter
  const needleAngle = baseNeedleAngle + needleJitter;

  // ==========================================
  // PHASE 3: GATEKEEPERS (Frames 168 - 240)
  // ==========================================
  const isPhase3 = frame >= 168;
  const p3Frame = frame - 168;
  const p3Progress = interpolate(p3Frame, [0, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Text Flash: "THAT MOST CREATORS"
  const textFlashOpacity = interpolate(p3Frame, [0, 10, 30, 72], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // Door Open: Frames 225-240 (p3Frame 57-72)
  const doorOpenProgress = interpolate(p3Frame, [57, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const doorRotation = doorOpenProgress * -90; // Rotate left door -90deg, right +90deg
  // White Flash Overlay
  const whiteFlashOpacity = interpolate(p3Frame, [57, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#0A0A0F', width, height, overflow: 'hidden', position: 'relative' }}>

      {/* ==========================================
          PHASE 1 RENDER
          ========================================== */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isPhase1 ? 1 : 0,
          pointerEvents: 'none',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingTop: height / 2,
        }}
      >
        <div
          style={{
            transform: `translateY(${scrollY}px)`,
            willChange: 'transform',
            display: 'flex',
            flexDirection: 'column',
            gap: cardGap,
            alignItems: 'center',
          }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              style={{
                width: 700,
                height: cardH,
                background: card.isYou ? 'linear-gradient(90deg, #1A0A1A, #111)' : '#141414',
                border: card.isYou ? '2px solid #FF003C' : '1px solid #222',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '0 30px',
                boxShadow: card.isYou ? '0 0 40px #FF003C44, inset 0 0 60px #FF003C11' : '0 10px 30px #00000088',
                transition: 'box-shadow 0.3s',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900, color: '#444', width: 50, textAlign: 'right', fontFamily: 'monospace' }}>{card.rank}.</div>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: card.color, boxShadow: `0 0 20px ${card.color}88` }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#fff', fontFamily: 'Impact, sans-serif', letterSpacing: '0.02em' }}>{card.name}</div>
                <div style={{ fontSize: 20, color: '#888', fontFamily: 'monospace', marginTop: 4 }}>{card.stat}</div>
              </div>
              {card.isYou && (
                <div style={{ fontSize: 18, fontWeight: 700, color: '#FF003C', background: 'rgba(255,0,60,0.1)', padding: '8px 16px', borderRadius: 8, border: '1px solid #FF003C', animation: 'pulse 1s infinite' }}>
                  TARGET
                </div>
              )}
            </div>
          ))}
        </div>
        <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
      </div>

      {/* ==========================================
          PHASE 2 RENDER
          ========================================== */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isPhase2 ? 1 : 0,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 40,
          background: '#050505',
        }}
      >
        {/* Timer */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#FF003C', letterSpacing: '0.2em', marginBottom: 8, textTransform: 'uppercase' }}>TIME REMAINING</div>
          <div
            style={{
              fontSize: 140,
              fontWeight: 900,
              fontFamily: '"JetBrains Mono", monospace',
              color: '#FF003C',
              textShadow: '0 0 60px #FF003C, 0 0 100px #FF003C',
              letterSpacing: '0.05em',
              lineHeight: 1,
              animation: 'timerPulse 0.5s infinite alternate',
            }}
          >
            {timerText}
          </div>
        </div>

        {/* Pressure Gauge */}
        <svg width="500" height="300" viewBox="0 0 500 300" style={{ filter: 'drop-shadow(0 0 30px #FF003C44)' }}>
          <defs>
            <linearGradient id="gaugeArcGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#00F3FF" />
              <stop offset="50%" stopColor="#FFD700" />
              <stop offset="100%" stopColor="#FF003C" />
            </linearGradient>
            <linearGradient id="needleGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF003C" />
              <stop offset="100%" stopColor="#FF4466" />
            </linearGradient>
          </defs>
          {/* Track */}
          <path d="M 50 220 A 170 170 0 0 1 450 220" stroke="#1a1a1a" strokeWidth="20" fill="none" strokeLinecap="round" />
          {/* Colored Arc */}
          <path d="M 50 220 A 170 170 0 0 1 450 220" stroke="url(#gaugeArcGrad)" strokeWidth="20" fill="none" strokeLinecap="round" strokeDasharray="1068" strokeDashoffset="0" />
          {/* Ticks */}
          <g stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.6">
            {[0, 25, 50, 75, 100].map(v => {
              const angle = -180 + (v/100)*180; const rad = angle*Math.PI/180;
              const r1=170, r2=150; const cx=250, cy=220;
              return <line key={v} x1={cx+r1*Math.cos(rad)} y1={cy+r1*Math.sin(rad)} x2={cx+r2*Math.cos(rad)} y2={cy+r2*Math.sin(rad)} strokeWidth={3} />;
            })}
          </g>
          {/* Labels */}
          <g fontFamily="monospace" fontSize="16" fill="#aaa" textAnchor="middle" dominantBaseline="middle">
             {[0, 50, 100].map(v => {
              const angle = -180 + (v/100)*180; const rad = angle*Math.PI/180;
              const r=120; const cx=250, cy=220;
              return <text key={v} x={cx+r*Math.cos(rad)} y={cy+r*Math.sin(rad)}>{v}%</text>;
            })}
          </g>
          {/* Needle */}
          <g transform={`rotate(${needleAngle}, 250, 220)`}>
            <polygon points="250,220 246,60 254,60" fill="url(#needleGrad)" style={{ filter: 'drop-shadow(0 0 10px #FF003C)' }} />
            <circle cx="250" cy="220" r="12" fill="#111" stroke="#00F3FF" strokeWidth="2" />
            <circle cx="250" cy="220" r="5" fill="#FF003C" />
          </g>
          {/* Label */}
          <text x="250" y="270" textAnchor="middle" fontFamily="monospace" fontSize="18" fill="#FF003C" fontWeight="bold">ALGORITHM PRESSURE</text>
        </svg>
        <style>{`@keyframes timerPulse { from { transform: scale(1); text-shadow: 0 0 60px #FF003C; } to { transform: scale(1.01); text-shadow: 0 0 80px #FF003C, 0 0 120px #FF003C; } }`}</style>
      </div>

      {/* ==========================================
          PHASE 3 RENDER
          ========================================== */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isPhase3 ? 1 : 0,
          pointerEvents: 'none',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: '#FAFAFA', // Stark White
          perspective: '1000px',
        }}
      >
        {/* Guards */}
        <div style={{ position: 'absolute', left: 80, top: '50%', transform: 'translateY(-50%)', zIndex: 5 }}>
          <GuardSilhouette />
        </div>
        <div style={{ position: 'absolute', right: 80, top: '50%', transform: 'translateY(-50%) scaleX(-1)', zIndex: 5 }}>
          <GuardSilhouette />
        </div>

        {/* Door */}
        <div style={{ position: 'relative', zIndex: 10, display: 'flex' }}>
          {/* Left Door */}
          <div style={{
            width: 200, height: 450,
            background: '#FFFFFF',
            border: '2px solid #DDD',
            boxShadow: 'inset 0 0 60px #00000011, 0 20px 60px #00000022',
            borderRadius: '0 8px 8px 0',
            transformOrigin: 'left center',
            transform: `rotateY(${doorRotation}deg)`,
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            position: 'relative',
            display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingRight: 20,
          }}>
            <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#FF003C', boxShadow: '0 0 20px #FF003C' }} />
          </div>
          {/* Right Door */}
          <div style={{
            width: 200, height: 450,
            background: '#FFFFFF',
            border: '2px solid #DDD',
            boxShadow: 'inset 0 0 60px #00000011, 0 20px 60px #00000022',
            borderRadius: '8px 0 0 8px',
            transformOrigin: 'right center',
            transform: `rotateY(${-doorRotation}deg)`,
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            position: 'relative',
            display: 'flex', justifyContent: 'flex-start', alignItems: 'center', paddingLeft: 20,
          }}>
            <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#FF003C', boxShadow: '0 0 20px #FF003C' }} />
          </div>
        </div>

        {/* Light Burst from Door Gap */}
        <div style={{
          position: 'absolute',
          left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
          width: doorOpenProgress * 2000, height: doorOpenProgress * 2000,
          background: 'radial-gradient(circle, #FFFFFF 0%, #FF003C00 70%)',
          borderRadius: '50%',
          opacity: doorOpenProgress,
          pointerEvents: 'none',
          zIndex: 9,
          filter: 'blur(100px)', // Allowed on divs for light burst
        }} />

        {/* Flash Text */}
        <div
          style={{
            position: 'absolute',
            bottom: 100, left: '50%', transform: 'translateX(-50%)',
            fontSize: 52, fontWeight: 900, fontFamily: 'Impact, sans-serif',
            color: '#FF00FF', letterSpacing: '0.05em',
            textShadow: '0 0 40px #FF00FF, 0 0 80px #FF00FF',
            opacity: textFlashOpacity,
            whiteSpace: 'nowrap',
            zIndex: 20,
          }}
        >
          THAT MOST CREATORS
        </div>
      </div>

      {/* Global White Flash Overlay (Phase 3 End) */}
      <AbsoluteFill
        style={{
          background: '#FFFFFF',
          opacity: whiteFlashOpacity,
          pointerEvents: 'none',
          zIndex: 100,
        }}
      />
    </AbsoluteFill>
  );
};

const GuardSilhouette: React.FC = () => (
  <svg width="100" height="400" viewBox="0 0 100 400" fill="#111" style={{ filter: 'drop-shadow(0 0 20px #000)' }}>
    <ellipse cx="50" cy="60" rx="25" ry="30" /> {/* Head/Helmet */}
    <rect x="30" y="90" width="40" height="15" rx="2" /> {/* Neck */}
    <path d="M 20 105 L 10 250 L 40 250 Z" /> {/* Left Arm/Body */}
    <path d="M 80 105 L 90 250 L 60 250 Z" /> {/* Right Arm/Body */}
    <rect x="35" y="105" width="30" height="180" rx="5" /> {/* Torso */}
    <rect x="35" y="285" width="12" height="115" rx="3" /> {/* Left Leg */}
    <rect x="53" y="285" width="12" height="115" rx="3" /> {/* Right Leg */}
    <rect x="40" y="130" width="20" height="10" rx="2" fill="#FF003C" opacity="0.8" /> {/* Badge */}
  </svg>
);

export const Block1_Hook = Block1_Hook_Content;
