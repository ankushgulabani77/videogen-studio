import React from 'react';
import { useVideoConfig } from 'remotion';

export interface RackFocusProps {
  /** Normalized focus progress: 0 = razor sharp, 1 = fully defocused */
  progress: number;
  /** Max blur in pixels at progress = 1 (typically 8 to 14px for cinematic depth-of-field) */
  blur?: number;
  /** Whether to add a subtle mid-rack 0.35x copy to hide double images during slow racks */
  mid?: boolean;
  /** Overscan in pixels to prevent transparent edge bleeding under blur */
  overscan?: number;
  /** Child content to render */
  children: React.ReactNode;
  /** Container styling */
  style?: React.CSSProperties;
}

/**
 * RackFocus — True Optical Rack Focus without Chromium Stepped Blur Ramps
 * 
 * The Problem:
 * Animating CSS `filter: blur()` directly on a large layer jumps from sharp to soft
 * in visible discrete steps, and `will-change` causes stale ghost frames in headless Chromium.
 * 
 * The Solution:
 * This component renders the content twice:
 * 1. Layer A: 100% sharp with dynamic opacity.
 * 2. Layer B: Pre-rendered at a constant, fixed blur with inverted opacity.
 * 
 * Result:
 * An optically pure rack-focus transition between documentary footage and foreground HUDs
 * with zero frame stepping and zero GPU compositor stutter.
 */
export const RackFocus: React.FC<RackFocusProps> = ({
  progress,
  blur = 10,
  mid = false,
  overscan = 80,
  children,
  style,
}) => {
  const { width, height } = useVideoConfig();
  const tc = Math.min(1, Math.max(0, progress));

  const boxStyle: React.CSSProperties = {
    position: 'absolute',
    left: -overscan,
    top: -overscan,
    width: width + overscan * 2,
    height: height + overscan * 2,
    overflow: 'hidden',
  };

  const innerStyle: React.CSSProperties = {
    position: 'absolute',
    left: overscan,
    top: overscan,
    width,
    height,
  };

  const renderLayer = (blurPx: number, opacity: number) => (
    <div
      style={{
        ...boxStyle,
        filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
        opacity,
      }}
    >
      <div style={innerStyle}>{children}</div>
    </div>
  );

  return (
    <div style={{ position: 'absolute', inset: 0, ...style }}>
      {/* Sharp Layer (fades out as progress approaches 1) */}
      {tc < 0.999 && renderLayer(0, 1 - tc)}

      {/* Optional Mid-Rack Layer for slow cinematic transitions */}
      {mid && tc > 0.001 && tc < 0.999 && renderLayer(blur * 0.35, Math.sin(Math.PI * tc))}

      {/* Pre-Blurred Layer (fades in as progress approaches 1) */}
      {tc > 0.001 && renderLayer(blur, Math.min(1, tc * 1.8))}
    </div>
  );
};
