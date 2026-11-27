import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, OffthreadVideo, staticFile } from 'remotion';

export const FirstPersonWalkAndClaudeDialogue: React.FC = () => {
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

  // Popover dialogue card reveal at frame 20
  const popoverSpr = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 13, stiffness: 130 },
  });

  return (
    <div
      style={{
        width: 880,
        height: 520,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        border: '1.5px solid rgba(16, 185, 129, 0.4)',
        boxShadow: `
          0 0 45px rgba(16, 185, 129, 0.2),
          0 35px 80px -10px rgba(0, 0, 0, 0.35)
        `,
        display: 'flex',
        flexDirection: 'column',
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
      }}
    >
      {/* 3D Walkthrough OffthreadVideo Background */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <OffthreadVideo
          src={staticFile('neta_art/assets/footage/neta_scene4_roleplay_pro.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Ambient Top Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 40%, rgba(0,0,0,0.7) 100%)',
          }}
        />

        {/* Top Floating Badge */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 24,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 100,
            padding: '6px 16px',
            color: '#F8FAFC',
            fontSize: 14,
            fontWeight: 800,
            backdropFilter: 'blur(10px)',
          }}
        >
          🕹 3D FIRST-PERSON POV SIMULATION
        </div>

        {/* Floating Claude NPC Dialogue Bubble */}
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: 24,
            right: 24,
            backgroundColor: 'rgba(11, 15, 25, 0.94)',
            border: '1.5px solid rgba(16, 185, 129, 0.5)',
            borderRadius: 20,
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            transform: `translateY(${(1 - popoverSpr) * 40}px) scale(${popoverSpr})`,
            opacity: popoverSpr,
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: '#D97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontWeight: 900,
                  fontSize: 14,
                }}
              >
                C
              </div>
              <span style={{ color: '#F8FAFC', fontSize: 16, fontWeight: 900 }}>
                Claude 3.5 Sonnet · Canon Roleplay
              </span>
            </div>
            <span style={{ color: '#10B981', fontSize: 13, fontWeight: 800 }}>
              ● PERSISTENT MEMORY
            </span>
          </div>

          <p style={{ margin: 0, color: '#E2E8F0', fontSize: 16, lineHeight: 1.5 }}>
            &ldquo;You crossed the Black Sea with the Dragon&rsquo;s blessing. The Northern Academy remembers your pact.&rdquo;
          </p>

          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              borderRadius: 10,
              padding: '8px 16px',
              color: '#10B981',
              fontSize: 14,
              fontWeight: 800,
              alignSelf: 'flex-start',
            }}
          >
            [ Inquire about the forbidden archives → ]
          </div>
        </div>
      </div>
    </div>
  );
};
