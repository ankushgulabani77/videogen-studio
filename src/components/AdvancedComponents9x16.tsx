// AdvancedComponents9x16.tsx
// All vertical/portrait UI primitives for YouTube Shorts / Instagram Reels / TikTok
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  Video,
  staticFile,
} from 'remotion';
import React from 'react';

// ============================================
// VERTICAL LIQUID TRANSITION
// ============================================
export const VerticalLiquidTransition: React.FC<{
  progress: number;
  color?: string;
  direction?: 'up' | 'down' | 'center-out';
}> = ({ progress, color = '#000000', direction = 'center-out' }) => {
  const getClipPath = () => {
    switch (direction) {
      case 'center-out': {
        const radius = interpolate(progress, [0, 1], [0, 150]);
        return `circle(${radius}% at 50% 50%)`;
      }
      case 'up': {
        const upPos = interpolate(progress, [0, 1], [100, 0]);
        return `polygon(0 ${upPos}%, 100% ${upPos}%, 100% 100%, 0 100%)`;
      }
      case 'down': {
        const downPos = interpolate(progress, [0, 1], [0, 100]);
        return `polygon(0 0, 100% 0, 100% ${downPos}%, 0 ${downPos}%)`;
      }
      default:
        return 'circle(0% at 50% 50%)';
    }
  };
  return (
    <AbsoluteFill
      style={{
        background: color,
        clipPath: getClipPath(),
      }}
    />
  );
};

// ============================================
// MOBILE-OPTIMISED VIDEO BACKGROUND
// Handles 16:9 source footage in 9:16 canvas via centre-crop
// ============================================
export const MobileVideoBackground: React.FC<{
  src: string;
  overlay?: 'dark' | 'warm' | 'cold' | 'vibrant' | 'light';
  volume?: number;
}> = ({ src, overlay = 'dark', volume = 0 }) => {
  const overlays: Record<string, string> = {
    dark:    'linear-gradient(180deg,rgba(0,5,15,0.25),rgba(0,0,0,0.35))',
    warm:    'linear-gradient(180deg,rgba(30,15,0,0.15),rgba(10,5,0,0.25))',
    cold:    'linear-gradient(180deg,rgba(0,15,35,0.15),rgba(0,8,25,0.25))',
    vibrant: 'linear-gradient(180deg,rgba(30,0,30,0.15),rgba(0,20,50,0.25))',
    light:   'linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.15))',
  };
  const isImage = src.match(/\.(jpeg|jpg|gif|png)$/) != null;
  return (
    <AbsoluteFill>
      {isImage ? (
        <Img
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      ) : (
        <Video
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          volume={volume}
          muted={volume === 0}
        />
      )}
      <div style={{ position: 'absolute', inset: 0, background: overlays[overlay] }} />
    </AbsoluteFill>
  );
};

// ============================================
// MOBILE PARTICLE UNIVERSE
// ============================================
interface MobileParticle {
  x: number; y: number; z: number;
  size: number; speed: number; opacity: number; color: string;
}

export const MobileParticleUniverse: React.FC<{
  particleCount?: number;
  type?: 'stars' | 'data' | 'money' | 'mixed';
  speed?: number;
}> = ({ particleCount = 60, type = 'mixed', speed = 1 }) => {
  const frame = useCurrentFrame();

  const particles = React.useMemo<MobileParticle[]>(() => {
    return Array.from({ length: particleCount }, () => {
      const t = type === 'mixed'
        ? (['star', 'data', 'money'] as const)[Math.floor(Math.random() * 3)]
        : type === 'stars' ? 'star' : type === 'data' ? 'data' : 'money';
      return {
        x: Math.random() * 1080,
        y: Math.random() * 1920,
        z: Math.random() * 1000,
        size: 3 + Math.random() * 8,
        speed: (0.5 + Math.random() * 1.5) * speed,
        opacity: 0.4 + Math.random() * 0.6,
        color: t === 'star' ? '#ffffff' : t === 'data' ? '#00FFFF' : '#FFD700',
      };
    });
  }, [particleCount, type]);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {particles.map((p, i) => {
        const z = p.z + frame * p.speed;
        const adj = ((z % 1000) - 500) / 500;
        const scale = interpolate(adj, [-1, 1], [0.1, 2.5]);
        const opacity = interpolate(Math.abs(adj), [0, 1], [p.opacity, 0]);
        const x = p.x + (p.x - 540) * adj * 0.3;
        const y = p.y + (p.y - 960) * adj * 0.3;
        return (
          <div key={i} style={{
            position: 'absolute', left: x, top: y,
            width: p.size * scale, height: p.size * scale,
            borderRadius: '50%', background: p.color, opacity,
            boxShadow: `0 0 ${15 * scale}px ${p.color}`,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================
// VERTICAL KINETIC TEXT
// ============================================
export const VerticalKineticText: React.FC<{
  text: string;
  size?: number;
  color?: string;
  assembleDelay?: number;
  stacked?: boolean;
}> = ({ text, size = 80, color = '#FFD700', assembleDelay = 0, stacked = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');

  if (stacked) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 15 }}>
        {words.map((word, wi) => {
          const prog = spring({ frame: frame - assembleDelay - wi * 8, fps, config: { damping: 100, stiffness: 200 } });
          return (
            <div key={wi} style={{
              transform: `translateY(${interpolate(prog, [0, 1], [-100, 0])}px)`,
              opacity: prog,
              fontFamily: 'Impact, sans-serif',
              fontSize: size, fontWeight: 900, color,
              textShadow: `0 0 30px ${color}, 0 4px 15px rgba(0,0,0,0.9)`,
              letterSpacing: 3, textAlign: 'center',
            }}>{word}</div>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, padding: '0 20px' }}>
      {text.split('').map((letter, i) => {
        const prog = spring({ frame: frame - assembleDelay - i * 2, fps, config: { damping: 100, stiffness: 200 } });
        return (
          <div key={i} style={{
            transform: `translateY(${interpolate(prog, [0, 1], [-80, 0])}px) rotate(${interpolate(prog, [0, 1], [-180, 0])}deg)`,
            opacity: prog,
            fontFamily: 'Impact, sans-serif',
            fontSize: size, fontWeight: 900, color,
            textShadow: `0 0 25px ${color}`, display: 'inline-block',
          }}>{letter === ' ' ? '\u00A0' : letter}</div>
        );
      })}
    </div>
  );
};

// ============================================
// VERTICAL STAT CARD
// ============================================
export const VerticalStatCard: React.FC<{
  value: string; label: string; sublabel?: string;
  color: string; icon: string; delay?: number;
}> = ({ value, label, sublabel, color, icon, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame: frame - delay, fps, config: { damping: 100, stiffness: 200 } });
  const opacity = interpolate(frame - delay, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const isZero = value === '0' || value === '$0';

  return (
    <div style={{
      transform: `scale(${scale})`, opacity,
      background: `linear-gradient(180deg,${color}15 0%,${color}25 100%)`,
      border: `4px solid ${color}`, borderRadius: 30,
      padding: '50px 40px', width: '90%', maxWidth: 900,
      boxShadow: `0 20px 60px ${color}40, 0 0 80px ${color}20`,

    }}>
      <div style={{ fontSize: 100, textAlign: 'center', marginBottom: 25, filter: `drop-shadow(0 0 20px ${color})` }}>{icon}</div>
      <div style={{
        fontSize: 120, fontWeight: 900,
        color: isZero ? '#666' : color,
        fontFamily: 'Impact, sans-serif', textAlign: 'center', marginBottom: 15,
        textShadow: isZero ? 'none' : `0 0 30px ${color}`, letterSpacing: 5,
      }}>{value}</div>
      <div style={{ fontSize: 38, color: '#fff', fontWeight: 700, textAlign: 'center', marginBottom: sublabel ? 10 : 0, textTransform: 'uppercase', letterSpacing: 3 }}>{label}</div>
      {sublabel && <div style={{ fontSize: 24, color: '#aaa', textAlign: 'center', fontWeight: 500 }}>{sublabel}</div>}
    </div>
  );
};

// ============================================
// MOBILE LENS FLARE
// ============================================
export const MobileLensFlare: React.FC<{
  x: number; y: number; intensity?: number; color?: string;
}> = ({ x, y, intensity = 1, color = '#FFD700' }) => {
  const frame = useCurrentFrame();
  const flicker = 0.85 + Math.sin(frame * 0.1) * 0.15;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <div style={{
        position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`,
        width: 500, height: 500, transform: 'translate(-50%,-50%)',
        background: `radial-gradient(circle,${color}${Math.floor(intensity * flicker * 160).toString(16).padStart(2,'0')} 0%,transparent 70%)`,

      }} />
      <div style={{
        position: 'absolute', left: `${x * 100}%`, top: 0,
        width: 3, height: '100%',
        background: `linear-gradient(180deg,transparent,${color}${Math.floor(intensity * 0.4 * 255).toString(16).padStart(2,'0')},transparent)`,
        opacity: flicker, transform: 'translateX(-50%)',
      }} />
    </AbsoluteFill>
  );
};

// ============================================
// VERTICAL LIGHT LEAK
// ============================================
export const VerticalLightLeak: React.FC<{
  position?: 'top' | 'bottom' | 'left' | 'right';
  color?: string; intensity?: number;
}> = ({ position = 'top', color = '#FF6B6B', intensity = 0.5 }) => {
  const frame = useCurrentFrame();
  const flicker = 0.7 + Math.sin(frame * 0.05) * 0.3;
  const positions: Record<string, React.CSSProperties> = {
    top:    { top: '-30%', left: 0, right: 0, height: '50%' },
    bottom: { bottom: '-30%', left: 0, right: 0, height: '50%' },
    left:   { left: '-40%', top: 0, bottom: 0, width: '50%' },
    right:  { right: '-40%', top: 0, bottom: 0, width: '50%' },
  };
  return (
    <div style={{
      position: 'absolute', ...positions[position],
      background: `radial-gradient(ellipse,${color} 0%,transparent 70%)`,
      opacity: intensity * flicker, mixBlendMode: 'screen',
      pointerEvents: 'none',
    }} />
  );
};

// ============================================
// MOBILE TEXT
// ============================================
export const MobileText: React.FC<{
  children: string;
  size?: 'small' | 'medium' | 'large' | 'huge';
  weight?: 'normal' | 'bold' | 'black';
  effect?: 'fade' | 'glow';
  delay?: number;
}> = ({ children, size = 'medium', weight = 'bold', effect = 'fade', delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sizes = { small: 42, medium: 58, large: 72, huge: 110 };
  const weights = { normal: 600, bold: 700, black: 900 };
  const opacity = spring({ frame: frame - delay, fps, config: { damping: 100, stiffness: 200 } });
  const y = interpolate(frame - delay, [0, 25], [40, 0], { extrapolateRight: 'clamp' });
  return (
    <div style={{ opacity, transform: `translateY(${y}px)`, padding: '0 40px' }}>
      <div style={{
        fontFamily: '"Montserrat", Arial, sans-serif',
        fontSize: sizes[size], fontWeight: weights[weight],
        color: '#fff', textAlign: 'center', lineHeight: 1.35,
        textShadow: effect === 'glow'
          ? '0 0 35px rgba(255,255,255,0.7), 0 5px 25px rgba(0,0,0,0.95)'
          : '0 5px 30px rgba(0,0,0,0.95)',
        letterSpacing: 0.8,
      }}>{children}</div>
    </div>
  );
};
