import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface GeoNode {
  x: number; // 0 to 100%
  y: number; // 0 to 100%
  label: string;
  delayFrames: number;
}

interface GeoMapRevealProps {
  startFrame: number;
  title: string;
  nodes: GeoNode[];
  highlightColor?: string;
  baseMapOpacity?: number;
}

export const GeoMapReveal: React.FC<GeoMapRevealProps> = ({
  startFrame,
  title,
  nodes,
  highlightColor = '#c8a24d',
  baseMapOpacity = 0.15,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Global map fade in ────────────────────────────────────────────────
  const mapOpacity = interpolate(
    frame,
    [startFrame, startFrame + 30],
    [0, baseMapOpacity],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const titleWipe = interpolate(
    frame,
    [startFrame + 10, startFrame + 24],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.exp) }
  );

  // We'll use a very simplified abstract dotted grid as the "map" to avoid needing heavy SVG assets
  // and maintain a high-tech dataviz aesthetic.

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* ── Title ── */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 100,
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: 48,
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: '12px',
          textTransform: 'uppercase',
          clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
          textShadow: '0 8px 30px rgba(0,0,0,0.9)',
          background: 'rgba(0,0,0,0.5)',
          padding: '12px 24px',
          borderRadius: '8px',
        }}
      >
        {title}
      </div>

      {/* ── Abstract Map Container ── */}
      <div
        style={{
          position: 'relative',
          width: '80%',
          height: '60%',
          marginTop: 60,
        }}
      >
        {/* Background Dot Grid (representing the globe) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            opacity: mapOpacity,
            // A subtle sphere distortion could be done with CSS, but keep it flat for HUD feel
            maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          }}
        />

        {/* ── Connection Lines (rendered behind nodes) ── */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            overflow: 'visible',
          }}
        >
          {nodes.map((node, i) => {
            // Draw lines from center to nodes
            if (i === 0) return null; // First node is the hub (e.g., India)
            const hub = nodes[0];
            
            const lineStartFrame = startFrame + node.delayFrames;
            const lineDraw = interpolate(
              frame,
              [lineStartFrame, lineStartFrame + 15],
              [0, 100],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.ease) }
            );

            // Calculate exact path lengths is tricky in pure CSS % based SVG without refs,
            // so we use a dasharray trick with a very large number.
            return (
              <line
                key={`line-${i}`}
                x1={`${hub.x}%`}
                y1={`${hub.y}%`}
                x2={`${node.x}%`}
                y2={`${node.y}%`}
                stroke={highlightColor}
                strokeWidth={2}
                strokeDasharray="1000" // Arbitrary large number
                strokeDashoffset={interpolate(lineDraw, [0, 100], [1000, 0])}
                opacity={0.6}
                style={{ filter: `drop-shadow(0 0 10px ${highlightColor})` }}
              />
            );
          })}
        </svg>

        {/* ── Geo Nodes ── */}
        {nodes.map((node, i) => {
          const nodeStartFrame = startFrame + node.delayFrames;
          const nodeDriver = Math.max(0, frame - nodeStartFrame);
          
          const popSpring = spring({
            frame: nodeDriver,
            fps,
            config: { damping: 12, stiffness: 250, mass: 0.8 },
          });

          // Impact pulse waves
          const pulse1 = spring({
             frame: Math.max(0, nodeDriver - 5),
             fps,
             config: { damping: 20, stiffness: 100, mass: 1 },
          });
          const pulse2 = spring({
             frame: Math.max(0, nodeDriver - 15),
             fps,
             config: { damping: 20, stiffness: 100, mass: 1 },
          });

          const isHub = i === 0;

          return (
            <div
              key={`node-${i}`}
              style={{
                position: 'absolute',
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)', // Center on coordinates
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: isHub ? 10 : 5,
              }}
            >
              <div style={{ position: 'relative', width: 0, height: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Expanding pulse rings */}
                {pulse1 > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      width: 100 * pulse1,
                      height: 100 * pulse1,
                      border: `1px solid ${highlightColor}`,
                      borderRadius: '50%',
                      opacity: interpolate(pulse1, [0, 1], [1, 0]),
                    }}
                  />
                )}
                {pulse2 > 0 && isHub && (
                  <div
                    style={{
                      position: 'absolute',
                      width: 200 * pulse2,
                      height: 200 * pulse2,
                      border: `2px solid ${highlightColor}`,
                      borderRadius: '50%',
                      opacity: interpolate(pulse2, [0, 1], [0.5, 0]),
                    }}
                  />
                )}

                {/* Core Dot */}
                <div
                  style={{
                    width: isHub ? 20 : 12,
                    height: isHub ? 20 : 12,
                    backgroundColor: isHub ? highlightColor : '#ffffff',
                    borderRadius: '50%',
                    transform: `scale(${popSpring})`,
                    boxShadow: `0 0 20px ${isHub ? highlightColor : '#ffffff'}`,
                  }}
                />
              </div>

              {/* Label */}
              <div
                style={{
                  position: 'absolute',
                  top: 35,
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: isHub ? 32 : 24,
                  fontWeight: isHub ? 800 : 600,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                  textTransform: 'uppercase',
                  letterSpacing: '4px',
                  opacity: interpolate(nodeDriver, [10, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                  textShadow: '0 4px 16px rgba(0,0,0,0.9)',
                  backgroundColor: 'rgba(0,0,0,0.5)', // Slight backdrop for readability
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: isHub ? `2px solid ${highlightColor}80` : 'none',
                }}
              >
                {node.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
