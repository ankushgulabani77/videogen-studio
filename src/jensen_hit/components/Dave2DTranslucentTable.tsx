import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface TableRow {
  label: string;
  nvidia: string;
  rival: string;
  verdict: string;
}

export interface Dave2DTranslucentTableProps {
  title?: string;
  subtitle?: string;
  rows?: TableRow[];
}

const DEFAULT_ROWS: TableRow[] = [
  {
    label: "Annual Compute R&D",
    nvidia: "$13.0 Billion",
    rival: "$3.5 Billion",
    verdict: "+271% Innovation Moat",
  },
  {
    label: "Interconnect Fabric",
    nvidia: "NVLink 72 (1.8 TB/s)",
    rival: "PCIe 5.0 (64 GB/s)",
    verdict: "28x Bandwidth Supremacy",
  },
  {
    label: "Ecosystem Lock-in",
    nvidia: "CUDA (5M Devs)",
    rival: "Fragmented Stacks",
    verdict: "Zero Migration Incentive",
  },
  {
    label: "Executive Architecture",
    nvidia: "50 Direct Reports",
    rival: "7-Layer Bureaucracy",
    verdict: "Zero Friction Velocity",
  },
];

/**
 * Dave2DTranslucentTable
 * ============================================================================
 * Minimalist Translucent Spec Comparison Table (Dave2D / Bloomberg Originals)
 * Zero Shadows - Pure Frosted Glass & Hairline Borders
 * ============================================================================
 */
export const Dave2DTranslucentTable: React.FC<Dave2DTranslucentTableProps> = ({
  title = "NVIDIA MONOPOLY SCALE vs SILICON VALLEY",
  subtitle = "WHY THE HARDWARE-SOFTWARE INTERCONNECT CANNOT BE DUPLICATED",
  rows = DEFAULT_ROWS,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  // Continuous subtle Ken Burns camera drift so the graphic stays alive
  const driftScale = interpolate(frame, [0, 300], [1.0, 1.02], {
    extrapolateRight: 'clamp',
  });
  const driftY = interpolate(frame, [0, 300], [0, -5], {
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(containerSpring, [0, 1], [30, 0]);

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
      {/* Title Block (Zero Shadow) */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 32,
          opacity: containerSpring,
          transform: `translateY(${translateY + driftY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.18em',
            color: '#DABB90',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 50,
            fontWeight: 950,
            color: '#FFFFFF',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
      </div>

      {/* Frosted Translucent Table Card (Zero Shadows) */}
      <div
        style={{
          width: 1320,
          maxWidth: '92%',
          backgroundColor: 'rgba(10, 15, 25, 0.55)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 20,
          padding: '30px 42px',
          opacity: containerSpring,
          transform: `scale(${driftScale})`,
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2.2fr 1.5fr 1.5fr 1.8fr',
            paddingBottom: 16,
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14,
            fontWeight: 800,
            color: 'rgba(255, 255, 255, 0.65)',
            letterSpacing: '0.10em',
            textTransform: 'uppercase',
          }}
        >
          <div>METRIC / FOUNDATION</div>
          <div style={{ color: '#1FD7E5' }}>NVIDIA (JENSEN)</div>
          <div>COMPETITOR / INTEL</div>
          <div style={{ textAlign: 'right', color: '#DABB90' }}>ENGINEERING VERDICT</div>
        </div>

        {/* Table Rows with Staggered Spring */}
        {rows.map((row, idx) => {
          const rowSpring = spring({
            frame: Math.max(0, frame - 10 - idx * 5),
            fps,
            config: { damping: 16, stiffness: 140 },
          });

          return (
            <div
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: '2.2fr 1.5fr 1.5fr 1.8fr',
                padding: '18px 0',
                borderBottom:
                  idx === rows.length - 1
                    ? 'none'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 22,
                opacity: rowSpring,
                transform: `translateX(${interpolate(rowSpring, [0, 1], [-18, 0])}px)`,
                alignItems: 'center',
              }}
            >
              <div style={{ fontWeight: 700, color: '#FFFFFF' }}>{row.label}</div>
              <div style={{ fontWeight: 800, color: '#1FD7E5' }}>{row.nvidia}</div>
              <div style={{ fontWeight: 500, color: 'rgba(255, 255, 255, 0.65)' }}>
                {row.rival}
              </div>
              <div
                style={{
                  textAlign: 'right',
                  fontWeight: 800,
                  color: '#DABB90',
                  fontSize: 19,
                  letterSpacing: '0.02em',
                }}
              >
                {row.verdict}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
