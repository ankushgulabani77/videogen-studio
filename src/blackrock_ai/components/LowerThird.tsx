import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, Img, staticFile } from 'remotion';

export const LowerThird: React.FC<{
  name: string;
  title: string;
  logo?: string;
  accentColor?: string;
  from?: number;
  bottom?: number;
}> = ({ name, title, logo, accentColor = '#FF6B4A', from = 0, bottom = 165 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const slide = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 200 } });

  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left: 80,
        zIndex: 30,
        transform: `translateX(${(1 - slide) * -80}px)`,
        opacity: slide,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(32px) saturate(200%)',
        WebkitBackdropFilter: 'blur(32px) saturate(200%)',
        border: '2px solid rgba(255, 255, 255, 0.65)',
        borderLeft: `6px solid ${accentColor}`,
        padding: '16px 32px',
        borderRadius: 18,
        boxShadow: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 18,
      }}
    >
      {logo && (
        <div
          style={{
            height: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingRight: 16,
            borderRight: '1.5px solid rgba(255, 255, 255, 0.45)',
          }}
        >
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '6px 12px', borderRadius: 8, display: 'flex', alignItems: 'center' }}>
            <Img src={staticFile(logo)} style={{ height: 26, objectFit: 'contain' }} />
          </div>
        </div>
      )}
      <div style={{ whiteSpace: 'nowrap' }}>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 34,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
            whiteSpace: 'nowrap',
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 800,
            fontSize: 22,
            color: '#FF8A65',
            marginTop: 4,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.6)',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
};
