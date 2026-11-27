import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

// ============================================================
// CONSTANTS
// ============================================================

export const SHORTS_OVERLAY_DURATION = 1800; // 60s @ 30fps

const HOOK_END = 90; // hook card fully visible until here
const HOOK_FADE_END = 105; // hook card finishes fading out here

const TEXT_COLOR = '#ffffff';
const DEFAULT_ACCENT = '#f59e0b';

// ============================================================
// TYPES
// ============================================================

interface SubtitleLine {
  text: string;
  startFrame: number;
}

interface ShortsOverlayProps {
  hookLines: string[];
  subtitleLines: SubtitleLine[];
  accentColor?: string;
}

// ============================================================
// VIGNETTE
// ============================================================

const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'radial-gradient(ellipse at center, rgba(0,0,0,0) 32%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.82) 100%)',
      pointerEvents: 'none',
    }}
  />
);

// ============================================================
// HOOK CARD (frames 0 - 105)
// ============================================================

const HookCard: React.FC<{
  frame: number;
  fps: number;
  hookLines: string[];
}> = ({ frame, fps, hookLines }) => {
  const opacity = interpolate(frame, [HOOK_END, HOOK_FADE_END], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (opacity <= 0) return null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 90px',
        pointerEvents: 'none',
      }}
    >
      {hookLines.map((line, i) => {
        const delay = i * 18;
        const localFrame = frame - delay;
        const progress = spring({
          frame: Math.max(localFrame, 0),
          fps,
          config: { damping: 14, stiffness: 140, mass: 0.8 },
        });
        const revealOpacity = localFrame < 0 ? 0 : progress;
        const translateY = interpolate(progress, [0, 1], [55, 0]);

        return (
          <div
            key={i}
            style={{
              opacity: revealOpacity,
              transform: `translateY(${translateY}px)`,
              color: TEXT_COLOR,
              fontSize: 62,
              fontWeight: 900,
              lineHeight: 1.18,
              letterSpacing: '-1px',
              marginBottom: 14,
              fontFamily: 'Helvetica, Arial, sans-serif',
            }}
          >
            {line}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================================
// BREAKING BADGE (top-left, pulsing)
// ============================================================

const BreakingBadge: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => {
  const localFrame = frame - HOOK_FADE_END;
  if (localFrame < 0) return null;

  const appear = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const pulse = 0.7 + 0.3 * ((Math.sin(frame / 15) + 1) / 2);

  return (
    <div
      style={{
        position: 'absolute',
        top: 68,
        left: 48,
        transform: `scale(${appear})`,
        transformOrigin: 'left center',
        backgroundColor: '#e11d1d',
        borderRadius: 999,
        padding: '12px 28px',
        display: 'flex',
        alignItems: 'center',
        opacity: appear * pulse,
        boxShadow: '0 0 22px rgba(225,29,29,0.65)',
      }}
    >
      <span
        style={{
          color: '#ffffff',
          fontWeight: 800,
          fontSize: 26,
          letterSpacing: '3px',
          fontFamily: 'Helvetica, Arial, sans-serif',
        }}
      >
        BREAKING
      </span>
    </div>
  );
};

// ============================================================
// STAT COUNTER (big animated number)
// ============================================================

const StatCounter: React.FC<{
  frame: number;
  fps: number;
  accentColor: string;
}> = ({ frame, fps, accentColor }) => {
  const START = 115;
  const FADE_START = 340;
  const FADE_END = 365;

  const localFrame = frame - START;
  if (localFrame < 0) return null;

  const appear = spring({
    frame: localFrame,
    fps,
    config: { damping: 9, stiffness: 190, mass: 0.9 },
  });

  const fadeOut = interpolate(frame, [FADE_START, FADE_END], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (fadeOut <= 0) return null;

  const scale = interpolate(appear, [0, 1], [0.25, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 250,
        opacity: fadeOut,
        pointerEvents: 'none',
      }}
    >
      <div style={{ transform: `scale(${scale})`, textAlign: 'center' }}>
        <div
          style={{
            fontSize: 220,
            fontWeight: 900,
            lineHeight: 1,
            fontFamily: 'Helvetica, Arial, sans-serif',
            background: `linear-gradient(180deg, ${accentColor}, #ef4444)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 34px rgba(245,158,11,0.55))',
          }}
        >
          52
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 800,
            color: TEXT_COLOR,
            letterSpacing: '11px',
            marginTop: -12,
            fontFamily: 'Helvetica, Arial, sans-serif',
          }}
        >
          YEARS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// WORD-BY-WORD CENTER SUBTITLES
// ============================================================

const SubtitleWords: React.FC<{
  frame: number;
  fps: number;
  subtitleLines: SubtitleLine[];
}> = ({ frame, fps, subtitleLines }) => {
  if (frame < HOOK_FADE_END) return null;
  if (!subtitleLines || subtitleLines.length === 0) return null;

  let currentIndex = -1;
  for (let i = 0; i < subtitleLines.length; i++) {
    if (subtitleLines[i].startFrame <= frame) {
      currentIndex = i;
    }
  }
  if (currentIndex === -1) return null;

  const line = subtitleLines[currentIndex];
  const nextLine = subtitleLines[currentIndex + 1];
  const lineEnd = nextLine ? nextLine.startFrame : line.startFrame + 90;

  if (frame >= lineEnd) return null;

  const fadeOutStart = lineEnd - 15;
  const containerOpacity = interpolate(
    frame,
    [line.startFrame, line.startFrame + 3, fadeOutStart, lineEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const words = line.text.split(' ');

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: containerOpacity,
        padding: '0 50px',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {words.map((word, i) => {
          const wordDelay = i * 4;
          const wordFrame = Math.max(frame - line.startFrame - wordDelay, 0);
          const scale = spring({
            frame: wordFrame,
            fps,
            config: { damping: 11, stiffness: 220, mass: 0.6 },
          });

          return (
            <span
              key={`${line.startFrame}-${i}`}
              style={{
                display: 'inline-block',
                transform: `scale(${scale})`,
                color: TEXT_COLOR,
                fontSize: 90,
                fontWeight: 900,
                WebkitTextStroke: '12px black',
                paintOrder: 'stroke fill',
                margin: '0 14px',
                lineHeight: 1.1,
                textTransform: 'uppercase',
                fontFamily: 'Helvetica, Arial, sans-serif',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// BOTTOM NEWS TICKER BAR
// ============================================================

const BottomBar: React.FC<{
  frame: number;
  fps: number;
  accentColor: string;
}> = ({ frame, fps, accentColor }) => {
  const localFrame = frame - HOOK_FADE_END;
  if (localFrame < 0) return null;

  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 1 },
  });

  const translateY = interpolate(progress, [0, 1], [150, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          height: 4,
          width: '100%',
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          boxShadow: `0 0 22px ${accentColor}`,
        }}
      />
      <div
        style={{
          backgroundColor: 'rgba(8,9,14,0.88)',
          padding: '26px 50px 48px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: accentColor,
            marginRight: 16,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            color: TEXT_COLOR,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '4px',
            textTransform: 'uppercase',
            fontFamily: 'Helvetica, Arial, sans-serif',
          }}
        >
          AI & Cancer Research
        </span>
      </div>
    </div>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export const ShortsOverlay: React.FC<ShortsOverlayProps> = ({
  hookLines,
  subtitleLines,
  accentColor = DEFAULT_ACCENT,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <Vignette />
      <BreakingBadge frame={frame} fps={fps} />
      <StatCounter frame={frame} fps={fps} accentColor={accentColor} />
      <SubtitleWords frame={frame} fps={fps} subtitleLines={subtitleLines} />
      <BottomBar frame={frame} fps={fps} accentColor={accentColor} />
      <HookCard frame={frame} fps={fps} hookLines={hookLines} />
    </AbsoluteFill>
  );
};
