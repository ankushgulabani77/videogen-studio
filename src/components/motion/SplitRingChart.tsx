import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface Segment {
  label: string;
  percentage: number;
  color: string;
}

interface SplitRingChartProps {
  startFrame: number;
  title: string;
  centerText: string;
  segments: Segment[]; // e.g., [{label: 'AI', percentage: 95, color: '#c8a24d'}, {label: 'Human', percentage: 5, color: '#8a9ab0'}]
}

export const SplitRingChart: React.FC<SplitRingChartProps> = ({
  startFrame,
  title,
  centerText,
  segments,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const RADIUS = 280;
  const STROKE_WIDTH = 45;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  // ── Entrance Animations ───────────────────────────────────────────────
  const chartDriver = Math.max(0, frame - startFrame);
  const chartSpring = spring({
    frame: chartDriver,
    fps,
    config: { damping: 20, stiffness: 120, mass: 1 },
  });

  const chartScale = interpolate(chartSpring, [0, 1], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  
  const rotation = interpolate(chartSpring, [0, 1], [-90, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* ── Title ── */}
      <div
        style={{
          position: 'absolute',
          top: 140,
          fontFamily: '"IBM Plex Mono", "Courier New", monospace',
          fontSize: 40,
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: '8px',
          textTransform: 'uppercase',
          opacity: chartSpring,
          textShadow: '0 8px 30px rgba(0,0,0,0.9), 0 0 20px rgba(255,255,255,0.2)',
          background: 'rgba(0,0,0,0.5)',
          padding: '10px 24px',
          borderRadius: '8px',
        }}
      >
        {title}
      </div>

      <div
        style={{
          position: 'relative',
          width: RADIUS * 2 + STROKE_WIDTH * 2,
          height: RADIUS * 2 + STROKE_WIDTH * 2,
          transform: `scale(${chartScale})`,
        }}
      >
        {/* ── SVG Ring ── */}
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${RADIUS * 2 + STROKE_WIDTH * 2} ${RADIUS * 2 + STROKE_WIDTH * 2}`}
          style={{ transform: `rotate(${rotation - 90}deg)` }}
        >
          {/* Background Track */}
          <circle
            cx={RADIUS + STROKE_WIDTH}
            cy={RADIUS + STROKE_WIDTH}
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={STROKE_WIDTH}
          />
          
          {/* Dynamic Segments */}
          {segments.reduce((acc, segment, index) => {
            const previousTotal = acc.totalOffset;
            const segmentOffset = previousTotal;
            const newTotal = previousTotal + segment.percentage;
            
            // Stagger the drawing of segments
            const segmentStartFrame = startFrame + 10 + (index * 15);
            const segmentDrawFrame = Math.max(0, frame - segmentStartFrame);
            const drawProgress = spring({
              frame: segmentDrawFrame,
              fps,
              config: { damping: 15, stiffness: 100, mass: 0.8 },
            });

            // Calculate stroke dash array/offset
            const dashArray = CIRCUMFERENCE;
            const targetDashOffset = CIRCUMFERENCE - (segment.percentage / 100) * CIRCUMFERENCE;
            // Gap between segments for aesthetic
            const gap = 15;
            const actualDashOffset = interpolate(
              drawProgress,
              [0, 1],
              [CIRCUMFERENCE, targetDashOffset + gap],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            // Calculate starting angle for this segment
            const startAngle = (segmentOffset / 100) * 360;

            acc.elements.push(
              <circle
                key={`segment-${index}`}
                cx={RADIUS + STROKE_WIDTH}
                cy={RADIUS + STROKE_WIDTH}
                r={RADIUS}
                fill="none"
                stroke={segment.color}
                strokeWidth={STROKE_WIDTH}
                strokeDasharray={dashArray}
                strokeDashoffset={actualDashOffset}
                strokeLinecap="butt"
                style={{
                  transformOrigin: 'center',
                  transform: `rotate(${startAngle}deg)`,
                  filter: `drop-shadow(0 0 15px ${segment.color}60)`,
                }}
              />
            );

            // Add labels positioning
            if (drawProgress > 0.8) {
               // Calculate center angle of this segment for label placement
               const labelAngle = startAngle + ((segment.percentage / 100) * 360) / 2;
               // Adjust for SVG coordinate system (0 is at 3 o'clock natively, but we rotated -90 earlier)
               // The visual rotation is handled on the SVG wrapper, so we calculate absolute positions relative to the screen.
               // We will render labels outside the SVG to avoid rotation issues.
               acc.labels.push({
                 label: segment.label,
                 percentage: segment.percentage,
                 color: segment.color,
                 angle: labelAngle + rotation - 90, // Apply global rotation
                 opacity: interpolate(drawProgress, [0.8, 1], [0, 1])
               });
            }

            acc.totalOffset = newTotal;
            return acc;
          }, { totalOffset: 0, elements: [] as JSX.Element[], labels: [] as any[] }).elements}
        </svg>

        {/* ── Center Content ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: chartSpring,
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 200,
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '-0.05em',
              lineHeight: 1,
              textShadow: '0 12px 50px rgba(0,0,0,0.9)',
            }}
          >
            {centerText}
          </span>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: 28,
              fontWeight: 600,
              color: '#8a9ab0',
              marginTop: 10,
              letterSpacing: '4px',
              textTransform: 'uppercase',
              textShadow: '0 4px 16px rgba(0,0,0,0.8)',
              background: 'rgba(0,0,0,0.4)',
              padding: '4px 12px',
              borderRadius: '6px',
            }}
          >
            Accuracy Rate
          </span>
        </div>

        {/* ── Segment Labels (Rendered overlaid, not in SVG) ── */}
        {segments.map((seg, i) => {
           const labelStart = startFrame + 30 + (i * 15);
           const labelProgress = spring({
             frame: Math.max(0, frame - labelStart),
             fps,
             config: { damping: 12, stiffness: 200 }
           });

           // Brutalist style label blocks
           return (
             <div
               key={`label-${i}`}
               style={{
                 position: 'absolute',
                 // Distribute labels left and right
                 [i === 0 ? 'right' : 'left']: '100%',
                 top: i === 0 ? '20%' : '60%',
                 marginLeft: i !== 0 ? 60 : 0,
                 marginRight: i === 0 ? 60 : 0,
                 opacity: labelProgress,
                 transform: `translateX(${interpolate(labelProgress, [0, 1], [i === 0 ? -40 : 40, 0])}px)`,
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: i === 0 ? 'flex-end' : 'flex-start',
                 whiteSpace: 'nowrap',
               }}
             >
               <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                 {i !== 0 && <div style={{ width: 12, height: 12, backgroundColor: seg.color }} />}
                 <span
                    style={{
                      fontFamily: '"IBM Plex Mono", monospace',
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#ffffff',
                      letterSpacing: '3px',
                      textTransform: 'uppercase',
                      textShadow: '0 4px 16px rgba(0,0,0,0.9)',
                      background: 'rgba(0,0,0,0.5)',
                      padding: '4px 12px',
                      borderRadius: '6px',
                    }}
                 >
                   {seg.label}
                 </span>
                 {i === 0 && <div style={{ width: 12, height: 12, backgroundColor: seg.color }} />}
               </div>
               <span
                 style={{
                   fontFamily: 'Inter, sans-serif',
                   fontSize: 100,
                   fontWeight: 900,
                   color: seg.color,
                   letterSpacing: '-0.04em',
                   lineHeight: 1,
                   marginTop: 4,
                   textShadow: `0 8px 30px rgba(0,0,0,0.9), 0 0 40px ${seg.color}50`,
                 }}
               >
                 {seg.percentage}%
               </span>
               <div style={{ height: 2, width: '100%', backgroundColor: `${seg.color}50`, marginTop: 8 }} />
             </div>
           );
        })}

      </div>
    </AbsoluteFill>
  );
};
