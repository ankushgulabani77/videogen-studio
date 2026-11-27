import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface KineticWordPunchSlamProps {
  /** The primary headline punchline. Can be a string or array of words. */
  words?: string | string[];
  /** Optional kicker tracking eyebrow above headline (e.g. "EXPOSING THE LATENCY CATCH") */
  kicker?: string;
  /** Optional secondary punchline / subtext below headline */
  subtext?: string;
  /** Optional giant stat badge (e.g. "10x", "$899", "41ms") */
  impactNumber?: string;
  /** Optional upper pill badge (e.g. "STUDIO BENCHMARK") */
  badge?: string;
  /** Zero-based index of word to highlight with theme accent */
  accentWordIndex?: number;
  /** Text alignment */
  align?: 'center' | 'left' | 'right';
  /** Total lifespan in frames (default 120 = 4s @ 30fps) */
  durationInFrames?: number;
  /** Intensity of the chromatic optical lens impact split in pixels (default 4) */
  chromaticIntensity?: number;
  /** Optional dark scrim background behind graphic to keep footage 100% readable */
  showBackdropScrim?: boolean;
  /** Theme selection (defaults to Anthropic Obsidian) */
  theme?: MotionTheme;
}

export const KineticWordPunchSlam: React.FC<KineticWordPunchSlamProps> = ({
  words = ['GOOGLE JUST RENDERED', 'GAME ENGINES OBSOLETE'],
  kicker = 'ENGINEERING AUDIT · DREAMS UNTOLD',
  subtext = '41ms Frame Generation · Direct Neural WASD Control · Zero Traditional Code',
  impactNumber,
  badge = 'BREAKTHROUGH VERDICT',
  accentWordIndex = 1,
  align = 'center',
  durationInFrames = 120,
  chromaticIntensity = 4,
  showBackdropScrim = true,
  theme = THEMES.anthropicObsidian,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Normalize words into array
  const rawWords: string | string[] = words as any;
  const wordArray: string[] = Array.isArray(rawWords)
    ? rawWords
    : typeof rawWords === 'string'
      ? (rawWords as string).split('\n')
      : ['HEADLINE PUNCH'];

  // 1. PRIMARY SLAM ENTRANCE SPRING (Fast, heavy impact)
  const slamSpring = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 260,
      mass: 0.85,
    },
  });

  // Scale collapses from 2.4x down to 1.0x with slight bounce
  const slamScale = interpolate(slamSpring, [0, 1], [2.4, 1.0]);
  const slamOpacity = interpolate(slamSpring, [0, 0.4, 1], [0, 0.9, 1]);

  // 2. SUB-BASS CAMERA SHOCKWAVE / RECOIL (Frames 3 - 14)
  // Simulates screen shaking from sub-bass acoustic impact
  const recoilY = interpolate(frame, [0, 3, 6, 10, 16], [0, 14, -6, 2, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const recoilScale = interpolate(frame, [0, 3, 7, 14], [1, 1.035, 0.99, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. CLEAN CHROMATIC LENS AURA (Snaps into perfect optical convergence)
  // At the moment of impact (frame 3 to 10), RGB channels disperse then snap sharp
  const chromaticShift = interpolate(
    frame,
    [0, 3, 7, 13],
    [chromaticIntensity * 1.5, chromaticIntensity, chromaticIntensity * 0.3, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // 4. CONTINUOUS CAMERA DRIFT (Zero Static Holds Rule)
  // Slowly pushes into text across the duration
  const driftScale = interpolate(frame, [0, durationInFrames], [1.0, 1.03]);
  const driftY = interpolate(frame, [0, durationInFrames], [0, -8]);

  // 5. GRACEFUL EXIT (Last 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.94]);
  const exitOpacity = interpolate(exitProgress, [0, 0.8, 1], [1.0, 0.3, 0]);
  const exitY = interpolate(exitProgress, [0, 1], [0, -22]);

  // Kicker & subtext secondary staggered reveals
  const kickerSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 200 },
  });
  const subtextSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const alignmentStyle: React.CSSProperties = {
    alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
    textAlign: align,
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width,
        height,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 120px',
        ...alignmentStyle,
        pointerEvents: 'none',
        zIndex: 40,
        transform: `translateY(${recoilY + driftY + exitY}px) scale(${recoilScale * exitScale})`,
        opacity: exitOpacity,
      }}
    >
      {/* Subtle cinematic radial scrim so B-roll stays rich but text is 100% legible */}
      {showBackdropScrim && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: theme.isLight
              ? 'radial-gradient(ellipse at 50% 50%, rgba(245, 245, 247, 0.82) 0%, rgba(230, 230, 235, 0.4) 70%, transparent 100%)'
              : 'radial-gradient(ellipse at 50% 50%, rgba(8, 10, 14, 0.86) 0%, rgba(8, 10, 14, 0.45) 65%, transparent 100%)',
            opacity: interpolate(slamSpring, [0, 1], [0, 1]),
            zIndex: -1,
          }}
        />
      )}

      {/* TOP PILL BADGE */}
      {badge && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 9999,
            backgroundColor: theme.pillBg,
            border: theme.pillBorder,
            marginBottom: 20,
            transform: `translateY(${interpolate(kickerSpring, [0, 1], [-14, 0])}px)`,
            opacity: kickerSpring,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: theme.accent,
              boxShadow: `0 0 10px ${theme.accentGlow}`,
            }}
          />
          <span
            style={{
              fontFamily: theme.fontMono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: theme.accent,
            }}
          >
            {badge}
          </span>
        </div>
      )}

      {/* KICKER EYEBROW */}
      {kicker && (
        <div
          style={{
            fontFamily: theme.fontMono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: theme.accent,
            marginBottom: 16,
            transform: `translateY(${interpolate(kickerSpring, [0, 1], [10, 0])}px)`,
            opacity: kickerSpring,
          }}
        >
          {kicker}
        </div>
      )}

      {/* GIANT SLAM HEADLINE WITH OPTICAL ABERRATION SNAP */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          ...alignmentStyle,
          gap: 4,
          transform: `scale(${slamScale * driftScale})`,
          opacity: slamOpacity,
          transformOrigin: align === 'left' ? 'left center' : align === 'right' ? 'right center' : 'center center',
        }}
      >
        {wordArray.map((line, idx) => {
          const isAccent = idx === accentWordIndex;
          const lineColor = isAccent ? theme.accent : theme.textPrimary;

          return (
            <div
              key={idx}
              style={{
                fontFamily: theme.fontSans,
                fontSize: 88,
                fontWeight: 900,
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                textTransform: 'uppercase',
                color: lineColor,
                // Clean optical chromatic dispersion: warm red offset left, cool slate offset right
                textShadow:
                  chromaticShift > 0.1
                    ? `-${chromaticShift}px 0 rgba(239, 68, 68, 0.75), ${chromaticShift}px 0 rgba(56, 189, 248, 0.75), 0 12px 36px rgba(0,0,0,0.85)`
                    : '0 12px 32px rgba(0, 0, 0, 0.75)',
              }}
            >
              {line}
            </div>
          );
        })}
      </div>

      {/* OPTIONAL GIANT IMPACT NUMBER */}
      {impactNumber && (
        <div
          style={{
            marginTop: 18,
            fontFamily: theme.fontMono,
            fontSize: 74,
            fontWeight: 900,
            letterSpacing: '-0.02em',
            color: theme.accent,
            textShadow: `0 8px 30px ${theme.accentGlow}`,
            transform: `translateY(${interpolate(subtextSpring, [0, 1], [20, 0])}px)`,
            opacity: subtextSpring,
          }}
        >
          {impactNumber}
        </div>
      )}

      {/* PUNCHLINE SUBTEXT */}
      {subtext && (
        <div
          style={{
            marginTop: 24,
            maxWidth: 1040,
            fontFamily: theme.fontSans,
            fontSize: 26,
            fontWeight: 500,
            lineHeight: 1.35,
            color: theme.textSecondary,
            transform: `translateY(${interpolate(subtextSpring, [0, 1], [16, 0])}px)`,
            opacity: subtextSpring,
            textShadow: '0 4px 16px rgba(0, 0, 0, 0.8)',
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};
