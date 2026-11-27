import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, SPR, tw } from '../../shared/motion';
import { GoogleGLogo, VerifiedBadgeIcon, YouTubeBellIcon, YouTubeLogo } from './BrandLogos';

export interface EndScreenFunnelProps {
  startFrame?: number;
  durationInFrames?: number;
  featuredVideoId?: string;
  featuredVideoTitle?: string;
  featuredVideoDuration?: string;
  style?: React.CSSProperties;
}

/**
 * EndScreenFunnel
 * 
 * Scene 7.3 Outro Session Funnel:
 * - Directs viewer attention to: Gemini 4 Argon: The 1M-Token Beast (c2klQz4OO3g)
 * - YouTube End-Screen compliant placement (16:9 next video frame + subscribe badge)
 * - Cinetic calm spring entrance with interactive button state squashes
 * - Matte physical drop shadows + 1px hairline structural borders
 */
export const EndScreenFunnel: React.FC<EndScreenFunnelProps> = ({
  startFrame = 0,
  durationInFrames = 150,
  featuredVideoId = 'c2klQz4OO3g',
  featuredVideoTitle = 'GEMINI 4 ARGON: THE 1M-TOKEN BEAST',
  featuredVideoDuration = '16:20',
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

  // 2. Exit Slide & Fade in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  const opacity = enterSpring * (1 - exitProgress);
  const translateY =
    interpolate(enterSpring, [0, 1], [35, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // Subscribe button squash
  const isSubscribed = localFrame >= 36;
  const subBtnSquash =
    localFrame >= 32 && localFrame <= 40
      ? interpolate(localFrame, [32, 36, 40], [1.0, 0.9, 1.0])
      : 1.0;

  // Bell click & vibration
  const isBellActive = localFrame >= 60;
  let bellAngle = 0;
  if (localFrame >= 60 && localFrame < 88) {
    const ringT = localFrame - 60;
    const decay = Math.exp(-ringT * 0.12);
    bellAngle = Math.sin(ringT * 0.9) * 20 * decay;
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 140,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1320,
        zIndex: 60,
        pointerEvents: 'none',
        opacity,
        display: 'grid',
        gridTemplateColumns: '1.1fr 1.6fr',
        gap: 32,
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Left Column: Dreams Untold Channel Card & Subscribe Callout */}
      <div
        style={{
          background: 'rgba(8, 12, 22, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 20,
          padding: '28px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#0A0F1D',
                boxShadow: '0 4px 14px rgba(0,0,0,0.6)',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile('gpt_6_1_terra/assets/images/channel_logo.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF' }}>
                  DREAMS UNTOLD
                </span>
                <VerifiedBadgeIcon size={20} color="#38BDF8" />
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontFamily: 'ui-monospace, monospace',
                  color: 'rgba(255, 255, 255, 0.55)',
                  letterSpacing: '0.04em',
                }}
              >
                DEEP INVESTIGATIVE TECH
              </span>
            </div>
          </div>

          <p
            style={{
              fontSize: 14,
              color: 'rgba(255, 255, 255, 0.75)',
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Thank you for watching this deep investigation into OpenAI’s GPT-6.1 Terra. Subscribe for weekly forensic breakdowns of frontier hardware, silicon, and autonomous systems.
          </p>
        </div>

        {/* Subscribe Action Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              flex: 1,
              transform: `scale(${subBtnSquash})`,
              transformOrigin: 'center center',
              backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#EF4444',
              color: isSubscribed ? '#E2E8F0' : '#FFFFFF',
              border: isSubscribed
                ? '1px solid rgba(255, 255, 255, 0.2)'
                : '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: 24,
              padding: '12px 20px',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.06em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            {isSubscribed ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="#10B981"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>SUBSCRIBED</span>
              </>
            ) : (
              <span>SUBSCRIBE TO CHANNEL</span>
            )}
          </div>

          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              backgroundColor: isBellActive ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.08)',
              border: isBellActive
                ? '1px solid rgba(255, 255, 255, 0.3)'
                : '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <YouTubeBellIcon size={22} active={isBellActive} angle={bellAngle} />
          </div>
        </div>
      </div>

      {/* Right Column: Next Video Session Funnel Card (Gemini 4 Argon) */}
      <div
        style={{
          background: 'rgba(8, 12, 22, 0.92)',
          border: '1px solid rgba(66, 133, 244, 0.35)',
          borderRadius: 20,
          padding: '24px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Top Tag & Video ID */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                fontSize: 11,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 800,
                color: '#4285F4',
                backgroundColor: 'rgba(66, 133, 244, 0.14)',
                border: '1px solid rgba(66, 133, 244, 0.3)',
                borderRadius: 4,
                padding: '2px 8px',
                letterSpacing: '0.06em',
              }}
            >
              NEXT INVESTIGATION
            </span>
            <span
              style={{
                fontSize: 11,
                fontFamily: 'ui-monospace, monospace',
                color: 'rgba(255, 255, 255, 0.45)',
              }}
            >
              PART 2 OF FRONTIER AGENT SERIES
            </span>
          </div>

          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.5)',
            }}
          >
            ID: {featuredVideoId}
          </span>
        </div>

        {/* 16:9 Thumbnail Preview Frame */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 180,
            borderRadius: 12,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #0A192F 0%, #0F172A 60%, #1E1B4B 100%)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '16px',
          }}
        >
          {/* Subtle grid pattern background */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.15,
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              pointerEvents: 'none',
            }}
          />

          {/* Top row of thumbnail card */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
            <GoogleGLogo size={24} />
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 700,
                color: '#93C5FD',
                letterSpacing: '0.06em',
              }}
            >
              GOOGLE DEEPMIND FRONTIER
            </span>
          </div>

          {/* Center Title in thumbnail */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                display: 'block',
              }}
            >
              {featuredVideoTitle}
            </span>
            <span
              style={{
                fontSize: 12,
                color: 'rgba(255, 255, 255, 0.7)',
                marginTop: 4,
                display: 'block',
              }}
            >
              Refactoring 40 Million Lines of Code with 1M Output Tokens
            </span>
          </div>

          {/* Duration Pill */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              alignSelf: 'flex-end',
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              borderRadius: 4,
              padding: '2px 8px',
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            {featuredVideoDuration}
          </div>
        </div>

        {/* Watch Next Call to Action Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <YouTubeLogo width={28} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>
              CLICK VIDEO TO WATCH NOW
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#4285F4',
              color: '#FFFFFF',
              borderRadius: 20,
              padding: '6px 16px',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.04em',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>WATCH NEXT</span>
            <span>→</span>
          </div>
        </div>
      </div>
    </div>
  );
};
