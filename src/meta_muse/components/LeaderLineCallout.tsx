import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface LeaderLineCalloutProps {
  startX: number;
  startY: number;
  elbowX: number;
  elbowY: number;
  endX: number;
  kicker?: string;
  tag?: string;
  headline: string;
  subtext?: string;
  color?: string;
  delay?: number;
  duration?: number;
}

export const LeaderLineCallout: React.FC<LeaderLineCalloutProps> = ({
  startX,
  startY,
  elbowX,
  elbowY,
  endX,
  kicker,
  tag,
  headline,
  subtext,
  color = '#FF6B4A',
  delay = 10,
  duration = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay || frame >= delay + duration) return null;

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  const exitStart = delay + duration - 15;
  const exitOpacity = interpolate(frame, [exitStart, delay + duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pathD = `M ${startX} ${startY} L ${elbowX} ${elbowY} L ${endX} ${elbowY}`;
  const seg1 = Math.hypot(elbowX - startX, elbowY - startY);
  const seg2 = Math.abs(endX - elbowX);
  const totalLength = seg1 + seg2;

  const strokeDashoffset = interpolate(anim, [0, 1], [totalLength, 0]);
  const textOpacity = interpolate(anim, [0.4, 1], [0, 1]) * exitOpacity;
  const textTranslateX = interpolate(anim, [0.4, 1], [15, 0]);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 60 }}>
      {/* Target Anchor Dot */}
      <div
        style={{
          position: 'absolute',
          left: startX - 6,
          top: startY - 6,
          width: 12,
          height: 12,
          borderRadius: '50%',
          backgroundColor: color,
          boxShadow: `0 0 14px ${color}`,
          transform: `scale(${anim})`,
          opacity: exitOpacity,
        }}
      />

      {/* SVG Leader Line */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: exitOpacity,
        }}
      >
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeDasharray={totalLength}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>

      {/* Floating Editorial Text Shelf */}
      <div
        style={{
          position: 'absolute',
          left: elbowX + 16,
          top: elbowY - 44,
          opacity: textOpacity,
          transform: `translateX(${textTranslateX}px)`,
          backgroundColor: 'rgba(6, 12, 26, 0.88)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          padding: '10px 18px',
          borderRadius: '10px',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderLeft: `4px solid ${color}`,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          maxWidth: '460px',
        }}
      >
        <span
          style={{
            fontFamily: 'Courier New, monospace',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '1.5px',
            color: color,
            textTransform: 'uppercase',
          }}
        >
          {tag ? (tag.startsWith('//') ? tag : `// ${tag}`) : kicker ? (kicker.startsWith('//') ? kicker : `// ${kicker}`) : '// CALLOUT'}
        </span>
        <span
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '22px',
            fontWeight: 800,
            color: '#FFFFFF',
            textShadow: '0 2px 10px rgba(0,0,0,0.95)',
            lineHeight: 1.25,
          }}
        >
          {headline}
        </span>
        {subtext && (
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.78)',
              lineHeight: 1.35,
              marginTop: '2px',
            }}
          >
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
};
