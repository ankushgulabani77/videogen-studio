import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppleLogo, GoogleGLogo, SnapdragonLogo, WindowsLogo } from './BrandLogos';

/**
 * PowerHookIntroBanner — Official Brand-First Broadcast Hook
 * 
 * STRICT RULES:
 * 1. ALWAYS USE ALL ORIGINAL LOGOS AND BRAND ORIGINAL LOOK ONLY
 * 2. NO TYPING IN RAINBOW COLORS (Monochromatic white/silver only)
 * 3. NO UNWANTED TEXT (Zero fluff labels like "OFFICIAL HARDWARE REVEAL" or "TARGETING")
 * 4. ALL TEXT EASY TO READ ON MOBILE (Titles 72px–78px, Subheads 44px, Specs 34px–48px)
 * 5. NO GENERIC BOXES OR TINY PILLS
 * 6. YouTube CC Safe Zone (>160px from bottom)
 */
export const PowerHookIntroBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for main Googlebook headline
  const brandSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  // Entrance spring for competitors clash (Apple vs Windows)
  const clashSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  // Entrance spring for flagship spec punch
  const specSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const translateY = interpolate(brandSpring, [0, 1], [30, 0]);
  const opacity = interpolate(brandSpring, [0, 1], [0, 1]);
  const clashY = interpolate(clashSpring, [0, 1], [20, 0]);
  const specY = interpolate(specSpring, [0, 1], [15, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        zIndex: 50,
      }}
    >
      {/* Subtle Cinematic Broadcast Gradient Scrim: elevates contrast over any video footage */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 400,
          background: 'linear-gradient(to top, rgba(4, 8, 18, 0.96) 0%, rgba(4, 8, 18, 0.82) 45%, rgba(4, 8, 18, 0.40) 75%, transparent 100%)',
          zIndex: 1,
        }}
      />

      {/* Hero Content Container (Docked cleanly above YouTube CC safe zone) */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          paddingLeft: 80,
          paddingRight: 80,
          paddingBottom: 175, // Clear of 160px YouTube CC safe zone
          maxWidth: 1600,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {/* Row 1: Official Google 'G' Multi-Color Vector Logo + GOOGLEBOOK (Massive Mobile Punch) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 22,
          }}
        >
          {/* Authentic Vector Google 'G' Logo */}
          <GoogleGLogo size={74} />

          <h1
            style={{
              fontFamily: 'Bebas Neue, Impact, sans-serif',
              fontSize: 82,
              color: '#FFFFFF',
              margin: 0,
              lineHeight: 0.95,
              letterSpacing: '0.04em',
            }}
          >
            GOOGLEBOOK
          </h1>
        </div>

        {/* Row 2: Head-to-Head Clash (Official Apple & Windows 11 Logos — Clean White Typography) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            opacity: clashSpring,
            transform: `translateY(${clashY}px)`,
          }}
        >
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 26,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.65)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            VS
          </span>

          {/* Official Apple Vector Logo + Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AppleLogo size={36} />
            <span
              style={{
                fontFamily: 'Bebas Neue, Impact, sans-serif',
                fontSize: 44,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              MACBOOK AIR
            </span>
          </div>

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 24,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.4)',
            }}
          >
            &
          </span>

          {/* Official Microsoft Windows 11 Vector Logo + Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <WindowsLogo size={32} />
            <span
              style={{
                fontFamily: 'Bebas Neue, Impact, sans-serif',
                fontSize: 44,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              WINDOWS 11
            </span>
          </div>
        </div>

        {/* Row 3: Single High-Impact Flagship Punchline (Large Mobile Readability — ZERO Clutter) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            opacity: specSpring,
            transform: `translateY(${specY}px)`,
            paddingTop: 4,
          }}
        >
          {/* Official Snapdragon Emblem */}
          <SnapdragonLogo size={34} />

          <span
            style={{
              fontFamily: 'Bebas Neue, Impact, sans-serif',
              fontSize: 46,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              lineHeight: 1.0,
            }}
          >
            $899
          </span>

          <span
            style={{
              color: 'rgba(255, 255, 255, 0.35)',
              fontSize: 28,
            }}
          >
            ·
          </span>

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 26,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.90)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            16GB RAM STANDARD
          </span>

          <span
            style={{
              color: 'rgba(255, 255, 255, 0.35)',
              fontSize: 28,
            }}
          >
            ·
          </span>

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 26,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.75)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            120Hz OLED
          </span>
        </div>
      </div>
    </div>
  );
};
