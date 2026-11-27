import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from 'remotion';

interface TheCircularLoopProps {
  enterFrame?: number;
}

// Node positions (canvas 1920x1080)
const NODE_A = { x: 960, y: 260, label: 'MICROSOFT', sub: 'Corp.' };
const NODE_B = { x: 700, y: 680, label: 'OPENAI', sub: 'LLC' };
const NODE_C = { x: 1220, y: 680, label: 'AZURE', sub: 'Cloud' };

// Arrow path data
const PATH_AB = 'M 960 320 Q 800 480 760 620';
const PATH_BC = 'M 760 680 Q 960 720 1160 680';
const PATH_CA = 'M 1220 620 Q 1100 460 1020 320';

// Approximate total path lengths (used for dasharray)
const PATH_LENGTH = 420;

// Arrow midpoints for label pills
const LABEL_AB = { x: 820, y: 490 };
const LABEL_BC = { x: 960, y: 730 };
const LABEL_CA = { x: 1100, y: 455 };

type Point = { x: number; y: number };

function quadBezier(p0: Point, p1: Point, p2: Point, t: number): Point {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

// Node component
interface NodeProps {
  x: number;
  y: number;
  label: string;
  sub: string;
  scale: number;
}

const LoopNode: React.FC<NodeProps> = ({ x, y, label, sub, scale }) => (
  <div
    style={{
      position: 'absolute',
      left: x - 70,
      top: y - 70,
      width: 140,
      height: 140,
      borderRadius: '50%',
      backgroundColor: 'rgba(255, 255, 255, 0.22)',
      backdropFilter: 'blur(30px) saturate(190%)',
      WebkitBackdropFilter: 'blur(30px) saturate(190%)',
      border: '2.5px solid #FF6B4A',
      boxShadow: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      transform: `scale(${scale})`,
      transformOrigin: 'center',
    }}
  >
    <span
      style={{
        fontSize: 17,
        fontWeight: 900,
        color: '#FFFFFF',
        letterSpacing: '0.05em',
        textAlign: 'center',
        textShadow: '0 2px 8px rgba(0,0,0,0.6)',
        lineHeight: 1.2,
      }}
    >
      {label}
    </span>
    <span
      style={{
        fontSize: 13,
        fontWeight: 700,
        color: '#FF8A65',
        textAlign: 'center',
        marginTop: 4,
      }}
    >
      {sub}
    </span>
  </div>
);

// Label pill component
interface PillProps {
  x: number;
  y: number;
  text: string;
  opacity: number;
}

const ArrowPill: React.FC<PillProps> = ({ x, y, text, opacity }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      backgroundColor: 'rgba(255, 255, 255, 0.22)',
      backdropFilter: 'blur(30px) saturate(190%)',
      WebkitBackdropFilter: 'blur(30px) saturate(190%)',
      border: '1.5px solid rgba(255, 255, 255, 0.55)',
      borderLeft: '4px solid #FF6B4A',
      borderRadius: 8,
      padding: '6px 14px',
      fontSize: 15,
      color: '#FFFFFF',
      fontWeight: 900,
      letterSpacing: '0.04em',
      opacity,
      whiteSpace: 'nowrap',
      boxShadow: 'none',
      textShadow: '0 1px 4px rgba(0,0,0,0.6)',
    }}
  >
    {text}
  </div>
);

export const TheCircularLoop: React.FC<TheCircularLoopProps> = ({
  enterFrame = 0,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = rawFrame - enterFrame;

  // Node spring-ins (staggered by 20 frames each)
  const scaleA = spring({
    frame: Math.max(0, frame),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const scaleB = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const scaleC = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  // Arrow draw-on (dashoffset: PATH_LENGTH -> 0)
  const dash0 = interpolate(frame, [60, 90], [PATH_LENGTH, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dash1 = interpolate(frame, [90, 120], [PATH_LENGTH, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dash2 = interpolate(frame, [120, 150], [PATH_LENGTH, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillOpacity0 = interpolate(frame, [88, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pillOpacity1 = interpolate(frame, [118, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pillOpacity2 = interpolate(frame, [148, 160], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Traveling dot along triangle (frames 150-270)
  const tTotal = interpolate(frame, [150, 270], [0, 3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const seg = Math.min(2, Math.floor(tTotal));
  const segT = tTotal - seg;

  const cpAB: Point = { x: 800, y: 480 };
  const cpBC: Point = { x: 960, y: 720 };
  const cpCA: Point = { x: 1100, y: 460 };

  const segStarts: Point[] = [
    { x: 960, y: 320 },
    { x: 760, y: 680 },
    { x: 1220, y: 620 },
  ];
  const segEnds: Point[] = [
    { x: 760, y: 620 },
    { x: 1160, y: 680 },
    { x: 1020, y: 320 },
  ];
  const segControls: Point[] = [cpAB, cpBC, cpCA];

  const dotPos = quadBezier(segStarts[seg], segControls[seg], segEnds[seg], segT);
  const dotOpacity = interpolate(frame, [148, 155], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: 'transparent' }}>
      {/* SVG overlay with arrows */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible' }}
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="6"
            refX="8"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 8 3, 0 6" fill="#FF6B4A" />
          </marker>
        </defs>

        {/* A to B */}
        <path
          d={PATH_AB}
          stroke="#FF6B4A"
          strokeWidth={2.5}
          fill="none"
          strokeDasharray={PATH_LENGTH}
          strokeDashoffset={dash0}
          markerEnd="url(#arrowhead)"
        />
        {/* B to C */}
        <path
          d={PATH_BC}
          stroke="#FF6B4A"
          strokeWidth={2.5}
          fill="none"
          strokeDasharray={PATH_LENGTH}
          strokeDashoffset={dash1}
          markerEnd="url(#arrowhead)"
        />
        {/* C to A */}
        <path
          d={PATH_CA}
          stroke="#FF6B4A"
          strokeWidth={2.5}
          fill="none"
          strokeDasharray={PATH_LENGTH}
          strokeDashoffset={dash2}
          markerEnd="url(#arrowhead)"
        />

        {/* Traveling dot */}
        <circle
          cx={dotPos.x}
          cy={dotPos.y}
          r={7}
          fill="#FF6B4A"
          opacity={dotOpacity}
          style={{ filter: 'drop-shadow(0 0 10px #FF6B4A)' }}
        />
      </svg>

      {/* Nodes */}
      <LoopNode
        x={NODE_A.x}
        y={NODE_A.y}
        label={NODE_A.label}
        sub={NODE_A.sub}
        scale={scaleA}
      />
      <LoopNode
        x={NODE_B.x}
        y={NODE_B.y}
        label={NODE_B.label}
        sub={NODE_B.sub}
        scale={scaleB}
      />
      <LoopNode
        x={NODE_C.x}
        y={NODE_C.y}
        label={NODE_C.label}
        sub={NODE_C.sub}
        scale={scaleC}
      />

      {/* Arrow label pills */}
      <ArrowPill
        x={LABEL_AB.x}
        y={LABEL_AB.y}
        text="$13B INVESTED"
        opacity={pillOpacity0}
      />
      <ArrowPill
        x={LABEL_BC.x}
        y={LABEL_BC.y}
        text="CLOUD FEES"
        opacity={pillOpacity1}
      />
      <ArrowPill
        x={LABEL_CA.x}
        y={LABEL_CA.y}
        text="REPORTED REVENUE"
        opacity={pillOpacity2}
      />
    </AbsoluteFill>
  );
};

export default TheCircularLoop;
