import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface AudienceCommentCalloutProps {
  durationInFrames?: number;
  authorName?: string;
  authorHandle?: string;
  upvotes?: string;
  timeAgo?: string;
  commentBodyPrefix?: string;
  highlightText?: string;
  commentBodySuffix?: string;
}

/**
 * Authentic Audience Debate Callout
 * Renders top-upvoted audience skepticism mined from Apify with an animated ink highlighter.
 * Follows Anti-AI Motion Design Doctrine:
 * - Matte frosted glass backdrop (rgba(15, 20, 32, 0.92))
 * - Grounded drop shadow, crisp 1px hairline border
 * - Mobile-first typography: minimum 26px font for comment text
 * - Clean ink highlighter sweep synchronized to voiceover
 * - Positioned at bottom: 180px, width: 920px (clearing CC safe zone)
 */
export const AudienceCommentCallout: React.FC<AudienceCommentCalloutProps> = ({
  durationInFrames = 130,
  authorName = 'Tech In-Depth',
  authorHandle = '@techindepth_review',
  upvotes = '1.4K',
  timeAgo = '2 days ago',
  commentBodyPrefix = 'It jumps from $2,600 to $7,000. Absolutely insane price... even MacBook Pro top specs are cheaper. Pure ',
  highlightText = 'overpriced AI slop',
  commentBodySuffix = ' for corporate suckers.',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 150, mass: 0.8 },
  });

  // Exit dissolve
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enterSpring, [0, 1], [35, 0]);
  const opacity = enterSpring * exitOpacity;

  // Animated highlighter sweep starting at frame 25
  const highlightProgress = interpolate(
    frame,
    [25, 45],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 940,
        opacity,
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: 'rgba(12, 17, 29, 0.92)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '20px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* User metadata header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* User avatar circle */}
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                fontSize: 16,
                boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
              }}
            >
              T
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 17,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  {authorName}
                </span>
                <span
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 14,
                    color: 'rgba(255, 255, 255, 0.45)',
                  }}
                >
                  {authorHandle} · {timeAgo}
                </span>
              </div>
            </div>
          </div>

          {/* Upvotes pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(255, 255, 255, 0.06)',
              borderRadius: 20,
              padding: '4px 12px',
            }}
          >
            <span style={{ fontSize: 14, color: '#F59E0B' }}>▲</span>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.85)',
              }}
            >
              {upvotes} Upvotes
            </span>
          </div>
        </div>

        {/* Comment Text with Animated Ink Highlighter */}
        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.35,
            color: 'rgba(255, 255, 255, 0.92)',
          }}
        >
          <span>{commentBodyPrefix}</span>
          <span
            style={{
              position: 'relative',
              display: 'inline-block',
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: -4,
                top: 2,
                bottom: 2,
                width: `calc(${highlightProgress}% + 8px)`,
                backgroundColor: 'rgba(239, 68, 68, 0.38)',
                borderBottom: '2px solid #EF4444',
                borderRadius: 4,
                zIndex: -1,
              }}
            />
            {highlightText}
          </span>
          <span>{commentBodySuffix}</span>
        </div>
      </div>
    </div>
  );
};
