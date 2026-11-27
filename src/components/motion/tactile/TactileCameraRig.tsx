import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export interface TactileLayerProps {
  children: React.ReactNode;
  depthZ?: number; // Distance on Z-axis: e.g. -200 (background), 0 (midground), +150 (foreground)
  blurWithDepth?: boolean;
  focalZ?: number; // Virtual camera focal plane (defaults to 0)
  style?: React.CSSProperties;
}

/**
 * Single layer within the 2.5D Camera Rig
 */
export const TactileLayer: React.FC<TactileLayerProps> = ({
  children,
  depthZ = 0,
  blurWithDepth = false,
  focalZ = 0,
  style = {},
}) => {
  // Simulate depth of field blur if enabled
  const depthDistance = Math.abs(depthZ - focalZ);
  const blurPx = blurWithDepth ? Math.min(8, Math.round(depthDistance * 0.035 * 10) / 10) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translateZ(${depthZ}px)`,
        transformStyle: 'preserve-3d',
        filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
        willChange: 'transform, filter',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface TactileCameraRigProps {
  children: React.ReactNode;
  perspective?: number; // Default 1200px
  startFrame?: number;
  durationFrames?: number;
  // Camera motion start & end states
  camStart?: {
    rotX?: number;
    rotY?: number;
    rotZ?: number;
    panX?: number;
    panY?: number;
    zoomZ?: number;
  };
  camEnd?: {
    rotX?: number;
    rotY?: number;
    rotZ?: number;
    panX?: number;
    panY?: number;
    zoomZ?: number;
  };
  style?: React.CSSProperties;
}

/**
 * Native 2.5D Multi-Plane Parallax Camera Rig
 * Renders physical 3D space and camera movement entirely in browser CSS 3D transforms.
 * Extreme performance, 60fps fast-render in Remotion with ZERO heavy 3D rendering overhead.
 */
export const TactileCameraRig: React.FC<TactileCameraRigProps> = ({
  children,
  perspective = 1200,
  startFrame = 0,
  durationFrames = 150,
  camStart = { rotX: 3, rotY: -5, rotZ: 0, panX: 0, panY: 0, zoomZ: 0 },
  camEnd = { rotX: -2, rotY: 4, rotZ: 0, panX: -30, panY: -20, zoomZ: 80 },
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);

  // Smooth camera dolly spring
  const cameraProgress = spring({
    frame: localFrame,
    fps,
    config: {
      stiffness: 70,
      damping: 28,
      mass: 1.5,
    },
    durationInFrames: durationFrames,
  });

  // Interpolate camera values from camStart to camEnd
  const rotX = interpolate(
    cameraProgress,
    [0, 1],
    [camStart.rotX ?? 0, camEnd.rotX ?? 0]
  );
  const rotY = interpolate(
    cameraProgress,
    [0, 1],
    [camStart.rotY ?? 0, camEnd.rotY ?? 0]
  );
  const rotZ = interpolate(
    cameraProgress,
    [0, 1],
    [camStart.rotZ ?? 0, camEnd.rotZ ?? 0]
  );
  const panX = interpolate(
    cameraProgress,
    [0, 1],
    [camStart.panX ?? 0, camEnd.panX ?? 0]
  );
  const panY = interpolate(
    cameraProgress,
    [0, 1],
    [camStart.panY ?? 0, camEnd.panY ?? 0]
  );
  const zoomZ = interpolate(
    cameraProgress,
    [0, 1],
    [camStart.zoomZ ?? 0, camEnd.zoomZ ?? 0]
  );

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        perspective,
        perspectiveOrigin: '50% 50%',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* 3D Virtual Camera Gimbal */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: `
            translate3d(${panX}px, ${panY}px, ${zoomZ}px)
            rotateX(${rotX}deg)
            rotateY(${rotY}deg)
            rotateZ(${rotZ}deg)
          `,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};
