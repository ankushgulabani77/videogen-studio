import React from 'react';
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  OffthreadVideo,
  staticFile,
} from 'remotion';

interface DarkTactileWindowMockupProps {
  videoSrc: string;
  width?: number;
  height?: number;
  urlPill?: string;
  badgeText?: string;
  badgeColor?: string;
  delay?: number;
}

export const DarkTactileWindowMockup: React.FC<DarkTactileWindowMockupProps> = ({
  videoSrc,
  width = 940,
  height = 528,
  urlPill = 'github.com/open-free-llm-api/awesome-freellm-apis',
  badgeText,
  badgeColor = '#10B981',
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
      damping: 16,
      stiffness: 140,
      mass: 0.9,
    },
  });

  const enterScale = interpolate(spr, [0, 1], [0.92, 1]);
  const enterOpacity = interpolate(adjustedFrame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(spr, [0, 1], [30, 0]);

  // Subtle continuous camera drift
  const driftScale = interpolate(adjustedFrame, [0, 450], [1.0, 1.025], {
    extrapolateRight: 'clamp',
  });
  const idleY = Math.sin(adjustedFrame * 0.05) * 4;

  // Resolve source safely (avoid double staticFile call)
  const resolvedSrc =
    videoSrc.startsWith('http') || videoSrc.startsWith('/static')
      ? videoSrc
      : staticFile(videoSrc);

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
      {/* Floating Accent Badge (Above Window) */}
      {badgeText && (
        <div
          style={{
            alignSelf: 'flex-start',
            marginBottom: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: `1px solid ${badgeColor}66`,
            borderRadius: 8,
            padding: '6px 14px',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: badgeColor,
              boxShadow: `0 0 10px ${badgeColor}`,
            }}
          />
          <span
            style={{
              color: '#F8FAFC',
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.04em',
              fontFamily: 'monospace',
            }}
          >
            {badgeText}
          </span>
        </div>
      )}

      {/* Main Tactile Window Shell */}
      <div
        style={{
          width,
          height: height + 44, // 44px chrome title bar
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: '#0F172A',
          border: '3px solid #FFFFFF',
          boxShadow: `
            0 32px 64px -12px rgba(0, 0, 0, 0.22),
            0 8px 20px -4px rgba(0, 0, 0, 0.10)
          `,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* macOS Matte Chrome Title Bar */}
        <div
          style={{
            height: 44,
            backgroundColor: '#1E293B',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 18px',
            userSelect: 'none',
          }}
        >
          {/* Traffic Lights */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#EF4444', opacity: 0.85 }} />
            <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#F59E0B', opacity: 0.85 }} />
            <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#10B981', opacity: 0.85 }} />
          </div>

          {/* URL Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: 'rgba(11, 15, 25, 0.75)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 8,
              padding: '4px 20px',
              color: '#CBD5E1',
              fontSize: 15,
              fontWeight: 500,
              fontFamily: 'monospace',
              letterSpacing: '0.02em',
            }}
          >
            <span style={{ color: '#64748B' }}>https://</span>
            <span>{urlPill}</span>
          </div>

          {/* Right Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#10B981' }} />
            <span style={{ color: '#64748B', fontSize: 13, fontFamily: 'monospace' }}>SECURE</span>
          </div>
        </div>

        {/* Video Screen Container */}
        <div
          style={{
            width,
            height,
            backgroundColor: '#020617',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <OffthreadVideo
            src={resolvedSrc}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          {/* Subtle Glass Sheen Overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '40%',
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0) 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
};
