import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import { GATES_THEME } from '../types';

export interface NetflixDocumentaryTitleProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  durationInFrames?: number;
}

/**
 * NetflixDocumentaryTitle
 * High-end cinematic title card modeled on top Netflix / HBO documentary series
 * (e.g. The Social Dilemma, Turning Point, Wild Wild Country).
 * 
 * - Pure, elegant cinematic typography directly over footage
 * - ZERO clunky rounded boxes or fake docket borders
 * - ZERO unreadable blue timecode footnotes
 * - Smooth optical tracking expansion and subtle cinematic camera push
 * - 100% compliant with zero-shadows and safe-zone rules
 */
export const NetflixDocumentaryTitle: React.FC<NetflixDocumentaryTitleProps> = ({
  kicker = 'A DREAMS UNTOLD INVESTIGATION',
  title,
  subtitle,
  durationInFrames = 90,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cinematic optical push (subtle slow zoom from 0.98 to 1.03)
  const opticalScale = interpolate(frame, [0, durationInFrames], [0.98, 1.03], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Entrance spring (cinematic fade & track in)
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80, mass: 1.2 },
  });

  // Smooth cinematic opacity fade in (frames 0 to 20) and fade out (last 20 frames)
  const opacityIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacityOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.quad),
    }
  );
  const totalOpacity = opacityIn * opacityOut;

  // Kinetic letter tracking expansion
  const trackingPx = interpolate(frame, [0, durationInFrames], [2, 8], {
    extrapolateRight: 'clamp',
  });

  // Hairline divider line animation
  const lineWidth = interpolate(frame, [10, 45], [0, 280], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 1400,
          padding: '0 60px',
          opacity: totalOpacity,
          transform: `scale(${opticalScale})`,
        }}
      >
        {/* TOP KICKER (Understated documentary series tag) */}
        {kicker && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: GATES_THEME.peach,
              }}
            />
            <span
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.90)',
                fontFamily: GATES_THEME.fonts.cleanSans,
                textShadow: 'none',
              }}
            >
              {kicker}
            </span>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: GATES_THEME.peach,
              }}
            />
          </div>
        )}

        {/* CINEMATIC HAIRLINE ACCENT */}
        <div
          style={{
            width: lineWidth,
            height: 1.5,
            background: `linear-gradient(90deg, transparent, ${GATES_THEME.peach}, transparent)`,
            marginBottom: 26,
          }}
        />

        {/* MAIN CINEMATIC DOCUMENTARY TITLE */}
        <h1
          style={{
            margin: 0,
            fontSize: 76,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: `${trackingPx}px`,
            lineHeight: 1.06,
            fontFamily: GATES_THEME.fonts.powerGrotesque,
            textShadow: 'none',
            maxWidth: 1300,
          }}
        >
          {title}
        </h1>

        {/* SUBTITLE (Cinematic Byline / Premise) */}
        {subtitle && (
          <p
            style={{
              marginTop: 22,
              marginBottom: 0,
              fontSize: 22,
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.92)',
              fontFamily: GATES_THEME.fonts.editorialSerif,
              fontStyle: 'italic',
              letterSpacing: '0.04em',
              lineHeight: 1.45,
              maxWidth: 960,
              textShadow: 'none',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
