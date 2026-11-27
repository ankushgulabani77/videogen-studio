import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  ShortsStartSubscribeBadge,
  ShortsEndWatchFullCta,
} from '../components/ShortsSubscribeAndWatchFull';

/**
 * Google Robot / DeepMind Gemini Robotics vs Tesla Optimus Hook
 * YouTube Shorts Native 9:16 Edition (1080x1920)
 *
 * Architecture:
 * - Authentic 1080p master video playing in broadcast sweet-spot with 100% synchronized audio & footage
 * - Ambient dynamic extension background eliminating letterboxes
 * - Top Safe Zone (top: 240px)
 * - Bottom Safe Zone (bottom: 500px)
 * - Usable Width: Max 880px centered horizontally
 */

export const GOOGLE_ROBOT_SHORTS_DURATION = 1200; // 40.0 seconds @ 30fps

export const GoogleRobotShortsHook: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;

  // Header entrance spring
  const headerSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  // Card 1: Gemini Robotics 2 Spring (0 - 465)
  const geminiSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 200 },
  });
  const geminiOpacity = interpolate(
    frame,
    [0, 15, 445, 465],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Card 2: Title Slam Spring (465 - 545)
  const slamSpring = spring({
    frame: frame - 465,
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.8 },
  });
  const slamOpacity = interpolate(
    frame,
    [465, 475, 535, 545],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Card 3: 168-Hour Machine Spring (545 - 940)
  const machineSpring = spring({
    frame: frame - 545,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const machineOpacity = interpolate(
    frame,
    [545, 565, 925, 940],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16', width: 1080, height: 1920 }}>
      {/* =========================================================================
          BASE 9:16 BROADCAST VIDEO (Composited with Ambient Extension & Center Sweet-Spot)
          Displays authentic Google Gemini Robot + Jie Tan + Title Slam + Tesla Optimus
          with 100% pristine, uncut master audio and perfectly synchronized visual proof
          ========================================================================= */}
      <AbsoluteFill>
        <OffthreadVideo
          src={staticFile('robotics_war/assets/footage/google_robot_vertical_base_allintra.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          volume={1.0}
        />
        {/* Subtle cinematic gradient vignette to enhance mobile readability */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(7,12,22,0.55) 0%, transparent 20%, transparent 75%, rgba(7,12,22,0.75) 100%)',
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>

      {/* =========================================================================
          TOP HEADER BADGE (Native 9:16 Centered Safe Zone: top: 240px)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(headerSpring, [0, 1], [-20, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: '14px 24px',
          backgroundColor: 'rgba(10, 16, 26, 0.94)',
          backdropFilter: 'blur(20px)',
          borderRadius: 10,
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderLeft: '5px solid #FACC15',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
          opacity: interpolate(headerSpring, [0, 1], [0, 1]),
          zIndex: 60,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: '#FACC15',
            boxShadow: '0 0 12px #FACC15',
          }}
        />
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          GOOGLE DEEPMIND // GEMINI ROBOTICS 2
        </span>
      </div>

      {/* =========================================================================
          SUBSCRIBE CALLOUT (Start Variant: Frames 30 - 180 / 1.0s - 6.0s)
          ========================================================================= */}
      <ShortsStartSubscribeBadge />

      {/* =========================================================================
          BOTTOM DOCK 1: GEMINI ROBOTICS 2 TELEMETRY (Frames 0 - 465 / 0:00 - 0:15.5)
          Synchronized to the Google Robot dynamic balancing and Jie Tan speech
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 500,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(geminiSpring, [0, 1], [25, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          opacity: geminiOpacity,
          zIndex: 60,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(9, 14, 24, 0.95)',
            backdropFilter: 'blur(24px)',
            padding: '24px 28px',
            borderRadius: 14,
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderLeft: '6px solid #FACC15',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
          }}
        >
          <div
            style={{
              color: '#FACC15',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            OFFICIAL REVEAL · AUTONOMOUS EMBODIED AI
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: 16,
            }}
          >
            Gemini Robotics 2 Revealed
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              paddingTop: 14,
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>EQUILIBRIUM POLICY</div>
              <div style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 900 }}>100Hz TORQUE LOOP</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>HUMAN INTERVENTION</div>
              <div style={{ color: '#10B981', fontSize: 22, fontWeight: 900 }}>ZERO TELEOPERATION</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          BOTTOM DOCK 2: CINEMATIC TITLE SLAM (Frames 465 - 545 / 0:15.5 - 0:18.1)
          Impact title card aligned with the master video title slam
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 500,
          left: '50%',
          transform: `translateX(-50%) scale(${interpolate(slamSpring, [0, 1], [0.85, 1])})`,
          width: '88%',
          maxWidth: 880,
          opacity: slamOpacity,
          zIndex: 60,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(9, 14, 24, 0.95)',
            backdropFilter: 'blur(24px)',
            padding: '24px 28px',
            borderRadius: 14,
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderLeft: '6px solid #EF4444',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              color: '#EF4444',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.10em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            DREAMS UNTOLD SPECIAL INVESTIGATION
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontFamily: 'Impact, Inter, system-ui, sans-serif',
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            THE PHYSICAL <span style={{ color: '#FACC15' }}>AI WAR</span>
          </div>
          <div
            style={{
              color: '#94A3B8',
              fontSize: 20,
              fontWeight: 700,
              marginTop: 6,
            }}
          >
            GOOGLE DEEPMIND VS TESLA OPTIMUS
          </div>
        </div>
      </div>

      {/* =========================================================================
          BOTTOM DOCK 3: THE 168-HOUR MACHINE (Frames 545 - 1200 / 0:18.1 - 0:40.0)
          Synchronized to narration explaining human fatigue (40h) vs autonomous AI (168h)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 500,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(machineSpring, [0, 1], [25, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          opacity: machineOpacity,
          zIndex: 60,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(9, 14, 24, 0.95)',
            backdropFilter: 'blur(24px)',
            padding: '24px 28px',
            borderRadius: 14,
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderLeft: '6px solid #3B82F6',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
          }}
        >
          <div
            style={{
              color: '#3B82F6',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            THE $50 TRILLION PHYSICAL LABOR SHIFT
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: 16,
            }}
          >
            The 168-Hour Machine
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              paddingTop: 14,
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>HUMAN BIOLOGICAL PEAK</div>
              <div style={{ color: '#EF4444', fontSize: 22, fontWeight: 900 }}>40 HOURS / WEEK</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>AUTONOMOUS PHYSICAL AI</div>
              <div style={{ color: '#10B981', fontSize: 22, fontWeight: 900 }}>168 HOURS / WEEK</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          END CTA: SUBSCRIBE + WATCH FULL VIDEO BELOW + BOUNCING ARROW (Frames 940 - 1200)
          ========================================================================= */}
      <ShortsEndWatchFullCta />
    </AbsoluteFill>
  );
};