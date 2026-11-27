import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface MapPin {
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  color?: string;
  delay?: number;
}

interface IndiaStateMapProps {
  startFrame: number;
  pins: MapPin[];
  accentColor?: string;
  title?: string;
}

// Simplified India SVG path (fits in 400x480 viewport)
const INDIA_PATH = `
  M 200 20
  C 220 18 240 22 255 30
  L 280 45 C 295 40 310 38 320 48
  L 335 65 C 340 80 338 95 330 105
  L 340 120 C 348 135 344 150 335 158
  L 340 175 C 345 195 335 210 325 218
  C 315 235 300 245 290 260
  L 295 280 C 290 298 275 308 260 315
  L 250 335 C 240 350 228 358 218 365
  L 210 385 C 200 400 185 408 175 415
  L 165 430 C 158 440 152 448 148 455
  L 145 465 C 142 472 145 478 148 482
  L 152 488
  C 148 492 145 490 142 485
  L 138 475 C 132 465 128 455 125 445
  L 115 430 C 108 418 105 405 108 392
  L 112 375 C 115 360 108 348 100 340
  L 88 328 C 78 315 72 300 75 285
  L 80 268 C 82 250 75 238 68 228
  L 58 215 C 48 200 45 185 50 172
  L 58 158 C 65 145 62 130 58 118
  L 52 105 C 45 88 48 72 58 60
  L 70 48 C 82 35 98 25 115 20
  L 135 15 C 155 10 178 12 200 20
  Z
`;

export const IndiaStateMap: React.FC<IndiaStateMapProps> = ({
  startFrame,
  pins,
  accentColor = '#c8a24d',
  title,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const MAP_W = 400;
  const MAP_H = 500;

  // Map draws in
  const mapDrawProgress = interpolate(
    frame,
    [startFrame, startFrame + 35],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const MAP_PATH_LEN = 2200;
  const mapDashOffset = MAP_PATH_LEN * (1 - mapDrawProgress);

  // Map fill fades in
  const mapFillOpacity = interpolate(
    frame,
    [startFrame + 20, startFrame + 40],
    [0, 0.08],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Ken Burns on map
  const kenBurns = interpolate(
    frame,
    [startFrame, startFrame + 300],
    [1.0, 1.08],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    }
  );

  // Title
  const titleWipe = interpolate(
    frame,
    [startFrame, startFrame + 18],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        gap: 60,
      }}
    >
      {/* Depth backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 60% 60% at 35% 50%, rgba(0,0,0,0.55) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Map column */}
      <div
        style={{
          transform: `scale(${kenBurns})`,
          transformOrigin: 'center center',
          position: 'relative',
        }}
      >
        <svg
          width={MAP_W}
          height={MAP_H}
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          overflow="visible"
        >
          <defs>
            <filter
              id="pin-glow"
              x="-200%"
              y="-200%"
              width="500%"
              height="500%"
            >
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="map-fill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accentColor} stopOpacity={0.15} />
              <stop offset="100%" stopColor={accentColor} stopOpacity={0.02} />
            </radialGradient>
          </defs>

          {/* Map fill */}
          <path
            d={INDIA_PATH}
            fill="url(#map-fill)"
            opacity={mapFillOpacity * 10}
          />

          {/* Map outline (draws in) */}
          <path
            d={INDIA_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth={2}
            strokeDasharray={MAP_PATH_LEN}
            strokeDashoffset={mapDashOffset}
            strokeLinejoin="round"
          />

          {/* Inner glow trace */}
          <path
            d={INDIA_PATH}
            fill="none"
            stroke={accentColor}
            strokeWidth={1}
            strokeDasharray={MAP_PATH_LEN}
            strokeDashoffset={mapDashOffset}
            strokeLinejoin="round"
            opacity={0.3}
          />

          {/* Pins */}
          {pins.map((pin, i) => {
            const pinDelay = pin.delay ?? i * 8;
            const pinDriver = Math.max(
              0,
              frame - (startFrame + 30 + pinDelay)
            );
            const pinSpring = spring({
              frame: pinDriver,
              fps,
              config: { damping: 10, stiffness: 400, mass: 0.45 },
            });
            const pinScale = interpolate(pinSpring, [0, 1], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            // Ripple
            const rippleScale = interpolate(
              frame,
              [startFrame + 32 + pinDelay, startFrame + 55 + pinDelay],
              [0.5, 3.5],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              }
            );
            const rippleOpacity = interpolate(
              frame,
              [startFrame + 32 + pinDelay, startFrame + 55 + pinDelay],
              [0.5, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            const pinColor = pin.color ?? accentColor;

            return (
              <g key={i}>
                {/* Ripple */}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={10}
                  fill="none"
                  stroke={pinColor}
                  strokeWidth={1.5}
                  transform={`scale(${rippleScale})`}
                  style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
                  opacity={rippleOpacity}
                />

                {/* Pin */}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={10 * pinScale}
                  fill={pinColor}
                  filter="url(#pin-glow)"
                  opacity={0.9}
                />
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={4 * pinScale}
                  fill="#ffffff"
                  opacity={0.6}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Labels panel */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          maxWidth: 420,
        }}
      >
        {title && (
          <div
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 18,
              fontWeight: 600,
              color: accentColor,
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: 8,
              clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
            }}
          >
            {title}
          </div>
        )}

        {pins.map((pin, i) => {
          const pinDelay = pin.delay ?? i * 8;
          const labelDriver = Math.max(
            0,
            frame - (startFrame + 34 + pinDelay)
          );
          const labelSpring = spring({
            frame: labelDriver,
            fps,
            config: { damping: 55, stiffness: 180, mass: 0.8 },
          });
          const labelOpacity = interpolate(labelSpring, [0, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const labelX = interpolate(labelSpring, [0, 1], [-20, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const pinColor = pin.color ?? accentColor;

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 16,
                opacity: labelOpacity,
                transform: `translateX(${labelX}px)`,
              }}
            >
              {/* Dot */}
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: pinColor,
                  flexShrink: 0,
                  marginTop: 6,
                  boxShadow: `0 0 10px ${pinColor}60`,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily:
                      'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
                    fontSize: 26,
                    fontWeight: 700,
                    color: '#f0f4f8',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                  }}
                >
                  {pin.label}
                </div>
                {pin.sublabel && (
                  <div
                    style={{
                      fontFamily:
                        '"IBM Plex Mono", "Courier New", monospace',
                      fontSize: 16,
                      fontWeight: 400,
                      color: '#7a8a9a',
                      letterSpacing: '1.5px',
                      marginTop: 4,
                    }}
                  >
                    {pin.sublabel}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
