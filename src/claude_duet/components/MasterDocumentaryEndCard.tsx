import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from 'remotion';

export interface MasterDocumentaryEndCardProps {
  durationInFrames?: number;
  channelName?: string;
  tagline?: string;
  startFrame?: number;
}

export const MasterDocumentaryEndCard: React.FC<MasterDocumentaryEndCardProps> = ({
  durationInFrames = 200,
  channelName = 'DREAMS UNTOLD',
  tagline = 'THE DEEP INVESTIGATIVE TECH DOCUMENTARY',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Breathing pulse on the channel emblem
  const pulseScale = 1 + Math.sin(frame * 0.08) * 0.02;

  // Interactive Subscribe click (frame 28 to 34)
  const isSubscribed = frame >= 32;
  const subBtnSquash =
    frame >= 29 && frame <= 35
      ? interpolate(frame, [29, 32, 35], [1, 0.88, 1])
      : 1;

  // Interactive Bell click (frame 52 to 58)
  const isBellActive = frame >= 55;
  const bellRingAngle =
    frame >= 54
      ? Math.sin((frame - 54) * 2.2) * 18 * Math.exp(-(frame - 54) * 0.12)
      : 0;

  // Soundwave ripple on bell ring
  const waveProgress = frame >= 54 ? (frame - 54) / 24 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [18, 55], {
    extrapolateRight: 'clamp',
  });
  const waveOpacity = interpolate(waveProgress, [0, 0.25, 1], [0, 0.85, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(4, 6, 12, 0.72)',
        backdropFilter: 'blur(10px)',
        opacity,
        zIndex: 50,
      }}
    >
      {/* Central Channel Showcase Card */}
      <div
        style={{
          transform: `scale(${enterScale * pulseScale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          padding: '36px 56px',
          background: 'rgba(10, 14, 26, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 24,
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.85)',
          maxWidth: 720,
        }}
      >
        {/* Channel Avatar Emblem */}
        <div
          style={{
            width: 104,
            height: 104,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(217, 119, 87, 0.8)',
            boxShadow: '0 8px 24px rgba(217, 119, 87, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0D1117',
          }}
        >
          <Img
            src={staticFile('claude_duet/assets/images/channel_logo.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Channel Name & Verified Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 34,
              fontWeight: 800,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '0.04em',
            }}
          >
            {channelName}
          </span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#D97757">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
        </div>

        {/* Tagline */}
        <div
          style={{
            color: 'rgba(255, 255, 255, 0.65)',
            fontSize: 16,
            fontWeight: 600,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          {tagline}
        </div>

        {/* Action Buttons Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12 }}>
          {/* Subscribe Button */}
          <div
            style={{
              transform: `scale(${subBtnSquash})`,
              padding: '12px 28px',
              borderRadius: 30,
              backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.14)' : '#FFFFFF',
              color: isSubscribed ? '#FFFFFF' : '#000000',
              fontSize: 18,
              fontWeight: 800,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '0.04em',
              transition: 'background-color 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            {isSubscribed ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#4ADE80">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
                <span>SUBSCRIBED</span>
              </>
            ) : (
              <span>SUBSCRIBE</span>
            )}
          </div>

          {/* Notification Bell */}
          <div
            style={{
              position: 'relative',
              width: 48,
              height: 48,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${bellRingAngle}deg)`,
            }}
          >
            {/* Ripple Wave */}
            {frame >= 54 && (
              <div
                style={{
                  position: 'absolute',
                  width: waveRadius,
                  height: waveRadius,
                  borderRadius: '50%',
                  border: '2px solid #D97757',
                  opacity: waveOpacity,
                  pointerEvents: 'none',
                }}
              />
            )}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={isBellActive ? '#D97757' : 'rgba(255, 255, 255, 0.75)'}
            >
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
