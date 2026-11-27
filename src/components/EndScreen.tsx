import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
  Img,
  staticFile,
} from 'remotion';

interface EndScreenProps {
  startFrame: number;
  channelName?: string;
  nextVideoTitle?: string;
  nextVideoSubtitle?: string;
  accentColor?: string;
}

export const EndScreen: React.FC<EndScreenProps> = ({
  startFrame,
  channelName = 'Dreams Untold',
  accentColor = '#CC0000', // Changed accent to YouTube Red
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelDriver = Math.max(0, frame - startFrame);
  const panelSpring = spring({
    frame: panelDriver,
    fps,
    config: { damping: 22, stiffness: 280, mass: 0.7 },
  });
  const panelY = interpolate(panelSpring, [0, 1], [80, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const panelOpacity = interpolate(panelSpring, [0, 0.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const subPulse = 1 + 0.04 * Math.sin((frame - startFrame) * 0.15);

  const cardDriver = Math.max(0, frame - (startFrame + 15));
  const cardSpring = spring({
    frame: cardDriver,
    fps,
    config: { damping: 25, stiffness: 260, mass: 0.7 },
  });
  const cardOpacity = interpolate(cardSpring, [0, 0.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, transparent 0%, rgba(6,8,16,0.92) 50%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: 480,
          transform: `translateY(${panelY}px)`,
          opacity: panelOpacity,
          backgroundColor: 'rgba(6,8,16,0.95)',
          borderTop: `2px solid ${accentColor}30`,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: '0 80px',
          gap: 60,
        }}
      >
        {/* Left: Logo, Channel + Subscribe */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1, alignItems: 'center' }}>
          <Img
            src={staticFile('images/channel_logo.jpg')}
            style={{
              width: 140,
              height: 140,
              borderRadius: '50%',
              boxShadow: `0 0 40px ${accentColor}40`,
              transform: `scale(${subPulse})`,
            }}
          />

          <div
            style={{
              fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
              fontWeight: 900,
              fontSize: 42,
              color: '#f0f4f8',
              letterSpacing: '1px',
              lineHeight: 1,
            }}
          >
            {channelName}
          </div>

          <div style={{ display: 'flex', flexDirection: 'row', gap: '15px', alignItems: 'center', transform: `scale(${subPulse})` }}>
            {/* Native Subscribe Button */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                backgroundColor: '#CC0000',
                padding: '14px 32px',
                borderRadius: '30px',
                boxShadow: '0 0 20px rgba(204,0,0,0.4)',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                  fontWeight: 700,
                  fontSize: 18,
                  color: '#FFFFFF',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                }}
              >
                Subscribe
              </span>
            </div>

            {/* Native Like Button */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: 'rgba(255,255,255,0.1)',
                padding: '14px 24px',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 21H5V9H1V21ZM23 10C23 8.9 22.1 8 21 8H14.68L15.64 3.43L15.67 3.11C15.67 2.7 15.5 2.32 15.23 2.05L14.17 1L7.59 7.59C7.22 7.95 7 8.45 7 9V19C7 20.1 7.9 21 9 21H18.28C19.12 21 19.85 20.48 20.13 19.72L22.86 13.35C22.95 13.12 23 12.87 23 12.63V10Z" fill="#FFFFFF"/>
              </svg>
              <span
                style={{
                  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                  fontWeight: 700,
                  fontSize: 18,
                  color: '#FFFFFF',
                }}
              >
                Like
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: 1,
            height: 300,
            background: `linear-gradient(180deg, transparent, ${accentColor}40, transparent)`,
          }}
        />

        {/* Right: Empty Box for YouTube's "Best for Viewer" element */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: cardOpacity,
          }}
        >
          <div
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: 16,
              fontWeight: 600,
              color: '#CC0000',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            More from Dreams Untold
          </div>

          {/* This empty box is where the user will drag the YouTube "Best for Viewer" element */}
          <div
            style={{
              width: 480,
              height: 270, // Standard 16:9 aspect ratio for YouTube video elements
              backgroundColor: 'rgba(255,255,255,0.02)',
              border: `2px dashed rgba(255,255,255,0.15)`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter', fontSize: 18 }}>
              [ Place YouTube Video Here ]
            </span>
          </div>
        </div>
      </div>

      {/* Critical Medical Disclaimer at the very bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: panelOpacity,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 22,
            fontWeight: 500,
            color: 'rgba(255,255,255,0.85)',
            letterSpacing: '0.5px',
            lineHeight: 1.4,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          This video is for educational and informational purposes only and does not constitute medical advice.<br/>
          Always consult a qualified healthcare professional regarding any medical condition or treatment.
        </span>
      </div>
    </AbsoluteFill>
  );
};
