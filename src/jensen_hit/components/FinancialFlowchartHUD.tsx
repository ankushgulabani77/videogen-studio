import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * FinancialFlowchartHUD
 * ============================================================================
 * 3-Node Translucent Economic Flywheel Flowchart (Bloomberg Originals Style)
 * Zero Shadows - Pure Frosted Glass & Hairline Borders
 * ============================================================================
 */
export const FinancialFlowchartHUD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const node1 = spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 16 } });
  const node2 = spring({ frame: Math.max(0, frame - 22), fps, config: { damping: 16 } });
  const node3 = spring({ frame: Math.max(0, frame - 38), fps, config: { damping: 16 } });

  // Continuous subtle Ken Burns float so nodes drift gracefully over the background video
  const driftScale = interpolate(frame, [0, 300], [1.0, 1.02], {
    extrapolateRight: 'clamp',
  });
  const driftY = interpolate(frame, [0, 300], [0, -6], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      {/* Title Block (Zero Shadows) */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 44,
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [25, 0]) + driftY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 15,
            fontWeight: 800,
            color: '#DABB90',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          THE ECONOMIC TRUTH WASHINGTON HIDES
        </div>
        <div
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 48,
            fontWeight: 950,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          NVIDIA R&D FLYWHEEL vs EXPORT BANS
        </div>
      </div>

      {/* 3-Node Interactive Flywheel Container (Zero Shadows) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
          maxWidth: 1540,
          width: '92%',
          transform: `scale(${driftScale})`,
        }}
      >
        {/* Node 1: Foreign Chinese Revenue */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(10, 15, 25, 0.55)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(239, 68, 68, 0.40)',
            borderRadius: 18,
            padding: '30px 28px',
            opacity: node1,
            transform: `scale(${interpolate(node1, [0, 1], [0.92, 1.0])})`,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 800,
              color: '#EF4444',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}
          >
            [REVENUE STREAM AT RISK]
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: 10,
            }}
          >
            $12,000,000,000+
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.72)',
              lineHeight: 1.45,
            }}
          >
            Annual revenue from compliant Chinese AI chips (25% of Nvidia data center cash flow).
          </div>
        </div>

        {/* Arrow 1 */}
        <div
          style={{
            fontSize: 32,
            color: '#1FD7E5',
            opacity: node2,
            transform: `translateX(${interpolate(node2, [0, 1], [-10, 0])}px)`,
          }}
        >
          ➔
        </div>

        {/* Node 2: American R&D Reinvestment (Cyan Hero Highlight) */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(10, 15, 25, 0.55)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid #1FD7E5',
            borderRadius: 18,
            padding: '30px 28px',
            opacity: node2,
            transform: `scale(${interpolate(node2, [0, 1], [0.92, 1.0])})`,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 800,
              color: '#1FD7E5',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}
          >
            [ENGINEERING REINVESTMENT]
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: 10,
            }}
          >
            $13,000,000,000 / YR
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.72)',
              lineHeight: 1.45,
            }}
          >
            Directly funds US chip architects, compiler engineers, and cleanroom packaging in Santa Clara.
          </div>
        </div>

        {/* Arrow 2 */}
        <div
          style={{
            fontSize: 32,
            color: '#DABB90',
            opacity: node3,
            transform: `translateX(${interpolate(node3, [0, 1], [-10, 0])}px)`,
          }}
        >
          ➔
        </div>

        {/* Node 3: Technological Supremacy (Champagne Gold Highlight) */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(10, 15, 25, 0.55)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(218, 187, 144, 0.50)',
            borderRadius: 18,
            padding: '30px 28px',
            opacity: node3,
            transform: `scale(${interpolate(node3, [0, 1], [0.92, 1.0])})`,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 800,
              color: '#DABB90',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}
          >
            [WESTERN AI SUPREMACY]
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: 10,
            }}
          >
            BLACKWELL & RUBIN
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.72)',
              lineHeight: 1.45,
            }}
          >
            208B transistors, 25x energy efficiency. The physical moat keeping America 3 years ahead of Huawei.
          </div>
        </div>
      </div>
    </div>
  );
};
