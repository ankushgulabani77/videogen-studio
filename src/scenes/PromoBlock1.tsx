import React from 'react';
import { 
  useCurrentFrame, 
  useVideoConfig, 
  spring, 
  interpolate, 
  AbsoluteFill
} from 'remotion';

// --- Constants & Types ---
const BG_COLOR = '#0A0A0F';
const TEXT_WHITE = '#FFFFFF';
const TEXT_MUTED = '#888888';
const DIVIDER_COLOR = '#222222';
const ACCENT_BLUE = '#3B82F6';
const ACCENT_PURPLE = '#A855F7';
const ACCENT_GREEN = '#22C55E';

const PHONE_WIDTH = 200;
const PHONE_HEIGHT = 400;
const PHONE_BORDER_RADIUS = 32;
const PHONE_SHADOW = '0 40px 80px -20px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)';

interface PhoneProps {
  index: number;
  rotation: number;
  xOffset: number;
  yOffset: number;
  scale: number;
  opacity: number;
  zIndex: number;
  children?: React.ReactNode;
}

// --- Mock UI Components ---

const PhoneFrame: React.FC<PhoneProps> = ({ 
  index, rotation, xOffset, yOffset, scale, opacity, zIndex, 
  children 
}) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    width: PHONE_WIDTH,
    height: PHONE_HEIGHT,
    borderRadius: PHONE_BORDER_RADIUS,
    backgroundColor: '#0D0D14',
    border: '1px solid #1E1E2A',
    boxShadow: PHONE_SHADOW,
    transform: `translate(-50%, -50%) translate(${xOffset}px, ${yOffset}px) scale(${scale}) rotate(${rotation}deg)`,
    top: '50%',
    left: '50%',
    opacity,
    zIndex,
    overflow: 'hidden',
    transformOrigin: 'center center',
    willChange: 'transform, opacity',
  };

  return (
    <div style={style}>
      {children}
      {/* Dynamic Sheen/Glare based on index */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 50%, rgba(255,255,255,0.01) 100%)`,
        borderRadius: PHONE_BORDER_RADIUS,
      }} />
    </div>
  );
};

const MockUI: React.FC<{ variant: 0 | 1 | 2 }> = ({ variant }) => {
  const colors = [
    { primary: ACCENT_BLUE, secondary: '#1E3A5F' },    // FinTech Dash
    { primary: ACCENT_PURPLE, secondary: '#3B1E5F' },  // AI Analytics
    { primary: ACCENT_GREEN, secondary: '#1E5F3B' },   // Health/Logistics
  ];
  const c = colors[variant];

  return (
    <div style={{ 
      padding: 24, 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 16,
      fontFamily: 'Inter, sans-serif',
      color: TEXT_WHITE,
    }}>
      {/* Status Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#666', marginBottom: 8 }}>
        <span>9:41</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <span style={{ width: 18, height: 11, background: '#333', borderRadius: 2, display: 'block' }} />
          <span style={{ width: 24, height: 11, background: '#333', borderRadius: 2, display: 'block' }} />
        </div>
      </div>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px' }}>Dashboard</div>
          <div style={{ fontSize: 13, color: '#888', marginTop: 2 }}>Last updated 2m ago</div>
        </div>
        <div style={{ 
          width: 32, height: 32, borderRadius: 10, 
          background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})`,
          boxShadow: `0 4px 16px ${c.primary}40`
        }} />
      </div>

      {/* KPI Row */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
        {['$2.4M', '12.4k', '+23.1%'].map((val, i) => (
          <div key={i} style={{ 
            flex: 1, 
            background: '#14141C', 
            border: '1px solid #1E1E2A',
            borderRadius: 16, 
            padding: '16px 12px',
            display: 'flex', flexDirection: 'column', gap: 4
          }}>
            <div style={{ fontSize: 11, color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {['Revenue', 'Users', 'Growth'][i]}
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: i === 2 ? c.primary : TEXT_WHITE }}>
              {val}
            </div>
          </div>
        ))}
      </div>

      {/* Chart Area Mock */}
      <div style={{ 
        flex: 1, 
        background: '#14141C', 
        border: '1px solid #1E1E2A',
        borderRadius: 20, 
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Grid Lines */}
        <div style={{ 
          position: 'absolute', inset: 0, 
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
        {/* Chart Line */}
        <svg viewBox="0 0 300 200" style={{ width: '100%', height: '100%', position: 'relative', zIndex: 1 }}>
          <defs>
            <linearGradient id={`grad-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c.primary} stopOpacity="0.4" />
              <stop offset="100%" stopColor={c.primary} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M0,180 L30,150 L60,160 L90,120 L120,140 L150,90 L180,110 L210,70 L240,80 L270,50 L300,40" 
            stroke={c.primary} 
            strokeWidth="2.5" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 4px 12px ' + c.primary + '80)' }}
          />
          <path 
            d="M0,180 L30,150 L60,160 L90,120 L120,140 L150,90 L180,110 L210,70 L240,80 L270,50 L300,40 L300,200 L0,200 Z" 
            fill={`url(#grad-${variant})`} 
          />
        </svg>
      </div>

      {/* Bottom Nav */}
      <div style={{ 
        display: 'flex', justifyContent: 'space-around', 
        paddingTop: 12, borderTop: '1px solid #1E1E2A'
      }}>
        {['Home', 'Analytics', 'Wallet', 'Settings'].map((label, i) => (
          <div key={label} style={{ 
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: i === 0 ? c.primary : '#555', fontSize: 10, fontWeight: 500
          }}>
            <div style={{ 
              width: 22, height: 22, 
              borderRadius: 6,
              background: i === 0 ? c.primary : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {i === 0 && <div style={{ width: 6, height: 6, borderRadius: 2, background: '#0A0A0F' }} />}
            </div>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Layout Components ---

const LeftLabel: React.FC<{ progress: number }> = ({ progress }) => {
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const y = interpolate(progress, [0, 1], [30, 0]);
  
  return (
    <div style={{
      position: 'absolute',
      left: 80,
      top: '50%',
      transform: `translateY(-50%) translateY(${y}px)`,
      opacity,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 12,
      zIndex: 10,
      willChange: 'transform, opacity',
    }}>
      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: 20,
        fontWeight: 600,
        letterSpacing: '0.4em',
        textTransform: 'uppercase',
        color: TEXT_WHITE,
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}>
        SHOWREEL 25/26
        <span style={{
          display: 'inline-block',
          width: 24,
          height: 24,
          border: '1px solid #FFF',
          borderRadius: '50%',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 10,
          fontWeight: 700,
        }}>▶</span>
      </div>
      <div style={{
        width: '100%',
        height: 1,
        background: TEXT_WHITE,
        transformOrigin: 'left center',
        transform: `scaleX(${opacity})`,
        transition: 'transform 0.6s ease-out',
      }} />
    </div>
  );
};

const TopRightSection: React.FC<{ progress: number }> = ({ progress }) => {
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const y = interpolate(progress, [0, 1], [30, 0]);

  const logos = [
    { text: 'techstars_', weight: 700 as const, style: { fontFamily: 'Inter, sans-serif', fontSize: 13 } },
    { text: 'Y Combinator', weight: 600 as const, style: { fontFamily: 'Inter, sans-serif', fontSize: 13 } },
    { text: 'andreessen horowitz', weight: 500 as const, style: { fontFamily: 'Inter, sans-serif', fontSize: 13, textTransform: 'lowercase' } },
    { text: 'AND MORE', weight: 700 as const, style: { fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#444', letterSpacing: '0.1em' } },
  ];

  return (
    <div style={{
      position: 'absolute',
      top: 80,
      right: 80,
      textAlign: 'right',
      opacity,
      transform: `translateY(${y}px)`,
      willChange: 'transform, opacity',
      maxWidth: 500,
    }}>
      <div style={{
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: TEXT_MUTED,
        marginBottom: 20,
        lineHeight: 1.4,
      }}>
        DESIGNING PRODUCTS BACKED BY TOP-TIER INVESTORS
      </div>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 16,
      }}>
        {logos.map((logo, i) => (
          <React.Fragment key={logo.text}>
            <span style={{
              ...logo.style,
              fontWeight: logo.weight,
              color: TEXT_WHITE,
              whiteSpace: 'nowrap',
            }}>{logo.text}</span>
            {i < logos.length - 1 && (
              <div style={{
                width: 1, height: 16, background: DIVIDER_COLOR, margin: '0 8px'
              }} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const StatBlock: React.FC<{ 
  value: string; 
  label: string; 
  progress: number; 
  delay?: number 
}> = ({ value, label, progress, delay = 0 }) => {
  const delayedProgress = Math.max(0, progress - delay);
  const opacity = interpolate(delayedProgress, [0, 0.3, 1], [0, 1, 1]);
  const y = interpolate(delayedProgress, [0, 1], [20, 0]);
  const scale = interpolate(delayedProgress, [0, 1], [0.9, 1]);

  return (
    <div style={{
      flex: 1,
      opacity,
      transform: `translateY(${y}px) scale(${scale})`,
      willChange: 'transform, opacity',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      minWidth: 0,
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.03em',
        color: TEXT_WHITE,
        fontFamily: 'Inter, sans-serif',
      }}>{value}</div>
      <div style={{
        marginTop: 12,
        fontSize: 14,
        color: '#666',
        lineHeight: 1.5,
        maxWidth: 200,
        fontFamily: 'Inter, sans-serif',
      }}>{label}</div>
    </div>
  );
};

const BottomRightSection: React.FC<{ progress: number }> = ({ progress }) => {
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const y = interpolate(progress, [0, 1], [30, 0]);

  return (
    <div style={{
      position: 'absolute',
      bottom: 80,
      right: 80,
      opacity,
      transform: `translateY(${y}px)`,
      willChange: 'transform, opacity',
      maxWidth: 500,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 24,
    }}>
      <div style={{
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: TEXT_MUTED,
        textAlign: 'right',
      }}>
        PHENOMENON STUDIO IN NUMBERS
      </div>
      <div style={{
        display: 'flex',
        width: '100%',
        gap: 40,
        alignItems: 'flex-start',
        position: 'relative',
      }}>
        <StatBlock 
          value="500M+" 
          label="investments raised by our clients" 
          progress={progress} 
        />
        <div style={{
          width: 1, height: '100%', background: DIVIDER_COLOR,
          alignSelf: 'stretch', minHeight: 100,
        }} />
        <StatBlock 
          value="x2" 
          label="avg projects per client — most come back" 
          progress={progress} 
          delay={0.1}
        />
      </div>
    </div>
  );
};

// --- Main Component ---

export const PromoBlock1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  // Total duration 12s = 288 frames @ 24fps
  // Text Anim: 0-30 frames
  // Phone Anim: 30-90 frames (staggered)

  // 1. Text Animation Progress (0-30 frames)
  const textProgress = spring({
    frame,
    fps,
    config: { damping: 25, stiffness: 280, mass: 0.8 },
    durationInFrames: 30,
  });

  // 2. Phone Animations (Staggered Springs)
  
  const phoneConfigs = [
    { start: 30, rotation: -6, baseY: 60, baseScale: 0.95, z: 1 },
    { start: 40, rotation: 0, baseY: 0, baseScale: 1.0, z: 2 },
    { start: 50, rotation: 6, baseY: -60, baseScale: 0.95, z: 3 },
  ];

  const phones = phoneConfigs.map((cfg, i) => {
    const spr = spring({
      frame: Math.max(0, frame - cfg.start),
      fps,
      config: { damping: 22, stiffness: 200, mass: 1 },
    });

    const entranceY = 500; // Start far bottom
    const entranceX = 300; // Start right
    const entranceScale = 0.2;
    const entranceRot = cfg.rotation + (i % 2 === 0 ? 15 : -15);

    const y = interpolate(spr, [0, 1], [entranceY, cfg.baseY]);
    const x = interpolate(spr, [0, 1], [entranceX, 0]);
    const scale = interpolate(spr, [0, 1], [entranceScale, cfg.baseScale]);
    const rotation = interpolate(spr, [0, 1], [entranceRot, cfg.rotation]);
    const opacity = interpolate(spr, [0, 0.15, 1], [0, 1, 1]);

    return (
      <PhoneFrame
        key={i}
        index={i}
        rotation={rotation}
        xOffset={x}
        yOffset={y}
        scale={scale}
        opacity={opacity}
        zIndex={cfg.z}
      >
        <MockUI variant={i as 0 | 1 | 2} />
      </PhoneFrame>
    );
  });

  return (
    <AbsoluteFill style={{ 
      backgroundColor: BG_COLOR, 
      overflow: 'hidden',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: TEXT_WHITE,
    }}>
      {/* Subtle Vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 100,
        boxShadow: 'inset 0 0 400px -100px rgba(0,0,0,0.6)',
        background: 'radial-gradient(ellipse at 50% 30%, rgba(59, 130, 246, 0.03) 0%, transparent 70%)',
      }} />

      {/* Left Label */}
      <LeftLabel progress={textProgress} />

      {/* Top Right */}
      <TopRightSection progress={textProgress} />

      {/* Bottom Right */}
      <BottomRightSection progress={textProgress} />

      {/* Center Hero Phones */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 5,
      }}>
        {phones}
      </div>
    </AbsoluteFill>
  );
};
