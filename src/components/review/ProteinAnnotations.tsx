// src/components/review/ProteinAnnotations.tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';
const TEAL = '#38d9c0';

export const ProteinAnnotations: React.FC<{
  labels?: string[];
  cx?: number;   // screen X of protein center (default: screen center)
  cy?: number;   // screen Y of protein center (default: screen center)
}> = ({
  labels = ['Active Site', 'Binding Domain', 'Drug Target'],
  cx = 960,
  cy = 540,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Fade in first
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity,
      }}
    >
      {labels.map((text, i) => {
        const orbitR   = 240 + i * 50;
        const speed    = 0.55 + i * 0.1;
        const phase    = i * ((Math.PI * 2) / labels.length);
        const ang      = t * speed + phase;

        // Tip of line (label position)
        const lx = cx + Math.cos(ang) * orbitR;
        const ly = cy + Math.sin(ang) * orbitR;

        // Line start (closer to center, but not AT center)
        const innerR = orbitR - 55;
        const ix = cx + Math.cos(ang) * innerR;
        const iy = cy + Math.sin(ang) * innerR;

        return (
          <React.Fragment key={i}>
            {/* Connector line via absolutely-positioned SVG */}
            <svg
              style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }}
            >
              <line
                x1={ix} y1={iy}
                x2={lx} y2={ly}
                stroke={TEAL}
                strokeWidth={1.5}
                strokeOpacity={0.7}
              />
              {/* Small dot at tip */}
              <circle cx={lx} cy={ly} r={3} fill={TEAL} opacity={0.8} />
            </svg>

            {/* Label bubble */}
            <div
              style={{
                position: 'absolute',
                left: lx,
                top: ly,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(6,10,20,0.72)',
                border: `1px solid ${TEAL}55`,
                borderRadius: 8,
                padding: '5px 12px',
                color: '#eaf1f7',
                fontFamily: FONT,
                fontSize: 15,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                boxShadow: `0 4px 20px rgba(56,217,192,0.15)`,
              }}
            >
              {text}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
