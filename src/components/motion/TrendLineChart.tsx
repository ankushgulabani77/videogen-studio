import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface DataPoint {
  x: string; // Label (e.g., '2019', '2020')
  y: number; // Value (determines height)
}

interface TrendLineChartProps {
  startFrame: number;
  title: string;
  data: DataPoint[];
  lineColor?: string;
  fillColor?: string;
  maxY?: number; // Optional, overrides auto-calc
  suffix?: string;
}

export const TrendLineChart: React.FC<TrendLineChartProps> = ({
  startFrame,
  title,
  data,
  lineColor = '#4f948f',
  fillColor = 'rgba(79, 148, 143, 0.2)',
  maxY,
  suffix = '',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const WIDTH = 900;
  const HEIGHT = 400;
  
  // Calculate max Y for scaling if not provided
  const actualMaxY = maxY || Math.max(...data.map(d => d.y)) * 1.1; // 10% headroom

  // ── Animation Drivers ─────────────────────────────────────────────────
  const chartDriver = Math.max(0, frame - startFrame);
  
  // Wipe chart left to right
  const drawProgress = interpolate(
    frame,
    [startFrame, startFrame + 45],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.ease) }
  );

  // Generate SVG Path
  const generatePath = (progress: number) => {
    if (data.length === 0) return '';
    
    // Determine how many points to include based on progress
    const pointsToDraw = Math.max(1, Math.ceil(progress * data.length));
    const drawnData = data.slice(0, pointsToDraw);

    let path = '';
    drawnData.forEach((point, index) => {
      const xPos = (index / (data.length - 1)) * WIDTH;
      const yPos = HEIGHT - (point.y / actualMaxY) * HEIGHT;
      
      // If it's the last point being drawn, interpolate its position based on fractional progress
      if (index === pointsToDraw - 1 && index > 0 && progress < 1) {
          const prevPoint = data[index - 1];
          const prevXPos = ((index - 1) / (data.length - 1)) * WIDTH;
          const prevYPos = HEIGHT - (prevPoint.y / actualMaxY) * HEIGHT;
          
          // Fractional progress between previous point and current point
          const segmentFraction = (progress * data.length) - (index);
          
          const curX = interpolate(segmentFraction, [0, 1], [prevXPos, xPos]);
          const curY = interpolate(segmentFraction, [0, 1], [prevYPos, yPos]);
          
          path += ` L ${curX} ${curY}`;
      } else {
        if (index === 0) {
          path += `M ${xPos} ${yPos}`;
        } else {
          path += ` L ${xPos} ${yPos}`;
        }
      }
    });
    return path;
  };

  const linePath = generatePath(drawProgress);
  
  // Create area fill path (closes down to baseline)
  let areaPath = linePath;
  if (linePath.length > 0) {
      // Find the last X coordinate from the string (rudimentary but works for straight lines)
      const segments = linePath.split(' ');
      const lastX = segments[segments.length - 2]; 
      areaPath += ` L ${lastX} ${HEIGHT} L 0 ${HEIGHT} Z`;
  }

  // Current active value (the one at the leading edge of the draw)
  const currentIndex = Math.min(data.length - 1, Math.floor(drawProgress * data.length));
  const activePoint = data[currentIndex];
  
  // Calculate dot position
  const activeX = (currentIndex / (data.length - 1)) * WIDTH;
  const activeY = activePoint ? HEIGHT - (activePoint.y / actualMaxY) * HEIGHT : HEIGHT;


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
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: 36,
          fontWeight: 700,
          color: '#ffffff',
          textTransform: 'uppercase',
          letterSpacing: '6px',
          marginBottom: 40,
          opacity: interpolate(frame, [startFrame, startFrame + 10], [0, 1]),
          width: WIDTH,
          textAlign: 'left',
          textShadow: '0 4px 16px rgba(0,0,0,0.9), 0 0 20px rgba(255,255,255,0.2)',
          background: 'rgba(0,0,0,0.4)',
          padding: '8px 16px',
          borderRadius: '6px',
        }}
      >
        {title}
      </div>

      <div style={{ position: 'relative', width: WIDTH, height: HEIGHT }}>
        {/* ── Grid Lines ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderBottom: '2px solid rgba(255,255,255,0.1)',
            borderLeft: '2px solid rgba(255,255,255,0.1)',
          }}
        >
          {/* Horizontal Grid lines */}
          {[0.25, 0.5, 0.75].map((level) => (
             <div
               key={level}
               style={{
                 position: 'absolute',
                 bottom: `${level * 100}%`,
                 left: 0,
                 right: 0,
                 height: 1,
                 backgroundColor: 'rgba(255,255,255,0.05)',
                 borderTop: '1px dashed rgba(255,255,255,0.1)'
               }}
             />
          ))}
        </div>

        {/* ── The Chart SVG ── */}
        <svg
          width={WIDTH}
          height={HEIGHT}
          style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
        >
          {/* Fill Area */}
          <path
            d={areaPath}
            fill="url(#gradient)"
            opacity={0.5}
          />
          
          {/* Gradient Def */}
          <defs>
            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={lineColor} stopOpacity="0.4" />
              <stop offset="100%" stopColor={lineColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke={lineColor}
            strokeWidth={4}
            style={{ filter: `drop-shadow(0 0 10px ${lineColor}80)` }}
          />

          {/* Leading Dot */}
          {drawProgress > 0 && drawProgress < 1 && (
            <circle
              cx={activeX}
              cy={activeY}
              r={8}
              fill="#ffffff"
              style={{ filter: `drop-shadow(0 0 15px ${lineColor})` }}
            />
          )}
          
          {/* Final Dot (Pulses) */}
          {drawProgress >= 1 && (
            <circle
              cx={WIDTH}
              cy={HEIGHT - (data[data.length-1].y / actualMaxY) * HEIGHT}
              r={10}
              fill="#ffffff"
              style={{ 
                filter: `drop-shadow(0 0 20px ${lineColor})`,
                transformOrigin: `${WIDTH}px ${HEIGHT - (data[data.length-1].y / actualMaxY) * HEIGHT}px`,
                transform: `scale(${interpolate(frame % 30, [0, 15, 30], [1, 1.3, 1])})`
              }}
            />
          )}
        </svg>

        {/* ── X Axis Labels ── */}
        <div style={{ position: 'absolute', bottom: -40, left: 0, right: 0, display: 'flex', justifyContent: 'space-between' }}>
          {data.map((point, index) => {
             // Only show label if it's been "drawn" past
             const labelOpacity = drawProgress * data.length > index ? 1 : 0;
             return (
               <span
                 key={index}
                 style={{
                   fontFamily: '"IBM Plex Mono", monospace',
                   fontSize: 24,
                   fontWeight: 700,
                   color: '#ffffff',
                   opacity: labelOpacity,
                   transition: 'opacity 0.2s',
                   textShadow: '0 4px 12px rgba(0,0,0,0.9)',
                   background: 'rgba(0,0,0,0.4)',
                   padding: '4px 8px',
                   borderRadius: '4px',
                   // Hack to center text over the tick point (except ends)
                   transform: index === 0 ? 'translateX(0)' : index === data.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
                 }}
               >
                 {point.x}
               </span>
             )
          })}
        </div>

        {/* ── Floating Value HUD ── */}
        {drawProgress > 0 && activePoint && (
          <div
            style={{
              position: 'absolute',
              left: activeX,
              top: activeY - 60,
              transform: 'translateX(-50%)',
              backgroundColor: 'rgba(5,5,10,0.8)',
              border: `1px solid ${lineColor}50`,
              padding: '12px 24px',
              borderRadius: 8,
              fontFamily: 'Inter, sans-serif',
              fontSize: 48,
              fontWeight: 900,
              color: '#ffffff',
              boxShadow: `0 10px 40px rgba(0,0,0,0.9), 0 0 30px ${lineColor}50`,
              pointerEvents: 'none',
              // Keep within bounds
              marginLeft: drawProgress < 0.1 ? 30 : drawProgress > 0.9 ? -30 : 0,
            }}
          >
            {activePoint.y}{suffix}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
