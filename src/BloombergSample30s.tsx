import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  OffthreadVideo,
  Easing,
} from 'remotion';
import { css } from '@emotion/css';

// ==========================================
// CONFIG & CONSTANTS
// ==========================================
const FPS = 30;
const DURATION_IN_FRAMES = 30 * FPS; // 30 seconds
const WIDTH = 1920;
const HEIGHT = 1080;

// Color Palette (Bloomberg Terminal / Dark Premium)
const COLORS = {
  bg: '#0A0E17',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0B0C9',
  accent: '#FFB800', // Bloomberg Yellow
  accentDim: 'rgba(255, 184, 0, 0.15)',
  danger: '#FF4D4D',
  grid: 'rgba(255, 255, 255, 0.06)',
  cardBg: 'rgba(16, 24, 40, 0.85)',
  border: 'rgba(255, 255, 255, 0.08)',
};

// B-Roll Assets
const BROLLS = {
  1: staticFile('broll_earth_orbit.mp4'),
  2: staticFile('broll_servers.mp4'),
  3: staticFile('broll_rocket.mp4'),
  4: staticFile('broll_satellite.mp4'),
  5: staticFile('broll_space_closing.mp4'),
};

// Chart Data
const CHART_DATA = [
  { year: '2020', value: 220, label: '220 TWh' },
  { year: '2022', value: 280, label: '280 TWh' },
  { year: '2024', value: 415, label: '415 TWh' },
  { year: '2026', value: 620, label: '600+ TWh' }, // Projected
];
const MAX_CHART_VALUE = 700;

// ==========================================
// UTILITY HOOKS & COMPONENTS
// ==========================================

// Ken Burns Effect Hook
const useKenBurns = (startScale = 1.05, endScale = 1.15, duration = DURATION_IN_FRAMES) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], [startScale, endScale], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const x = interpolate(frame, [0, duration], [-10, 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, duration], [-20, 20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return { scale, x, y };
};

// Premium Vignette Overlay
const Vignette = () => (
  <div
    style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      pointerEvents: 'none',
      background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)',
      zIndex: 10,
    }}
  />
);

// Dynamic Gradient Text Mask
const GradientText = ({ children, className, style = {} }: any) => (
  <div
    className={css`
      background: linear-gradient(90deg, ${COLORS.textPrimary} 0%, ${COLORS.accent} 50%, ${COLORS.textSecondary} 100%);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      background-size: 200% auto;
      animation: shimmer 6s linear infinite;
      ${className}
    `}
    style={style}
  >
    {children}
    <style>{`
      @keyframes shimmer {
        to { background-position: 200% center; }
      }
    `}</style>
  </div>
);

// Spring Animated Container (Entrance)
const SpringReveal = ({ children, delay = 0, y = 40, scale = 0.96, config = { damping: 20, stiffness: 180 }, style = {} }: any) => {
  const frame = useCurrentFrame();
  const ySpring = spring({ frame: frame - delay, fps: FPS, config });
  const opacitySpring = spring({ frame: frame - delay, fps: FPS, config: { damping: 25, stiffness: 200 } });
  
  const transform = interpolate(ySpring, [0, 1], [y, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scaleVal = interpolate(ySpring, [0, 1], [scale, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = interpolate(opacitySpring, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        ...style,
        opacity,
        transform: `translate3d(0, ${transform}px, 0) scale(${scaleVal})`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
};

// Count Up Number Component
const CountUp = ({ endValue, suffix = '', decimals = 0, delay = 0, duration = 60, style = {} }: any) => {
  const frame = useCurrentFrame();
  const progress = spring({ frame: frame - delay, fps: FPS, config: { damping: 22, stiffness: 150 } });
  const currentVal = interpolate(progress, [0, 1], [0, endValue], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  
  return (
    <GradientText style={{ ...style, fontVariantNumeric: 'tabular-nums' }}>
      {currentVal.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}{suffix}
    </GradientText>
  );
};

// ==========================================
// SCENE COMPONENTS
// ==========================================

// --- SCENE 1: TITLE ---
const Scene1 = () => {
  const { width, height } = useVideoConfig();
  const kenBurns = useKenBurns(1.08, 1.18);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: COLORS.bg, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
      <OffthreadVideo
        src={BROLLS[1]}
        style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: `translate(-50%, -50%) translate3d(${kenBurns.x}px, ${kenBurns.y}px, 0) scale(${kenBurns.scale})`,
          width: '100%', height: '100%',
          minWidth: width, minHeight: height,
          filter: 'contrast(1.1) brightness(0.45) saturate(0.8)',
        }}
      />
      <Vignette />
      
      <SpringReveal delay={10} y={60} style={{ zIndex: 20, textAlign: 'center', padding: '0 80px' }}>
        <div style={{ 
          fontSize: '14px', 
          letterSpacing: '6px', 
          textTransform: 'uppercase', 
          color: COLORS.accent, 
          fontWeight: 600,
          marginBottom: '24px',
          textShadow: '0 0 20px rgba(255, 184, 0, 0.3)',
        }}>
          BLOOMBERG ORIGINALS
        </div>
        <h1 style={{ 
          fontSize: 'clamp(60px, 8vw, 110px)', 
          fontWeight: 800, 
          lineHeight: 1.05, 
          margin: 0, 
          color: COLORS.textPrimary,
          textShadow: '0 4px 40px rgba(0,0,0,0.5), 0 0 60px rgba(0,0,0,0.4)',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}>
          The AI Energy Crisis
        </h1>
        <SpringReveal delay={20} y={30} style={{ marginTop: '24px' }}>
          <div style={{ 
            fontSize: 'clamp(24px, 3vw, 36px)', 
            fontWeight: 300, 
            color: COLORS.textSecondary,
            letterSpacing: '1px',
            textShadow: '0 2px 20px rgba(0,0,0,0.5)',
          }}>
            When the Cloud Runs on Coal
          </div>
        </SpringReveal>
      </SpringReveal>

      {/* Bottom Source Bar */}
      <SpringReveal delay={60} y={20} style={{ position: 'absolute', bottom: '60px', left: '50%', transform: 'translateX(-50%)', zIndex: 20, display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, #FFB800, transparent)' }} />
        <span style={{ fontSize: '12px', color: COLORS.textSecondary, letterSpacing: '2px', textTransform: 'uppercase' }}>IEA Global Electricity Report 2024</span>
        <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, #FFB800, transparent)' }} />
      </SpringReveal>
    </div>
  );
};

// --- SCENE 2: STAT CARD ---
const Scene2 = () => {
  const { width, height } = useVideoConfig();
  const kenBurns = useKenBurns(1.05, 1.12);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: COLORS.bg, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <OffthreadVideo
        src={BROLLS[2]}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(-50%, -50%) translate3d(${kenBurns.x}px, ${kenBurns.y}px, 0) scale(${kenBurns.scale})`,
          width: '100%', height: '100%', minWidth: width, minHeight: height,
          filter: 'contrast(1.15) brightness(0.35) saturate(0.6) hue-rotate(-10deg)',
        }}
      />
      <Vignette />

      <SpringReveal delay={15} y={50} style={{ zIndex: 20, width: '100%', maxWidth: '900px', padding: '0 60px' }}>
        {/* Top Label */}
        <div style={{ 
          display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px',
          fontSize: '13px', textTransform: 'uppercase', letterSpacing: '3px', color: COLORS.accent, fontWeight: 600
        }}>
          <div style={{ width: '40px', height: '2px', background: COLORS.accent, borderRadius: '1px', boxShadow: `0 0 8px ${COLORS.accent}` }} />
          GLOBAL DEMAND SNAPSHOT
        </div>

        {/* Main Stat Card */}
        <div style={{ 
          background: COLORS.cardBg, 
          border: `1px solid ${COLORS.border}`, 
          borderRadius: '16px', 
          padding: '48px 64px', 
          backdropFilter: 'blur(20px)',
          boxShadow: '0 32px 80px -20px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.02) inset',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Accent Top Border */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${COLORS.accent}, #FF6B00, ${COLORS.danger})` }} />
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <CountUp endValue={415} suffix=" TWh" delay={10} duration={80} style={{ fontSize: '96px', fontWeight: 700, lineHeight: 1, letterSpacing: '-3px' }} />
              <div style={{ marginTop: '12px', fontSize: '18px', color: COLORS.textSecondary, fontWeight: 400, maxWidth: '400px' }}>
                Annual Data Center Electricity Consumption <span style={{ color: COLORS.accent }}> (2024)</span>
              </div>
            </div>
            
            <div style={{ textAlign: 'right', minWidth: '220px' }}>
              <div style={{ fontSize: '14px', color: COLORS.textSecondary, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '2px' }}>vs. National Usage</div>
              <GradientText style={{ fontSize: '36px', fontWeight: 600, lineHeight: 1.2 }}>
                {">"} France (410 TWh)
              </GradientText>
              <div style={{ marginTop: '8px', fontSize: '13px', color: COLORS.danger, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                <span style={{width: '8px', height: '8px', borderRadius: '50%', background: COLORS.danger, animation: 'pulse 1.5s infinite' }} />
                +1.2% Above France Total
              </div>
            </div>
          </div>
        </div>
      </SpringReveal>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.9); } }
      `}</style>
    </div>
  );
};

// --- SCENE 3: ANIMATED BAR CHART ---
const ChartBars = () => {
  const frame = useCurrentFrame();
  const chartStartFrame = 15; // Delay entry
  
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '280px', width: '100%', paddingTop: '20px' }}>
      {CHART_DATA.map((d, i) => {
        const barDelay = chartStartFrame + i * 12;
        const growProgress = spring({ frame: frame - barDelay, fps: FPS, config: { damping: 22, stiffness: 120 } });
        const height = interpolate(growProgress, [0, 1], [0, (d.value / MAX_CHART_VALUE) * 280], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const labelOpacity = interpolate(growProgress, [0.7, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        
        const isProjected = i === 3;
        const barColor = isProjected 
          ? `linear-gradient(180deg, ${COLORS.danger}88, ${COLORS.danger}cc)` 
          : `linear-gradient(180deg, ${COLORS.accent}44, ${COLORS.accent}ee)`;
        const borderColor = isProjected ? COLORS.danger : COLORS.accent;

        return (
          <React.Fragment key={d.year}>
            <div style={{ 
              display: 'flex', flexDirection: 'column', alignItems: 'center', width: '180px',
              opacity: labelOpacity,
            }}>
              {/* Value Label (Floats on top) */}
              <div style={{ 
                position: 'relative', zIndex: 5, marginBottom: '8px', 
                transform: `translateY(${interpolate(growProgress, [0, 1], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`
              }}>
                <CountUp endValue={d.value} delay={barDelay + 20} duration={40} style={{ fontSize: '28px', fontWeight: 700, color: isProjected ? COLORS.danger : COLORS.accent, textShadow: `0 0 15px ${isProjected ? COLORS.danger : COLORS.accent}88` }} />
              </div>
              
              {/* Bar Container */}
              <div style={{ 
                width: '70px', height: '280px', 
                background: 'rgba(255,255,255,0.03)', 
                borderRadius: '12px 12px 0 0', 
                overflow: 'hidden', 
                position: 'relative',
                border: `1px solid ${COLORS.border}`,
                boxShadow: `inset 0 -2px 10px rgba(0,0,0,0.5), 0 0 20px ${borderColor}22`,
              }}>
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  height: `${height}px`,
                  background: barColor,
                  borderRadius: '10px 10px 0 0',
                  borderTop: `1px solid ${borderColor}88`,
                  boxShadow: `0 -4px 20px ${borderColor}44`,
                  transition: 'height 0.1s linear', // Smooth interpolation fallback
                }} />
                {/* Projected Pattern Overlay */}
                {isProjected && (
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `repeating-linear-gradient(45deg, transparent, transparent 6px, ${COLORS.danger}11 6px, ${COLORS.danger}11 12px)`, pointerEvents: 'none', opacity: 0.5 }} />
                )}
              </div>
              
              {/* Year Label */}
              <div style={{ marginTop: '16px', fontSize: '16px', fontWeight: 500, color: COLORS.textPrimary, letterSpacing: '1px' }}>
                {d.year}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

const Scene3 = () => {
  const { width, height } = useVideoConfig();
  const kenBurns = useKenBurns(1.03, 1.1); // Subtle zoom

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: COLORS.bg, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
      <OffthreadVideo
        src={BROLLS[3]}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(-50%, -50%) translate3d(${kenBurns.x}px, ${kenBurns.y}px, 0) scale(${kenBurns.scale})`,
          width: '100%', height: '100%', minWidth: width, minHeight: height,
          filter: 'contrast(1.1) brightness(0.3) saturate(0.5)',
        }}
      />
      <Vignette />

      <SpringReveal delay={10} y={40} style={{ zIndex: 20, width: '100%', maxWidth: '1100px', padding: '0 80px', color: COLORS.textPrimary }}>
        <div style={{ 
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px', paddingBottom: '16px',
          borderBottom: `1px solid ${COLORS.border}`
        }}>
          <div>
            <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '3px', color: COLORS.accent, fontWeight: 600, marginBottom: '8px' }}>
              TRAJECTORY ANALYSIS
            </div>
            <h2 style={{ fontSize: '42px', fontWeight: 700, margin: 0, lineHeight: 1.1, letterSpacing: '-1px' }}>
              Consumption Doubling Every <GradientText style={{ fontWeight: 800 }}>4 Years</GradientText>
            </h2>
          </div>
          <div style={{ textAlign: 'right', color: COLORS.textSecondary, fontSize: '14px' }}>
            Source: IEA / SemiAnalysis Projections
          </div>
        </div>

        <ChartBars />

        {/* X-Axis Grid Lines / Reference */}
        <div style={{ 
          display: 'flex', justifyContent: 'space-between', marginTop: '16px', padding: '0 35px',
          position: 'relative',
        }}>
           {[0, 150, 300, 450, 600].map(v => (
             <div key={v} style={{ textAlign: 'center', color: COLORS.grid, fontSize: '11px', fontVariantNumeric: 'tabular-nums' }}>
               {v} TWh
             </div>
           ))}
        </div>
        
        {/* Insight Callout */}
        <SpringReveal delay={80} y={20} style={{ marginTop: '32px', padding: '20px 24px', background: 'rgba(255, 184, 0, 0.08)', border: `1px solid ${COLORS.accent}33`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORS.accent, boxShadow: `0 0 12px ${COLORS.accent}`, animation: 'pulse 2s infinite' }} />
          <div style={{ fontSize: '15px', lineHeight: 1.5, color: COLORS.textSecondary }}>
            <span style={{ color: COLORS.textPrimary, fontWeight: 600 }}>2026 Projection:</span> AI inference load expected to drive 40%+ CAGR. Grid interconnect queues now exceed 2,000 GW globally.
          </div>
        </SpringReveal>
      </SpringReveal>
    </div>
  );
};

// --- SCENE 4: COMPOSITE GRID (THE RESOURCE PROBLEM) ---
const FactorCard = ({ title, metric, description, icon, delay, accentColor }: any) => (
  <SpringReveal delay={delay} y={40} scale={0.95}>
    <div style={{ 
      background: COLORS.cardBg, 
      border: `1px solid ${COLORS.border}`, 
      borderRadius: '16px', 
      padding: '32px', 
      height: '100%',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      backdropFilter: 'blur(20px)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    }}>
      {/* Accent Left Bar */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: `linear-gradient(180deg, ${accentColor}, ${accentColor}00)` }} />
      
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ 
            width: '44px', height: '44px', borderRadius: '12px', 
            background: `rgba(255, 255, 255, 0.05)`, // Simpler bg
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `1px solid ${accentColor}44`
          }}>
            {icon}
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: COLORS.textPrimary, margin: 0 }}>{title}</h3>
        </div>
        <CountUp endValue={metric.value} suffix={metric.suffix} delay={delay + 10} duration={50} style={{ fontSize: '40px', fontWeight: 700, color: accentColor, lineHeight: 1, letterSpacing: '-1px' }} />
      </div>
      <p style={{ fontSize: '14px', lineHeight: 1.6, color: COLORS.textSecondary, margin: 0 }}>{description}</p>
    </div>
  </SpringReveal>
);

const Scene4 = () => {
  const { width, height } = useVideoConfig();
  const kenBurns = useKenBurns(1.04, 1.1);

  const factors = [
    { 
      title: 'COOLING SYSTEMS', 
      metric: { value: 40, suffix: '%' }, 
      description: 'Liquid cooling adoption accelerating. Immersion cooling cuts PUE to 1.03 but adds CapEx.', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/><line x1="12" y1="8.35" x2="12" y2="21.35"/></svg>, 
      delay: 10, 
      accentColor: '#00D4FF' 
    },
    { 
      title: 'POWER GRID', 
      metric: { value: 2.5, suffix: ' TW' }, 
      description: 'Global grid investment gap. US interconnection queue: 2.6 TW waiting. Permitting >5 years.', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/><line x1="8" y1="6" x2="8" y2="18"/></svg>, 
      delay: 22, 
      accentColor: '#FFB800' 
    },
    { 
      title: 'RENEWABLES MATCH', 
      metric: { value: 22, suffix: '%' }, 
      description: 'Only 22% of new DC demand met by new renewables 2023. Risk of gas peaker lock-in.', 
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>, 
      delay: 34, 
      accentColor: '#22C55E' 
    },
  ];

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: COLORS.bg, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
      <OffthreadVideo
        src={BROLLS[4]}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(-50%, -50%) translate3d(${kenBurns.x}px, ${kenBurns.y}px, 0) scale(${kenBurns.scale})`,
          width: '100%', height: '100%', minWidth: width, minHeight: height,
          filter: 'contrast(1.1) brightness(0.25) saturate(0.4)',
        }}
      />
      <Vignette />

      <SpringReveal delay={5} y={30} style={{ zIndex: 20, width: '100%', maxWidth: '1200px', padding: '0 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '3px', color: COLORS.accent, fontWeight: 600, marginBottom: '12px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '30px', height: '1px', background: `linear-gradient(90deg, transparent, ${COLORS.accent})` }} />
            THE RESOURCE TRILEMMA
            <div style={{ width: '30px', height: '1px', background: `linear-gradient(90deg, ${COLORS.accent}, transparent)` }} />
          </div>
          <h2 style={{ fontSize: '42px', fontWeight: 700, margin: 0, lineHeight: 1.1, letterSpacing: '-1px', color: COLORS.textPrimary }}>
            Three Constraints <GradientText style={{ fontWeight: 800 }}>Throttling Scale</GradientText>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {factors.map((f, i) => (
            <FactorCard key={f.title} {...f} />
          ))}
        </div>
      </SpringReveal>
    </div>
  );
};

// --- SCENE 5: CLOSING ---
const Scene5 = () => {
  const { width, height } = useVideoConfig();
  const kenBurns = useKenBurns(1.05, 1.12);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: COLORS.bg, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
      <OffthreadVideo
        src={BROLLS[5]}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(-50%, -50%) translate3d(${kenBurns.x}px, ${kenBurns.y}px, 0) scale(${kenBurns.scale})`,
          width: '100%', height: '100%', minWidth: width, minHeight: height,
          filter: 'contrast(1.2) brightness(0.4) saturate(0.7)',
        }}
      />
      {/* Heavy Vignette for text readability */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.95) 100%)', zIndex: 5 }} />
      
      <SpringReveal delay={20} y={50} style={{ zIndex: 20, textAlign: 'center', padding: '0 100px' }}>
        <div style={{ 
          fontSize: 'clamp(56px, 7vw, 96px)', 
          fontWeight: 800, 
          lineHeight: 1.05, 
          marginBottom: '24px', 
          color: COLORS.textPrimary,
          textShadow: '0 8px 60px rgba(0,0,0,0.6)',
          letterSpacing: '-2px',
        }}>
          The question is not
          <br />
          <GradientText style={{ display: 'inline' }}>IF AI will solve this.</GradientText>
        </div>
        
        <SpringReveal delay={30} y={30} style={{ display: 'inline-block' }}>
          <div style={{ 
            fontSize: 'clamp(48px, 6vw, 80px)', 
            fontWeight: 800, 
            lineHeight: 1.1, 
            color: COLORS.textPrimary,
            textShadow: '0 8px 60px rgba(0,0,0,0.6)',
            letterSpacing: '-1.5px',
          }}>
            It&apos;s <span style={{ color: COLORS.accent }}>WHO</span> will pay.
          </div>
        </SpringReveal>

        <SpringReveal delay={70} y={20} style={{ marginTop: '48px', opacity: 0.7 }}>
          <div style={{ 
            fontSize: '16px', 
            letterSpacing: '4px', 
            textTransform: 'uppercase', 
            color: COLORS.textSecondary, 
            fontWeight: 500,
            display: 'inline-flex', alignItems: 'center', gap: '16px'
          }}>
            <div style={{ width: '60px', height: '1px', background: `linear-gradient(90deg, transparent, ${COLORS.border}, transparent)` }} />
            BLOOMBERG ORIGINALS
            <div style={{ width: '60px', height: '1px', background: `linear-gradient(90deg, transparent, ${COLORS.border}, transparent)` }} />
          </div>
        </SpringReveal>
      </SpringReveal>
    </div>
  );
};

// ==========================================
// MAIN COMPOSITION
// ==========================================

export const BloombergSample30s: React.FC & { config?: any } = () => {
  // Scene Timings (Frames)
  // Total: 900 frames (30s)
  const sc1End = 180;   // 0 - 6s
  const sc2End = 360;   // 6 - 12s
  const sc3End = 570;   // 12 - 19s
  const sc4End = 750;   // 19 - 25s
  // sc5: 25 - 30s (150 frames)

  return (
    <>
      <Sequence from={0} durationInFrames={sc1End} name="Scene 1 - Title">
        <Scene1 />
      </Sequence>
      
      <Sequence from={sc1End} durationInFrames={sc2End - sc1End} name="Scene 2 - Stat Card">
        <Scene2 />
      </Sequence>

      <Sequence from={sc2End} durationInFrames={sc3End - sc2End} name="Scene 3 - Chart">
        <Scene3 />
      </Sequence>

      <Sequence from={sc3End} durationInFrames={sc4End - sc3End} name="Scene 4 - Grid">
        <Scene4 />
      </Sequence>

      <Sequence from={sc4End} durationInFrames={DURATION_IN_FRAMES - sc4End} name="Scene 5 - Closing">
        <Scene5 />
      </Sequence>
    </>
  );
};

// Remotion Config Export
BloombergSample30s.config = {
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  durationInFrames: DURATION_IN_FRAMES,
  defaultProps: {},
};
