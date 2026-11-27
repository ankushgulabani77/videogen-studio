import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile } from 'remotion';

const OFFICE_SHOTS = [
  {
    image: 'blackrock/real_photos/50_hudson_yards_aerial.png',
    city: 'NEW YORK',
    title: '50 Hudson Yards',
    role: 'Global Headquarters',
  },
  {
    image: 'blackrock/offices/blackrock_office_london_drapers.jpg',
    city: 'LONDON',
    title: 'Drapers Gardens',
    role: 'EMEA Corporate Headquarters',
  },
  {
    image: 'blackrock/offices/blackrock_office_manhattan_jeh.jpg',
    city: 'MANHATTAN',
    title: '55 East 52nd Street',
    role: 'Executive Operations Center',
  },
  {
    image: 'blackrock/offices/blackrock_office_hudson_ground.jpg',
    city: 'NEW YORK',
    title: 'Hudson Yards Plaza',
    role: 'Main Corporate Entrance',
  },
  {
    image: 'blackrock/offices/blackrock_office_50_hudson_sky.jpg',
    city: 'NEW YORK',
    title: '50 Hudson Yards Tower',
    role: 'Sovereign Asset Management Hub',
  },
];

const SHOT_DURATION = 110; // 3.67 seconds per office cut (5 shots = 550 frames)

export const BlackRockLogoReveal: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  // Central Card entrance spring
  const cardAppear = spring({
    frame: localFrame,
    fps,
    from: 0.92,
    to: 1.0,
    config: { damping: 18, stiffness: 200 },
  });
  const cardOpacity = interpolate(localFrame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });

  // Current active office shot index
  const activeIndex = Math.min(OFFICE_SHOTS.length - 1, Math.floor(localFrame / SHOT_DURATION));
  const shotLocalFrame = localFrame % SHOT_DURATION;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* Background Layer: Dynamic Cross-Cutting of Real BlackRock Offices */}
      {OFFICE_SHOTS.map((shot, idx) => {
        const shotStart = idx * SHOT_DURATION;
        const shotEnd = (idx + 1) * SHOT_DURATION;

        // Calculate cross-fade opacity
        let shotOpacity = 0;
        if (localFrame >= shotStart && localFrame <= shotEnd) {
          if (idx === 0) {
            // First shot fades in quickly, fades out near end
            shotOpacity = interpolate(localFrame, [shotEnd - 14, shotEnd], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          } else if (idx === OFFICE_SHOTS.length - 1) {
            // Last shot fades in, stays visible
            shotOpacity = interpolate(localFrame, [shotStart, shotStart + 14], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          } else {
            // Middle shots cross-fade in and out
            shotOpacity = interpolate(
              localFrame,
              [shotStart, shotStart + 14, shotEnd - 14, shotEnd],
              [0, 1, 1, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
          }
        }

        if (shotOpacity <= 0) return null;

        // Gentle cinematic Ken Burns push
        const kScale = interpolate(localFrame - shotStart, [0, SHOT_DURATION], [1.0, 1.07], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={shot.image}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: shotOpacity,
              transform: `scale(${kScale})`,
            }}
          >
            <Img
              src={staticFile(shot.image)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {/* Cinematic dark vignette for text readability */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(ellipse at center, rgba(10, 15, 25, 0.35) 0%, rgba(5, 8, 15, 0.78) 100%)',
              }}
            />
          </div>
        );
      })}

      {/* Sleek Architectural Location Badge (Top-Left corner) */}
      {(() => {
        const currentShot = OFFICE_SHOTS[activeIndex];
        const badgeOpacity = interpolate(shotLocalFrame, [0, 10, SHOT_DURATION - 12, SHOT_DURATION], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const badgeSlide = interpolate(shotLocalFrame, [0, 12], [-15, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            style={{
              position: 'absolute',
              top: 50,
              left: 56,
              opacity: badgeOpacity,
              transform: `translateY(${badgeSlide}px)`,
              zIndex: 30,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              borderLeft: '4px solid #FF6B4A',
              padding: '8px 20px',
              borderRadius: 12,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: '#FF6B4A',
                padding: '6px 14px',
                backgroundColor: 'rgba(255, 107, 74, 0.20)',
                border: '1.5px solid rgba(255, 107, 74, 0.50)',
                borderRadius: 6,
                textTransform: 'uppercase',
              }}
            >
              {currentShot.city}
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                  textShadow: '0 1px 3px rgba(0, 0, 0, 0.6)',
                }}
              >
                {currentShot.title}
              </div>
              <div
                style={{
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#CBD5E1',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                {currentShot.role}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Official BlackRock Centered Liquid Glass Card */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: cardOpacity,
          transform: `scale(${cardAppear})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(32px) saturate(200%)',
            WebkitBackdropFilter: 'blur(32px) saturate(200%)',
            border: '2px solid rgba(255, 255, 255, 0.55)',
            borderTop: '6px solid #FF6B4A',
            borderRadius: 28,
            padding: '42px 72px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.7)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ padding: '8px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Img
              src={staticFile('blackrock/logos/blackrock_logo_white.svg')}
              style={{ height: 64, objectFit: 'contain' }}
            />
          </div>
          <div
            style={{
              width: 160,
              height: 4,
              background: 'linear-gradient(to right, #FF8A65, #FF6B4A)',
              margin: '20px auto',
              borderRadius: 2,
            }}
          />
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: '0.12em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
            }}
          >
            The World's Largest Asset Manager
          </div>
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FF6B4A',
              marginTop: 8,
              textTransform: 'uppercase',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)',
            }}
          >
            $10.65 Trillion AUM · Sovereign Scale
          </div>
        </div>
      </div>
    </div>
  );
};
