import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

// Ghost action definitions — data-driven
interface GhostAction {
  frame: number;
  type: 'FINGER_TAP' | 'FINGER_SWIPE' | 'CURSOR_CLICK';
  pos?: { x: number; y: number };
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  duration: number;
  label?: string;
}

const GHOST_ACTIONS: GhostAction[] = [
  // Beat 1: Hook — tap to "start the video"
  { frame: 30, type: 'FINGER_TAP', pos: { x: 540, y: 960 }, duration: 25 },
  // Beat 4: Thermals — swipe to reveal right panel
  { frame: 650, type: 'FINGER_SWIPE', start: { x: 700, y: 960 }, end: { x: 300, y: 960 }, duration: 30 },
  // Beat 5: Camera — tap zoom ring
  { frame: 1050, type: 'FINGER_TAP', pos: { x: 540, y: 1400 }, duration: 20 },
  // Beat 5b: Periscope — double tap
  { frame: 1200, type: 'FINGER_TAP', pos: { x: 540, y: 1200 }, duration: 20 },
  // Beat 6: Modem — tap Settings row
  { frame: 1480, type: 'FINGER_TAP', pos: { x: 540, y: 800 }, duration: 18 },
  // Beat 7: AI — tap toggle ON
  { frame: 1850, type: 'FINGER_TAP', pos: { x: 900, y: 1000 }, duration: 20 },
  // Beat 9: Verdict — cursor selects radar point
  { frame: 2820, type: 'CURSOR_CLICK', pos: { x: 540, y: 700 }, duration: 20 },
  // Beat 10: CTA — ghost types "Remind Me"
  { frame: 3250, type: 'FINGER_TAP', pos: { x: 540, y: 1500 }, duration: 25 },
];

// Ripple ring
const Ripple: React.FC<{ x: number; y: number; prog: number; color: string }> = ({ x, y, prog, color }) => (
  <circle
    cx={x} cy={y}
    r={prog * 80}
    fill="none"
    stroke={color}
    strokeWidth={Math.max(0, 3 * (1 - prog))}
    opacity={Math.max(0, 1 - prog)}
  />
);

// Ghost Finger (circle dot)
const GhostFinger: React.FC<{
  x: number; y: number; scale: number; opacity: number; color: string;
}> = ({ x, y, scale, opacity, color }) => (
  <g transform={`translate(${x}, ${y})`} opacity={opacity}>
    {/* Outer glow ring */}
    <circle r={36 * scale} fill="none" stroke={color} strokeWidth={2} opacity={0.4} />
    {/* Inner solid */}
    <circle r={22 * scale} fill={color} opacity={0.85} />
    {/* Center dot */}
    <circle r={6 * scale} fill="#fff" />
  </g>
);

export const GhostInputSimulator: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = GHOST_ACTIONS.find(
    (a) => frame >= a.frame && frame < a.frame + a.duration
  );

  if (!active) return null;

  const prog = Math.min((frame - active.frame) / active.duration, 1);

  const fingerColor = theme.colors.primary; // #00FFA3
  const cursorColor = theme.colors.accent;  // #00D4FF

  if (active.type === 'FINGER_TAP' && active.pos) {
    const { x, y } = active.pos;
    // Scale: 0 -> 1.2 -> 1.0 (pop in, settle)
    const rawScale = spring({
      frame: frame - active.frame,
      fps,
      config: { damping: 10, stiffness: 300 },
    });
    const scale = interpolate(rawScale, [0, 1], [0, 1.2]);
    const opacity = interpolate(prog, [0.6, 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const ripple1 = interpolate(prog, [0, 0.8], [0, 1], { extrapolateRight: 'clamp' });
    const ripple2 = interpolate(prog, [0.2, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 9999 }}>
        <svg width={1080} height={1920} style={{ position: 'absolute', top: 0, left: 0 }}>
          <defs>
            <filter id="ghost-glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g filter="url(#ghost-glow)">
            <Ripple x={x} y={y} prog={ripple1} color={fingerColor} />
            <Ripple x={x} y={y} prog={ripple2} color={fingerColor} />
            <GhostFinger x={x} y={y} scale={scale} opacity={opacity} color={fingerColor} />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  if (active.type === 'FINGER_SWIPE' && active.start && active.end) {
    const cx = interpolate(prog, [0, 1], [active.start.x, active.end.x]);
    const cy = interpolate(prog, [0, 1], [active.start.y, active.end.y]);
    const trailOpacity = interpolate(prog, [0.7, 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 9999 }}>
        <svg width={1080} height={1920} style={{ position: 'absolute', top: 0, left: 0 }}>
          <defs>
            <linearGradient id="swipe-trail" x1={active.start.x} y1={active.start.y} x2={cx} y2={cy} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={fingerColor} stopOpacity={0} />
              <stop offset="100%" stopColor={fingerColor} stopOpacity={0.8} />
            </linearGradient>
            <filter id="swipe-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* Trailing line */}
          <line
            x1={active.start.x} y1={active.start.y}
            x2={cx} y2={cy}
            stroke="url(#swipe-trail)"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={trailOpacity}
            filter="url(#swipe-glow)"
          />
          {/* Finger dot */}
          <GhostFinger x={cx} y={cy} scale={1} opacity={1} color={fingerColor} />
        </svg>
      </AbsoluteFill>
    );
  }

  if (active.type === 'CURSOR_CLICK' && active.pos) {
    const { x, y } = active.pos;
    const scale = interpolate(prog, [0, 0.15, 0.4, 1], [0.6, 1.1, 1.0, 0.8]);
    const opacity = interpolate(prog, [0.7, 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const crosshairOpacity = interpolate(prog, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 9999 }}>
        <svg width={1080} height={1920} style={{ position: 'absolute', top: 0, left: 0 }}>
          {/* Crosshair lines */}
          <g opacity={crosshairOpacity * opacity}>
            <line x1={x - 30} y1={y} x2={x + 30} y2={y} stroke={cursorColor} strokeWidth={1.5} opacity={0.6} />
            <line x1={x} y1={y - 30} x2={x} y2={y + 30} stroke={cursorColor} strokeWidth={1.5} opacity={0.6} />
          </g>
          {/* Click ring */}
          <circle cx={x} cy={y} r={20 * scale} fill={cursorColor} opacity={opacity * 0.3} />
          <circle cx={x} cy={y} r={10 * scale} fill={cursorColor} opacity={opacity * 0.9} />
          <circle cx={x} cy={y} r={3} fill="#fff" opacity={opacity} />
        </svg>
      </AbsoluteFill>
    );
  }

  return null;
};
