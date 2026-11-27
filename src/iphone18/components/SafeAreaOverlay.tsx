import React from 'react';
import { AbsoluteFill } from 'remotion';
import { theme } from '../theme/designTokens';

export const SafeAreaOverlay: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Top branding badge */}
      <div style={{
        position: 'absolute',
        top: theme.safeArea.top,
        left: theme.safeArea.sides,
        right: theme.safeArea.sides,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        {/* Channel badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 12,
          padding: '8px 18px',
        }}>
          <div style={{
            width: 32, height: 32,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.accent})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>
            🍎
          </div>
          <span style={{
            fontFamily: theme.fonts.mono,
            fontSize: 20,
            fontWeight: 700,
            color: theme.colors.text,
            letterSpacing: 1,
          }}>
            TechLeaks
          </span>
        </div>

        {/* "LEAKS" badge */}
        <div style={{
          backgroundColor: 'rgba(255,51,102,0.15)',
          border: '1px solid rgba(255,51,102,0.4)',
          borderRadius: 8,
          padding: '6px 14px',
        }}>
          <span style={{
            fontFamily: theme.fonts.mono,
            fontSize: 16,
            fontWeight: 800,
            color: '#FF3366',
            letterSpacing: 3,
          }}>
            ⚡ LEAKS
          </span>
        </div>
      </div>

      {/* Bottom safe area spacer (ensures content above YouTube Shorts chrome) */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: theme.safeArea.bottom,
        background: 'linear-gradient(0deg, rgba(0,0,0,0.4) 0%, transparent 100%)',
      }} />
    </AbsoluteFill>
  );
};
