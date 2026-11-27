import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

/**
 * Official Dreams Untold Channel Logo Subscribe End-Card
 * Triggered on Act 6's closing shot over Vice City night aerial.
 * Clean broadcast aesthetic: official circular channel logo + crisp direct typography.
 */
export const SubscribeLogoOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const backdropOpacity = interpolate(frame, [10, 32], [0, 0.62], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const logoScale = interpolate(frame, [14, 34], [0.84, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const logoOpacity = interpolate(frame, [14, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textY = interpolate(frame, [22, 38], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const textOpacity = interpolate(frame, [22, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: `rgba(9, 13, 21, ${backdropOpacity})`,
          zIndex: 60,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 70,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            width: 172,
            height: 172,
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.9))',
          }}
        >
          <Img
            src={staticFile('brand/dreams_untold_channel_logo.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              borderRadius: '50%',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: '56px',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.95)',
            }}
          >
            DREAMS UNTOLD
          </div>

          <div
            style={{
              width: 120,
              height: 3,
              backgroundColor: '#EF4444',
            }}
          />

          <div
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: '30px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#EF4444',
              textTransform: 'uppercase',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.95)',
            }}
          >
            SUBSCRIBE FOR MORE INVESTIGATIONS
          </div>

          <div
            style={{
              fontFamily: "'JetBrains Mono', 'Inter', monospace",
              fontSize: '22px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'rgba(255, 255, 255, 0.85)',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
            }}
          >
            @DREAMSUNTOLDYT
          </div>
        </div>
      </div>
    </>
  );
};
