import React from 'react';
import { AbsoluteFill } from 'remotion';

export const NvidiaLogoSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = '#76B900',
}) => (
  <svg
    width={size}
    height={Math.round(size * 0.72)}
    viewBox="0 0 120 86"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle' }}
  >
    <path
      d="M51.8 1.4C23.2 1.4 0 24.6 0 53.2c0 17.5 8.7 33 22 42.4-1.3-4.4-2-9.1-2-14 0-20.7 16.8-37.5 37.5-37.5 13.9 0 26 7.6 32.4 18.8 3.5-3.3 7.3-6.1 11.4-8.4-9.3-13.4-24.8-22.3-42.3-22.3-27.2 0-49.3 22.1-49.3 49.3 0 5 0.7 9.8 2.1 14.3C8.5 86.8 1.4 70.8 1.4 53.2 1.4 25.4 24 2.8 51.8 2.8c25.4 0 46.5 18.9 50 43.4 4.3-1.4 8.8-2.2 13.5-2.2 0.7 0 1.4 0 2.1 0.1C113.5 19.3 85.1 1.4 51.8 1.4z"
      fill={color}
    />
    <path
      d="M57.5 55.4c-9.6 0-17.4 7.8-17.4 17.4 0 9.6 7.8 17.4 17.4 17.4 9.6 0 17.4-7.8 17.4-17.4 0-9.6-7.8-17.4-17.4-17.4zm0 24.8c-4.1 0-7.4-3.3-7.4-7.4s3.3-7.4 7.4-7.4 7.4 3.3 7.4 7.4-3.3 7.4-7.4 7.4z"
      fill={color}
    />
  </svg>
);

interface NvidiaPerspectiveCanvasProps {
  children: React.ReactNode;
  categoryBadge?: string;
  tag1?: string;
  tag2?: string;
  showTopHeader?: boolean;
}

export const NvidiaPerspectiveCanvas: React.FC<NvidiaPerspectiveCanvasProps> = ({
  children,
  categoryBadge,
  tag1,
  tag2,
  showTopHeader = false,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070A10',
        backgroundImage: 'radial-gradient(ellipse at 50% 30%, #0F1724 0%, #080C14 60%, #030508 100%)',
        overflow: 'hidden',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Precision Engineering Grid */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="nvidia-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#76B900" strokeWidth="0.75" />
            <circle cx="60" cy="60" r="1.5" fill="#76B900" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#nvidia-grid)" />
      </svg>

      {/* Top Header Bar only if explicitly requested */}
      {showTopHeader && categoryBadge && (
        <div
          style={{
            position: 'absolute',
            top: 36,
            left: 40,
            right: 40,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 16px',
              backgroundColor: 'rgba(10, 16, 26, 0.85)',
              backdropFilter: 'blur(12px)',
              borderRadius: 20,
              border: '1px solid rgba(118, 185, 0, 0.35)',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#76B900',
              }}
            />
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 16,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              {categoryBadge}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              backgroundColor: 'rgba(10, 16, 26, 0.85)',
              backdropFilter: 'blur(12px)',
              borderRadius: 16,
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <NvidiaLogoSvg size={36} color="#76B900" />
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 900,
                fontSize: 20,
                color: '#FFFFFF',
              }}
            >
              NVIDIA
            </span>
          </div>
        </div>
      )}

      {/* Main Content */}
      {children}
    </AbsoluteFill>
  );
};
