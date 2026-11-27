import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { PhoneMockup } from './components/PhoneMockup';
import { LabelCard } from './components/LabelCard';

// ─────────────────────────────────────────────────────────────────────────────
// FIX NOTES (all bugs from the AI-generated version, corrected):
//
// 1. <Sequence>{(f) => ...}</Sequence> → render functions NOT supported.
//    Every scene is now its own module-level component using useCurrentFrame()
// 2. `style jsx global` → REMOVED. Remotion doesn't support styled-jsx.
//    CSS animations use <style>{`@keyframes`}</style> instead
// 3. backdropFilter / filter:blur → REMOVED (not supported in Remotion renderer)
// 4. spring({ tension, friction }) → FIXED to spring({ damping, stiffness })
// 5. Math.random() in DataWall → REPLACED with deterministic seeded values
// 6. KenBurnsImage props: zoomStart/zoomEnd → startScale/endScale, panStart/End→panDirection
// 7. PhoneMockup props: screenContent → children (actual API)
// 8. SplitScreen props: leftContent/rightContent → topComponent/bottomComponent
// 9. LabelCard props: variant/size → textColor/bgColor (actual API)
// 10. staticFile('grid_dark_blue.jpg') → Replaced with pure CSS gradient bg
// 11. Text3D layers: Added position:relative to parent wrapper, layers are absolute inside
// 12. DataWall: Now uses useCurrentFrame() for deterministic scroll animation
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: Dark Grid Background (replaces missing staticFile image)
// ─────────────────────────────────────────────────────────────────────────────
const GridBg: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const { width, height } = useVideoConfig();
  const lines: React.ReactNode[] = [];
  const cols = 28;
  const rows = 16;
  for (let c = 0; c <= cols; c++) {
    lines.push(
      <line key={`v${c}`} x1={c * (width / cols)} y1={0} x2={c * (width / cols)} y2={height}
        stroke="#1e3a6e" strokeWidth={0.6} opacity={0.7} />
    );
  }
  for (let r = 0; r <= rows; r++) {
    lines.push(
      <line key={`h${r}`} x1={0} y1={r * (height / rows)} x2={width} y2={r * (height / rows)}
        stroke="#1e3a6e" strokeWidth={0.6} opacity={0.7} />
    );
  }
  // Diagonal cross-hatch
  for (let i = -4; i < cols + 4; i++) {
    const cw = width / cols * 2;
    lines.push(
      <line key={`d1-${i}`} x1={i * cw} y1={0} x2={i * cw - height} y2={height}
        stroke="#152e5c" strokeWidth={0.4} opacity={0.4} />,
      <line key={`d2-${i}`} x1={i * cw} y1={0} x2={i * cw + height} y2={height}
        stroke="#152e5c" strokeWidth={0.4} opacity={0.4} />
    );
  }
  return (
    <svg style={{ position: 'absolute', top: 0, left: 0, opacity }} width={width} height={height}>
      {lines}
    </svg>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: 3D Bold Text (fixed: proper position:relative wrapper around layers)
// ─────────────────────────────────────────────────────────────────────────────
const Text3D: React.FC<{
  text: string;
  size: number;
  weight?: number;
  color?: string;
  depthColor?: string;
  depth?: number;
}> = ({ text, size, weight = 900, color = '#fff', depthColor = '#001533', depth = 12 }) => {
  const layers = useMemo(() => Array.from({ length: depth }, (_, i) => i + 1), [depth]);

  return (
    // FIX: position:relative so that absolute children layer inside this box
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        fontSize: size,
        fontWeight: weight,
        fontFamily: 'Impact, Arial Black, sans-serif',
        letterSpacing: '-0.02em',
        lineHeight: 1,
        color,
        textShadow: `0 0 40px ${color}88, 0 0 80px ${color}44`,
      }}
    >
      {/* Visible front text */}
      <span style={{ position: 'relative', zIndex: depth }}>{text}</span>
      {/* Depth shadow layers (absolute, stacked behind) */}
      {layers.map((i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: i * 2,
            top: i * 2,
            zIndex: depth - i,
            color: depthColor,
            opacity: Math.max(0, 0.6 - i * 0.04),
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {text}
        </span>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: 4-pointed star (consistent with original video style)
// ─────────────────────────────────────────────────────────────────────────────
const StarGlyph: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const pulse = 0.9 + Math.sin(frame * 0.07) * 0.1;
  return (
    <svg style={{ position: 'absolute', left: x - 16, top: y - 16 }} width={32} height={32}>
      <polygon
        points={`16,0 ${16 + 5 * pulse},16 16,32 ${16 - 5 * pulse},16`}
        fill="#6688aa"
        opacity={0.7}
      />
    </svg>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 1: REACT + REMOTION 3D Text, camera pull-back (0–2s)
// ─────────────────────────────────────────────────────────────────────────────
const Scene1Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // FIX: spring uses damping/stiffness NOT tension/friction
  const enterSpring = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });

  // Camera pull-back: starts 2.5x, snaps to 1x
  const scale = interpolate(enterSpring, [0, 1], [2.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 8, 40, 48], [0, 1, 1, 0.8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#050814', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
      <GridBg opacity={0.8} />
      <StarGlyph x={width - 60} y={height - 55} />

      <div style={{ transform: `scale(${scale})`, opacity, textAlign: 'center' }}>
        <Text3D text="REACT" size={140} color="#61DAFB" depth={14} depthColor="#003366" />
        <div style={{ height: 6, width: 300, background: 'linear-gradient(90deg, #61DAFB, #00F3FF)', margin: '18px auto', borderRadius: 3, boxShadow: '0 0 20px #61DAFB88' }} />
        <Text3D text="+ REMOTION" size={100} color="#CC44FF" depth={11} depthColor="#330033" />
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 2: Scrolling Data Wall (2.5s–5.5s)
// FIX: Uses useCurrentFrame() for deterministic scroll. No Math.random().
// ─────────────────────────────────────────────────────────────────────────────

// Deterministic data — same values every frame (no Math.random)
const DATA_ROWS = [
  ['FPS 120', '98.4%', 'LAT 2ms',  'MEM 1.2GB', 'CPU 34%',  'GPU 78%',  'FPS 144', '100%',    'LAT 1ms',  'MEM 0.8GB', 'CPU 12%',  'GPU 91%',  'FPS 60',  '75.2%'],
  ['FPS 90',  '67.1%', 'LAT 5ms',  'MEM 1.8GB', 'CPU 55%',  'GPU 62%',  'FPS 75',  '88.0%',   'LAT 3ms',  'MEM 1.4GB', 'CPU 44%',  'GPU 70%',  'FPS 120', '90.0%'],
  ['FPS 60',  '45.0%', 'LAT 12ms', 'MEM 2.0GB', 'CPU 80%',  'GPU 45%',  'FPS 30',  '50.5%',   'LAT 8ms',  'MEM 1.6GB', 'CPU 66%',  'GPU 55%',  'FPS 144', '82.0%'],
  ['FPS 144', '100%',  'LAT 1ms',  'MEM 0.4GB', 'CPU 10%',  'GPU 99%',  'FPS 165', '99.9%',   'LAT 0ms',  'MEM 0.2GB', 'CPU 5%',   'GPU 100%', 'FPS 240', '100%' ],
  ['CPU 34%', 'GPU 78%','FPS 120', 'MEM 1.2GB', 'LAT 2ms',  '98.4%',    'CPU 55%', 'GPU 62%', 'FPS 90',   'MEM 1.8GB', 'LAT 5ms',  '67.1%',    'CPU 80%', 'GPU 45%'],
];

const HUES = [200, 160, 270, 320, 40]; // deterministic per row

const DataScrollRow: React.FC<{ rowData: string[]; rowIndex: number }> = ({ rowData, rowIndex }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const speed = 1.2 + rowIndex * 0.3;
  const direction = rowIndex % 2 === 0 ? -1 : 1;
  const offset = (frame * speed * direction) % (width * 2);

  return (
    <div style={{
      display: 'flex',
      gap: 60,
      transform: `translateX(${offset}px) skewX(-8deg)`,
      willChange: 'transform',
      color: `hsl(${HUES[rowIndex]}, 100%, 65%)`,
      fontFamily: 'monospace',
      fontSize: 30,
      fontWeight: 800,
      lineHeight: 1.9,
      textShadow: `0 0 18px hsl(${HUES[rowIndex]}, 100%, 65%)`,
      whiteSpace: 'nowrap',
    }}>
      {/* Double the items for seamless wrap */}
      {[...rowData, ...rowData].map((item, i) => (
        <span key={i} style={{ marginRight: 40 }}>{item}</span>
      ))}
    </div>
  );
};

const Scene2DataWall: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const opacity = interpolate(frame, [0, 8, 55, 64], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#050814', overflow: 'hidden', opacity }}>
      <GridBg opacity={0.3} />
      <StarGlyph x={width - 60} y={height - 55} />

      {/* Edge fade masks using gradient overlays (NOT maskImage — not supported reliably) */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '8%', height: '100%', background: 'linear-gradient(90deg, #050814, transparent)', zIndex: 10 }} />
      <div style={{ position: 'absolute', top: 0, right: 0, width: '8%', height: '100%', background: 'linear-gradient(-90deg, #050814, transparent)', zIndex: 10 }} />

      <div style={{ position: 'absolute', top: '5%', left: 0, width: '100%' }}>
        {DATA_ROWS.map((row, i) => (
          <DataScrollRow key={i} rowData={row} rowIndex={i} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 3: Split Screen — Code Editor | Browser (5s–7s)
// FIX: SplitScreen actual API → topComponent/bottomComponent (not left/right)
//      We use it in 'vertical' mode to split left=code, right=browser via CSS instead
// ─────────────────────────────────────────────────────────────────────────────

const CodeEditorPanel: React.FC = () => (
  <AbsoluteFill style={{ background: '#0D1117', fontFamily: 'monospace', fontSize: 17, lineHeight: 1.75, padding: '40px 30px', color: '#E6EDF3', overflow: 'hidden' }}>
    <div style={{ display: 'flex', gap: 8, marginBottom: 20, opacity: 0.6 }}>
      <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F57' }} />
      <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FEBC2E' }} />
      <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28C840' }} />
    </div>
    {[
      { t: 'export const ', c: '#FF7B72' },
      { t: 'Video ', c: '#79C0FF' },
      { t: '= () => {', c: '#FFA657' },
    ].map((l, i) => <span key={i} style={{ color: l.c }}>{l.t}</span>)}
    <br />
    <span style={{ color: '#79C0FF' }}>&nbsp;&nbsp;return </span>
    <span style={{ color: '#FFA657' }}>&lt;</span><span style={{ color: '#FF7B72' }}>AbsoluteFill</span><span style={{ color: '#FFA657' }}>&gt;</span>
    <br />
    <span style={{ color: '#FFA657' }}>&nbsp;&nbsp;&nbsp;&nbsp;&lt;</span><span style={{ color: '#FF7B72' }}>Sequence</span>
    <span style={{ color: '#79C0FF' }}> from</span><span style={{ color: '#E6EDF3' }}>={'{'}</span><span style={{ color: '#A5D6FF' }}>0</span><span style={{ color: '#E6EDF3' }}>{'}'}</span>
    <br />
    <span style={{ color: '#79C0FF' }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;durationInFrames</span><span style={{ color: '#E6EDF3' }}>={'{'}</span><span style={{ color: '#A5D6FF' }}>300</span><span style={{ color: '#E6EDF3' }}>{'}'}</span><span style={{ color: '#FFA657' }}>&gt;</span>
    <br />
    <span style={{ color: '#8B949E' }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'// 3D Text Layer'}</span>
    <br />
    <span style={{ color: '#FFA657' }}>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/</span><span style={{ color: '#FF7B72' }}>Sequence</span><span style={{ color: '#FFA657' }}>&gt;</span>
    <br />
    <span style={{ color: '#FFA657' }}>&nbsp;&nbsp;&lt;/</span><span style={{ color: '#FF7B72' }}>AbsoluteFill</span><span style={{ color: '#FFA657' }}>&gt;</span>
    <br />
    <span style={{ color: '#FF7B72' }}>{'};'}</span>
    <br /><br />
    <span style={{ color: '#8B949E' }}>{'// useCurrentFrame() tracks render position'}</span>
    <br />
    <span style={{ color: '#8B949E' }}>{'// spring() creates physics-based easing'}</span>
    <br />
    <span style={{ color: '#8B949E' }}>{'// interpolate() maps frame ranges to values'}</span>
  </AbsoluteFill>
);

const BrowserPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const chartProgress = interpolate(frame, [0, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const pts = [
    [0, 110], [30, 95], [60, 90], [90, 78], [120, 83],
    [150, 58], [180, 48], [210, 38], [240, 26], [270, 14],
  ];
  const visible = pts.slice(0, Math.max(2, Math.round(pts.length * chartProgress)));
  const polyline = visible.map(([x, y]) => `${x},${y}`).join(' ');
  const fill = `M${visible[0][0]},115 ` + visible.map(([x, y]) => `L${x},${y}`).join(' ') + ` L${visible[visible.length - 1][0]},115 Z`;

  return (
    <AbsoluteFill style={{ background: '#0A0A0F', display: 'flex', flexDirection: 'column' }}>
      {/* Browser chrome */}
      <div style={{ height: 42, background: '#1a1a2a', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px', borderBottom: '1px solid #2a2a4a', flexShrink: 0 }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
          <div key={i} style={{ width: 13, height: 13, borderRadius: '50%', background: c }} />
        ))}
        <div style={{ flex: 1, background: '#111122', borderRadius: 12, height: 26, marginLeft: 16,
          display: 'flex', alignItems: 'center', padding: '0 12px', color: '#555', fontSize: 12, fontFamily: 'monospace' }}>
          localhost:3000 / render
        </div>
      </div>
      {/* Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 20, gap: 12 }}>
        {/* Play bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ color: '#fff', fontSize: 18 }}>▶</span>
          <div style={{ flex: 1, height: 4, background: '#1e2a3e', borderRadius: 2, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', borderRadius: 2,
              width: `${chartProgress * 100}%`, background: '#00c8aa' }} />
          </div>
          <span style={{ color: '#666', fontSize: 12, fontFamily: 'monospace' }}>0:03</span>
        </div>
        {/* Chart */}
        <svg width="300" height="120">
          <defs>
            <linearGradient id="gFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00c8aa" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#00c8aa" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={fill} fill="url(#gFill)" />
          <polyline points={polyline} fill="none" stroke="#00c8aa" strokeWidth={2.5} strokeLinejoin="round" />
          {visible.length > 1 && (
            <circle cx={visible[visible.length - 1][0]} cy={visible[visible.length - 1][1]} r={5} fill="#00c8aa" />
          )}
        </svg>
        <div style={{ color: '#888', fontSize: 12, background: '#111122', padding: '4px 10px',
          borderRadius: 4, display: 'inline-block', width: 'fit-content' }}>Pinnat Al</div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3SplitCode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // FIX: SplitScreen API is topComponent/bottomComponent with vertical clip.
  // For left/right split, we do it manually with a flex layout instead.
  const slideIn = spring({ frame, fps, config: { damping: 20, stiffness: 110 } });
  const leftX = interpolate(slideIn, [0, 1], [-width * 0.5, 0]);
  const rightX = interpolate(slideIn, [0, 1], [width * 0.5, 0]);
  const opacity = interpolate(frame, [0, 10, 44, 48], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#050814', overflow: 'hidden', opacity }}>
      <GridBg opacity={0.25} />
      <StarGlyph x={width - 60} y={height - 55} />

      {/* Manual left/right split — avoids wrong SplitScreen prop usage */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: '51%', height: '100%',
        transform: `translateX(${leftX}px)`, overflow: 'hidden', padding: 20 }}>
        <CodeEditorPanel />
      </div>
      <div style={{ position: 'absolute', right: 0, top: 0, width: '47%', height: '100%',
        transform: `translateX(${rightX}px)`, overflow: 'hidden', padding: 20 }}>
        <BrowserPanel />
      </div>

      {/* Center divider line */}
      <div style={{ position: 'absolute', left: '51%', top: '5%', width: 2, height: '90%',
        background: 'linear-gradient(180deg, transparent, #00F3FF88, transparent)',
        transform: `scaleY(${slideIn})`, transformOrigin: 'center' }} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 4: Phones fly in on grey background (7s–8.5s)
// FIX: PhoneMockup uses `children` not `screenContent`
//      No backdropFilter. No Easing.outExpo (replaced with cubic interpolation)
// ─────────────────────────────────────────────────────────────────────────────

const PHONE_CONFIGS = [
  { xFrac: 0.05, yFrac: 0.52, rotate: -8,  scl: 0.62, delay: 0,  glow: '#3897f0', label: 'ANALYTICS' },
  { xFrac: 0.21, yFrac: 0.33, rotate: -3,  scl: 0.72, delay: 5,  glow: '#3897f0', label: 'INSTAGRAM' },
  { xFrac: 0.40, yFrac: 0.20, rotate: 0,   scl: 0.85, delay: 10, glow: '#00c8aa', label: 'DASHBOARD' },
  { xFrac: 0.63, yFrac: 0.26, rotate: 3,   scl: 0.74, delay: 5,  glow: '#4f8ef7', label: 'SOCIAL'    },
  { xFrac: 0.81, yFrac: 0.42, rotate: 7,   scl: 0.64, delay: 0,  glow: '#ff4d7d', label: 'SETTINGS'  },
];

const PhoneItem: React.FC<typeof PHONE_CONFIGS[0] & { index: number }> = ({
  xFrac, yFrac, rotate, scl, delay, glow, label
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const enter = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 16, stiffness: 130 } });
  // FIX: No Easing.outExpo — use spring value directly
  const translateY = interpolate(enter, [0, 1], [250, 0]);
  const opacity = interpolate(enter, [0, 0.3], [0, 1]);
  const phoneW = 230;
  const phoneH = 460;

  return (
    <div style={{
      position: 'absolute',
      left: xFrac * width - (phoneW * scl) / 2,
      top: yFrac * height - (phoneH * scl) / 2,
      width: phoneW,
      height: phoneH,
      transform: `scale(${scl}) rotate(${rotate}deg) translateY(${translateY}px)`,
      transformOrigin: 'center bottom',
      opacity,
    }}>
      {/* FIX: PhoneMockup uses `children` prop, not `screenContent` */}
      <PhoneMockup width={phoneW} height={phoneH} glowColor={glow}>
        <AbsoluteFill style={{
          background: `linear-gradient(160deg, #0d1a2e, #111830)`,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 16,
        }}>
          <div style={{ fontSize: 48 }}>📱</div>
          <div style={{ color: glow, fontFamily: 'monospace', fontSize: 18, fontWeight: 800, letterSpacing: 2 }}>
            {label}
          </div>
          <svg width="140" height="60">
            {[0, 20, 40, 60, 80, 100, 120].map((x, i) => {
              const h = [40, 25, 35, 18, 45, 30, 22][i];
              return <rect key={i} x={x} y={60 - h} width={14} height={h} fill={glow} opacity={0.8} rx={2} />;
            })}
          </svg>
        </AbsoluteFill>
      </PhoneMockup>
    </div>
  );
};

const Scene4Phones: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#d5dae8', overflow: 'hidden' }}>
      {/* Subtle circle blobs on grey bg */}
      {[{ cx: 0.2, cy: 0.3, r: 130 }, { cx: 0.8, cy: 0.2, r: 100 }, { cx: 0.5, cy: 0.65, r: 160 }].map((c, i) => (
        <div key={i} style={{ position: 'absolute', left: c.cx * width - c.r, top: c.cy * height - c.r,
          width: c.r * 2, height: c.r * 2, borderRadius: '50%', backgroundColor: 'rgba(190,200,225,0.45)' }} />
      ))}
      <StarGlyph x={width - 60} y={height - 55} />
      {PHONE_CONFIGS.map((p, i) => <PhoneItem key={i} {...p} index={i} />)}
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 5: Subscribe CTA — React atom + neon ring (8.5s–10s)
// FIX: Removed style jsx global, backdropFilter, CSS animations → use interpolate
//      Removed LabelCard with wrong props (variant/size) → use correct textColor/bgColor
// ─────────────────────────────────────────────────────────────────────────────

const ReactAtomSVG: React.FC<{ size: number }> = ({ size }) => {
  const frame = useCurrentFrame();
  const rotate = frame * 1.8; // deterministic rotation via frame
  const r = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <radialGradient id="atomGrad">
          <stop offset="0%" stopColor="#cc44ff" />
          <stop offset="50%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#00b8ff" />
        </radialGradient>
      </defs>
      {/* Gradient ring */}
      <circle cx={r} cy={r} r={r - 5} fill="none" stroke="url(#atomGrad)" strokeWidth={5} />
      {/* 3 orbit ellipses at 0°, 60°, 120° */}
      {[0, 60, 120].map((angle) => (
        <ellipse key={angle} cx={r} cy={r} rx={r * 0.86} ry={r * 0.3}
          fill="none" stroke="#61DAFB" strokeWidth={2.5}
          transform={`rotate(${angle + rotate} ${r} ${r})`} opacity={0.9}
        />
      ))}
      {/* Nucleus */}
      <circle cx={r} cy={r} r={9} fill="#61DAFB" />
    </svg>
  );
};

const NeonRing: React.FC = () => {
  const frame = useCurrentFrame();
  const ringDraw = interpolate(frame, [0, 28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const circumference = 2 * Math.PI * 260;
  const dashOffset = circumference * (1 - ringDraw);
  const hue = (frame * 3.5) % 360;

  return (
    <svg style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      width={600} height={480}>
      {/* Outer spinning ring */}
      <ellipse cx={300} cy={240} rx={285} ry={225}
        fill="none"
        stroke={`hsl(${hue}, 100%, 65%)`}
        strokeWidth={3.5}
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        transform="rotate(-90 300 240)"
        opacity={0.85}
      />
      {/* Inner teal dashed ring */}
      <ellipse cx={300} cy={240} rx={265} ry={210}
        fill="none"
        stroke="#00e5ff"
        strokeWidth={1.5}
        strokeDasharray={`${circumference * 0.04} ${circumference * 0.04}`}
        strokeDashoffset={-frame * 4}
        opacity={0.45}
      />
    </svg>
  );
};

const Scene5Subscribe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: { damping: 20, stiffness: 120 } });
  const cardScale = interpolate(cardEnter, [0, 1], [0.5, 1]);
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Subscribe button pulse — deterministic via frame
  const btnPulse = 1 + Math.sin(frame * 0.18) * 0.045;

  // Cursor moves toward bell icon
  const cursorX = interpolate(frame, [8, 30], [500, 660], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorY = interpolate(frame, [8, 30], [360, 405], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1525', overflow: 'hidden' }}>
      <GridBg opacity={0.55} />
      <NeonRing />
      <StarGlyph x={width - 60} y={height - 55} />

      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${cardScale})`,
        opacity, width: 460,
      }}>
        {/* Card */}
        <div style={{
          backgroundColor: '#1a2130',
          borderRadius: 22,
          border: '1.5px solid #2a3a7a',
          padding: '40px 32px 32px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22,
          boxShadow: '0 0 70px rgba(0,200,255,0.12)',
        }}>
          <ReactAtomSVG size={140} />

          {/* Button row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%', justifyContent: 'center' }}>
            {/* YouTube icon box */}
            <div style={{ width: 54, height: 54, border: '2px solid #555', borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width={28} height={20} viewBox="0 0 28 20">
                <rect x={0} y={0} width={28} height={20} rx={4} fill="none" stroke="#fff" strokeWidth={1.5} />
                <polygon points="11,4 11,16 21,10" fill="#fff" />
              </svg>
            </div>

            {/* FIX: Removed wrong LabelCard usage. Directly styled subscribe button */}
            <div style={{
              background: 'linear-gradient(90deg, #00F3FF, #00FF88)',
              borderRadius: 28, padding: '15px 32px',
              fontSize: 20, fontWeight: 800, fontFamily: 'Arial, sans-serif',
              color: '#000', transform: `scale(${btnPulse})`,
              boxShadow: '0 8px 28px rgba(0,243,255,0.4)',
              letterSpacing: 0.5,
            }}>
              Subscribe
            </div>

            {/* Bell icon box */}
            <div style={{ width: 54, height: 54, border: '2px solid #555', borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width={28} height={28} viewBox="0 0 28 28">
                <path d="M14 4 C8 4 6 9 6 13 L6 18 L22 18 L22 13 C22 9 20 4 14 4 Z"
                  fill="none" stroke="#fff" strokeWidth={1.8} />
                <line x1="4" y1="18" x2="24" y2="18" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
                <circle cx="14" cy="22" r="2.5" fill="none" stroke="#fff" strokeWidth={1.5} />
                {frame > 18 && (
                  <>
                    <line x1="24" y1="9" x2="27" y2="6" stroke="#fff" strokeWidth={1.5} opacity={0.7} />
                    <line x1="4" y1="9" x2="1" y2="6" stroke="#fff" strokeWidth={1.5} opacity={0.7} />
                  </>
                )}
              </svg>
            </div>
          </div>

          {/* FIX: LabelCards — using actual API: textColor/bgColor instead of variant/size */}
          <div style={{ display: 'flex', gap: 12 }}>
            <LabelCard text="YOUTUBE" textColor="#fff" bgColor="rgba(255,0,0,0.5)" />
            <LabelCard text="BELL" textColor="#111" bgColor="#FFCC00" />
          </div>
        </div>

        {/* Animated mouse cursor */}
        <svg style={{ position: 'absolute', left: cursorX - 360, top: cursorY - 270, pointerEvents: 'none' }}
          width={22} height={22}>
          <polygon points="0,0 0,15 5,11 8,19 10,18 7,10 13,10" fill="#fff" stroke="#333" strokeWidth={1} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ROOT: UltraGraphicDemo — 10s @ 24fps = 240 frames
// Total scenes:  57 + 64 + 48 + 36 + 35 = 240
// ─────────────────────────────────────────────────────────────────────────────
export const UltraGraphicDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#050814' }}>
      {/* Scene 1: 3D Title — frames 0–56 */}
      <Sequence from={0} durationInFrames={57}>
        <Scene1Title />
      </Sequence>

      {/* Scene 2: Data Scroll — frames 57–120 */}
      <Sequence from={57} durationInFrames={64}>
        <Scene2DataWall />
      </Sequence>

      {/* Scene 3: Split Code+Browser — frames 121–168 */}
      <Sequence from={121} durationInFrames={48}>
        <Scene3SplitCode />
      </Sequence>

      {/* Scene 4: Phone Showcase — frames 169–204 */}
      <Sequence from={169} durationInFrames={36}>
        <Scene4Phones />
      </Sequence>

      {/* Scene 5: Subscribe CTA — frames 205–240 */}
      <Sequence from={205} durationInFrames={35}>
        <Scene5Subscribe />
      </Sequence>
    </AbsoluteFill>
  );
};

