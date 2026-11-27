// AIDetectionSplit.tsx
// Side-by-side: Radiologist report "No abnormalities" vs AI flags 2mm nodule
// Uses REAL anonymized scan images from public/assets/scans/
import React from 'react';
import { Img, staticFile, useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';
import { DESIGN } from '../Design';

export const AIDetectionSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const circleGrow = spring({ frame: Math.max(0, frame - fps * 0.5), fps, config: DESIGN.animation.spring.bounce });
  const rightAppear = spring({ frame: Math.max(0, frame - fps * 0.3), fps, config: DESIGN.animation.spring.smooth });
  const badgeAppear = spring({ frame: Math.max(0, frame - fps * 1.2), fps, config: DESIGN.animation.spring.bounce });

  // Divider slides from 50%→50% (stays centered but reveals with clip)
  const dividerOpacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr 1fr',
      width: DESIGN.layout.width, height: DESIGN.layout.height,
      background: DESIGN.colors.void, position: 'relative',
    }}>

      {/* ─── LEFT: Radiologist view ─────────────────── */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <Img
          src={staticFile('assets/scans/lung-ct-clean.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.78) contrast(1.05) saturate(0.9)' }}
        />
        <div style={{ position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 100%)' }} />

        {/* Label */}
        <div style={{
          position: 'absolute', top: 40, left: 40,
          background: `${DESIGN.colors.doctorBlue}22`,
          border: `2px solid ${DESIGN.colors.doctorBlue}`,
          padding: '10px 20px', borderRadius: 8,
          fontFamily: DESIGN.fonts.sans, fontSize: 20, fontWeight: 800,
          color: DESIGN.colors.doctorBlue, letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>
          RADIOLOGIST REPORT
        </div>

        {/* Verdict */}
        <div style={{
          position: 'absolute', bottom: 60, left: 40, right: 40,
          background: DESIGN.colors.glassDark, backdropFilter: 'blur(16px)',
          border: `1px solid ${DESIGN.colors.glassLight}`,
          padding: '20px 28px', borderRadius: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: DESIGN.colors.successGreen,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 900, color: '#000',
            }}>✓</div>
            <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 28, fontWeight: 900, color: DESIGN.colors.successGreen }}>
              NO ABNORMALITIES
            </div>
          </div>
          <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 14, color: DESIGN.colors.warmGray }}>
            "Lungs clear. Recommend follow-up in 12 months."
          </div>
        </div>
      </div>

      {/* ─── RIGHT: AI detection ─────────────────────── */}
      <div style={{ position: 'relative', overflow: 'hidden', opacity: rightAppear }}>
        <Img
          src={staticFile('assets/scans/lung-ct-annotated.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.78) contrast(1.1)' }}
        />
        <div style={{ position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 100%)' }} />

        {/* Label */}
        <div style={{
          position: 'absolute', top: 40, right: 40,
          background: `${DESIGN.colors.aiOrange}22`,
          border: `2px solid ${DESIGN.colors.aiOrange}`,
          padding: '10px 20px', borderRadius: 8,
          fontFamily: DESIGN.fonts.sans, fontSize: 20, fontWeight: 800,
          color: DESIGN.colors.aiOrange, letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>
          MIT SYBIL AI
        </div>

        {/* Detection circle — outer ring */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <circle cx="62%" cy="42%" r={60 * circleGrow} fill="none"
            stroke={DESIGN.colors.aiOrange} strokeWidth={3.5} opacity={0.95} filter="url(#glow)" />
          <circle cx="62%" cy="42%" r={35 * circleGrow} fill="none"
            stroke={DESIGN.colors.aiOrange} strokeWidth={2} opacity={0.6} strokeDasharray="5 5" />
          {/* Center dot */}
          <circle cx="62%" cy="42%" r={6 * circleGrow}
            fill={DESIGN.colors.aiOrange} opacity={circleGrow} />
        </svg>

        {/* Detection badge */}
        <div style={{
          position: 'absolute', top: '36%', left: '66%',
          background: DESIGN.colors.glassDark, backdropFilter: 'blur(16px)',
          border: `1.5px solid ${DESIGN.colors.aiOrange}`,
          padding: '10px 16px', borderRadius: 8,
          opacity: badgeAppear, transform: `scale(${badgeAppear})`,
        }}>
          <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 22, fontWeight: 900, color: DESIGN.colors.aiOrange }}>89%</div>
          <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 12, color: DESIGN.colors.warmGray }}>Malignancy</div>
        </div>

        {/* Verdict */}
        <div style={{
          position: 'absolute', bottom: 60, left: 40, right: 40,
          background: DESIGN.colors.glassDark, backdropFilter: 'blur(16px)',
          border: `1px solid ${DESIGN.colors.glassLight}`,
          padding: '20px 28px', borderRadius: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: DESIGN.colors.aiOrange,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 900, color: '#000',
            }}>⚠</div>
            <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 28, fontWeight: 900, color: DESIGN.colors.aiOrange }}>
              ANOMALY FLAGGED
            </div>
          </div>
          <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 14, color: DESIGN.colors.warmGray }}>
            2mm pulmonary nodule · 89% malignancy probability
          </div>
        </div>
      </div>

      {/* ─── Divider ─── */}
      <div style={{
        position: 'absolute', left: '50%', top: 0, bottom: 0,
        width: 3, background: 'rgba(255,255,255,0.9)',
        transform: 'translateX(-50%)', opacity: dividerOpacity,
        boxShadow: '0 0 12px rgba(255,255,255,0.5)',
      }} />

      {/* ─── VS badge ─── */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: 'translate(-50%,-50%)',
        background: DESIGN.colors.deepBlack,
        border: `2px solid rgba(255,255,255,0.2)`,
        width: 56, height: 56, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: DESIGN.fonts.sans, fontSize: 14, fontWeight: 900,
        color: DESIGN.colors.paper, opacity: dividerOpacity,
      }}>VS</div>
    </div>
  );
};
