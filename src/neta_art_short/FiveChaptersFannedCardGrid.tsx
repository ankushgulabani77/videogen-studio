import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const FiveChaptersFannedCardGrid: React.FC = () => {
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

  const chapters = [
    { title: 'Crossing & Landing', subtitle: 'Coastal Cliff Fortress', bg: 'linear-gradient(135deg, #1E293B, #0F172A)' },
    { title: 'Seaside Map', subtitle: 'Harbor City at Dusk', bg: 'linear-gradient(135deg, #312E81, #1E1B4B)' },
    { title: 'Northern Academy', subtitle: 'Gothic Snow Citadel', bg: 'linear-gradient(135deg, #1E3A8A, #0F172A)' },
    { title: 'Desert City', subtitle: 'Ancient Sandstone Spire', bg: 'linear-gradient(135deg, #78350F, #451A03)' },
    { title: 'Dragon Lair', subtitle: 'Subterranean Cavern', bg: 'linear-gradient(135deg, #4C1D95, #2E1065)' },
  ];

  return (
    <div
      style={{
        width: 880,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* 5-Card Grid (Top row 3, Bottom row 2 centered) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          width: '100%',
        }}
      >
        {chapters.slice(0, 3).map((ch, idx) => {
          const cardSpr = spring({
            frame: Math.max(0, frame - idx * 4),
            fps,
            config: { damping: 13, stiffness: 130 },
          });

          return (
            <div
              key={idx}
              style={{
                background: ch.bg,
                border: '1.5px solid rgba(255, 255, 255, 0.14)',
                borderRadius: 18,
                padding: '22px 20px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.25)',
                transform: `scale(${cardSpr})`,
                opacity: cardSpr,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ color: '#FCD34D', fontSize: 13, fontWeight: 800, letterSpacing: '0.08em' }}>
                CHAPTER 0{idx + 1}
              </div>
              <span style={{ color: '#F8FAFC', fontSize: 19, fontWeight: 900 }}>
                {ch.title}
              </span>
              <span style={{ color: '#94A3B8', fontSize: 13, fontWeight: 500 }}>
                {ch.subtitle}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 16,
          width: '70%',
        }}
      >
        {chapters.slice(3, 5).map((ch, idx) => {
          const cardSpr = spring({
            frame: Math.max(0, frame - (idx + 3) * 4),
            fps,
            config: { damping: 13, stiffness: 130 },
          });

          return (
            <div
              key={idx}
              style={{
                background: ch.bg,
                border: '1.5px solid rgba(255, 255, 255, 0.14)',
                borderRadius: 18,
                padding: '22px 20px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.25)',
                transform: `scale(${cardSpr})`,
                opacity: cardSpr,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ color: '#FCD34D', fontSize: 13, fontWeight: 800, letterSpacing: '0.08em' }}>
                CHAPTER 0{idx + 4}
              </div>
              <span style={{ color: '#F8FAFC', fontSize: 19, fontWeight: 900 }}>
                {ch.title}
              </span>
              <span style={{ color: '#94A3B8', fontSize: 13, fontWeight: 500 }}>
                {ch.subtitle}
              </span>
            </div>
          );
        })}
      </div>

      {/* 3 Animated Bullet Tags */}
      <div style={{ display: 'flex', gap: 16 }}>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: 100,
            padding: '8px 20px',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)',
            color: '#0F172A',
            fontSize: 16,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ color: '#7C3AED' }}>✦</span>
          <span>Its own geography</span>
        </div>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: 100,
            padding: '8px 20px',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)',
            color: '#0F172A',
            fontSize: 16,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ color: '#7C3AED' }}>✦</span>
          <span>Its own faction history</span>
        </div>
      </div>
    </div>
  );
};
