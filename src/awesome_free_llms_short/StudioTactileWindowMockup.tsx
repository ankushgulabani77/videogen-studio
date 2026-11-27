import React from 'react';
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  OffthreadVideo,
  staticFile,
} from 'remotion';

interface StudioTactileWindowMockupProps {
  videoSrc: string;
  width?: number;
  height?: number;
  urlPill?: string;
  badgeColor?: string;
  delay?: number;
}

export const StudioTactileWindowMockup: React.FC<StudioTactileWindowMockupProps> = ({
  videoSrc,
  width = 960,
  height = 540,
  urlPill = 'github.com/open-free-llm-api/awesome-freellm-apis',
  badgeColor = '#059669',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  // Entrance spring
  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: {
      damping: 18,
      stiffness: 140,
      mass: 0.85,
    },
  });

  const enterScale = interpolate(spr, [0, 1], [0.93, 1]);
  const enterOpacity = interpolate(adjustedFrame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(spr, [0, 1], [30, 0]);

  // Subtle continuous camera drift (anti-freeze)
  const driftScale = interpolate(adjustedFrame, [0, 450], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });
  const idleY = Math.sin(adjustedFrame * 0.05) * 3;

  return (
    <div
      style={{
        width,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `translateY(${translateY + idleY}px) scale(${enterScale * driftScale})`,
        opacity: enterOpacity,
        position: 'relative',
      }}
    >
      {/* Main Studio Device / Window Frame */}
      <div
        style={{
          width,
          height: height + 40, // 40px sleek top bar
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          boxShadow: `
            0 40px 90px -20px rgba(0, 0, 0, 0.20),
            0 20px 45px -12px rgba(0, 0, 0, 0.12),
            0 0 0 1px rgba(0, 0, 0, 0.05)
          `,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Sleek Minimalist Top Chrome Bar */}
        <div
          style={{
            height: 40,
            backgroundColor: '#F8FAFC',
            borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 18px',
            userSelect: 'none',
          }}
        >
          {/* macOS Traffic Lights */}
          <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
            <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
            <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
            <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          </div>

          {/* Clean URL Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              borderRadius: 8,
              padding: '3px 18px',
              color: '#334155',
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.01em',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)',
            }}
          >
            <span style={{ color: '#94A3B8' }}>https://</span>
            <span>{urlPill}</span>
          </div>

          {/* Secure Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: badgeColor }} />
            <span style={{ color: '#64748B', fontSize: 12, fontWeight: 700, fontFamily: 'monospace' }}>VERIFIED</span>
          </div>
        </div>

        {/* Video Screen Container */}
        <div
          style={{
            width,
            height,
            backgroundColor: '#0F172A',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <OffthreadVideo
            src={staticFile(videoSrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          {/* Subtle Studio Sheen */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '35%',
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
};
