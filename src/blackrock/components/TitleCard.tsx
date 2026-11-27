import React from 'react';
import { useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({ frame, fps, config: { damping: 13, stiffness: 180 } });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#F8FAFC',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      <div
        style={{
          transform: `scale(${appear})`,
          opacity: appear,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          textAlign: 'center',
          maxWidth: 1100,
          padding: '40px 60px',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            border: '1.5px solid #2563EB',
            color: '#2563EB',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: 16,
            padding: '6px 20px',
            borderRadius: 999,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          A SPECIAL INVESTIGATION
        </div>

        <h1
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 68,
            color: '#0F172A',
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          BLACKROCK: The Empire Nobody Voted For
        </h1>

        <p
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 24,
            fontWeight: 500,
            color: '#64748B',
            margin: 0,
          }}
        >
          How Larry Fink turned a $100M humiliation into the most powerful company on Earth.
        </p>
      </div>
    </div>
  );
};
