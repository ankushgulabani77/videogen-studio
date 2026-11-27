import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

export const SpecSheetBuild: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered entries
  const title = spring({ frame, fps, config: { damping: 14 } });
  const oldSpec = spring({ frame: Math.max(frame - 20, 0), fps, config: { damping: 12 } });
  const strikethrough = spring({ frame: Math.max(frame - 55, 0), fps, config: { damping: 20, stiffness: 200 } });
  const newSpec = spring({ frame: Math.max(frame - 90, 0), fps, config: { damping: 10, stiffness: 100 } });
  const npu = spring({ frame: Math.max(frame - 120, 0), fps, config: { damping: 12 } });
  const toggle = spring({ frame: Math.max(frame - 160, 0), fps, config: { damping: 14 } });

  const topsVal = Math.floor(interpolate(npu, [0, 1], [0, 60]));
  const topsColor = topsVal >= 60 ? theme.colors.primary : '#BF5AF2';
  const toggleOn = toggle > 0.5;
  const toggleX = interpolate(toggle, [0, 1], [4, 36]);

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: 32, opacity: titleOpacity }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: '#BF5AF2', letterSpacing: 5 }}>
          MEMORY & AI
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 58, fontWeight: 900, color: theme.colors.text, letterSpacing: -2, lineHeight: 1 }}>
          Apple Intelligence 2.0
        </div>
      </div>

      {/* Card */}
      <div style={{
        width: 860,
        backgroundColor: 'rgba(13,13,13,0.95)',
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 24,
        padding: '40px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        boxShadow: '0 0 60px rgba(191,90,242,0.08)',
        opacity: interpolate(title, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(title, [0, 1], [30, 0])}px)`,
      }}>
        {/* Old RAM Spec with strikethrough */}
        <div style={{ position: 'relative' }}>
          <div style={{
            opacity: interpolate(oldSpec, [0, 0.5], [0, 1]),
            transform: `translateX(${interpolate(oldSpec, [0, 1], [-30, 0])}px)`,
          }}>
            <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, color: theme.colors.textDim, letterSpacing: 2, marginBottom: 4 }}>
              RAM (Current iPhone 17)
            </div>
            <div style={{ fontFamily: theme.fonts.display, fontSize: 44, fontWeight: 700, color: '#666' }}>
              8 GB LPDDR5X
            </div>
          </div>
          {/* Strikethrough line */}
          <div style={{
            position: 'absolute',
            top: '65%',
            left: 0,
            height: 4,
            backgroundColor: '#FF3366',
            width: `${interpolate(strikethrough, [0, 1], [0, 100])}%`,
            borderRadius: 2,
            boxShadow: '0 0 8px #FF3366',
          }} />
        </div>

        {/* New RAM Spec */}
        <div style={{
          opacity: interpolate(newSpec, [0, 0.4], [0, 1]),
          transform: `scale(${interpolate(newSpec, [0, 1], [0.85, 1])})`,
          transformOrigin: 'left center',
        }}>
          <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, color: theme.colors.primary, letterSpacing: 2, marginBottom: 4 }}>
            RAM (iPhone 18 Pro)
          </div>
          <div style={{
            fontFamily: theme.fonts.display,
            fontSize: 52,
            fontWeight: 900,
            color: theme.colors.primary,
            textShadow: `0 0 24px ${theme.colors.primary}66`,
            letterSpacing: -1,
          }}>
            12 GB LPDDR5X-9600
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, backgroundColor: theme.colors.border, opacity: interpolate(newSpec, [0.8, 1], [0, 1]) }} />

        {/* NPU TOPS counter + bar */}
        <div style={{ opacity: interpolate(npu, [0, 0.3], [0, 1]) }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: '#BF5AF2', letterSpacing: 2 }}>
              Neural Engine (NPU)
            </div>
            <div style={{
              fontFamily: theme.fonts.mono,
              fontSize: 44,
              fontWeight: 900,
              color: topsColor,
              textShadow: `0 0 16px ${topsColor}`,
            }}>
              {topsVal}+ TOPS
            </div>
          </div>
          {/* Progress bar */}
          <div style={{ width: '100%', backgroundColor: '#1a1a1a', height: 16, borderRadius: 8, overflow: 'hidden' }}>
            <div style={{
              width: `${(topsVal / 60) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #7B2FBE, #BF5AF2)',
              borderRadius: 8,
              boxShadow: '0 0 10px #BF5AF2',
              transition: 'width 0.05s linear',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
            <span style={{ fontFamily: theme.fonts.mono, fontSize: 15, color: '#555' }}>A17 Pro: 35 TOPS</span>
            <span style={{ fontFamily: theme.fonts.mono, fontSize: 15, color: '#BF5AF2' }}>A19 Pro: 60+ TOPS</span>
          </div>
        </div>

        {/* On-Device AI Toggle */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(191,90,242,0.06)',
          border: '1px solid rgba(191,90,242,0.2)',
          borderRadius: 14,
          padding: '16px 24px',
          opacity: interpolate(toggle, [0, 0.2], [0, 1]),
        }}>
          <div>
            <div style={{ fontFamily: theme.fonts.display, fontSize: 26, fontWeight: 600, color: theme.colors.text }}>
              🧠  On-Device Apple Intelligence
            </div>
            <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, color: theme.colors.textDim, marginTop: 4 }}>
              No cloud required. Full privacy.
            </div>
          </div>
          {/* Toggle switch */}
          <div style={{
            position: 'relative',
            width: 76,
            height: 40,
            borderRadius: 20,
            backgroundColor: toggleOn ? '#BF5AF2' : '#333',
            transition: 'background-color 0.2s',
            cursor: 'pointer',
            flexShrink: 0,
            boxShadow: toggleOn ? '0 0 14px #BF5AF2' : 'none',
          }}>
            <div style={{
              position: 'absolute',
              top: 4,
              left: toggleX,
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: '#fff',
              transition: 'left 0.2s',
              boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};
