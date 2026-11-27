// AdvancedComponents.tsx
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
} from 'remotion';
import React from 'react';

// ============================================
// LIQUID MORPH TRANSITION
// ============================================
export const LiquidTransition: React.FC<{
  progress: number;
  color?: string;
  direction?: 'left' | 'right' | 'up' | 'down' | 'radial';
}> = ({ progress, color = '#000000', direction = 'radial' }) => {
  const getClipPath = () => {
    switch (direction) {
      case 'radial': {
        const radius = interpolate(progress, [0, 1], [0, 150]);
        return `circle(${radius}% at 50% 50%)`;
      }
      case 'left': {
        const leftPos = interpolate(progress, [0, 1], [0, 100]);
        return `polygon(0 0, ${leftPos}% 0, ${leftPos}% 100%, 0 100%)`;
      }
      case 'right': {
        const rightPos = interpolate(progress, [0, 1], [100, 0]);
        return `polygon(${rightPos}% 0, 100% 0, 100% 100%, ${rightPos}% 100%)`;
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
    <AbsoluteFill style={{ background: color, clipPath: getClipPath() }} />
  );
};

// ============================================
// GLITCH TRANSITION
// ============================================
export const GlitchTransition: React.FC<{
  progress: number;
  intensity?: number;
}> = ({ progress, intensity = 1 }) => {
  const glitchActive = progress > 0 && progress < 1;
  const sliceCount = 20;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {glitchActive &&
        Array.from({ length: sliceCount }).map((_, i) => {
          const offset = (Math.sin(i * 7.3) - 0.5) * 100 * intensity * progress * (1 - progress);
          const height = 1080 / sliceCount;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: i * height,
                left: offset,
                right: -offset,
                height,
                background: i % 2 === 0 ? '#FF0000' : '#00FFFF',
                opacity: 0.25,
                mixBlendMode: 'screen',
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};

// ============================================
// PARTICLE UNIVERSE SYSTEM
// ============================================
export const ParticleUniverse: React.FC<{
  particleCount?: number;
  particleType?: 'stars' | 'data' | 'money' | 'mixed';
  speed?: number;
}> = ({ particleCount = 100, particleType = 'mixed', speed = 1 }) => {
  const frame = useCurrentFrame();

  const particles = React.useMemo(() => {
    return Array.from({ length: particleCount }, (_, i) => {
      const types = ['star', 'data', 'money', 'glow'] as const;
      const pType =
        particleType === 'mixed'
          ? types[i % 4]
          : particleType === 'stars'
          ? 'star'
          : particleType === 'data'
          ? 'data'
          : 'money';
      return {
        x: (i * 197.3) % 1920,
        y: (i * 113.7) % 1080,
        z: (i * 71.1) % 1000,
        size: 2 + (i % 6),
        speed: (0.5 + (i % 3) * 0.5) * speed,
        opacity: 0.3 + (i % 7) * 0.1,
        color:
          pType === 'star'
            ? '#ffffff'
            : pType === 'data'
            ? '#00FFFF'
            : pType === 'money'
            ? '#FFD700'
            : '#FF00FF',
        pType,
      };
    });
  }, [particleCount, particleType, speed]);

  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      {particles.map((particle, i) => {
        const z = ((particle.z + frame * particle.speed) % 1000 - 500) / 500;
        const scale = interpolate(z, [-1, 1], [0.1, 2]);
        const opacity = interpolate(Math.abs(z), [0, 1], [particle.opacity, 0]);
        const x = particle.x + (particle.x - 960) * z * 0.5;
        const y = particle.y + (particle.y - 540) * z * 0.5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: particle.size * scale,
              height: particle.size * scale,
              borderRadius: particle.pType === 'star' ? '50%' : '30%',
              background: particle.color,
              opacity,
              boxShadow: `0 0 ${8 * scale}px ${particle.color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================
// KINETIC TYPOGRAPHY
// ============================================
export const KineticTypography: React.FC<{
  text: string;
  assembleDelay?: number;
}> = ({ text, assembleDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const letters = text.split('');

  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 5 }}>
      {letters.map((letter, i) => {
        const delay = assembleDelay + i * 2;
        const progress = spring({ frame: frame - delay, fps, config: { damping: 100, stiffness: 200 } });
        const y = interpolate(progress, [0, 1], [-100, 0]);
        return (
          <div
            key={i}
            style={{
              transform: `translateY(${y}px)`,
              opacity: progress,
              fontFamily: '"Bebas Neue", Impact, sans-serif',
              fontSize: 120,
              fontWeight: 900,
              color: '#FFD700',
              textShadow: '0 0 20px #FFD700, 6px 6px 0 #000',
              display: 'inline-block',
            }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </div>
        );
      })}
    </div>
  );
};

// ============================================
// 3D ROTATING STATISTICS CARD
// ============================================
export const RotatingStatCard: React.FC<{
  frontValue: string;
  frontLabel: string;
  backValue: string;
  backLabel: string;
  color: string;
  icon: string;
  rotationDelay?: number;
}> = ({ frontValue, frontLabel, backValue, backLabel, color, icon, rotationDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - rotationDelay, fps, config: { damping: 100, stiffness: 200 } });
  const rotateY = interpolate(progress, [0, 1], [0, 180]);

  const faceStyle: React.CSSProperties = {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    background: `linear-gradient(135deg, ${color}20 0%, ${color}40 100%)`,
    border: `3px solid ${color}`,
    borderRadius: 20,
    padding: 40,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: `0 20px 60px ${color}40`,
  };

  return (
    <div style={{ perspective: 1000, width: 400, height: 300 }}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: `rotateY(${rotateY}deg)`,
        }}
      >
        <div style={faceStyle}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>{icon}</div>
          <div style={{ fontSize: 72, fontWeight: 900, color, fontFamily: 'Impact, sans-serif', textShadow: `0 0 20px ${color}` }}>{frontValue}</div>
          <div style={{ fontSize: 20, color: '#aaa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 2, marginTop: 8 }}>{frontLabel}</div>
        </div>
        <div style={{ ...faceStyle, transform: 'rotateY(180deg)', background: `linear-gradient(135deg, ${color}40 0%, ${color}60 100%)` }}>
          <div style={{ fontSize: 52, fontWeight: 900, color: '#fff', fontFamily: 'Impact, sans-serif', textAlign: 'center' }}>{backValue}</div>
          <div style={{ fontSize: 20, color: '#fff', fontWeight: 600, marginTop: 12, textAlign: 'center' }}>{backLabel}</div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// TIMELINE VISUALIZATION
// ============================================
export const TimelineVisualization: React.FC<{
  startYear: number;
  endYear: number;
  currentProgress: number;
  events?: Array<{ year: number; label: string }>;
}> = ({ startYear, endYear, currentProgress, events = [] }) => {
  const years = endYear - startYear + 1;
  return (
    <div style={{ width: '80%', height: 200, position: 'relative', padding: '40px 0' }}>
      <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }} />
      <div style={{ position: 'absolute', top: '50%', left: 0, width: `${currentProgress * 100}%`, height: 4, background: 'linear-gradient(90deg,#FFD700,#FF4444)', borderRadius: 2, boxShadow: '0 0 20px #FFD700' }} />
      {Array.from({ length: years }).map((_, i) => {
        const year = startYear + i;
        const position = (i / (years - 1)) * 100;
        const isActive = currentProgress >= position / 100;
        return (
          <div key={year} style={{ position: 'absolute', left: `${position}%`, top: '50%', transform: 'translate(-50%,-50%)' }}>
            <div style={{ width: isActive ? 20 : 12, height: isActive ? 20 : 12, background: isActive ? '#FFD700' : '#666', borderRadius: '50%', border: `3px solid ${isActive ? '#fff' : '#333'}`, boxShadow: isActive ? '0 0 20px #FFD700' : 'none' }} />
            <div style={{ position: 'absolute', top: 40, left: '50%', transform: 'translateX(-50%)', fontSize: 24, fontWeight: 700, color: isActive ? '#FFD700' : '#666', fontFamily: 'Impact, sans-serif' }}>{year}</div>
          </div>
        );
      })}
      {events.map((event, i) => {
        const position = ((event.year - startYear) / (years - 1)) * 100;
        const isActive = currentProgress >= position / 100;
        return (
          <div key={i} style={{ position: 'absolute', left: `${position}%`, top: i % 2 === 0 ? -60 : 120, transform: 'translateX(-50%)', opacity: isActive ? 1 : 0 }}>
            <div style={{ background: 'rgba(255,215,0,0.2)', border: '2px solid #FFD700', borderRadius: 10, padding: '8px 16px', fontSize: 14, color: '#fff', fontWeight: 600, whiteSpace: 'nowrap' }}>{event.label}</div>
          </div>
        );
      })}
    </div>
  );
};

// ============================================
// HEARTBEAT PULSE
// ============================================
export const HeartbeatPulse: React.FC<{ children: React.ReactNode; bpm?: number; intensity?: number }> = ({ children, bpm = 60, intensity = 1 }) => {
  const frame = useCurrentFrame();
  const fps = useVideoConfig().fps;
  const framesPerBeat = fps / (bpm / 60);
  const beatProgress = (frame % framesPerBeat) / framesPerBeat;
  let scale = 1;
  if (beatProgress < 0.1) scale = 1 + (beatProgress / 0.1) * 0.15 * intensity;
  else if (beatProgress < 0.2) scale = 1.15 - ((beatProgress - 0.1) / 0.1) * 0.1 * intensity;
  return <div style={{ transform: `scale(${scale})` }}>{children}</div>;
};

// ============================================
// NEURAL NETWORK ANIMATION (SVG)
// ============================================
export const NeuralNetworkViz: React.FC<{ nodeCount?: number; color?: string }> = ({ nodeCount = 40, color = '#00FFFF' }) => {
  const frame = useCurrentFrame();
  const nodes = React.useMemo(() => {
    return Array.from({ length: nodeCount }, (_, i) => ({
      x: (i * 197.3 + 50) % 1820 + 50,
      y: (i * 113.7 + 50) % 980 + 50,
      size: 4 + (i % 6),
      connections: Array.from({ length: 3 }, (__, j) => (i + j * 7 + 3) % nodeCount),
    }));
  }, [nodeCount]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="1920" height="1080" style={{ position: 'absolute', opacity: 0.5 }}>
        {nodes.map((node, i) =>
          node.connections.map((ti) => {
            const t = nodes[ti];
            const opacity = 0.15 + 0.1 * Math.sin((frame * 0.05) + i * 0.3);
            return <line key={`${i}-${ti}`} x1={node.x} y1={node.y} x2={t.x} y2={t.y} stroke={color} strokeWidth="1" opacity={opacity} />;
          })
        )}
        {nodes.map((node, i) => {
          const pulse = 1 + 0.3 * Math.sin((frame * 0.05) + i * 0.2);
          return (
            <g key={i}>
              <circle cx={node.x} cy={node.y} r={node.size * pulse * 2} fill={color} opacity={0.15} />
              <circle cx={node.x} cy={node.y} r={node.size} fill={color} opacity={0.7} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================
// DATA STREAM (Matrix Style)
// ============================================
export const DataStream: React.FC<{ columnCount?: number; speed?: number; color?: string }> = ({ columnCount = 30, speed = 1, color = '#00FF00' }) => {
  const frame = useCurrentFrame();
  const columns = React.useMemo(() => Array.from({ length: columnCount }, (_, i) => ({ speed: 2 + (i % 4), offset: (i * 113) % 1080 })), [columnCount]);
  const chars = '0123456789ABCDEF';

  return (
    <AbsoluteFill style={{ overflow: 'hidden', fontFamily: 'monospace', pointerEvents: 'none', opacity: 0.3 }}>
      {columns.map((col, i) => {
        const y = ((frame * col.speed * speed) + col.offset) % 1280;
        return (
          <div key={i} style={{ position: 'absolute', left: (i / columnCount) * 1920, top: y - 200, fontSize: 18, color, textShadow: `0 0 8px ${color}`, opacity: interpolate(y, [0, 200, 1080, 1280], [0, 0.8, 0.8, 0]) }}>
            {Array.from({ length: 20 }).map((__, j) => (
              <div key={j} style={{ opacity: interpolate(j, [0, 19], [1, 0.1]), marginBottom: 4 }}>
                {chars[(frame / 3 + i + j) % chars.length | 0]}
              </div>
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================
// CINEMATIC LENS FLARE
// ============================================
export const CinematicLensFlare: React.FC<{ x: number; y: number; intensity?: number; color?: string }> = ({ x, y, intensity = 1, color = '#FFD700' }) => {
  const frame = useCurrentFrame();
  const flicker = 0.85 + Math.sin(frame * 0.08) * 0.15;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <div style={{ position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, width: 400, height: 400, transform: 'translate(-50%,-50%)', background: `radial-gradient(circle, ${color}80 0%, transparent 70%)`, filter: 'blur(40px)', opacity: flicker * intensity }} />
      <div style={{ position: 'absolute', left: 0, top: `${y * 100}%`, width: '100%', height: 2, background: `linear-gradient(90deg, transparent, ${color}40, transparent)`, filter: 'blur(1px)', opacity: flicker * intensity * 0.6 }} />
    </AbsoluteFill>
  );
};

// ============================================
// LIGHT LEAK
// ============================================
export const LightLeak: React.FC<{ position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; color?: string; intensity?: number }> = ({ position = 'top-right', color = '#FF6B6B', intensity = 0.5 }) => {
  const frame = useCurrentFrame();
  const flicker = 0.75 + Math.sin(frame * 0.04) * 0.25;
  const positions: Record<string, React.CSSProperties> = {
    'top-left': { top: '-20%', left: '-20%' },
    'top-right': { top: '-20%', right: '-20%' },
    'bottom-left': { bottom: '-20%', left: '-20%' },
    'bottom-right': { bottom: '-20%', right: '-20%' },
  };
  return (
    <div style={{ position: 'absolute', ...positions[position], width: '60%', height: '60%', background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, opacity: intensity * flicker, mixBlendMode: 'screen', filter: 'blur(80px)', pointerEvents: 'none' }} />
  );
};

// ============================================
// CHARACTER SILHOUETTE JOURNEY
// ============================================
export const CharacterJourney: React.FC<{ progress: number; showPath?: boolean }> = ({ progress, showPath = true }) => {
  const x = interpolate(progress, [0, 1], [10, 90]);
  const y = interpolate(progress, [0, 0.5, 1], [50, 28, 50]);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {showPath && (
        <svg width="1920" height="1080" style={{ position: 'absolute' }}>
          <path d="M 192 540 Q 960 300, 1728 540" stroke="#FFD700" strokeWidth="3" fill="none" strokeDasharray="10,5" opacity={0.25} />
          <path d="M 192 540 Q 960 300, 1728 540" stroke="#FFD700" strokeWidth="3" fill="none" strokeDasharray="10,5" strokeDashoffset={-progress * 2000} opacity={0.8} />
        </svg>
      )}
      <div style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-100%)' }}>
        <svg width="80" height="100" viewBox="0 0 100 120">
          <ellipse cx="50" cy="20" rx="15" ry="18" fill="#FFD700" opacity="0.9" />
          <rect x="40" y="35" width="20" height="40" rx="5" fill="#FFD700" opacity="0.9" />
          <rect x="35" y="40" width="10" height="30" rx="3" fill="#FFD700" opacity="0.9" />
          <rect x="55" y="40" width="10" height="30" rx="3" fill="#FFD700" opacity="0.9" />
          <rect x="42" y="75" width="7" height="35" rx="3" fill="#FFD700" opacity="0.9" />
          <rect x="51" y="75" width="7" height="35" rx="3" fill="#FFD700" opacity="0.9" />
        </svg>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 160, height: 160, background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)', opacity: 0.3, filter: 'blur(20px)' }} />
      </div>
    </AbsoluteFill>
  );
};
