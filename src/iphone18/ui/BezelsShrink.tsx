import React from 'react';
import { AbsoluteFill, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

export const BezelsShrink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shrink = spring({ frame: Math.max(frame - 20, 0), fps, config: { damping: 15, stiffness: 100 } });
  const faceIdFade = spring({ frame: Math.max(frame - 90, 0), fps, config: { damping: 12 } });
  const annotationReveal = spring({ frame: Math.max(frame - 120, 0), fps, config: { damping: 14 } });
  const titaniumReveal = spring({ frame: Math.max(frame - 150, 0), fps, config: { damping: 14 } });

  const bezelW = interpolate(shrink, [0, 1], [60, 16]); // pixels
  const borderRadius = interpolate(shrink, [0, 1], [130, 80]);
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Measurement annotation
  const annOpacity = interpolate(annotationReveal, [0, 0.5], [0, 1]);
  const annScale = interpolate(annotationReveal, [0, 1], [0.6, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 32 }}>
      {/* Title */}
      <div style={{
        textAlign: 'center',
        opacity: titleOpacity,
        position: 'absolute',
        top: theme.safeArea.top + 20,
        left: theme.safeArea.sides,
        right: theme.safeArea.sides,
      }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: theme.colors.accent, letterSpacing: 5 }}>
          INDUSTRIAL DESIGN
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 60, fontWeight: 900, color: theme.colors.text, letterSpacing: -2, lineHeight: 1 }}>
          Bezel Revolution
        </div>
      </div>

      {/* Phone body — comparison */}
      <div style={{ display: 'flex', gap: 40, alignItems: 'center', marginTop: 40 }}>
        {/* Old phone */}
        <div style={{
          opacity: interpolate(shrink, [0, 0.3], [0, 0.6]),
          transform: `scale(${interpolate(shrink, [0, 1], [0.7, 0.8])})`,
        }}>
          <div style={{
            width: 200,
            height: 400,
            backgroundColor: '#111',
            borderRadius: 60,
            border: '3px solid #333',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}>
            <div style={{
              width: 'calc(100% - 60px)',
              height: 'calc(100% - 60px)',
              backgroundColor: '#0a0a0b',
              borderRadius: 42,
              position: 'relative',
            }}>
              {/* Old Dynamic Island */}
              <div style={{
                position: 'absolute', top: 12, left: '50%',
                transform: 'translateX(-50%)',
                width: 80, height: 28, borderRadius: 14,
                backgroundColor: '#000',
              }} />
            </div>
            {/* Label */}
            <div style={{ position: 'absolute', bottom: -40, fontFamily: theme.fonts.mono, fontSize: 16, color: '#555', whiteSpace: 'nowrap' }}>
              iPhone 17 (2.4mm)
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div style={{
          opacity: interpolate(shrink, [0.3, 0.7], [0, 1]),
          color: theme.colors.primary,
          fontSize: 40,
          fontWeight: 900,
        }}>
          →
        </div>

        {/* New phone */}
        <div style={{ position: 'relative' }}>
          <div style={{
            width: 240,
            height: 480,
            backgroundColor: '#0d0d0d',
            borderRadius: 120,
            border: `3px solid ${theme.colors.border}`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            boxShadow: `0 0 40px rgba(0,255,163,0.06)`,
          }}>
            {/* Titanium/ceramic texture via SVG hatching */}
            <svg width="100%" height="100%" style={{ position: 'absolute', borderRadius: 120, opacity: 0.04 }}>
              <defs>
                <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#fff" strokeWidth={1} />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hatch)" />
            </svg>

            {/* Screen */}
            <div style={{
              width: `calc(100% - ${bezelW * 2}px)`,
              height: `calc(100% - ${bezelW * 2}px)`,
              backgroundColor: '#050508',
              borderRadius: borderRadius,
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Dynamic Island → Under-Display shrink */}
              <div style={{
                position: 'absolute',
                top: 14,
                left: '50%',
                transform: 'translateX(-50%)',
                width: interpolate(faceIdFade, [0, 1], [100, 24]),
                height: 24,
                borderRadius: 12,
                backgroundColor: interpolateColors(faceIdFade, [0, 1], ['#000000', '#050508']),
                border: `1px solid rgba(255,255,255,${interpolate(faceIdFade, [0, 1], [0, 0.15])})`,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                {/* Infrared dot */}
                <div style={{
                  width: 10, height: 10, borderRadius: 5,
                  backgroundColor: '#FF0055',
                  opacity: interpolate(faceIdFade, [0.5, 1], [0, 1]),
                  boxShadow: '0 0 8px #FF0055',
                }} />
              </div>

              {/* Screen content hint */}
              <div style={{ position: 'absolute', bottom: 60, width: '100%', textAlign: 'center' }}>
                <div style={{
                  fontFamily: theme.fonts.display,
                  fontSize: 16,
                  color: theme.colors.primary,
                  fontWeight: 700,
                  opacity: interpolate(faceIdFade, [0.3, 0.8], [0, 1]),
                  textShadow: `0 0 10px ${theme.colors.primary}`,
                }}>
                  Under-Display Face ID
                </div>
              </div>
            </div>

            {/* Side buttons */}
            <div style={{
              position: 'absolute', right: -5, top: 120,
              width: 4, height: 50, backgroundColor: '#222', borderRadius: 2,
            }} />
            <div style={{
              position: 'absolute', left: -5, top: 100,
              width: 4, height: 35, backgroundColor: '#222', borderRadius: 2,
            }} />

            {/* Label */}
            <div style={{
              position: 'absolute', bottom: -44,
              fontFamily: theme.fonts.mono, fontSize: 16,
              color: theme.colors.primary, whiteSpace: 'nowrap', fontWeight: 700,
            }}>
              iPhone 18 Pro (1.8mm)
            </div>
          </div>

          {/* Measurement annotation */}
          <div style={{
            position: 'absolute',
            right: -130,
            top: 60,
            opacity: annOpacity,
            transform: `scale(${annScale})`,
            transformOrigin: 'left center',
          }}>
            <svg width={120} height={80}>
              {/* Arrow pointing to bezel */}
              <line x1={10} y1={40} x2={80} y2={40} stroke={theme.colors.primary} strokeWidth={1.5} strokeDasharray="4 3" />
              <polygon points="10,36 2,40 10,44" fill={theme.colors.primary} />
            </svg>
            <div style={{
              position: 'absolute', top: 20, right: 0,
              fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
              color: theme.colors.primary,
              textShadow: `0 0 10px ${theme.colors.primary}`,
              whiteSpace: 'nowrap',
            }}>
              1.8mm
            </div>
            <div style={{
              position: 'absolute', top: 44, right: 0,
              fontFamily: theme.fonts.mono, fontSize: 14,
              color: theme.colors.textDim, whiteSpace: 'nowrap',
            }}>
              BRS Tech
            </div>
          </div>
        </div>
      </div>

      {/* Bottom feature badges */}
      <div style={{
        display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        position: 'absolute',
        bottom: theme.safeArea.bottom + 280,
        left: theme.safeArea.sides,
        right: theme.safeArea.sides,
        opacity: interpolate(titaniumReveal, [0, 0.5], [0, 1]),
        transform: `translateY(${interpolate(titaniumReveal, [0, 1], [20, 0])}px)`,
      }}>
        {['BRS Technology', 'Under-Display Face ID', 'Titanium Ceramic Hybrid', 'Pro Max Exclusive'].map((badge) => (
          <div key={badge} style={{
            backgroundColor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            padding: '8px 16px',
            fontFamily: theme.fonts.mono,
            fontSize: 18,
            color: theme.colors.textDim,
          }}>
            {badge}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
