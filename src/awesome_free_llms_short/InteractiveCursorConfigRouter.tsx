import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const InteractiveCursorConfigRouter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const scale = interpolate(spr, [0, 1], [0.9, 1]);
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const idleY = Math.sin(frame * 0.05) * 3;

  // Cursor Flyover coordinates (from bottom right x=700, y=350 to button at x=420, y=260)
  const cursorProgress = interpolate(frame, [15, 55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorX = interpolate(cursorProgress, [0, 1], [720, 480]);
  const cursorY = interpolate(cursorProgress, [0, 1], [380, 290]);

  // Click pulse at frame 55..65
  const isClicked = frame >= 60;
  const clickScale = frame >= 55 && frame <= 65 ? 0.94 : 1.0;

  return (
    <div
      style={{
        width: 860,
        backgroundColor: '#0F172A',
        borderRadius: 28,
        padding: '32px 36px',
        border: '1.5px solid rgba(124, 58, 237, 0.45)',
        boxShadow: `
          0 0 50px rgba(124, 58, 237, 0.2),
          0 35px 80px -10px rgba(0, 0, 0, 0.45)
        `,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981' }} />
          </div>
          <span style={{ color: '#F8FAFC', fontSize: 20, fontWeight: 800, fontFamily: 'monospace' }}>
            cursor-settings.json · FreeLLM Router
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(124, 58, 237, 0.2)',
            border: '1px solid rgba(124, 58, 237, 0.5)',
            borderRadius: 100,
            padding: '4px 16px',
            color: '#C084FC',
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          OPENAI COMPATIBLE
        </div>
      </div>

      {/* JSON Code Snippet */}
      <div
        style={{
          backgroundColor: '#020617',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 16,
          padding: '20px 24px',
          fontFamily: "'Fira Code', monospace",
          fontSize: 15,
          lineHeight: 1.6,
          color: '#E2E8F0',
        }}
      >
        <div>
          <span style={{ color: '#38BDF8' }}>&quot;baseURL&quot;</span>: <span style={{ color: '#34D399' }}>&quot;https://api.freellm.net/v1&quot;</span>,
        </div>
        <div>
          <span style={{ color: '#38BDF8' }}>&quot;apiKey&quot;</span>: <span style={{ color: '#34D399' }}>&quot;free-permanent-zero-card-key&quot;</span>,
        </div>
        <div>
          <span style={{ color: '#38BDF8' }}>&quot;models&quot;</span>: [
          <span style={{ color: '#FCD34D' }}>&quot;gemini-2.5-pro&quot;</span>,{' '}
          <span style={{ color: '#FCD34D' }}>&quot;deepseek-r1&quot;</span>,{' '}
          <span style={{ color: '#FCD34D' }}>&quot;llama-3.3-70b&quot;</span>]
        </div>
      </div>

      {/* Action Copy Button */}
      <div
        style={{
          backgroundColor: isClicked ? '#10B981' : '#7C3AED',
          color: '#FFFFFF',
          borderRadius: 14,
          padding: '16px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontWeight: 900,
          fontSize: 18,
          letterSpacing: '0.04em',
          transform: `scale(${clickScale})`,
          transition: 'all 0.15s ease',
          boxShadow: isClicked ? '0 0 25px #10B981' : '0 10px 25px rgba(124, 58, 237, 0.4)',
        }}
      >
        <span>{isClicked ? '✓' : '⚙'}</span>
        <span>
          {isClicked
            ? 'COPIED TO CLIPBOARD · CURSOR & CLAUDE CODE READY'
            : '1-CLICK COPY CONFIG FOR CURSOR & CLAUDE CODE'}
        </span>
      </div>

      {/* Animated Flyover Cursor (macOS Pointer) */}
      <div
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          pointerEvents: 'none',
          zIndex: 99,
          filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.5))',
        }}
      >
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 3L10.5 21L13.5 13.5L21 10.5L3 3Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
