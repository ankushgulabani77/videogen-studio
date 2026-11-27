import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface TactileScreenStudioFrameProps {
  children: React.ReactNode;
  title?: string;
  urlBar?: string;
  startFrame?: number;
  width?: number | string;
  height?: number | string;
  tiltAngleX?: number; // e.g. 4 degrees for subtle 3D depth
  tiltAngleY?: number; // e.g. -6 degrees
  zoomScale?: number;  // e.g. 1.0 to 1.3
  focalPointX?: number; // 0 to 100 (%)
  focalPointY?: number; // 0 to 100 (%)
  borderRadius?: number;
  showWindowControls?: boolean;
  style?: React.CSSProperties;
}

/**
 * Tactile Screen Studio Window Frame
 * Replicates the polished, studio-grade window presentation of Recordly and Screen Studio.
 * Applies multi-tier contact shadows, macOS controls, subtle 3D perspective tilt, and dynamic zoom staging.
 */
export const TactileScreenStudioFrame: React.FC<TactileScreenStudioFrameProps> = ({
  children,
  title,
  urlBar,
  startFrame = 0,
  width = 1440,
  height = 900,
  tiltAngleX = 3,
  tiltAngleY = -5,
  zoomScale = 1.0,
  focalPointX = 50,
  focalPointY = 50,
  borderRadius = 18,
  showWindowControls = true,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);

  // Entrance spring
  const entrance = spring({
    frame: localFrame,
    fps,
    config: {
      stiffness: 190,
      damping: 22,
      mass: 1,
    },
  });

  const rotX = interpolate(entrance, [0, 1], [tiltAngleX * 2.5, tiltAngleX]);
  const rotY = interpolate(entrance, [0, 1], [tiltAngleY * 2.5, tiltAngleY]);
  const scale = interpolate(entrance, [0, 1], [0.92, 1.0]) * zoomScale;
  const opacity = interpolate(entrance, [0, 0.4], [0, 1]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: 1400,
        ...style,
      }}
    >
      <div
        style={{
          width,
          height,
          borderRadius,
          backgroundColor: '#0F172A',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: `
            0 35px 70px rgba(0, 0, 0, 0.45),
            0 12px 24px rgba(0, 0, 0, 0.25),
            0 0 0 1px rgba(255, 255, 255, 0.05)
          `,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity,
          transform: `
            scale(${scale})
            rotateX(${rotX}deg)
            rotateY(${rotY}deg)
          `,
          transformOrigin: `${focalPointX}% ${focalPointY}%`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* macOS Style Title Bar */}
        {showWindowControls && (
          <div
            style={{
              height: 42,
              backgroundColor: '#1E293B',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 16px',
              gap: 8,
              flexShrink: 0,
            }}
          >
            {/* Traffic lights */}
            <div style={{ display: 'flex', gap: 7 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
            </div>

            {/* Optional URL Bar / Title */}
            {urlBar ? (
              <div
                style={{
                  flex: 1,
                  maxWidth: 520,
                  margin: '0 auto',
                  height: 26,
                  borderRadius: 6,
                  backgroundColor: 'rgba(0, 0, 0, 0.35)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontFamily: 'monospace',
                  color: 'rgba(255, 255, 255, 0.65)',
                  letterSpacing: '0.02em',
                }}
              >
                🔒 {urlBar}
              </div>
            ) : title ? (
              <div
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: 'sans-serif',
                  color: 'rgba(255, 255, 255, 0.7)',
                  paddingRight: 40,
                }}
              >
                {title}
              </div>
            ) : null}
          </div>
        )}

        {/* Content Viewport */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#000000',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
