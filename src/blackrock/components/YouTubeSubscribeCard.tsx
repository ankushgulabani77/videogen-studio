import React from 'react';
import { useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const YouTubeSubscribeCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: '50%',
        transform: `translateX(-50%) scale(${appear})`,
        opacity: appear,
        backgroundColor: '#FFFFFF',
        padding: '20px 36px',
        borderRadius: 20,
        boxShadow: '0 20px 50px -10px rgba(0,0,0,0.3)',
        border: '1px solid rgba(0,0,0,0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        zIndex: 30,
      }}
    >
      <div style={{ width: 56, height: 56, borderRadius: '50%', backgroundColor: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 900, fontSize: 24 }}>
        VG
      </div>
      <div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 22, color: '#0F172A' }}>
          SUBSCRIBE FOR DEEP-DIVE DOCUMENTARIES
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: 14, color: '#64748B', marginTop: 2 }}>
          Uncovering how global money and power actually work every week
        </div>
      </div>
      <div style={{ backgroundColor: '#DC2626', color: '#FFFFFF', fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 15, padding: '12px 24px', borderRadius: 999, letterSpacing: '0.04em' }}>
        SUBSCRIBE 🔔
      </div>
    </div>
  );
};
