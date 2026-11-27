import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { DreamsUntoldEmblem, ClaudeLogo } from '../BrandLogos';

export const IsometricDossierCTA: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: {
      damping: 15,
      stiffness: 120,
      mass: 1.0,
    },
  });

  const scale = interpolate(spr, [0, 1], [0.8, 1]);
  const opacity = interpolate(adjustedFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const tiltY = interpolate(spr, [0, 1], [60, 0]);

  // Gentle continuous 3D wobble
  const wobble = Math.sin(adjustedFrame * 0.05) * 2;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${tiltY}px) scale(${scale})`,
        zIndex: 50,
      }}
    >
      {/* Top Headline */}
      <div
        style={{
          fontSize: 68,
          fontWeight: 900,
          color: '#18181B',
          letterSpacing: '-0.02em',
          marginBottom: 16,
          textAlign: 'center',
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        Save this before you forget.
      </div>
      <div
        style={{
          fontSize: 44,
          fontWeight: 700,
          color: '#71717A',
          marginBottom: 50,
          textAlign: 'center',
        }}
      >
        Follow <span style={{ color: '#D97757', fontWeight: 800 }}>Dreams Untold</span> for the next breakthrough
      </div>

      {/* 3D Isometric Book Mockup */}
      <div
        style={{
          perspective: 1100,
          perspectiveOrigin: '50% 30%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 530,
            height: 710,
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            transform: `rotateX(48deg) rotateZ(-26deg) rotateY(${wobble}deg)`,
            transformStyle: 'preserve-3d',
            boxShadow:
              '-36px 48px 90px rgba(0, 0, 0, 0.24), -10px 14px 28px rgba(0, 0, 0, 0.12), inset 0 2px 4px rgba(255, 255, 255, 0.9)',
            border: '2px solid rgba(255, 255, 255, 0.95)',
            padding: 44,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          {/* Spine simulation */}
          <div
            style={{
              position: 'absolute',
              left: -16,
              top: 0,
              bottom: 0,
              width: 16,
              backgroundColor: '#E4E4E7',
              borderTopLeftRadius: 10,
              borderBottomLeftRadius: 10,
              boxShadow: 'inset -2px 0 4px rgba(0, 0, 0, 0.15)',
            }}
          />

          {/* Book Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <DreamsUntoldEmblem size={44} />
            <ClaudeLogo size={40} color="#D97757" />
          </div>

          {/* Book Title */}
          <div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: '#D97757',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              The Developer Field Guide
            </div>
            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: '#18181B',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: 16,
              }}
            >
              CLAUDE CODE
              <br />
              <span style={{ color: '#D97757' }}>MCP MASTER</span>
            </div>
            <div
              style={{
                fontSize: 22,
                color: '#71717A',
                fontWeight: 500,
                lineHeight: 1.3,
              }}
            >
              5 essential servers for autonomous workflows & live browser control.
            </div>
          </div>

          {/* Book Footer */}
          <div
            style={{
              borderTop: '1.5px solid #F4F4F5',
              paddingTop: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 700, color: '#A1A1AA', letterSpacing: '0.06em' }}>
              DREAMS UNTOLD
            </span>
            <span style={{ fontSize: 18, fontWeight: 600, color: '#D97757' }}>EDITION 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
};
