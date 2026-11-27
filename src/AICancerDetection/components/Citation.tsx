// Citation.tsx — Always-visible source badge
import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { DESIGN } from '../Design';

export const Citation: React.FC<{ text: string; delay?: number; duration?: number }> = ({
  text, delay = 0, duration = 90,
}) => {
  const frame = useCurrentFrame();
  const lf = frame - delay;
  if (lf < 0 || lf > duration) return null;
  const opacity = interpolate(lf, [0, 10, duration - 15, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div style={{
      position: 'absolute', bottom: DESIGN.layout.safeMargin, left: DESIGN.layout.safeMargin,
      opacity, background: DESIGN.colors.glassDark, backdropFilter: 'blur(12px)',
      padding: '8px 18px', borderRadius: 6, border: `1px solid ${DESIGN.colors.glassLight}`,
      zIndex: 100,
    }}>
      <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 13, color: DESIGN.colors.warmGray, letterSpacing: '0.02em' }}>
        📄 {text}
      </div>
    </div>
  );
};
