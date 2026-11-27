import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export interface MasterDocumentaryEndCardProps {
  durationInFrames?: number;
}

/**
 * MasterDocumentaryEndCard — Broadcast Channel End Card with Official Logo & Subscribe CTA
 */
export const MasterDocumentaryEndCard: React.FC<MasterDocumentaryEndCardProps> = ({
  durationInFrames = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const isSubscribed = frame >= 36;
  const isBellActive = frame >= 60;
  const bellRingAngle =
    frame >= 58
      ? Math.sin((frame - 58) * 2.2) * 18 * Math.exp(-(frame - 58) * 0.12)
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(2, 6, 23, 0.78)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        zIndex: 90,
        opacity,
        transform: `scale(${enterScale})`,
      }}
    >
      {/* Channel Official Avatar Logo */}
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.7)',
          backgroundColor: '#05070D',
          marginBottom: 16,
        }}
      >
        <Img
          src={staticFile('logo.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Channel Pill Badge */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 24px',
          borderRadius: 30,
          backgroundColor: 'rgba(118, 185, 0, 0.15)',
          border: '1px solid #76B900',
          marginBottom: 18,
        }}
      >
        <span
          style={{
            color: '#76B900',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          DREAMS UNTOLD
        </span>
        <svg width={16} height={16} viewBox="0 0 24 24" fill="#38BDF8">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      </div>

      {/* Documentary Title */}
      <h2
        style={{
          color: '#FFFFFF',
          fontSize: 52,
          fontWeight: 900,
          lineHeight: 1.2,
          margin: '0 0 14px 0',
          textShadow: '0 4px 24px rgba(0,0,0,0.85)',
          textAlign: 'center',
          maxWidth: 1200,
        }}
      >
        HOW NVIDIA LOCKED DOWN THE NEXT DECADE OF AI
      </h2>

      <p
        style={{
          color: '#94A3B8',
          fontSize: 26,
          maxWidth: 960,
          margin: '0 0 32px 0',
          textAlign: 'center',
          lineHeight: 1.4,
        }}
      >
        NVIDIA didn't just build faster silicon. They built the physical operating system for the next decade of civilization.
      </p>

      {/* Interactive Subscribe and Bell Button Lockup */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '16px 40px',
            backgroundColor: isSubscribed ? '#334155' : '#EF4444',
            borderRadius: 12,
            boxShadow: isSubscribed ? 'none' : '0 16px 40px rgba(239, 68, 68, 0.45)',
            transition: 'background-color 0.2s ease',
          }}
        >
          <span style={{ color: '#FFFFFF', fontSize: 28, fontWeight: 900, letterSpacing: '0.04em' }}>
            {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
          </span>
        </div>

        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `rotate(${bellRingAngle}deg)`,
          }}
        >
          <svg
            width={34}
            height={34}
            viewBox="0 0 24 24"
            fill={isBellActive ? '#F59E0B' : 'none'}
            stroke={isBellActive ? '#F59E0B' : '#FFFFFF'}
            strokeWidth="2"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </div>
      </div>
    </div>
  );
};
