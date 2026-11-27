import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const MICRODUCK_SHORTS_DURATION = 1252; // 41.73s @ 30fps

interface SubtitleWord {
  word: string;
  startFrame: number;
  endFrame: number;
}

interface SubtitlePhrase {
  words: SubtitleWord[];
  startFrame: number;
  endFrame: number;
}

const SUBTITLE_PHRASES: SubtitlePhrase[] = [
  {
    startFrame: 0,
    endFrame: 43,
    words: [
      { word: 'I', startFrame: 0, endFrame: 9 },
      { word: 'trained', startFrame: 9, endFrame: 31 },
      { word: 'you', startFrame: 31, endFrame: 37 },
      { word: 'in', startFrame: 37, endFrame: 40 },
      { word: 'the', startFrame: 40, endFrame: 43 },
    ],
  },
  {
    startFrame: 43,
    endFrame: 92,
    words: [
      { word: 'cloud', startFrame: 43, endFrame: 52 },
      { word: 'on', startFrame: 52, endFrame: 80 },
      { word: 'a', startFrame: 80, endFrame: 82 },
      { word: 'whole', startFrame: 82, endFrame: 86 },
      { word: 'bunch', startFrame: 86, endFrame: 92 },
    ],
  },
  {
    startFrame: 92,
    endFrame: 135,
    words: [
      { word: 'of', startFrame: 92, endFrame: 106 },
      { word: "NVIDIA'S", startFrame: 106, endFrame: 118 },
      { word: 'SUPERCOMPUTERS.', startFrame: 118, endFrame: 135 },
    ],
  },
  {
    startFrame: 156,
    endFrame: 212,
    words: [
      { word: 'And', startFrame: 156, endFrame: 168 },
      { word: 'you', startFrame: 168, endFrame: 178 },
      { word: 'learned', startFrame: 178, endFrame: 195 },
      { word: 'your', startFrame: 195, endFrame: 202 },
      { word: 'skills', startFrame: 202, endFrame: 212 },
    ],
  },
  {
    startFrame: 212,
    endFrame: 250,
    words: [
      { word: 'right', startFrame: 212, endFrame: 220 },
      { word: 'here', startFrame: 220, endFrame: 228 },
      { word: 'on', startFrame: 228, endFrame: 235 },
      { word: 'RTX', startFrame: 235, endFrame: 242 },
      { word: 'SPARK', startFrame: 242, endFrame: 250 },
    ],
  },
  {
    startFrame: 250,
    endFrame: 310,
    words: [
      { word: 'in', startFrame: 250, endFrame: 258 },
      { word: 'a', startFrame: 258, endFrame: 264 },
      { word: 'DIGITAL', startFrame: 264, endFrame: 275 },
      { word: 'TWIN,', startFrame: 275, endFrame: 285 },
      { word: 'the', startFrame: 285, endFrame: 290 },
      { word: 'Omniverse', startFrame: 290, endFrame: 300 },
      { word: 'twin.', startFrame: 300, endFrame: 310 },
    ],
  },
  {
    startFrame: 320,
    endFrame: 360,
    words: [
      { word: "ISN'T", startFrame: 320, endFrame: 330 },
      { word: 'THAT', startFrame: 330, endFrame: 338 },
      { word: 'INCREDIBLE?', startFrame: 338, endFrame: 360 },
    ],
  },
  {
    startFrame: 380,
    endFrame: 430,
    words: [
      { word: 'I', startFrame: 380, endFrame: 395 },
      { word: 'know...', startFrame: 395, endFrame: 412 },
      { word: 'I', startFrame: 412, endFrame: 420 },
      { word: 'know.', startFrame: 420, endFrame: 430 },
    ],
  },
  {
    startFrame: 485,
    endFrame: 540,
    words: [
      { word: 'YOU', startFrame: 485, endFrame: 498 },
      { word: 'GUYS', startFrame: 498, endFrame: 508 },
      { word: 'ARE', startFrame: 508, endFrame: 516 },
      { word: 'SO', startFrame: 516, endFrame: 524 },
      { word: 'CUTE!', startFrame: 524, endFrame: 540 },
    ],
  },
  {
    startFrame: 585,
    endFrame: 660,
    words: [
      { word: 'And', startFrame: 585, endFrame: 600 },
      { word: 'your', startFrame: 600, endFrame: 615 },
      { word: 'parents', startFrame: 615, endFrame: 635 },
      { word: 'are', startFrame: 635, endFrame: 645 },
      { word: 'called', startFrame: 645, endFrame: 660 },
    ],
  },
  {
    startFrame: 660,
    endFrame: 740,
    words: [
      { word: 'POLLEN...', startFrame: 660, endFrame: 710 },
      { word: 'P-O-L-L-E-N,', startFrame: 710, endFrame: 740 },
    ],
  },
  {
    startFrame: 740,
    endFrame: 840,
    words: [
      { word: 'is', startFrame: 740, endFrame: 755 },
      { word: 'that', startFrame: 755, endFrame: 768 },
      { word: 'right?', startFrame: 768, endFrame: 785 },
      { word: 'Uh-huh!', startFrame: 795, endFrame: 840 },
    ],
  },
  {
    startFrame: 845,
    endFrame: 900,
    words: [
      { word: 'POLLEN', startFrame: 845, endFrame: 870 },
      { word: 'ROBOTICS.', startFrame: 870, endFrame: 900 },
    ],
  },
  {
    startFrame: 905,
    endFrame: 960,
    words: [
      { word: 'And', startFrame: 905, endFrame: 915 },
      { word: 'apparently,', startFrame: 915, endFrame: 940 },
      { word: 'everybody', startFrame: 940, endFrame: 960 },
    ],
  },
  {
    startFrame: 960,
    endFrame: 1010,
    words: [
      { word: 'loves', startFrame: 960, endFrame: 975 },
      { word: 'you', startFrame: 975, endFrame: 985 },
      { word: 'guys', startFrame: 985, endFrame: 995 },
      { word: 'so', startFrame: 995, endFrame: 1002 },
      { word: 'much...', startFrame: 1002, endFrame: 1010 },
    ],
  },
  {
    startFrame: 1010,
    endFrame: 1070,
    words: [
      { word: "YOU'RE", startFrame: 1010, endFrame: 1022 },
      { word: 'SOLD', startFrame: 1022, endFrame: 1035 },
      { word: 'OUT!', startFrame: 1035, endFrame: 1070 },
    ],
  },
  {
    startFrame: 1090,
    endFrame: 1122,
    words: [
      { word: 'I', startFrame: 1090, endFrame: 1105 },
      { word: 'know.', startFrame: 1105, endFrame: 1122 },
    ],
  },
];

/**
 * YouTube Shorts Native 9:16 Edition: Jensen Huang & The MicroDuck Robots
 *
 * User Refinements:
 * 1. 1st 5 Seconds: Full widescreen 16:9 stage view ("like original video") showing the entire stage & ducks
 * 2. Second 5+ (Frame 150): Punch-in close-up zoom focusing directly on Jensen & the MicroDuck robots
 * 3. Subtitles on TOP: Moved to y: 220px to leave the entire middle/bottom stage floor 100% visible
 * 4. In-video Subscribe CTA: Animated button with channel logo and ringing bell
 * 5. Master Outro: "Watch full video" + bouncing animated down arrow pointing to long-form link
 * 6. Rock-solid stability: Single OffthreadVideo instance to eliminate compositor cache collisions.
 */
export const GtcBerlinMicroDuckShorts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Act transition: first 5 seconds is wide (frame 0 - 149), then zoomed-in (frame 150 - 1089), then outro (1090 - 1252)
  const isZoomed = frame >= 150;
  const isOutro = frame >= 1090;
  const outroFrame = frame - 1090;

  // Outro transition (frames 1090 - 1252)
  const outroSpring = spring({
    frame: outroFrame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const outroOverlayOpacity = interpolate(outroFrame, [0, 20], [0, 0.94], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Outro subscribe button click (at outroFrame 35)
  const isOutroSubscribed = outroFrame >= 35;
  const outroBellRing =
    outroFrame >= 50 && outroFrame <= 90
      ? Math.sin((outroFrame - 50) * 1.5) * Math.max(0, (90 - outroFrame) / 40) * 16
      : 0;

  // Bouncing down arrow animation (looping every 24 frames)
  const arrowBounce = Math.sin((frame * Math.PI) / 12) * 14;

  // In-video subscribe badge (frames 240 to 420 / 8.0s - 14.0s during zoomed-in section)
  const inVideoBadgeActive = frame >= 240 && frame <= 420;
  const inVideoBadgeFrame = frame - 240;
  const inVideoSpring = spring({
    frame: inVideoBadgeFrame,
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const inVideoExitProgress = interpolate(inVideoBadgeFrame, [160, 180], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const inVideoOpacity =
    interpolate(inVideoSpring, [0, 1], [0, 1]) * (1 - inVideoExitProgress);
  const inVideoSubscribed = inVideoBadgeFrame >= 45;
  const inVideoBellRing =
    inVideoBadgeFrame >= 60 && inVideoBadgeFrame <= 95
      ? Math.sin((inVideoBadgeFrame - 60) * 1.4) *
        Math.max(0, (95 - inVideoBadgeFrame) / 35) *
        14
      : 0;

  // Find active subtitle phrase
  const activePhrase = SUBTITLE_PHRASES.find(
    (p) => frame >= p.startFrame && frame <= p.endFrame + 6
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#030712',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
      }}
    >
      {/* Background ambient gradient for frames 0-149 */}
      {!isZoomed && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, #0F172A 0%, #05070E 60%, #020408 100%)',
          }}
        />
      )}

      {/* =========================================================================
          SINGLE PRIMARY VIDEO DECODER (100% STABLE, ZERO COMPOSITOR CONFLICTS)
          - Frames 0 - 149 (1st 5s): Rendered at full uncropped 16:9 width (1080x608), centered at top: 500px
          - Frames 150 - 1121 (5s - 37.4s): Punches in to full 1080x1920 vertical cover centered at Jensen & ducks
          ========================================================================= */}
      <Sequence from={0} durationInFrames={1122}>
        <div
          style={{
            position: 'absolute',
            top: isZoomed ? 0 : 500,
            left: 0,
            width: 1080,
            height: isZoomed ? 1920 : 608,
            boxShadow: isZoomed ? 'none' : '0 24px 60px rgba(0, 0, 0, 0.95)',
            borderTop: isZoomed ? 'none' : '2px solid rgba(255, 255, 255, 0.18)',
            borderBottom: isZoomed ? 'none' : '2px solid rgba(255, 255, 255, 0.18)',
            overflow: 'hidden',
            backgroundColor: '#030712',
          }}
        >
          <OffthreadVideo
            src={staticFile(
              'gtc_berlin/assets/footage/soundbites/12_jensen_microduck_robot_live_stage.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: isZoomed ? 'cover' : 'contain',
              objectPosition: isZoomed ? '42.5% center' : 'center center',
            }}
            volume={1.0}
          />
        </div>
      </Sequence>

      {/* Ambient audio bed */}
      <Sequence from={0} durationInFrames={MICRODUCK_SHORTS_DURATION}>
        <Audio
          src={staticFile('gtc_berlin/assets/audio/master_ambient_bed.mp3')}
          volume={0.03}
        />
      </Sequence>

      {/* Callout pill under 16:9 video during first 5 seconds */}
      {!isZoomed && (
        <div
          style={{
            position: 'absolute',
            top: 1140,
            left: 40,
            right: 40,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 28px',
              borderRadius: 40,
              backgroundColor: 'rgba(8, 12, 22, 0.96)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.75)',
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#76B900',
                boxShadow: '0 0 14px #76B900',
              }}
            />
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: '0.04em',
              }}
            >
              FULL STAGE KEYNOTE • BERLIN TEMPODROM
            </span>
          </div>

          <div
            style={{
              color: '#FACC15',
              fontSize: 20,
              fontWeight: 800,
              marginTop: 14,
              letterSpacing: '0.04em',
            }}
          >
            PUNCH-IN ZOOM IN 3... 2... 1... 🔍
          </div>
        </div>
      )}

      {/* =========================================================================
          TOP HEADER BAR (CLEARS STATUS BAR AT TOP: 70px)
          ========================================================================= */}
      {!isOutro && (
        <div
          style={{
            position: 'absolute',
            top: 70,
            left: 40,
            right: 40,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 60,
          }}
        >
          {/* Category Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 24px',
              borderRadius: 30,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: '#76B900',
                boxShadow: '0 0 10px #76B900',
              }}
            />
            <span
              style={{
                color: '#76B900',
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              NVIDIA GTC BERLIN 2026
            </span>
          </div>

          {/* Title Banner */}
          <div
            style={{
              textAlign: 'center',
              backgroundColor: 'rgba(5, 8, 18, 0.92)',
              padding: '10px 24px',
              borderRadius: 14,
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderBottom: '3px solid #76B900',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.65)',
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
              }}
            >
              JENSEN HUANG & THE MICRODUCK ROBOTS 🤖
            </span>
          </div>
        </div>
      )}

      {/* =========================================================================
          SUBTITLES ON TOP (USER REQUIREMENT: "OUT THE SUBTITLES ON TOP SO IT DOESNT DISTURB THE VIEW")
          Docked at TOP: 215px.
          Leaves the entire lower 75% of the screen (Jensen & duck robots) 100% unblocked!
          ========================================================================= */}
      {!isOutro && activePhrase && (
        <div
          style={{
            position: 'absolute',
            top: 215,
            left: 30,
            right: 30,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 65,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px 14px',
              padding: '14px 26px',
              backgroundColor: 'rgba(5, 8, 20, 0.94)',
              borderRadius: 20,
              border: '2px solid rgba(255, 255, 255, 0.22)',
              borderBottom: '4px solid #FACC15',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.85)',
              maxWidth: 980,
            }}
          >
            {activePhrase.words.map((w, idx) => {
              const isWordActive = frame >= w.startFrame && frame <= w.endFrame + 3;
              const hasBeenSpoken = frame > w.endFrame;

              return (
                <span
                  key={idx}
                  style={{
                    color: isWordActive
                      ? '#FACC15'
                      : hasBeenSpoken
                      ? '#FFFFFF'
                      : '#94A3B8',
                    fontSize: 44,
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                    transform: isWordActive ? 'scale(1.14)' : 'scale(1.0)',
                    transition: 'transform 0.08s ease',
                    textShadow: isWordActive
                      ? '0 0 24px rgba(250, 204, 21, 0.7), 0 3px 6px rgba(0, 0, 0, 0.95)'
                      : '0 3px 6px rgba(0, 0, 0, 0.85)',
                  }}
                >
                  {w.word}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          IN-VIDEO ANIMATED SUBSCRIBE BUTTON (FRAMES 240 - 420 / 8.0s - 14.0s)
          Floats right above Jensen during his natural laugh ("I know... I know")
          ========================================================================= */}
      {inVideoBadgeActive && !isOutro && (
        <div
          style={{
            position: 'absolute',
            top: 360,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 70,
            opacity: inVideoOpacity,
            transform: `scale(${inVideoSpring})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              backgroundColor: 'rgba(8, 12, 22, 0.96)',
              border: '2px solid rgba(255, 255, 255, 0.22)',
              borderLeft: '6px solid #EF4444',
              borderRadius: 50,
              padding: '10px 24px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Channel Logo */}
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.35)',
                backgroundColor: '#030712',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile('logo.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Channel Name */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 900 }}>
                  DREAMS UNTOLD
                </span>
                <svg width={15} height={15} viewBox="0 0 24 24" fill="#38BDF8">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </div>
              <span style={{ color: '#94A3B8', fontSize: 14, fontWeight: 700 }}>
                Investigative Tech Documentaries
              </span>
            </div>

            {/* Subscribe Button */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '9px 20px',
                backgroundColor: inVideoSubscribed
                  ? 'rgba(255, 255, 255, 0.15)'
                  : '#EF4444',
                borderRadius: 30,
                marginLeft: 8,
                boxShadow: inVideoSubscribed
                  ? 'none'
                  : '0 4px 18px rgba(239, 68, 68, 0.6)',
              }}
            >
              <span
                style={{
                  color: '#FFFFFF',
                  fontSize: 17,
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                }}
              >
                {inVideoSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
              </span>

              {/* Bell Icon */}
              <div style={{ transform: `rotate(${inVideoBellRing}deg)` }}>
                <svg
                  width={17}
                  height={17}
                  viewBox="0 0 24 24"
                  fill={inVideoSubscribed ? '#F59E0B' : 'none'}
                  stroke={inVideoSubscribed ? '#F59E0B' : '#FFFFFF'}
                  strokeWidth="2.5"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          THE MASTER END CTA (OUTRO: FRAMES 1090 - 1252)
          "watch the full video and a down arrow and above that subscribe and our logo"
          ========================================================================= */}
      {isOutro && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: `rgba(3, 7, 18, ${outroOverlayOpacity})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 90,
            padding: '40px 60px',
            transform: `scale(${outroSpring})`,
          }}
        >
          {/* Channel Official Avatar Logo */}
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '4px solid #76B900',
              boxShadow: '0 0 40px rgba(118, 185, 0, 0.5), 0 16px 40px rgba(0, 0, 0, 0.9)',
              backgroundColor: '#030712',
              marginBottom: 18,
            }}
          >
            <Img
              src={staticFile('logo.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Channel Name */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 6,
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: '0.02em',
              }}
            >
              DREAMS UNTOLD
            </span>
            <svg width={28} height={28} viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>

          <span
            style={{
              color: '#94A3B8',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 28,
            }}
          >
            INVESTIGATIVE AI DOCUMENTARIES
          </span>

          {/* Large Outro Subscribe Button (User Requirement: "above that subscribe") */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '18px 44px',
              backgroundColor: isOutroSubscribed
                ? 'rgba(255, 255, 255, 0.16)'
                : '#EF4444',
              borderRadius: 50,
              marginBottom: 44,
              border: '2px solid rgba(255, 255, 255, 0.24)',
              boxShadow: isOutroSubscribed
                ? '0 8px 24px rgba(0, 0, 0, 0.5)'
                : '0 12px 36px rgba(239, 68, 68, 0.65)',
              transform: isOutroSubscribed ? 'scale(1.02)' : 'scale(1.0)',
              transition: 'all 0.15s ease',
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: '0.06em',
              }}
            >
              {isOutroSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE FOR MORE'}
            </span>

            {/* Bell Icon */}
            <div style={{ transform: `rotate(${outroBellRing}deg)` }}>
              <svg
                width={28}
                height={28}
                viewBox="0 0 24 24"
                fill={isOutroSubscribed ? '#F59E0B' : 'none'}
                stroke={isOutroSubscribed ? '#F59E0B' : '#FFFFFF'}
                strokeWidth="2.5"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </div>
          </div>

          {/* User Requirement: "at the end put watch the full video and a down arrow" */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              backgroundColor: 'rgba(10, 15, 28, 0.94)',
              border: '2px solid #76B900',
              borderRadius: 24,
              padding: '28px 36px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(118, 185, 0, 0.25)',
              maxWidth: 880,
            }}
          >
            <span
              style={{
                color: '#FACC15',
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              FULL 15-MINUTE INVESTIGATION
            </span>

            <span
              style={{
                color: '#FFFFFF',
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: '-0.01em',
                lineHeight: 1.25,
                marginBottom: 16,
              }}
            >
              WATCH THE FULL VIDEO
            </span>

            <span
              style={{
                color: '#94A3B8',
                fontSize: 20,
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              How NVIDIA Just Locked Down The Next Decade of AI
            </span>

            {/* Animated Bouncing Down Arrow pointing to Related Video link in Shorts UI */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateY(${arrowBounce}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: '#76B900',
                  color: '#05070D',
                  padding: '12px 28px',
                  borderRadius: 30,
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.04em',
                  boxShadow: '0 8px 24px rgba(118, 185, 0, 0.6)',
                }}
              >
                <span>TAP RELATED VIDEO LINK</span>
                <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                </svg>
              </div>

              {/* Huge Pulsing Down Arrow */}
              <svg
                width={56}
                height={56}
                viewBox="0 0 24 24"
                fill="#76B900"
                style={{
                  marginTop: 12,
                  filter: 'drop-shadow(0 4px 12px rgba(118, 185, 0, 0.8))',
                }}
              >
                <path d="M12 2c-.55 0-1 .45-1 1v14.17l-4.59-4.58a1 1 0 0 0-1.41 1.41l6.29 6.29c.39.39 1.02.39 1.41 0l6.29-6.29a1 1 0 0 0-1.41-1.41L13 17.17V3c0-.55-.45-1-1-1z" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
