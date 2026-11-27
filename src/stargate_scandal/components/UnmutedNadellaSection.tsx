import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Video, staticFile } from 'remotion';
import { TOKENS } from '../types';

export const UnmutedNadellaSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* Authentic CNBC Interview unmuted at 1.0 */}
      <Video
        src={staticFile('stargate/footage/nadella_cnbc.mp4')}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        volume={1.0}
      />

      {/* Top Authentic Evidence Badge */}
      {frame >= 8 && (
        <div
          style={{
            position: 'absolute',
            top: 80,
            left: 90,
            backgroundColor: 'rgba(6, 12, 26, 0.85)',
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            borderLeft: `6px solid ${TOKENS.PEACH}`,
            borderRadius: 12,
            padding: '14px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-20, 0])}px)`,
            opacity: interpolate(badgeSpring, [0, 1], [0, 1]),
            boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            zIndex: 30,
          }}
        >
          {/* Pulsing recording indicator */}
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: TOKENS.PEACH,
              boxShadow: `0 0 ${interpolate(frame % 30, [0, 15, 30], [6, 18, 6])}px ${TOKENS.PEACH}`,
            }}
          />
          <div>
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                textShadow: '0 2px 8px rgba(0,0,0,0.85)',
              }}
            >
              Authentic Recording · Unmuted Speech
            </div>
            <div style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: 13, fontWeight: 500 }}>
              Satya Nadella, CEO of Microsoft · CNBC Squawk Box
            </div>
          </div>
        </div>
      )}

      {/* Synchronized Kinetic Subtitle Bar (Positioned above CNBC lower third on dark coat) */}
      <div
        style={{
          position: 'absolute',
          bottom: 275,
          left: 100,
          right: 100,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(6, 12, 26, 0.90)',
            border: `1.5px solid ${TOKENS.PEACH}`,
            borderRadius: 14,
            padding: '14px 34px',
            backdropFilter: 'blur(20px)',
            maxWidth: 1050,
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
          }}
        >
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 25,
              fontWeight: 800,
              fontFamily: 'Inter, system-ui, sans-serif',
              lineHeight: 1.35,
              textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            }}
          >
            {frame < 164
              ? '"OpenAI, you talked about exclusivity, OpenAI APIs are exclusive to Azure, going forward..."'
              : '"...even. So, nothing changes there."'}
          </span>
        </div>
      </div>
    </div>
  );
};

