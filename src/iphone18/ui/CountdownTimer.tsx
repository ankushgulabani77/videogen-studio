import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

export const CountdownTimer: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = Math.min(frame / durationInFrames, 1);
  const radius = 160;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progress * circumference;

  // "SAVE THIS" glitch
  const glitchShift = Math.sin(frame * 0.4) * 6;
  const glitchOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // "365 DAYS" character-by-character reveal
  const fullText = '365 DAYS';
  const charCount = Math.floor(interpolate(frame, [20, 70], [0, fullText.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const visibleText = fullText.slice(0, charCount);
  const cursorVisible = frame % 30 < 18; // blinking cursor

  // Ghost cursor "Save" button click
  const cursorReveal = spring({ frame: Math.max(frame - 100, 0), fps, config: { damping: 14 } });
  const cursorOpacity = interpolate(cursorReveal, [0, 0.5], [0, 1]);
  const buttonPulse = Math.sin(Math.max(frame - 120, 0) * 0.15) * 0.06 + 1;

  // September 2026 badge
  const dateReveal = spring({ frame: Math.max(frame - 140, 0), fps, config: { damping: 12 } });
  const dateSpr = interpolate(dateReveal, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
      {/* Background: faint radial pulse */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(ellipse at center, rgba(0,255,163,${0.04 + progress * 0.03}) 0%, transparent 60%)`,
      }} />

      {/* "SAVE THIS" headline */}
      <div style={{
        position: 'absolute',
        top: theme.safeArea.top + 60,
        left: theme.safeArea.sides,
        right: theme.safeArea.sides,
        textAlign: 'center',
        opacity: glitchOpacity,
      }}>
        <h1 style={{
          fontFamily: theme.fonts.display,
          fontSize: 100,
          fontWeight: 900,
          color: '#FAFAFA',
          textShadow: `${glitchShift}px 0 ${theme.colors.primary}, -${glitchShift}px 0 ${theme.colors.accent}`,
          margin: 0,
          lineHeight: 1,
          letterSpacing: -3,
        }}>
          SAVE THIS.
        </h1>
        <div style={{
          fontFamily: theme.fonts.mono,
          fontSize: 30,
          color: theme.colors.textDim,
          marginTop: 12,
          letterSpacing: 2,
        }}>
          Compare the specs in
        </div>
      </div>

      {/* "365 DAYS" typewriter */}
      <div style={{
        position: 'absolute',
        top: '38%',
        left: 0, right: 0,
        textAlign: 'center',
      }}>
        <span style={{
          fontFamily: theme.fonts.mono,
          fontSize: 100,
          fontWeight: 900,
          color: theme.colors.primary,
          textShadow: `0 0 40px ${theme.colors.primary}88`,
          letterSpacing: 4,
        }}>
          {visibleText}
          {cursorVisible && visibleText.length < fullText.length && (
            <span style={{ color: theme.colors.primary, opacity: 0.8 }}>|</span>
          )}
        </span>
      </div>

      {/* Circular countdown timer */}
      <svg
        width={400} height={400}
        viewBox="0 0 400 400"
        style={{ position: 'absolute', top: '50%', transform: 'translateY(-10%) rotate(-90deg)' }}
      >
        <defs>
          <filter id="timer-glow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* Track */}
        <circle cx={200} cy={200} r={radius} stroke="#1a1a1a" strokeWidth={14} fill="transparent" />
        {/* Progress arc */}
        <circle
          cx={200} cy={200} r={radius}
          stroke={theme.colors.primary}
          strokeWidth={14}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          filter="url(#timer-glow)"
        />
        {/* Tick marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * 360 - 90;
          const rad = (angle * Math.PI) / 180;
          const x1 = 200 + (radius - 20) * Math.cos(rad);
          const y1 = 200 + (radius - 20) * Math.sin(rad);
          const x2 = 200 + (radius - 8) * Math.cos(rad);
          const y2 = 200 + (radius - 8) * Math.sin(rad);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#333" strokeWidth={2} />;
        })}
      </svg>

      {/* Inner text — "2026" */}
      <div style={{
        position: 'absolute',
        top: '56%',
        left: 0, right: 0,
        textAlign: 'center',
        transform: 'translateY(-50%)',
      }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 36, color: theme.colors.textDim, letterSpacing: 4, marginBottom: 4 }}>
          SEPTEMBER
        </div>
        <div style={{
          fontFamily: theme.fonts.display, fontSize: 80, fontWeight: 900,
          color: theme.colors.text, letterSpacing: -3, lineHeight: 1,
        }}>
          2026
        </div>
      </div>

      {/* "Save / Bookmark" button with ghost cursor */}
      <div style={{
        position: 'absolute',
        bottom: theme.safeArea.bottom + 300,
        left: theme.safeArea.sides,
        right: theme.safeArea.sides,
        display: 'flex',
        justifyContent: 'center',
        opacity: cursorOpacity,
        transform: `scale(${buttonPulse})`,
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          backgroundColor: theme.colors.primary,
          borderRadius: 20,
          padding: '18px 48px',
          cursor: 'pointer',
          boxShadow: `0 0 30px ${theme.colors.primary}55`,
        }}>
          <span style={{ fontSize: 30 }}>🔖</span>
          <span style={{
            fontFamily: theme.fonts.display,
            fontSize: 30,
            fontWeight: 800,
            color: '#000',
            letterSpacing: 1,
          }}>
            Save & Remind Me
          </span>
        </div>
      </div>

      {/* "I'll be here" — Sep 2026 badge */}
      <div style={{
        position: 'absolute',
        bottom: theme.safeArea.bottom + 220,
        left: 0, right: 0,
        textAlign: 'center',
        opacity: dateSpr,
        transform: `translateY(${interpolate(dateSpr, [0, 1], [20, 0])}px)`,
      }}>
        <span style={{
          fontFamily: theme.fonts.mono, fontSize: 22,
          color: theme.colors.textDim, letterSpacing: 1,
        }}>
          I'll be here. ✓
        </span>
      </div>
    </AbsoluteFill>
  );
};
