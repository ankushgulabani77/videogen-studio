import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

const CORAL = '#FF6B4A';
const WHITE = '#FFFFFF';
const CYAN = '#38BDF8';

export const ScalingWallChart: React.FC<{
  delay?: number;
  duration?: number;
}> = ({ delay = 0, duration = 300 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  const entrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const curveProgress = interpolate(relFrame, [10, 60], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#060C1A',
        overflow: 'hidden',
        opacity: entrance,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {relFrame === 0 && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.5} />
      )}

      <div
        style={{
          width: 1020,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 16,
          padding: '36px 44px',
          boxShadow: '0 30px 70px rgba(0,0,0,0.8)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 28,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 12,
                color: CORAL,
                fontWeight: 700,
                letterSpacing: '0.1em',
              }}
            >
              INTERNAL SCALING CRISIS // RESEARCH MEMO 2026
            </div>
            <div
              style={{
                fontFamily: '"Bebas Neue", Impact, sans-serif',
                fontSize: 40,
                color: WHITE,
                letterSpacing: '0.04em',
              }}
            >
              THE SCALING WALL: LLAMA 4 TRAJECTORY FAILURE
            </div>
          </div>
          <div
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              border: '1.5px solid #EF4444',
              borderRadius: 8,
              padding: '6px 16px',
              fontFamily: '"Space Mono", monospace',
              fontSize: 11,
              color: '#EF4444',
              fontWeight: 800,
            }}
          >
            FLATTENING BENCHMARKS
          </div>
        </div>

        {/* Chart SVG */}
        <div style={{ position: 'relative', width: '100%', height: 260 }}>
          <svg width="100%" height="100%" viewBox="0 0 900 240">
            {/* Grid lines */}
            <line
              x1="60"
              y1="30"
              x2="860"
              y2="30"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="4 4"
            />
            <line
              x1="60"
              y1="90"
              x2="860"
              y2="90"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="4 4"
            />
            <line
              x1="60"
              y1="150"
              x2="860"
              y2="150"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="4 4"
            />
            <line x1="60" y1="210" x2="860" y2="210" stroke="rgba(255,255,255,0.3)" />

            {/* Axes labels */}
            <text x="60" y="230" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Space Mono">
              $0B (Llama 2)
            </text>
            <text x="320" y="230" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Space Mono">
              $15B (Llama 3)
            </text>
            <text x="640" y="230" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Space Mono">
              $40B+ (Llama 4: FLATTENING)
            </text>

            {/* Expected Exponential Trajectory (Dashed Cyan) */}
            <path
              d="M 60 200 Q 350 160 860 40"
              fill="none"
              stroke={CYAN}
              strokeWidth="3"
              strokeDasharray="6 6"
              opacity="0.6"
            />

            {/* Actual Curve (Hits Plateau at Llama 4) */}
            <path
              d="M 60 200 Q 320 160 520 120 T 860 115"
              fill="none"
              stroke="#EF4444"
              strokeWidth="5"
              strokeDasharray="900"
              strokeDashoffset={900 - curveProgress * 9}
            />

            {/* Plateau Alert Marker */}
            {curveProgress >= 60 && (
              <g>
                <circle cx="680" cy="116" r="8" fill="#EF4444" />
                <circle cx="680" cy="116" r="16" fill="none" stroke="#EF4444" opacity="0.5" />
                <rect
                  x="600"
                  y="55"
                  width="180"
                  height="36"
                  rx="6"
                  fill="#060C1A"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                />
                <text
                  x="690"
                  y="78"
                  fill="#EF4444"
                  fontSize="11"
                  fontFamily="Space Mono"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  SCALING WALL HIT
                </text>
              </g>
            )}
          </svg>
        </div>

        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 14,
            color: 'rgba(255,255,255,0.75)',
            marginTop: 8,
          }}
        >
          <strong style={{ color: WHITE }}>Mark Zuckerberg:</strong> "We were off the trajectory
          that we needed to be on. Adding parameters to next-token prediction hit a brick wall."
        </div>
      </div>
    </div>
  );
};
