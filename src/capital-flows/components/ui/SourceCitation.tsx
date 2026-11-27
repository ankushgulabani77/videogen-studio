import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS } from '../../lib/constants';
import type { Citation } from '../../lib/schema';

interface Props {
  citations: Citation[];
  delay?:    number;
}

export const SourceCitation: React.FC<Props> = ({ citations, delay = 20 }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p       = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 80 } });

  if (!citations.length) return null;

  return (
    <div style={{
      position: 'absolute', bottom: 20, left: 48,
      opacity: p * 0.8,
      display: 'flex', flexDirection: 'column', gap: 3,
    }}>
      {citations.map((c, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 2, height: 12, background: COLORS.textMuted, borderRadius: 1 }} />
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 9, color: COLORS.textMuted, letterSpacing: '0.05em',
          }}>
            SOURCE: {c.label}
          </span>
        </div>
      ))}
    </div>
  );
};
