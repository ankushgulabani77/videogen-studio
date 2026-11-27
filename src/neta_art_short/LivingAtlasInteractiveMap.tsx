import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, OffthreadVideo, staticFile } from 'remotion';

export const LivingAtlasInteractiveMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const scale = interpolate(spr, [0, 1], [0.88, 1]);
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const idleY = Math.sin(frame * 0.05) * 3;

  // Pulsing pin animation
  const pulse = 1.0 + Math.sin(frame * 0.1) * 0.15;

  return (
    <div
      style={{
        width: 880,
        height: 520,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
        border: '1.5px solid rgba(217, 119, 6, 0.35)',
        boxShadow: `
          0 0 45px rgba(217, 119, 6, 0.18),
          0 35px 80px -10px rgba(0, 0, 0, 0.25)
        `,
        display: 'flex',
        flexDirection: 'column',
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
      }}
    >
      {/* Top Chrome Bar */}
      <div
        style={{
          height: 40,
          backgroundColor: '#FFFBEB',
          borderBottom: '1px solid rgba(217, 119, 6, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>🗺</span>
          <span style={{ color: '#92400E', fontSize: 15, fontWeight: 800 }}>
            THE LIVING ATLAS · HAND-PAINTED CARTOGRAPHY
          </span>
        </div>
        <div
          style={{
            backgroundColor: 'rgba(217, 119, 6, 0.15)',
            color: '#B45309',
            fontSize: 12,
            fontWeight: 800,
            borderRadius: 6,
            padding: '3px 10px',
          }}
        >
          ● SPATIAL AUDIO ACTIVE
        </div>
      </div>

      {/* Video Container */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <OffthreadVideo
          src={staticFile('neta_art/assets/footage/neta_scene2_atlas_pro.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Floating Pulsing Interactive Pins */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 120,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            border: '1px solid #F59E0B',
            borderRadius: 100,
            padding: '6px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            transform: `scale(${pulse})`,
            boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <span style={{ color: '#F8FAFC', fontSize: 13, fontWeight: 800 }}>Mountain Gate</span>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 140,
            right: 140,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            border: '1px solid #38BDF8',
            borderRadius: 100,
            padding: '6px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            transform: `scale(${pulse})`,
            boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#38BDF8' }} />
          <span style={{ color: '#F8FAFC', fontSize: 13, fontWeight: 800 }}>Dragon Palace</span>
        </div>
      </div>
    </div>
  );
};
