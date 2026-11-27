import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * ShortsStartSubscribeBadge
 * Appears at the beginning of the Short (frame 30 to 180 / 1.0s to 6.0s)
 * Positioned in the sweet spot between the top title badge and the video window (top: 340px)
 */
interface ShortsStartSubscribeBadgeProps {
  top?: number;
  bottom?: number;
}

export const ShortsStartSubscribeBadge: React.FC<ShortsStartSubscribeBadgeProps> = ({
  top,
  bottom,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Active window: frame 30 to 180
  if (frame < 25 || frame > 195) return null;

  // Entrance spring
  const enterSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Exit interpolation (last 15 frames)
  const exitProgress = interpolate(
    frame,
    [175, 195],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [-25, 0]) - exitProgress * 20;

  // Interactive animation states
  const isSubscribed = frame >= 85;
  const isBellActive = frame >= 115;
  const bellFrame = frame - 105;
  const bellRingAngle =
    bellFrame >= 0 && bellFrame <= 35
      ? Math.sin(bellFrame * 0.8) * Math.max(0, (35 - bellFrame) / 35) * 18
      : 0;

  const verticalPlacement: React.CSSProperties =
    top !== undefined
      ? { top }
      : { bottom: bottom !== undefined ? bottom : undefined, top: bottom === undefined ? 340 : undefined };

  return (
    <div
      style={{
        position: 'absolute',
        ...verticalPlacement,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: '88%',
        maxWidth: 720,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 24px',
        backgroundColor: 'rgba(9, 14, 24, 0.96)',
        backdropFilter: 'blur(24px)',
        borderRadius: 50,
        border: '1.5px solid rgba(255, 255, 255, 0.20)',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.85), 0 0 25px rgba(239, 68, 68, 0.25)',
        opacity,
        zIndex: 70,
      }}
    >
      {/* Left: Channel branding */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            backgroundColor: '#05070D',
            flexShrink: 0,
          }}
        >
          <Img
            src={staticFile('logo.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                color: '#FFFFFF',
                fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '0.04em',
              }}
            >
              DREAMS UNTOLD
            </span>
            <svg width={16} height={16} viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>
          <span
            style={{
              color: '#94A3B8',
              fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
              fontSize: 13,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Investigative Tech Docs
          </span>
        </div>
      </div>

      {/* Right: Subscribe Button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 22px',
          backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.15)' : '#EF4444',
          borderRadius: 30,
          boxShadow: isSubscribed ? 'none' : '0 4px 20px rgba(239, 68, 68, 0.6)',
          transform: isSubscribed ? 'scale(0.97)' : 'scale(1)',
          transition: 'all 0.2s ease',
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: '0.06em',
          }}
        >
          {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
        </span>

        {/* Bell Icon */}
        <div style={{ transform: `rotate(${bellRingAngle}deg)` }}>
          <svg
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill={isBellActive ? '#FACC15' : 'none'}
            stroke={isBellActive ? '#FACC15' : '#FFFFFF'}
            strokeWidth="2.4"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </div>
      </div>
    </div>
  );
};

/**
 * ShortsEndWatchFullCta
 * Appears at the end of the Short (frame 940 to 1200 / 31.3s to 40.0s)
 * Positioned in the lower third (bottom: 480px)
 * Displays:
 * 1. Subscribe button with bell
 * 2. Bold punchline: "WATCH THE FULL VIDEO BELOW"
 * 3. Animated downward pulsing arrow pointing towards YouTube Shorts related video button
 */
export const ShortsEndWatchFullCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Active window: frame 940 to 1200
  if (frame < 930) return null;

  // Entrance spring
  const enterSpring = spring({
    frame: frame - 940,
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]);

  // Bouncing arrow animation
  const bounce = Math.sin((frame - 940) * 0.22) * 10;
  const arrowPulse = 1 + Math.sin((frame - 940) * 0.22) * 0.08;

  // Subscribe button pulse
  const subScale = 1 + Math.sin((frame - 940) * 0.15) * 0.03;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 480,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: '88%',
        maxWidth: 880,
        opacity,
        zIndex: 70,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(9, 14, 24, 0.97)',
          backdropFilter: 'blur(28px)',
          padding: '24px 28px',
          borderRadius: 20,
          border: '2px solid rgba(255, 255, 255, 0.22)',
          borderTop: '5px solid #EF4444',
          boxShadow: '0 28px 70px rgba(0, 0, 0, 0.95), 0 0 35px rgba(239, 68, 68, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {/* Top: Channel Branding & Subscribe Action */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingBottom: 14,
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                backgroundColor: '#05070D',
              }}
            >
              <Img
                src={staticFile('logo.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <div
                style={{
                  color: '#FFFFFF',
                  fontFamily: 'system-ui, Inter, sans-serif',
                  fontSize: 22,
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                }}
              >
                DREAMS UNTOLD
              </div>
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>
                FULL 12-MINUTE DOCUMENTARY
              </div>
            </div>
          </div>

          {/* Subscribe Button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 22px',
              backgroundColor: '#EF4444',
              borderRadius: 30,
              boxShadow: '0 4px 18px rgba(239, 68, 68, 0.65)',
              transform: `scale(${subScale})`,
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: '0.06em',
              }}
            >
              SUBSCRIBE
            </span>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
        </div>

        {/* Middle: Attention-Grabbing Watch Full Video Callout */}
        <div style={{ textAlign: 'center', width: '100%' }}>
          <div
            style={{
              color: '#FACC15',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 4,
            }}
          >
            COMPLETE INVESTIGATIVE BREAKDOWN
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: '0.02em',
              lineHeight: 1.2,
            }}
          >
            WATCH THE FULL VIDEO BELOW
          </div>
        </div>

        {/* Bottom: Animated Bouncing Arrow Pointing Down */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `translateY(${bounce}px) scale(${arrowPulse})`,
            marginTop: 4,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              backgroundColor: '#FACC15',
              boxShadow: '0 8px 24px rgba(250, 204, 21, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width={32} height={32} viewBox="0 0 24 24" fill="#000000">
              <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
            </svg>
          </div>
          <span
            style={{
              color: '#FACC15',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginTop: 6,
            }}
          >
            CLICK RELATED VIDEO LINK BELOW
          </span>
        </div>
      </div>
    </div>
  );
};
