import React from 'react';
import { useCurrentFrame, useVideoConfig, Sequence, spring, interpolate, AbsoluteFill } from 'remotion';

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const scaleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const textScale = interpolate(scaleSpring, [0, 1], [0.3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subOpacity = interpolate(frame, [80, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glowIntensity = interpolate(scaleSpring, [0, 1], [0, 60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
      opacity, textAlign: 'center', padding: '60px', boxSizing: 'border-box'
    }}>
      <span style={{
        fontSize: '100px', fontWeight: '900', color: '#FFFFFF', lineHeight: 1.05,
        textTransform: 'uppercase', letterSpacing: '-3px',
        transform: `scale(${textScale})`, transformOrigin: 'center center',
        textShadow: `0 0 ${glowIntensity}px #00FF9D, 0 0 ${glowIntensity * 2}px #00FF9D`,
      }}>
        THE MASSIVE<br />WEALTH SHIFT
      </span>
      <span style={{
        marginTop: '40px', fontSize: '36px', color: '#FFD700', fontWeight: '600',
        letterSpacing: '6px', textTransform: 'uppercase', opacity: subOpacity,
        textShadow: '0 0 20px #FFD700'
      }}>
        2026: THE YEAR EVERYTHING CHANGES
      </span>
    </AbsoluteFill>
  );
};

interface DataBarProps {
  label: string;
  value: number;
  unit: string;
  color: string;
  startFrame: number;
  endFrame: number;
}

const DataBar: React.FC<DataBarProps> = ({ label, value, unit, color, startFrame, endFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const displayValue = interpolate(frame, [startFrame, endFrame], [0, value], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelOpacity = interpolate(frame, [startFrame - 10, startFrame + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const rawSpringFrame = frame - startFrame;
  const springVal = rawSpringFrame > 0
    ? spring({ frame: rawSpringFrame, fps, config: { damping: 14, stiffness: 180 } })
    : 0;
  const easedProgress = Math.min(1, Math.max(0, springVal));

  return (
    <div style={{
      width: '100%', marginBottom: '50px', opacity: labelOpacity,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <span style={{ fontSize: '30px', fontWeight: '700', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '2px' }}>
          {label}
        </span>
        <span style={{ 
          fontSize: '36px', fontWeight: '800', color: color,
          fontFamily: 'monospace'
        }}>
          {Number.isInteger(value) ? Math.floor(displayValue).toLocaleString() : displayValue.toFixed(1)}{unit}
        </span>
      </div>
      <div style={{ 
        width: '100%', height: '18px', background: 'rgba(255,255,255,0.08)', borderRadius: '9px', overflow: 'hidden',
      }}>
        <div style={{
          width: `${easedProgress * 100}%`, height: '100%', background: color, borderRadius: '9px',
          boxShadow: `0 0 20px ${color}`,
        }} />
      </div>
    </div>
  );
};

const DataBarsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 40], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
      padding: '80px 70px', boxSizing: 'border-box', opacity,
    }}>
      <div style={{ 
        textAlign: 'center', marginBottom: '70px',
        transform: `translateY(${titleY}px)`,
      }}>
        <span style={{ 
          fontSize: '52px', fontWeight: '800', color: '#00FF9D', textTransform: 'uppercase', 
          letterSpacing: '4px', textShadow: '0 0 30px #00FF9D'
        }}>
          THE NUMBERS DON'T LIE
        </span>
      </div>
      <div style={{ width: '100%' }}>
        <DataBar label="Global Wealth" value={454} unit="T" color="#00FF9D" startFrame={20} endFrame={120} />
        <DataBar label="Top 1% Share" value={44} unit="%" color="#FFD700" startFrame={80} endFrame={180} />
        <DataBar label="Crypto Market" value={3.2} unit="T" color="#FF0055" startFrame={140} endFrame={240} />
      </div>
    </AbsoluteFill>
  );
};

interface FloatingCardProps {
  title: string;
  stat: string;
  detail: string;
  accentColor: string;
  delay: number;
  topOffset: number;
}

const FloatingCard: React.FC<FloatingCardProps> = ({ title, stat, detail, accentColor, delay, topOffset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - delay;

  const ySpring = localFrame > 0 ? spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 180 } }) : 0;
  const yPos = interpolate(ySpring, [0, 1], [120, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = localFrame > 0 ? interpolate(localFrame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const scale = interpolate(ySpring, [0, 1], [0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      transform: `translateY(${yPos}px) scale(${scale})`,
      opacity, marginBottom: '30px', width: '100%',
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${accentColor}18 0%, rgba(10,10,26,0.9) 100%)`,
        border: `2px solid ${accentColor}60`, borderRadius: '24px', padding: '40px',
        boxShadow: `0 0 40px ${accentColor}30`,
      }}>
        <div style={{ 
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px',
        }}>
          <span style={{ 
            fontSize: '26px', fontWeight: '700', textTransform: 'uppercase', 
            letterSpacing: '2px', color: accentColor,
          }}>
            {title}
          </span>
          <span style={{ 
            fontSize: '52px', fontWeight: '800', color: accentColor, fontFamily: 'monospace',
            textShadow: `0 0 20px ${accentColor}`
          }}>
            {stat}
          </span>
        </div>
        <span style={{ 
          fontSize: '22px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5,
          display: 'block'
        }}>
          {detail}
        </span>
      </div>
    </div>
  );
};

const RevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 40], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
      padding: '60px 60px', boxSizing: 'border-box', opacity,
    }}>
      <div style={{ 
        textAlign: 'center', marginBottom: '40px',
        transform: `translateY(${titleY}px)`,
      }}>
        <span style={{ 
          fontSize: '50px', fontWeight: '800', color: '#FF0055', textTransform: 'uppercase', 
          letterSpacing: '4px', textShadow: '0 0 30px #FF0055'
        }}>
          KEY DRIVERS
        </span>
      </div>
      <div style={{ width: '100%' }}>
        <FloatingCard 
          title="AI Automation" stat="$15.7T" detail="Projected global GDP boost from AI by 2030. Wealth concentration accelerating."
          accentColor="#00FF9D" delay={0} topOffset={0}
        />
        <FloatingCard 
          title="Digital Assets" stat="3.2B" detail="Users onboarded to tokenized economies. Borderless value transfer reshaping banking."
          accentColor="#FFD700" delay={50} topOffset={0}
        />
        <FloatingCard 
          title="Wealth Transfer" stat="$84T" detail="Boomers passing assets to Gen Z/Millennials — the largest generational handover ever."
          accentColor="#FF0055" delay={100} topOffset={0}
        />
      </div>
    </AbsoluteFill>
  );
};

const PulseButton: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const pulseCycle = (frame % 60) / 60;
  const pulseScale = 1 + Math.sin(pulseCycle * Math.PI * 2) * 0.04;
  const rippleScale = interpolate(pulseCycle, [0, 1], [1, 2.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rippleOpacity = interpolate(pulseCycle, [0, 0.4, 1], [0.6, 0, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const entranceSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const entranceScale = interpolate(entranceSpring, [0, 1], [0.4, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const entranceOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      position: 'relative', display: 'inline-flex', justifyContent: 'center', alignItems: 'center',
      transform: `scale(${entranceScale * pulseScale})`,
      opacity: entranceOpacity, transformOrigin: 'center center'
    }}>
      {/* Ripple ring */}
      <div style={{
        position: 'absolute', width: '100%', height: '100%',
        borderRadius: '60px', border: `3px solid #00FF9D`,
        transform: `scale(${rippleScale})`,
        opacity: rippleOpacity,
      }} />
      {/* Button */}
      <div style={{
        padding: '28px 70px', fontSize: '34px', fontWeight: '800',
        color: '#0A0A1A', background: 'linear-gradient(90deg, #00FF9D, #00CC7D)',
        border: 'none', borderRadius: '60px', textTransform: 'uppercase',
        letterSpacing: '4px', boxShadow: '0 0 50px #00FF9D, 0 0 100px #00FF9D50',
        fontFamily: 'sans-serif',
      }}>
        SUBSCRIBE FOR ALERTS
      </div>
    </div>
  );
};

const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [0, 40], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
      padding: '80px', boxSizing: 'border-box', opacity, textAlign: 'center'
    }}>
      <div style={{ 
        maxWidth: '900px', marginBottom: '70px',
        transform: `translateY(${textY}px)`,
      }}>
        <span style={{ 
          fontSize: '60px', fontWeight: '900', color: '#FFFFFF', lineHeight: 1.1,
          textTransform: 'uppercase', letterSpacing: '-2px', display: 'block', marginBottom: '24px',
          textShadow: '0 0 40px #FF0055'
        }}>
          DON'T GET LEFT BEHIND
        </span>
        <span style={{ 
          fontSize: '28px', color: 'rgba(255,255,255,0.7)', fontWeight: '300', lineHeight: 1.6,
          display: 'block'
        }}>
          The wealth shift is happening now. Join 500,000+ subscribers tracking the biggest transfer of value in history.
        </span>
      </div>
      <PulseButton />
      <div style={{ 
        marginTop: '50px',
      }}>
        <span style={{ 
          fontSize: '22px', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px',
          textTransform: 'uppercase'
        }}>
          Tap the button · Turn on notifications · Stay ahead
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const DataShort30s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A1A', fontFamily: 'sans-serif' }}>
      {/* Ambient glow blobs */}
      <div style={{
        position: 'absolute', top: '10%', left: '-20%', width: '900px', height: '900px',
        background: 'radial-gradient(circle, rgba(0,255,157,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '-20%', width: '900px', height: '900px',
        background: 'radial-gradient(circle, rgba(255,0,85,0.07) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />

      <Sequence from={0} durationInFrames={200}>
        <HookScene />
      </Sequence>
      <Sequence from={200} durationInFrames={300}>
        <DataBarsScene />
      </Sequence>
      <Sequence from={500} durationInFrames={250}>
        <RevealScene />
      </Sequence>
      <Sequence from={750} durationInFrames={150}>
        <CtaScene />
      </Sequence>
    </AbsoluteFill>
  );
};
