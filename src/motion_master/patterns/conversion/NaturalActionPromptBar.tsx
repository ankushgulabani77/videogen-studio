import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface NaturalActionPromptBarProps {
  /** Channel display name */
  channelName?: string;
  /** Channel handle or sub-descriptor */
  handle?: string;
  /** Subscriber count label */
  subscriberCount?: string;
  /** Contextual prompt text (why the viewer should subscribe now) */
  promptText?: string;
  /** Initial button text */
  buttonText?: string;
  /** Button text after animated subscription event */
  subscribedText?: string;
  /** Custom avatar image URL (falls back to authentic Dreams Untold geometric SVG emblem) */
  avatarUrl?: string;
  /** Screen position dock */
  position?: 'bottom-center' | 'bottom-left' | 'bottom-right' | 'top-right';
  /** Total lifespan in frames (default 150 = 5s @ 30fps) */
  durationInFrames?: number;
  /** Frame at which the subscribe button clicks and converts (default 45) */
  subscribeFrame?: number;
  /** Frame at which the bell rings (default 75) */
  bellRingFrame?: number;
  /** Whether to animate the subscribe button transition and bell ring */
  autoConvert?: boolean;
  /** Theme selection */
  theme?: MotionTheme;
}

export const NaturalActionPromptBar: React.FC<NaturalActionPromptBarProps> = ({
  channelName = 'Dreams Untold',
  handle = '@DreamsUntold',
  subscriberCount = '48.2K subscribers',
  promptText = 'Subscribe for real-world frontier AI stress tests & zero marketing fluff',
  buttonText = 'Subscribe',
  subscribedText = 'Subscribed',
  avatarUrl,
  position = 'bottom-center',
  durationInFrames = 150,
  subscribeFrame = 45,
  bellRingFrame = 75,
  autoConvert = true,
  theme = THEMES.anthropicObsidian,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // 1. ENTRANCE ANIMATION (Natural damped spring)
  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.9 },
  });

  const entranceY = interpolate(entrance, [0, 1], [70, 0]);
  const entranceOpacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]);
  const entranceScale = interpolate(entrance, [0, 1], [0.94, 1.0]);

  // 2. CONTINUOUS FLOATING BREATHING MOTION (Zero Static Holds Rule)
  // Subtle vertical float using sine wave interpolation
  const continuousFloat = Math.sin((frame / fps) * Math.PI) * 2;

  // 3. EXIT ANIMATION (Last 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitY = interpolate(exitProgress, [0, 1], [0, 50]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.96]);

  // 4. CONVERSION EVENT: SUBSCRIBE BUTTON CLICK & CHECKMARK REVEAL
  const isSubscribed = autoConvert && frame >= subscribeFrame;
  const subscribeProgress = spring({
    frame: Math.max(0, frame - subscribeFrame),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  // Simulated button click scale press (recoil at subscribeFrame)
  const buttonPressScale = interpolate(
    frame,
    [subscribeFrame - 3, subscribeFrame, subscribeFrame + 4, subscribeFrame + 10],
    [1, 0.90, 1.05, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // 5. BELL RING PENDULUM OSCILLATION
  const bellFrameOffset = Math.max(0, frame - bellRingFrame);
  let bellRotation = 0;
  let bellRingPulse = 0;

  if (autoConvert && frame >= bellRingFrame && frame <= bellRingFrame + 30) {
    // Oscillating pendulum swing decay
    const t = bellFrameOffset / 30; // 0 to 1
    const decay = Math.exp(-4 * t);
    bellRotation = Math.sin(t * Math.PI * 8) * 24 * decay;
    bellRingPulse = interpolate(bellFrameOffset, [0, 6, 20], [0, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Position coordinates on 1920x1080 canvas
  const getDockPosition = (): React.CSSProperties => {
    switch (position) {
      case 'bottom-left':
        return { bottom: 90, left: 100 };
      case 'bottom-right':
        return { bottom: 90, right: 100 };
      case 'top-right':
        return { top: 90, right: 100 };
      case 'bottom-center':
      default:
        return { bottom: 85, left: '50%', transform: `translateX(-50%)` };
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        ...getDockPosition(),
        zIndex: 50,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: position === 'bottom-center' ? 'center' : 'flex-start',
        gap: 8,
      }}
    >
      {/* CONTEXTUAL PROMPT EYEBROW (Dave2D / YouTube Studio standard: why subscribe now) */}
      {promptText && (
        <div
          style={{
            fontFamily: theme.fontSans,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: '0.04em',
            color: theme.isLight ? 'rgba(30, 30, 35, 0.85)' : 'rgba(235, 235, 240, 0.90)',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
            opacity: interpolate(entrance, [0, 1], [0, 1]),
            transform: `translateY(${continuousFloat * 0.5}px)`,
          }}
        >
          {promptText}
        </div>
      )}

      {/* LUXURY FROSTED GLASS NOTIFICATION BAR */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '12px 22px 12px 16px',
          borderRadius: 9999,
          backgroundColor: theme.isLight
            ? 'rgba(255, 255, 255, 0.92)'
            : 'rgba(16, 18, 24, 0.88)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: theme.cardBorder,
          boxShadow: theme.cardShadow,
          transform: `translateY(${entranceY + exitY + continuousFloat}px) scale(${entranceScale * exitScale})`,
          opacity: entranceOpacity * exitOpacity,
        }}
      >
        {/* CHANNEL AVATAR */}
        <div
          style={{
            position: 'relative',
            width: 46,
            height: 46,
            borderRadius: '50%',
            overflow: 'hidden',
            border: `1.5px solid ${theme.accent}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.isLight ? '#F0F0F2' : '#0B0D12',
            flexShrink: 0,
            boxShadow: `0 0 12px ${theme.accentGlow}`,
          }}
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={channelName}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            // Official Dreams Untold Geometric Emblem
            <svg width="26" height="26" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 4L34 12V28L20 36L6 28V12L20 4Z"
                stroke={theme.accent}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M20 12L28 17V27L20 32L12 27V17L20 12Z"
                fill={theme.accent}
                fillOpacity="0.28"
                stroke={theme.accent}
                strokeWidth="1.8"
              />
              <circle cx="20" cy="22" r="3" fill={theme.textPrimary} />
            </svg>
          )}
        </div>

        {/* CHANNEL META & VERIFIED BADGE */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            minWidth: 140,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontSans,
                fontSize: 16,
                fontWeight: 700,
                color: theme.textPrimary,
                letterSpacing: '-0.01em',
              }}
            >
              {channelName}
            </span>

            {/* Authentic YouTube Verified Checkmark SVG */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill={theme.isLight ? '#606060' : '#888888'} />
              <path
                d="M8.5 12.5L10.8 14.8L15.8 9.8"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: 12,
              fontWeight: 500,
              color: theme.textMuted,
              letterSpacing: '0.02em',
            }}
          >
            {handle} · {subscriberCount}
          </div>
        </div>

        {/* DIVIDER */}
        <div
          style={{
            width: 1,
            height: 28,
            backgroundColor: theme.isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.12)',
            margin: '0 4px',
          }}
        />

        {/* SUBSCRIBE BUTTON (ANIMATED CLICK & CONVERSION) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '9px 18px',
            borderRadius: 9999,
            backgroundColor: isSubscribed
              ? theme.isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)'
              : theme.accent,
            color: isSubscribed
              ? theme.textSecondary
              : theme.isLight ? '#FFFFFF' : '#0B0D12',
            border: isSubscribed
              ? theme.pillBorder
              : `1px solid ${theme.accent}`,
            boxShadow: isSubscribed ? 'none' : `0 4px 14px ${theme.accentGlow}`,
            cursor: 'pointer',
            transform: `scale(${buttonPressScale})`,
            transition: 'background-color 0.2s ease, border-color 0.2s ease',
          }}
        >
          {/* Animated checkmark icon once subscribed */}
          {isSubscribed && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                transform: `scale(${subscribeProgress})`,
                opacity: subscribeProgress,
              }}
            >
              <path
                d="M5 13L9 17L19 7"
                stroke={theme.accent}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}

          <span
            style={{
              fontFamily: theme.fontSans,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}
          >
            {isSubscribed ? subscribedText : buttonText}
          </span>
        </div>

        {/* NOTIFICATION BELL ICON (WITH PENDULUM OSCILLATION & RING WAVE) */}
        <div
          style={{
            position: 'relative',
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.pillBg,
            border: theme.pillBorder,
            transform: `rotate(${bellRotation}deg)`,
            transformOrigin: 'top center',
          }}
        >
          {/* Subtle acoustic ring pulse ring */}
          {bellRingPulse > 0.05 && (
            <div
              style={{
                position: 'absolute',
                inset: -6,
                borderRadius: '50%',
                border: `1.5px solid ${theme.accent}`,
                opacity: bellRingPulse,
                transform: `scale(${interpolate(bellRingPulse, [0, 1], [0.8, 1.3])})`,
              }}
            />
          )}

          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21S18 15 18 8Z"
              stroke={isSubscribed ? theme.accent : theme.textMuted}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill={isSubscribed ? theme.accent : 'none'}
              fillOpacity={isSubscribed ? 0.25 : 0}
            />
            <path
              d="M13.73 21A2 2 0 0 1 10.27 21"
              stroke={isSubscribed ? theme.accent : theme.textMuted}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
