import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, SPR, tw } from '../../shared/motion';
import { DreamsUntoldLogo, GoogleGLogo, VerifiedBadgeIcon, YouTubeBellIcon, YouTubeIcon } from './BrandLogos';

export interface EndScreenSubscribeCardProps {
  startFrame?: number;
  durationInFrames?: number;
  featuredVideoTitle?: string;
  featuredVideoSubtitle?: string;
  featuredVideoDuration?: string;
  style?: React.CSSProperties;
}

/**
 * EndScreenSubscribeCard
 * 
 * Branded Outro Session Funnel for Google DeepMind Genie 4:
 * - YouTube End-Screen standard layout:
 *     Left Card: Branded Dreams Untold Profile, animated ring, dynamic Subscribe button.
 *     Right Card: Up Next Recommendation placeholder with 16:9 aspect ratio and play badge.
 * - Deep obsidian/slate backing: rgba(10, 15, 25, 0.94) with 1px border rgba(255, 255, 255, 0.12).
 * - Animated avatar ring with smooth rotational cadence.
 * - Cinetic SPR.calm spring entrance with button squash & bell vibration physics.
 */
export const EndScreenSubscribeCard: React.FC<EndScreenSubscribeCardProps> = ({
  startFrame = 0,
  durationInFrames = 180, // 6 seconds @ 30fps
  featuredVideoTitle = 'GEMINI 4 ARGON: THE 1M-TOKEN REASONING ENGINE',
  featuredVideoSubtitle = 'DEEP INVESTIGATIVE TECH · DREAMS UNTOLD',
  featuredVideoDuration = '18:42',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // 2. Exit slide & fade (final 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  const opacity = enterSpring * (1 - exitProgress);
  const translateY =
    interpolate(enterSpring, [0, 1], [35, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // Animated ring rotation around channel avatar
  const ringRotation = (localFrame * 1.5) % 360;

  // Subscribe button click squash
  const isSubscribed = localFrame >= 45;
  const subBtnSquash =
    localFrame >= 40 && localFrame <= 50
      ? interpolate(localFrame, [40, 45, 50], [1.0, 0.9, 1.0])
      : 1.0;

  // Bell State (Clean solid state, ZERO wobble or shaking)
  const isBellActive = localFrame >= 75;
  const bellAngle = 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 120,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1360,
        zIndex: 60,
        pointerEvents: 'none',
        opacity,
        display: 'grid',
        gridTemplateColumns: '1.15fr 1.55fr',
        gap: 32,
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Left Column: Dreams Untold Channel Profile Card */}
      <div
        style={{
          background: 'rgba(10, 15, 25, 0.94)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 24,
          padding: '32px 28px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 22,
        }}
      >
        {/* Header with Avatar & Animated Ring */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              position: 'relative',
              width: 82,
              height: 82,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Animated Rotating Dash Ring */}
            <svg
              width="82"
              height="82"
              viewBox="0 0 82 82"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                transform: `rotate(${ringRotation}deg)`,
                pointerEvents: 'none',
              }}
            >
              <circle
                cx="41"
                cy="41"
                r="38"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeDasharray="18 10 30 10"
                strokeOpacity={0.85}
              />
            </svg>

            {/* Inner Avatar Image */}
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.25)',
                backgroundColor: '#0A0F1D',
                boxShadow: '0 4px 16px rgba(0,0,0,0.6)',
              }}
            >
              <Img
                src={staticFile('genie4/assets/images/channel_logo.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.01em',
                  lineHeight: 1.1,
                }}
              >
                DREAMS UNTOLD
              </span>
              <VerifiedBadgeIcon size={22} color="#38BDF8" />
            </div>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.55)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              INVESTIGATIVE TECH DOCUMENTARIES
            </span>
          </div>
        </div>

        {/* Narrative Mission Statement */}
        <p
          style={{
            margin: 0,
            fontSize: 14,
            lineHeight: 1.55,
            color: 'rgba(255, 255, 255, 0.72)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Unpacking the architecture, economics, and robotics breakthroughs of frontier AI with forensic depth.
        </p>

        {/* Action Row: Subscribe Button + Notification Bell */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 4 }}>
          <div
            style={{
              flex: 1,
              transform: `scale(${subBtnSquash})`,
              transformOrigin: 'center center',
              backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#EF4444',
              color: isSubscribed ? '#E2E8F0' : '#FFFFFF',
              border: isSubscribed
                ? '1px solid rgba(255, 255, 255, 0.22)'
                : '1px solid rgba(239, 68, 68, 0.5)',
              borderRadius: 24,
              padding: '12px 24px',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.06em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              transition: 'background-color 0.2s ease',
            }}
          >
            {isSubscribed ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17L4 12"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>SUBSCRIBED</span>
              </>
            ) : (
              <>
                <YouTubeIcon size={24} />
                <span>SUBSCRIBE</span>
              </>
            )}
          </div>

          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              backgroundColor: isBellActive
                ? 'rgba(56, 189, 248, 0.15)'
                : 'rgba(255, 255, 255, 0.08)',
              border: isBellActive
                ? '1px solid rgba(56, 189, 248, 0.4)'
                : '1px solid rgba(255, 255, 255, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${bellAngle}deg)`,
              transformOrigin: 'top center',
            }}
          >
            <YouTubeBellIcon
              size={22}
              color={isBellActive ? '#38BDF8' : 'rgba(255, 255, 255, 0.75)'}
            />
          </div>
        </div>
      </div>

      {/* Right Column: Up Next Recommended Video Card */}
      <div
        style={{
          background: 'rgba(10, 15, 25, 0.94)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 24,
          padding: '24px 28px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Header Tag */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                fontSize: 11,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 700,
                color: '#38BDF8',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              UP NEXT · RECOMMENDED
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(255, 255, 255, 0.08)',
              padding: '3px 10px',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <GoogleGLogo size={14} />
            <span
              style={{
                fontSize: 11,
                fontFamily: 'ui-monospace, monospace',
                color: 'rgba(255, 255, 255, 0.75)',
                fontWeight: 600,
              }}
            >
              DEEPMIND ARCHIVE
            </span>
          </div>
        </div>

        {/* Video Thumbnail / Screen Area */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 160,
            marginTop: 14,
            marginBottom: 14,
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            backgroundColor: '#070A12',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Subtle grid pattern background */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.15,
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Central Play Badge */}
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              border: '1.5px solid rgba(255, 255, 255, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
              zIndex: 2,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
              <polygon points="6,3 20,12 6,21" />
            </svg>
          </div>

          {/* Duration Pill (bottom right) */}
          <div
            style={{
              position: 'absolute',
              bottom: 10,
              right: 12,
              padding: '4px 10px',
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              borderRadius: 6,
              fontSize: 12,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              zIndex: 2,
            }}
          >
            {featuredVideoDuration}
          </div>
        </div>

        {/* Video Title & Subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h4
            style={{
              margin: 0,
              fontSize: 16,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.01em',
              lineHeight: 1.3,
            }}
          >
            {featuredVideoTitle}
          </h4>
          <span
            style={{
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.55)',
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 500,
            }}
          >
            {featuredVideoSubtitle}
          </span>
        </div>
      </div>
    </div>
  );
};
