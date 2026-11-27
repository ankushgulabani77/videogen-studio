import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Img, staticFile } from 'remotion';
import { ClaudeLogo } from '../BrandLogos';

export const PerspectiveGridBacking: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();

  // Gentle floating drift for decorative 3D tokens
  const floatY1 = Math.sin(frame * 0.04) * 12;
  const floatY2 = Math.cos(frame * 0.035) * 15;
  const rot1 = frame * 0.2;
  const rot2 = -frame * 0.15;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F7F6F3',
        backgroundImage: 'radial-gradient(ellipse at 50% 35%, #FFFFFF 0%, #F5F2EB 60%, #E8E3DA 100%)',
        overflow: 'hidden',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Subtle dotted/dashed grid */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="dot-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="60" y2="0" stroke="#71717A" strokeWidth="0.75" strokeDasharray="3 3" />
            <line x1="0" y1="0" x2="0" y2="60" stroke="#71717A" strokeWidth="0.75" strokeDasharray="3 3" />
            <circle cx="0" cy="0" r="2" fill="#71717A" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-grid)" />
      </svg>

      {/* Top Left Floating 3D Claude Token */}
      <div
        style={{
          position: 'absolute',
          top: 60 + floatY1,
          left: 40,
          width: 100,
          height: 100,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 4px 10px rgba(0, 0, 0, 0.05), inset 0 2px 4px rgba(255, 255, 255, 0.9), inset 0 -3px 6px rgba(0, 0, 0, 0.06)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `rotate(${rot1}deg)`,
          opacity: 0.65,
          zIndex: 10,
        }}
      >
        <ClaudeLogo size={56} color="#D97757" />
      </div>

      {/* Bottom Right Floating 3D Claude Token */}
      <div
        style={{
          position: 'absolute',
          bottom: 120 + floatY2,
          right: 40,
          width: 110,
          height: 110,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 22px 44px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.05), inset 0 2px 4px rgba(255, 255, 255, 0.9), inset 0 -3px 6px rgba(0, 0, 0, 0.06)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `rotate(${rot2}deg)`,
          opacity: 0.65,
          zIndex: 10,
        }}
      >
        <ClaudeLogo size={64} color="#D97757" />
      </div>

      {/* Decorative Terracotta Organic Flower / Sunburst Petals in Corners */}
      <div
        style={{
          position: 'absolute',
          top: -40,
          right: -40,
          transform: `rotate(${frame * 0.1}deg)`,
          opacity: 0.25,
          pointerEvents: 'none',
        }}
      >
        <ClaudeLogo size={320} color="#D97757" />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: -50,
          left: -50,
          transform: `rotate(${-frame * 0.08}deg)`,
          opacity: 0.25,
          pointerEvents: 'none',
        }}
      >
        <ClaudeLogo size={340} color="#D97757" />
      </div>

      {/* Professional Studio Footer Brand */}
      <div
        style={{
          position: 'absolute',
          bottom: 56,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 14,
          pointerEvents: 'none',
        }}
      >
        <Img
          src={staticFile('images/channel_logo.png')}
          style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          }}
        />
        <span
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: '#8E8E93',
            letterSpacing: '0.04em',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          }}
        >
          dreamsuntold.yt
        </span>
      </div>

      {/* Active Content Layer */}
      {children}
    </AbsoluteFill>
  );
};
