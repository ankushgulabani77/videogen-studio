import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { EntitySpotlightData } from './types';

interface EntitySpotlightProps {
  data: EntitySpotlightData;
  durationInFrames: number;
}

export const EntitySpotlight: React.FC<EntitySpotlightProps> = ({
  data,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Clean rock-solid linear fade (no bouncy spring or translateY shake)
  const entranceOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Exit fade animation (last 15 frames)
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = entranceOpacity * exitOpacity;

  const positionStyles: React.CSSProperties = {
    position: 'absolute',
    zIndex: 40,
    ...(data.position === 'top-left'
      ? { top: 70, left: 80 }
      : data.position === 'center-right'
      ? { top: '40%', right: 80 }
      : { top: 195, right: 53 }), // default top-right, perfectly docked below Dreams Untold Channel Bug (Y: 58-182)
  };

  const accent = data.accent_color || '#EF4444';
  const displayName = data.name || data.title || '';
  const displayRole = data.role_or_ticker || data.badge || '';
  
  const rawLogo = data.logo_svg || data.logo;
  const rawPortrait = data.portrait_image || data.portrait;

  // Resolve logo path
  const resolveLogo = (logo?: string) => {
    if (!logo) return undefined;
    if (logo.startsWith('http')) return logo;
    if (logo.startsWith('brand/') || logo.startsWith('portraits/')) return staticFile(logo);
    if (logo.includes('/')) return staticFile(logo);
    return staticFile(`brand/${logo}`);
  };

  // Resolve portrait path
  const resolvePortrait = (portrait?: string) => {
    if (!portrait) return undefined;
    if (portrait.startsWith('http')) return portrait;
    if (portrait.startsWith('portraits/') || portrait.startsWith('brand/')) return staticFile(portrait);
    if (portrait.includes('/')) return staticFile(portrait);
    return staticFile(`portraits/${portrait}`);
  };

  const resolvedLogo = resolveLogo(rawLogo);
  const resolvedPortrait = resolvePortrait(rawPortrait);

  return (
    <div
      style={{
        ...positionStyles,
        opacity,
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        padding: '16px 28px',
        backgroundColor: 'rgba(9, 13, 21, 0.92)',
        border: `1.5px solid ${accent}66`,
        borderRadius: 20,
        boxShadow: `0 24px 60px rgba(0, 0, 0, 0.85), 0 0 30px ${accent}22`,
        backdropFilter: 'blur(20px)',
        pointerEvents: 'none',
      }}
    >
      {/* 1. Portrait with docked Logo Badge, or standalone Logo Emblem */}
      <div style={{ position: 'relative', width: 84, height: 84, flexShrink: 0 }}>
        {resolvedPortrait && (
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              overflow: 'hidden',
              border: `2.5px solid ${accent}`,
              boxShadow: `0 6px 20px rgba(0, 0, 0, 0.7)`,
              backgroundColor: '#0F172A',
            }}
          >
            <Img
              src={resolvedPortrait}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 20%',
              }}
            />
          </div>
        )}

        {resolvedLogo && resolvedPortrait && (
          <div
            style={{
              position: 'absolute',
              bottom: -4,
              right: -4,
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${accent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 5,
              boxShadow: `0 4px 12px rgba(0, 0, 0, 0.8)`,
            }}
          >
            <Img
              src={resolvedLogo}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          </div>
        )}

        {resolvedLogo && !resolvedPortrait && (
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${accent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 10,
              boxShadow: `0 6px 20px rgba(0, 0, 0, 0.7)`,
            }}
          >
            <Img
              src={resolvedLogo}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          </div>
        )}
      </div>

      {/* 2. Brand & Executive Details */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div
          style={{
            fontFamily: "'Inter', -apple-system, sans-serif",
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: '1px',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            lineHeight: 1.1,
          }}
        >
          {displayName}
        </div>
        <div
          style={{
            fontFamily: "'Inter', -apple-system, sans-serif",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: '1.5px',
            color: accent,
            textTransform: 'uppercase',
            lineHeight: 1.2,
          }}
        >
          {displayRole}
        </div>
        {data.tagline && (
          <div
            style={{
              fontFamily: "'Inter', -apple-system, sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.7)',
              lineHeight: 1.2,
              marginTop: 2,
              maxWidth: 380,
            }}
          >
            {data.tagline}
          </div>
        )}
      </div>
    </div>
  );
};
