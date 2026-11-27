import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

interface TimelineNode {
  year: string;
  label: string;
  sublabel: string;
  color: string;
  isKey: boolean;
  delayFrames: number;
}

const NODES: TimelineNode[] = [
  {
    year: '2022',
    label: 'Qualcomm X65',
    sublabel: 'Sub-6GHz Only',
    color: '#444',
    isKey: false,
    delayFrames: 0,
  },
  {
    year: '2023',
    label: 'Qualcomm X70',
    sublabel: 'mmWave Added',
    color: '#555',
    isKey: false,
    delayFrames: 15,
  },
  {
    year: '2024',
    label: 'Qualcomm X80',
    sublabel: 'Last Qualcomm',
    color: '#666',
    isKey: false,
    delayFrames: 30,
  },
  {
    year: '2025',
    label: 'Apple "Sinope" Gen 1',
    sublabel: 'iPhone 17 — In-House',
    color: theme.colors.accent,
    isKey: false,
    delayFrames: 50,
  },
  {
    year: '2026',
    label: 'Apple "Sinope" Gen 2',
    sublabel: 'Wi-Fi 7 · Satellite SOS v2 · mmWave',
    color: theme.colors.primary,
    isKey: true,
    delayFrames: 75,
  },
];

export const ModemTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Vertical line draw-in
  const lineReveal = spring({ frame, fps, config: { damping: 100, stiffness: 200 } });
  const lineH = interpolate(lineReveal, [0, 1], [0, 900]);

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', paddingTop: 20 }}>
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: 40, opacity: titleOpacity }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: theme.colors.secondary, letterSpacing: 5 }}>
          CELLULAR INDEPENDENCE
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 60, fontWeight: 900, color: theme.colors.text, letterSpacing: -2, lineHeight: 1 }}>
          Modem Evolution
        </div>
      </div>

      {/* Vertical timeline */}
      <div style={{ position: 'relative', width: 700 }}>
        {/* Vertical line */}
        <div style={{
          position: 'absolute',
          left: 120,
          top: 0,
          width: 3,
          height: lineH,
          background: `linear-gradient(180deg, #333 0%, ${theme.colors.primary} 100%)`,
          borderRadius: 2,
        }} />

        {/* Nodes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {NODES.map((node, i) => {
            const nodeSpr = spring({
              frame: Math.max(frame - node.delayFrames, 0),
              fps,
              config: { damping: 12, stiffness: 150 },
            });
            const nodeOpacity = interpolate(nodeSpr, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });
            const nodeX = interpolate(nodeSpr, [0, 1], [-40, 0]);
            const isLast = i === NODES.length - 1;

            // Pulse ring for the key node
            const pulse = isLast ? Math.sin(frame * 0.12) * 0.15 + 0.85 : 1;

            return (
              <div
                key={node.year}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: isLast ? 180 : 140,
                  opacity: nodeOpacity,
                  transform: `translateX(${nodeX}px)`,
                }}
              >
                {/* Year column */}
                <div style={{
                  width: 100,
                  textAlign: 'right',
                  paddingRight: 0,
                  fontFamily: theme.fonts.mono,
                  fontSize: isLast ? 28 : 22,
                  fontWeight: isLast ? 800 : 500,
                  color: isLast ? theme.colors.primary : theme.colors.textDim,
                  marginRight: 0,
                }}>
                  {node.year}
                </div>

                {/* Dot + connecting lines */}
                <div style={{ position: 'relative', width: 44, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {/* Pulse rings (key node only) */}
                  {isLast && (
                    <>
                      <div style={{
                        position: 'absolute',
                        width: 60 * pulse, height: 60 * pulse,
                        borderRadius: '50%',
                        border: `2px solid ${theme.colors.primary}`,
                        opacity: 0.2,
                        transform: 'translate(-50%, -50%)',
                        left: '50%', top: '50%',
                      }} />
                      <div style={{
                        position: 'absolute',
                        width: 44 * pulse, height: 44 * pulse,
                        borderRadius: '50%',
                        border: `1.5px solid ${theme.colors.primary}`,
                        opacity: 0.35,
                        transform: 'translate(-50%, -50%)',
                        left: '50%', top: '50%',
                      }} />
                    </>
                  )}
                  {/* Dot */}
                  <div style={{
                    width: isLast ? 24 : 14,
                    height: isLast ? 24 : 14,
                    borderRadius: '50%',
                    backgroundColor: node.color,
                    border: `3px solid ${isLast ? theme.colors.primary : '#222'}`,
                    boxShadow: isLast ? `0 0 20px ${theme.colors.primary}` : 'none',
                    zIndex: 1,
                  }} />
                </div>

                {/* Label column */}
                <div style={{ flex: 1, paddingLeft: 20 }}>
                  <div style={{
                    fontFamily: theme.fonts.display,
                    fontSize: isLast ? 30 : 22,
                    fontWeight: isLast ? 800 : 500,
                    color: isLast ? theme.colors.text : theme.colors.textDim,
                    marginBottom: 4,
                    textShadow: isLast ? `0 0 20px ${theme.colors.primary}44` : 'none',
                  }}>
                    {node.label}
                  </div>
                  <div style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: isLast ? 20 : 16,
                    color: isLast ? theme.colors.primary : '#444',
                    fontWeight: isLast ? 700 : 400,
                  }}>
                    {node.sublabel}
                  </div>

                  {/* Key badges for Sinope Gen 2 */}
                  {isLast && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                      {['Wi-Fi 7', 'Satellite SOS v2', 'mmWave'].map((badge) => (
                        <div key={badge} style={{
                          backgroundColor: 'rgba(0,255,163,0.08)',
                          border: `1px solid ${theme.colors.primary}44`,
                          borderRadius: 6,
                          padding: '4px 12px',
                          fontFamily: theme.fonts.mono,
                          fontSize: 16,
                          color: theme.colors.primary,
                        }}>
                          {badge}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Source badge */}
        <div style={{
          marginTop: 20,
          marginLeft: 164,
          opacity: interpolate(frame, [90, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          backgroundColor: 'rgba(0,212,255,0.08)',
          border: '1px solid rgba(0,212,255,0.3)',
          borderRadius: 8,
          padding: '6px 16px',
        }}>
          <span style={{ fontSize: 18 }}>📡</span>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: 18, color: theme.colors.accent, letterSpacing: 1 }}>
            SOURCE: Gurman / Ming-Chi Kuo
          </span>
        </div>
      </div>
    </div>
  );
};
