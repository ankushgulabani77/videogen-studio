import React from 'react';
import { interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface NvidiaHardwareWindowProps {
  videoSrc: string;
  title?: string;
  badgeText?: string;
  badgeColor?: string;
  delay?: number;
  height?: number;
}

export const NvidiaHardwareWindow: React.FC<NvidiaHardwareWindowProps> = ({
  videoSrc,
  title = 'ces-2025-keynote-jensen.mp4',
  badgeText = 'AUTHENTIC RECORDING · JENSEN HUANG',
  badgeColor = '#EF4444',
  delay = 0,
  height = 760,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);
  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 14, mass: 0.85, stiffness: 120 },
  });

  const scaleDrift = interpolate(frame % 300, [0, 300], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1000,
        margin: '0 auto',
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#0A0E17',
        border: '1px solid rgba(118, 185, 0, 0.35)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 40px rgba(118, 185, 0, 0.12)',
        transform: `scale(${interpolate(spr, [0, 1], [0.95, 1.0])})`,
        opacity: spr,
      }}
    >
      {/* Window Header Bar */}
      <div
        style={{
          height: 48,
          backgroundColor: '#0F1522',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
        }}
      >
        {/* Left: Window Dots */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
        </div>

        {/* Center: File Title */}
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 16,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ color: '#76B900' }}>⚡</span>
          {title}
        </div>

        {/* Right: Resolution tag */}
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 14,
            fontWeight: 800,
            color: '#76B900',
            backgroundColor: 'rgba(118, 185, 0, 0.15)',
            padding: '2px 8px',
            borderRadius: 6,
          }}
        >
          4K 60FPS
        </div>
      </div>

      {/* Video Content Container */}
      <div style={{ position: 'relative', width: '100%', height, overflow: 'hidden', backgroundColor: '#000000' }}>
        <div style={{ width: '100%', height: '100%', transform: `scale(${scaleDrift})` }}>
          <OffthreadVideo
            src={staticFile(videoSrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
          />
        </div>

        {/* Floating Verified Soundbite Badge */}
        {badgeText && (
          <div
            style={{
              position: 'absolute',
              top: 18,
              left: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 12,
              backgroundColor: 'rgba(10, 14, 23, 0.88)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              color: '#FFFFFF',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: badgeColor,
                boxShadow: `0 0 10px ${badgeColor}`,
              }}
            />
            {badgeText}
          </div>
        )}
      </div>
    </div>
  );
};
