import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface TimelineEvent {
  year: string;
  label: string;
}

interface TimelineCollapseProps {
  startFrame: number;
  events: TimelineEvent[];
  collapseStartFrame: number;
  finalLabel: string;
}

export const TimelineCollapse: React.FC<TimelineCollapseProps> = ({
  startFrame,
  events,
  collapseStartFrame,
  finalLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const LINE_COLOR = 'rgba(255,255,255,0.15)';
  const HIGHLIGHT_COLOR = '#c8a24d';
  const SPACING = 150; // Horizontal space between nodes

  // ── PHASE 1: Draw the timeline ────────────────────────────────────────
  const lineDraw = interpolate(
    frame,
    [startFrame, startFrame + 30],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.exp) }
  );

  // ── PHASE 2: The Collapse (Time Compression) ──────────────────────────
  const collapseDriver = Math.max(0, frame - collapseStartFrame);
  const collapseSpring = spring({
    frame: collapseDriver,
    fps,
    config: { damping: 14, stiffness: 200, mass: 1 },
  });

  // Calculate dynamic spacing during collapse
  const currentSpacing = interpolate(collapseSpring, [0, 1], [SPACING, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── PHASE 3: The Singular Event (Flash & Reveal) ──────────────────────
  const impactDriver = Math.max(0, frame - (collapseStartFrame + 15));
  const impactSpring = spring({
    frame: impactDriver,
    fps,
    config: { damping: 12, stiffness: 350, mass: 0.5 },
  });

  const impactScale = interpolate(impactSpring, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const flashOpacity = interpolate(
    frame,
    [collapseStartFrame + 15, collapseStartFrame + 20, collapseStartFrame + 40],
    [0, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        flexDirection: 'column',
      }}
    >
      <div style={{ position: 'relative', width: '80%', height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* ── Main horizontal line ── */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: 2,
            backgroundColor: LINE_COLOR,
            transformOrigin: 'left',
            transform: `scaleX(${lineDraw / 100})`,
            opacity: interpolate(collapseSpring, [0, 0.8], [1, 0]), // Line fades during collapse
          }}
        />

        {/* ── Nodes (Years) ── */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {events.map((event, i) => {
            // Offset from center. If 5 items, middle is index 2 (offset 0).
            const centerIndex = (events.length - 1) / 2;
            const offsetMultiplier = i - centerIndex;
            
            // Animate node pop-in
            const nodePop = spring({
              frame: Math.max(0, frame - (startFrame + 10 + i * 5)),
              fps,
              config: { damping: 12, stiffness: 200 },
            });

            // Calculate current X position (collapses towards 0)
            const xPos = offsetMultiplier * currentSpacing;
            
            // Nodes fade out right as they hit the center
            const nodeOpacity = interpolate(collapseSpring, [0, 0.9], [1, 0], {
               extrapolateLeft: 'clamp', extrapolateRight: 'clamp' 
            });

            return (
              <div
                key={`node-${i}`}
                style={{
                  position: 'absolute',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transform: `translateX(${xPos}px) scale(${nodePop})`,
                  opacity: nodeOpacity,
                  width: 100, // Fixed width to center text
                }}
              >
                {/* Tick Mark */}
                <div style={{ width: 2, height: 16, backgroundColor: '#ffffff', marginBottom: 12 }} />
                
                {/* Year */}
                <span
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#ffffff',
                    letterSpacing: '2px',
                    textShadow: '0 4px 16px rgba(0,0,0,0.9)',
                    background: 'rgba(0,0,0,0.4)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                  }}
                >
                  {event.year}
                </span>
                
                {/* Label */}
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#8a9ab0',
                    marginTop: 8,
                    textAlign: 'center',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    textShadow: '0 4px 16px rgba(0,0,0,0.8)',
                    background: 'rgba(0,0,0,0.4)',
                    padding: '4px 8px',
                    borderRadius: '4px',
                  }}
                >
                  {event.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* ── The Singularity (Impact Point) ── */}
        {impactDriver > 0 && (
          <div
            style={{
              position: 'absolute',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `scale(${impactScale})`,
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                backgroundColor: HIGHLIGHT_COLOR,
                boxShadow: `0 0 40px ${HIGHLIGHT_COLOR}, 0 0 80px ${HIGHLIGHT_COLOR}80`,
                borderRadius: '50%',
                marginBottom: 20,
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 100,
                fontWeight: 900,
                color: HIGHLIGHT_COLOR,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                textShadow: `0 12px 50px rgba(0,0,0,0.95), 0 0 60px ${HIGHLIGHT_COLOR}60`,
                textAlign: 'center',
                whiteSpace: 'nowrap',
                background: 'rgba(0,0,0,0.3)',
                padding: '16px 32px',
                borderRadius: '12px',
              }}
            >
              {finalLabel}
            </span>
          </div>
        )}

      </div>

      {/* ── Screen Flash ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: HIGHLIGHT_COLOR,
          opacity: flashOpacity,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
