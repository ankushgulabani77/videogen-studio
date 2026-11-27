// TimelineViz.tsx — Sybil's 1-6 year prediction window
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { DESIGN } from '../Design';
import { MIT_SYBIL_STUDY } from '../data/seer-survival-data';

export const TimelineViz: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const years = MIT_SYBIL_STUDY.performanceByYear;

  const lineProgress = interpolate(frame, [fps * 0.5, fps * 2.5], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', gap: 64, padding: 80, width: '100%',
    }}>
      {/* Title */}
      <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 44, fontWeight: 900, color: DESIGN.colors.paper, textAlign: 'center' }}>
        MIT Sybil — Prediction Window
      </div>

      {/* Timeline */}
      <div style={{ position: 'relative', width: 1200 }}>
        {/* Background rail */}
        <div style={{ position: 'absolute', top: 38, left: 0, right: 0, height: 5,
          background: DESIGN.colors.gridLine, borderRadius: 3 }} />
        {/* Animated fill */}
        <div style={{ position: 'absolute', top: 38, left: 0, height: 5, borderRadius: 3,
          width: `${lineProgress * 100}%`,
          background: `linear-gradient(90deg, ${DESIGN.colors.aiOrange}, ${DESIGN.colors.successGreen})`,
          boxShadow: `0 0 16px ${DESIGN.colors.aiOrange}`,
        }} />

        {/* Year markers */}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {years.map((y, i) => {
            const appear = spring({ frame: Math.max(0, frame - i * 8), fps, config: DESIGN.animation.spring.fast });
            const accPct = (y.auc * 100).toFixed(1);

            return (
              <div key={y.year} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
                opacity: appear, transform: `translateY(${(1 - appear) * 24}px)`,
              }}>
                {/* Dot */}
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: DESIGN.colors.aiOrange,
                  border: `3px solid ${DESIGN.colors.deepBlack}`,
                  boxShadow: `0 0 18px ${DESIGN.colors.aiOrange}`,
                }} />
                {/* Year */}
                <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 34, fontWeight: 900, color: DESIGN.colors.paper }}>
                  {y.year}yr
                </div>
                {/* Accuracy */}
                <div style={{
                  fontFamily: DESIGN.fonts.mono, fontSize: 16, color: DESIGN.colors.warmGray,
                  background: DESIGN.colors.glassDark, padding: '6px 12px', borderRadius: 6,
                }}>
                  {accPct}% AUC
                </div>
              </div>
            );
          })}
        </div>

        {/* Labels */}
        <div style={{
          position: 'absolute', top: -52, left: 0,
          fontFamily: DESIGN.fonts.sans, fontSize: 18, fontWeight: 700,
          color: DESIGN.colors.aiOrange,
          opacity: spring({ frame, fps, config: DESIGN.animation.spring.smooth }),
        }}>
          ← AI DETECTS HERE
        </div>
        <div style={{
          position: 'absolute', top: -52, right: 0,
          fontFamily: DESIGN.fonts.sans, fontSize: 18, fontWeight: 700,
          color: DESIGN.colors.warningRed,
          opacity: spring({ frame: Math.max(0, frame - fps), fps, config: DESIGN.animation.spring.smooth }),
        }}>
          CLINICAL DIAGNOSIS →
        </div>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'flex', gap: 100,
        opacity: spring({ frame: Math.max(0, frame - fps * 2), fps, config: DESIGN.animation.spring.smooth }),
      }}>
        {[
          { val: '1–6', sub: 'Years Early', color: DESIGN.colors.aiOrange },
          { val: '94%', sub: 'AUC Accuracy (Year 1)', color: DESIGN.colors.successGreen },
          { val: '27,292', sub: 'Patients Validated', color: DESIGN.colors.doctorBlue },
        ].map(s => (
          <div key={s.val} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 56, fontWeight: 900, color: s.color,
              textShadow: `0 0 30px ${s.color}` }}>
              {s.val}
            </div>
            <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 17, color: DESIGN.colors.warmGray, marginTop: 8 }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
