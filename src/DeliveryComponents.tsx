// DeliveryComponents.tsx
// Custom components for The 10-Minute Delivery Illusion
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  Video,
  staticFile,
} from 'remotion';
import React from 'react';

// Re-export base components from the MrBeast reference
export {
  VerticalLiquidTransition,
  MobileParticleUniverse,
  VerticalKineticText,
  VerticalStatCard,
  MobileLensFlare,
  VerticalLightLeak,
  MobileVideoBackground,
  MobileText,
} from './components/AdvancedComponents9x16';

// ============================================
// INDIA MAP ANIMATION
// ============================================
export const IndiaMapAnimation: React.FC<{
  cities: string[];
  warehouseCount: number;
}> = ({ cities, warehouseCount }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // City coordinates (approximate for visualization)
  const cityCoords: Record<string, { x: number; y: number }> = {
    Mumbai: { x: 0.35, y: 0.6 },
    Delhi: { x: 0.45, y: 0.25 },
    Bangalore: { x: 0.5, y: 0.75 },
    Hyderabad: { x: 0.55, y: 0.65 },
    Pune: { x: 0.4, y: 0.65 },
  };

  return (
    <AbsoluteFill>
      {/* India map silhouette */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '80%',
        height: '70%',
        opacity: 0.3,
      }}>
        <Img 
          src={staticFile('images/india_map_outline.png')} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            filter: 'brightness(0.4) sepia(1) hue-rotate(270deg) saturate(3)',
          }}
        />
      </div>

      {/* Warehouse dots spreading effect */}
      {cities.map((city, i) => {
        const coord = cityCoords[city];
        if (!coord) return null;

        const startFrame = i * 20;
        const progress = spring({
          frame: frame - startFrame,
          fps,
          config: { damping: 80, stiffness: 100 },
        });

        return (
          <div key={city}>
            {/* City pulse */}
            <div style={{
              position: 'absolute',
              left: `${coord.x * 100}%`,
              top: `${coord.y * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}>
              {/* Expanding ring */}
              <div style={{
                width: 40 + progress * 200,
                height: 40 + progress * 200,
                borderRadius: '50%',
                border: '4px solid #B300FF',
                opacity: 1 - progress,
                boxShadow: '0 0 40px #B300FF',
              }} />
              
              {/* Center dot */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: '#B300FF',
                boxShadow: '0 0 50px #B300FF, 0 0 25px #fff',
                opacity: progress,
              }} />

              {/* City label */}
              {progress > 0.5 && (
                <div style={{
                  position: 'absolute',
                  top: 50,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  whiteSpace: 'nowrap',
                  fontFamily: 'Arial, sans-serif',
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#fff',
                  textShadow: '0 0 20px #B300FF, 0 2px 10px rgba(0,0,0,0.9)',
                  opacity: interpolate(progress, [0.5, 1], [0, 1]),
                }}>
                  {city}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Warehouse count ticker */}
      <div style={{
        position: 'absolute',
        top: '8%',
        left: '50%',
        transform: 'translateX(-50%)',
      }}>
        <div style={{
          background: 'rgba(0,0,0,0.95)',
          padding: '30px 50px',
          borderRadius: 25,
          border: '4px solid #B300FF',
          boxShadow: '0 0 60px rgba(179,0,255,0.8)',
        }}>
          <div style={{
            fontFamily: 'Impact, sans-serif',
            fontSize: 80,
            fontWeight: 900,
            color: '#B300FF',
            textAlign: 'center',
            letterSpacing: 4,
            textShadow: '0 0 40px #B300FF',
          }}>
            {Math.floor(interpolate(
              frame,
              [0, fps * 3],
              [0, warehouseCount],
              { extrapolateRight: 'clamp' }
            ))}+
          </div>
          <div style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 28,
            color: '#fff',
            textAlign: 'center',
            marginTop: 8,
            fontWeight: 600,
          }}>
            Dark Stores
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// COST BREAKDOWN CHART
// ============================================
export const CostBreakdownChart: React.FC<{
  orderValue: number;
  costs: Array<{
    label: string;
    amount: number;
    color: string;
  }>;
}> = ({ orderValue, costs }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let cumulativeY = 0;
  const chartWidth = 900;
  const chartHeight = 1400;

  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: chartWidth,
        height: chartHeight,
      }}>
        {/* Order value header */}
        <div style={{
          background: 'linear-gradient(135deg, #1a5f1a 0%, #0d3d0d 100%)',
          padding: '35px 40px',
          borderRadius: 25,
          border: '5px solid #00FF00',
          marginBottom: 30,
          boxShadow: '0 0 70px rgba(0,255,0,0.7)',
        }}>
          <div style={{
            fontFamily: 'Impact, sans-serif',
            fontSize: 90,
            fontWeight: 900,
            color: '#00FF00',
            textAlign: 'center',
            letterSpacing: 5,
            textShadow: '0 0 40px #00FF00',
          }}>
            ₹{orderValue}
          </div>
          <div style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 28,
            color: '#fff',
            textAlign: 'center',
            marginTop: 10,
            fontWeight: 600,
          }}>
            Order Value
          </div>
        </div>

        {/* Cost bars */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}>
          {costs.map((cost, i) => {
            const barDelay = i * 15;
            const barProgress = spring({
              frame: frame - barDelay,
              fps,
              config: { damping: 90, stiffness: 160 },
            });

            const percentage = (cost.amount / orderValue) * 100;
            const barWidth = (percentage / 100) * chartWidth;

            return (
              <div key={i} style={{
                background: 'rgba(0,0,0,0.7)',
                padding: '20px 25px',
                borderRadius: 18,
                border: `3px solid ${cost.color}`,
                boxShadow: `0 0 30px ${cost.color}40`,
                opacity: barProgress,
                transform: `translateX(${interpolate(barProgress, [0, 1], [-100, 0])}px)`,
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 12,
                }}>
                  <div style={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: 26,
                    fontWeight: 700,
                    color: '#fff',
                  }}>
                    {cost.label}
                  </div>
                  <div style={{
                    fontFamily: 'Impact, sans-serif',
                    fontSize: 38,
                    fontWeight: 900,
                    color: cost.color,
                    textShadow: `0 0 20px ${cost.color}`,
                  }}>
                    ₹{cost.amount}
                  </div>
                </div>
                
                {/* Progress bar */}
                <div style={{
                  width: '100%',
                  height: 14,
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 10,
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${percentage * barProgress}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${cost.color} 0%, ${cost.color}cc 100%)`,
                    boxShadow: `0 0 25px ${cost.color}`,
                    transition: 'width 0.3s ease',
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// MONEY BURN ANIMATION
// ============================================
export const MoneyBurnAnimation: React.FC<{
  amount: number;
  currency: string;
  suffix?: string;
}> = ({ amount, currency, suffix = '' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Create burning money particles
  const particles = React.useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      x: 540 + (Math.random() - 0.5) * 600,
      y: 1920 + Math.random() * 200,
      speed: 2 + Math.random() * 3,
      size: 30 + Math.random() * 40,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Burning rupee notes */}
      {particles.map((p, i) => {
        const y = p.y - frame * p.speed;
        const opacity = interpolate(
          y,
          [0, 960, 1920],
          [0, 0.8, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        
        if (y < -100) return null;

        return (
          <div key={i} style={{
            position: 'absolute',
            left: p.x,
            top: y,
            width: p.size * 2,
            height: p.size,
            transform: `rotate(${p.rotation + frame * p.rotationSpeed}deg)`,
            opacity,
          }}>
            <div style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
              borderRadius: 5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #FF6B00',
              boxShadow: '0 0 20px rgba(255,107,0,0.8)',
              fontFamily: 'Impact, sans-serif',
              fontSize: p.size * 0.6,
              color: '#8B4513',
              fontWeight: 900,
            }}>
              ₹
            </div>
            {/* Flame effect */}
            <div style={{
              position: 'absolute',
              top: -15,
              left: '50%',
              transform: 'translateX(-50%)',
              width: p.size * 1.5,
              height: 30,
              background: 'linear-gradient(180deg, #FF4500 0%, #FFD700 100%)',
              opacity: 0.8,
              filter: 'blur(8px)',
              borderRadius: '50% 50% 0 0',
            }} />
          </div>
        );
      })}

      {/* Amount indicator */}
      <div style={{
        position: 'absolute',
        top: '35%',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'Impact, sans-serif',
          fontSize: 120,
          fontWeight: 900,
          color: '#FF0000',
          textShadow: '0 0 60px #FF0000, 0 0 30px #FF0000, 0 5px 20px rgba(0,0,0,0.9)',
          letterSpacing: 6,
          filter: 'drop-shadow(0 0 40px #FF0000)',
        }}>
          {currency}{amount}
        </div>
        {suffix && (
          <div style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 40,
            fontWeight: 700,
            color: '#fff',
            marginTop: 15,
            textShadow: '0 3px 15px rgba(0,0,0,0.9)',
          }}>
            {suffix}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// COMPARISON SPLIT SCREEN
// ============================================
export const ComparisonSplitScreen: React.FC<{
  leftVideo: string;
  rightVideo: string;
  leftPrice: number;
  rightPrice: number;
  leftLabel: string;
  rightLabel: string;
}> = ({ leftVideo, rightVideo, leftPrice, rightPrice, leftLabel, rightLabel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 90, stiffness: 150 },
  });

  const leftX = interpolate(splitProgress, [0, 1], [-540, 0]);
  const rightX = interpolate(splitProgress, [0, 1], [540, 0]);

  return (
    <AbsoluteFill>
      {/* Left side - App */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 540,
        height: 1920,
        transform: `translateX(${leftX}px)`,
      }}>
        <Video
          src={staticFile(leftVideo)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(255,0,0,0.3) 0%, rgba(255,0,0,0.1) 100%)',
        }} />
        
        {/* Label */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.9)',
          padding: '20px 30px',
          borderRadius: 20,
          border: '3px solid #FF0000',
        }}>
          <div style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 28,
            fontWeight: 700,
            color: '#fff',
            textAlign: 'center',
          }}>
            {leftLabel}
          </div>
        </div>

        {/* Price */}
        <div style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}>
          <div style={{
            fontFamily: 'Impact, sans-serif',
            fontSize: 90,
            fontWeight: 900,
            color: '#FF0000',
            textShadow: '0 0 40px #FF0000, 0 3px 15px rgba(0,0,0,0.9)',
          }}>
            ₹{leftPrice}
          </div>
        </div>
      </div>

      {/* Right side - Local Store */}
      <div style={{
        position: 'absolute',
        right: 0,
        top: 0,
        width: 540,
        height: 1920,
        transform: `translateX(${rightX}px)`,
      }}>
        <Video
          src={staticFile(rightVideo)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,255,0,0.3) 0%, rgba(0,255,0,0.1) 100%)',
        }} />
        
        {/* Label */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.9)',
          padding: '20px 30px',
          borderRadius: 20,
          border: '3px solid #00FF00',
        }}>
          <div style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 28,
            fontWeight: 700,
            color: '#fff',
            textAlign: 'center',
          }}>
            {rightLabel}
          </div>
        </div>

        {/* Price */}
        <div style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}>
          <div style={{
            fontFamily: 'Impact, sans-serif',
            fontSize: 90,
            fontWeight: 900,
            color: '#00FF00',
            textShadow: '0 0 40px #00FF00, 0 3px 15px rgba(0,0,0,0.9)',
          }}>
            ₹{rightPrice}
          </div>
        </div>
      </div>

      {/* Center divider */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: 0,
        width: 6,
        height: '100%',
        background: 'linear-gradient(180deg, #FFD700 0%, #FFA500 100%)',
        transform: 'translateX(-50%)',
        boxShadow: '0 0 50px rgba(255,215,0,0.8)',
        opacity: splitProgress,
      }} />

      {/* VS badge */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
        border: '6px solid #fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 80px rgba(255,215,0,0.9)',
        opacity: splitProgress,
        transform: `translate(-50%, -50%) scale(${splitProgress})`,
      }}>
        <div style={{
          fontFamily: 'Impact, sans-serif',
          fontSize: 60,
          fontWeight: 900,
          color: '#000',
          letterSpacing: 3,
        }}>
          VS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// VC BATTLE VISUALIZATION
// ============================================
export const VCBattleVisualization: React.FC<{
  companies: string[];
}> = ({ companies }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const companyLogos: Record<string, string> = {
    'Blinkit': '🟡',
    'Zepto': '🔵',
    'Swiggy Instamart': '🟠',
  };

  const companyColors: Record<string, string> = {
    'Blinkit': '#FFD700',
    'Zepto': '#0066FF',
    'Swiggy Instamart': '#FF6B00',
  };

  return (
    <AbsoluteFill>
      {/* Battle arena */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '90%',
        height: '60%',
      }}>
        {/* Company positions */}
        {companies.map((company, i) => {
          const angle = (i / companies.length) * Math.PI * 2 - Math.PI / 2;
          const radius = 350;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          const pulseScale = 1 + Math.sin(frame * 0.1 + i) * 0.15;

          return (
            <div key={company}>
              {/* Company circle */}
              <div style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${pulseScale})`,
              }}>
                <div style={{
                  width: 180,
                  height: 180,
                  borderRadius: '50%',
                  background: companyColors[company],
                  border: '6px solid #fff',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 80px ${companyColors[company]}`,
                }}>
                  <div style={{ fontSize: 60, marginBottom: 10 }}>
                    {companyLogos[company]}
                  </div>
                  <div style={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#000',
                    textAlign: 'center',
                    padding: '0 10px',
                  }}>
                    {company}
                  </div>
                </div>

                {/* Energy beams to center */}
                <div style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 4,
                  height: Math.sqrt(x * x + y * y),
                  background: `linear-gradient(180deg, ${companyColors[company]} 0%, transparent 100%)`,
                  transformOrigin: 'top center',
                  transform: `rotate(${Math.atan2(y, x) * 180 / Math.PI + 90}deg) translateX(-50%)`,
                  opacity: 0.6,
                  filter: 'blur(2px)',
                  animation: `pulse ${1 + i * 0.3}s infinite`,
                }} />
              </div>
            </div>
          );
        })}

        {/* Center explosion/battle point */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #fff 0%, #FF00FF 50%, transparent 100%)',
          opacity: 0.5 + Math.sin(frame * 0.15) * 0.3,
          filter: 'blur(20px)',
          boxShadow: '0 0 150px #FF00FF',
        }} />
      </div>

      {/* Title */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
      }}>
        <div style={{
          fontFamily: 'Impact, sans-serif',
          fontSize: 70,
          fontWeight: 900,
          color: '#fff',
          textAlign: 'center',
          letterSpacing: 5,
          textShadow: '0 0 50px #FF00FF, 0 5px 20px rgba(0,0,0,0.9)',
        }}>
          THE BATTLE
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// REAL YOUTUBE FOOTAGE BACKGROUND (Human Aesthetic)
// ============================================
export const RealFootageBackground: React.FC<{
  src: string;
  startTime?: number;
  endTime?: number;
  overlay?: 'dark' | 'warm' | 'cold' | 'vibrant' | 'light';
  volume?: number;
  playbackRate?: number;
}> = ({ src, startTime = 0, endTime, overlay = 'dark', volume = 0, playbackRate = 1 }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const { fps } = useVideoConfig();

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const overlays: Record<string, string> = {
    dark:    'linear-gradient(180deg,rgba(0,5,15,0.45),rgba(0,0,0,0.65))',
    warm:    'linear-gradient(180deg,rgba(30,15,0,0.35),rgba(10,5,0,0.55))',
    cold:    'linear-gradient(180deg,rgba(0,15,35,0.35),rgba(0,8,25,0.55))',
    vibrant: 'linear-gradient(180deg,rgba(30,0,30,0.3),rgba(0,20,50,0.45))',
    light:   'linear-gradient(180deg,rgba(0,0,0,0.2),rgba(0,0,0,0.35))',
  };

  const isVideo = src.endsWith('.mp4') || src.endsWith('.webm');

  return (
    <AbsoluteFill>
      {isVideo ? (
        <Video
          ref={videoRef}
          src={staticFile(src)}
          startFrom={startTime * fps}
          endAt={endTime ? endTime * fps : undefined}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
          }}
          volume={volume}
          muted={volume === 0}
        />
      ) : (
        <Img
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
          }}
        />
      )}

      {/* Film grain vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: overlays[overlay],
      }} />

      {/* Text readability vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)',
      }} />
    </AbsoluteFill>
  );
};

// ============================================
// SOURCE CHIP (Journalistic Attribution)
// ============================================
import creditsData from './data/credits.json';

export const SourceChip: React.FC<{ clipId?: string; sourceName?: string }> = ({ clipId, sourceName }) => {
  const frame = useCurrentFrame();
  const c = clipId ? (creditsData as Record<string, any>)[clipId] : null;
  const displayName = sourceName || (c ? c.channel : null);

  if (!displayName) return null;

  const opacity = interpolate(frame, [0, 10, 60, 75], [0, 0.85, 0.85, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{
      position: 'absolute',
      bottom: 40,
      left: 35,
      background: `rgba(0,0,0,${0.8 * opacity})`,
      padding: '10px 18px',
      borderRadius: 10,
      borderLeft: `4px solid rgba(255,255,255,${0.7 * opacity})`,
      fontFamily: 'Arial, sans-serif',
      fontSize: 20,
      fontWeight: 700,
      color: `rgba(255,255,255,${0.9 * opacity})`,
      letterSpacing: 1,
      boxShadow: '0 4px 20px rgba(0,0,0,0.8)',
      backdropFilter: 'blur(4px)',
    }}>
      SOURCE: {displayName.toUpperCase()}
    </div>
  );
};

// ============================================
// LEGAL CARD (Fair Use Disclaimer Overlay)
// ============================================
export const LegalCard: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 45, 60], [0, 0.6, 0.6, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{
      position: 'absolute',
      bottom: 40,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '88%',
      fontFamily: 'Arial, sans-serif',
      fontSize: 20,
      lineHeight: 1.4,
      color: `rgba(255,255,255,${opacity})`,
      textAlign: 'center',
      textShadow: '0 2px 10px rgba(0,0,0,0.9)',
      background: 'rgba(0,0,0,0.4)',
      padding: '10px 16px',
      borderRadius: 12,
    }}>
      Brief excerpts used for commentary & education. Figures are averages.<br />
      Not affiliated with any brand shown. Sources in description.
    </div>
  );
};

