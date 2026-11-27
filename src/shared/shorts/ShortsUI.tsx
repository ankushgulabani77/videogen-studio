import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Shared YouTube Shorts UI Suite (1080x1920 @ 30fps)
 * Built to YouTube mobile UX specifications:
 * - Top Safe Zone: >= 240px (clears top search & channel avatar)
 * - Bottom Safe Zone: >= 480px (clears title, audio disc, like/comment sidebar)
 * - Horizontal Safe Zone: Max 880px centered
 */

interface ShortsHeaderProps {
  category: string;
  title: string;
  accentColor?: string;
  badgeIcon?: React.ReactNode;
  top?: number;
}

export const ShortsHeader: React.FC<ShortsHeaderProps> = ({
  category,
  title,
  accentColor = '#38BDF8',
  badgeIcon,
  top = 240,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  const translateY = interpolate(enterSpring, [0, 1], [-25, 0]);
  const opacity = interpolate(enterSpring, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: '90%',
        maxWidth: 880,
        backgroundColor: 'rgba(9, 14, 26, 0.94)',
        backdropFilter: 'blur(24px)',
        border: '1.5px solid rgba(255, 255, 255, 0.16)',
        borderLeft: `5px solid ${accentColor}`,
        borderRadius: 12,
        padding: '16px 22px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85)',
        zIndex: 100,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {badgeIcon || (
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
        )}
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: accentColor,
          }}
        >
          {category}
        </span>
      </div>
      <div
        style={{
          fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
          fontSize: 26,
          fontWeight: 900,
          color: '#FFFFFF',
          letterSpacing: '-0.02em',
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
    </div>
  );
};

interface MetricItem {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}

interface ShortsTelemetryCardProps {
  tag: string;
  headline: string;
  metrics: MetricItem[];
  accentColor?: string;
  fromFrame?: number;
  durationFrames?: number;
  top?: number;
  bottom?: number;
}

export const ShortsTelemetryCard: React.FC<ShortsTelemetryCardProps> = ({
  tag,
  headline,
  metrics,
  accentColor = '#38BDF8',
  fromFrame = 0,
  durationFrames = 300,
  top,
  bottom,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - fromFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const exitProgress = interpolate(
    relFrame,
    [durationFrames - 15, durationFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]) + exitProgress * 20;

  const verticalPlacement: React.CSSProperties =
    top !== undefined
      ? { top, transform: `translateX(-50%) translateY(${translateY}px)` }
      : { bottom: bottom !== undefined ? bottom : 500, transform: `translateX(-50%) translateY(${translateY}px)` };

  return (
    <div
      style={{
        position: 'absolute',
        ...verticalPlacement,
        left: '50%',
        width: '94%',
        maxWidth: 960,
        backgroundColor: 'rgba(8, 12, 22, 0.95)',
        backdropFilter: 'blur(28px)',
        border: '1.5px solid rgba(255, 255, 255, 0.16)',
        borderLeft: `5px solid ${accentColor}`,
        borderRadius: 14,
        padding: '20px 24px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
        zIndex: 90,
        opacity,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span
          style={{
            color: accentColor,
            fontFamily: 'system-ui, Inter, sans-serif',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {tag}
        </span>
      </div>

      <div
        style={{
          color: '#FFFFFF',
          fontFamily: 'system-ui, Inter, sans-serif',
          fontSize: 26,
          fontWeight: 900,
          lineHeight: 1.25,
          marginBottom: 14,
        }}
      >
        {headline}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${metrics.length}, 1fr)`,
          gap: 10,
          paddingTop: 12,
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        {metrics.map((m, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              padding: '10px 14px',
              borderRadius: 8,
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 800, letterSpacing: '0.06em' }}>
              {m.label}
            </div>
            <div
              style={{
                color: m.highlight ? accentColor : '#FFFFFF',
                fontSize: 30,
                fontWeight: 900,
                marginTop: 3,
                letterSpacing: '-0.02em',
              }}
            >
              {m.value}
            </div>
            {m.sub && (
              <div style={{ color: '#64748B', fontSize: 12, fontWeight: 700, marginTop: 2 }}>
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

interface ShortsCaptionProps {
  text: string;
  highlightWord?: string;
  accentColor?: string;
  top?: number;
  bottom?: number;
}

export const ShortsCaption: React.FC<ShortsCaptionProps> = ({
  text,
  highlightWord,
  accentColor = '#FACC15',
  top,
  bottom,
}) => {
  if (!text) return null;

  const words = text.split(' ');

  const verticalPlacement: React.CSSProperties =
    top !== undefined
      ? { top }
      : { bottom: bottom !== undefined ? bottom : 740 };

  return (
    <div
      style={{
        position: 'absolute',
        ...verticalPlacement,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '90%',
        maxWidth: 880,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '8px 12px',
        zIndex: 95,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(5, 8, 16, 0.88)',
          backdropFilter: 'blur(16px)',
          padding: '12px 24px',
          borderRadius: 12,
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.8)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 12px',
        }}
      >
        {words.map((w, idx) => {
          const isHighlighted =
            highlightWord && w.toLowerCase().includes(highlightWord.toLowerCase());
          return (
            <span
              key={idx}
              style={{
                fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                fontSize: 34,
                fontWeight: 900,
                color: isHighlighted ? accentColor : '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
                textShadow: isHighlighted
                  ? `0 0 16px ${accentColor}`
                  : '0 2px 8px rgba(0,0,0,0.9)',
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// =============================================================================
// AUTHENTIC YOUTUBE SVGS & CONVERSION CALL-TO-ACTION SUITE
// =============================================================================

export const YouTubeIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={(size * 18) / 24} viewBox="0 0 24 18" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M23.5 2.6C23.2 1.5 22.3 0.6 21.2 0.4C19.3 0 12 0 12 0C12 0 4.7 0 2.8 0.4C1.7 0.6 0.8 1.5 0.5 2.6C0 4.5 0 8.5 0 8.5C0 8.5 0 12.5 0.5 14.4C0.8 15.5 1.7 16.4 2.8 16.6C4.7 17 12 17 12 17C12 17 19.3 17 21.2 16.6C22.3 16.4 23.2 15.5 23.5 14.4C24 12.5 24 8.5 24 8.5C24 8.5 24 4.5 23.5 2.6ZM9.6 12.1V4.9L15.8 8.5L9.6 12.1Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const NotificationBellIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = '#FFFFFF',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export const DownArrowIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 20,
  color = '#38BDF8',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
  </svg>
);

export interface ShortsSubscribePopProps {
  fromFrame?: number;
  durationFrames?: number;
  top?: number;
  channelName?: string;
}

/**
 * ShortsSubscribePop
 * Sleek 5-second subscribe request pill appearing unobtrusively below the 4:5 hero window.
 */
export const ShortsSubscribePop: React.FC<ShortsSubscribePopProps> = ({
  fromFrame = 150, // 5.0s @ 30fps
  durationFrames = 105, // 3.5s
  top = 1615,
  channelName = 'DREAMS UNTOLD',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - fromFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const exitProgress = interpolate(
    relFrame,
    [durationFrames - 16, durationFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [25, 0]) + exitProgress * 15;
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0]);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px) scale(${scale})`,
        zIndex: 100,
        opacity,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        backgroundColor: 'rgba(9, 14, 26, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1.5px solid rgba(255, 255, 255, 0.18)',
        borderRadius: 24,
        padding: '8px 18px 8px 12px',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.85), 0 0 25px rgba(255, 0, 0, 0.20)',
        pointerEvents: 'none',
      }}
    >
      {/* YouTube Subscribe Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          backgroundColor: '#FF0000',
          borderRadius: 18,
          padding: '6px 14px',
          boxShadow: '0 4px 12px rgba(255, 0, 0, 0.4)',
        }}
      >
        <YouTubeIcon size={16} />
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          Subscribe
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.75)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          {channelName}
        </span>
        <NotificationBellIcon size={14} color="#FACC15" />
      </div>
    </div>
  );
};

export interface ShortsEndCallToActionProps {
  fromFrame: number;
  durationFrames?: number;
  top?: number;
  accentColor?: string;
  promptText?: string;
}

/**
 * ShortsEndCallToAction
 * End-of-video conversion badge: Subscribe button + "Watch Full Video" + downward pointing arrow.
 * Sits below the motion graphic in the bottom zone, directing mobile viewers to YouTube's related video link.
 */
export const ShortsEndCallToAction: React.FC<ShortsEndCallToActionProps> = ({
  fromFrame,
  durationFrames = 180,
  top = 1612,
  accentColor = '#38BDF8',
  promptText = 'WATCH FULL VIDEO',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - fromFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]);
  const translateY = interpolate(enterSpring, [0, 1], [25, 0]);

  // Subtle rhythmic bounce on the down arrow pointing to YouTube's related video link
  const arrowBounce = Math.sin(frame * 0.18) * 4;

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        zIndex: 100,
        opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        width: 'auto',
        minWidth: 540,
        maxWidth: 760,
        backgroundColor: 'rgba(8, 12, 24, 0.96)',
        backdropFilter: 'blur(24px)',
        border: '1.5px solid rgba(255, 255, 255, 0.20)',
        borderRadius: 24,
        padding: '10px 22px 10px 14px',
        boxShadow:
          '0 20px 50px rgba(0, 0, 0, 0.95), 0 0 35px rgba(56, 189, 248, 0.20), 0 1px 1px rgba(255, 255, 255, 0.12) inset',
        pointerEvents: 'none',
      }}
    >
      {/* 1. YouTube Subscribe Button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          backgroundColor: '#FF0000',
          borderRadius: 18,
          padding: '8px 16px',
          boxShadow: '0 4px 14px rgba(255, 0, 0, 0.45)',
        }}
      >
        <YouTubeIcon size={18} />
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          Subscribe
        </span>
      </div>

      {/* Divider */}
      <div
        style={{
          width: 1,
          height: 24,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
        }}
      />

      {/* 2. Watch Full Video & Bouncing Down Arrow */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 15,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
          }}
        >
          {promptText}
        </span>
        <div style={{ transform: `translateY(${arrowBounce}px)` }}>
          <DownArrowIcon size={20} color={accentColor} />
        </div>
      </div>
    </div>
  );
};
