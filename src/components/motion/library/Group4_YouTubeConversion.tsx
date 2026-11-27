import React from 'react';
import { spring, interpolate, Easing } from 'remotion';
import {
  MOTION_PALETTES,
  SPRING_PRESETS,
  MotionComponentProps,
} from './palette';

// ============================================================================
// DREAMS UNTOLD — GROUP 4: YOUTUBE CONVERSION & AUDIENCE MOTION
// Components 61 to 80 (100% Vector SVG, Typography & Disney Physics)
// ============================================================================

// ----------------------------------------------------------------------------
// COMPONENT 61: InteractiveSubscribeBellCursor
// YouTube subscribe card with gliding vector cursor, squash click, and ringing bell.
// ----------------------------------------------------------------------------
export const InteractiveSubscribeBellCursor: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  // Cursor trajectory: starts bottom-right, glides to Subscribe (f=20), clicks (f=22),
  // glides to Bell (f=42), clicks (f=44), exits bottom-right
  const cursorX = interpolate(
    frame,
    [0, 20, 24, 42, 46, 65],
    [width * 0.65, width * 0.54, width * 0.54, width * 0.61, width * 0.61, width * 0.72],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );
  const cursorY = interpolate(
    frame,
    [0, 20, 24, 42, 46, 65],
    [height * 0.70, height * 0.50, height * 0.50, height * 0.50, height * 0.50, height * 0.75],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  // Click squash for cursor
  const cursorClickSub = frame >= 20 && frame <= 25 ? interpolate(frame, [20, 22, 25], [1, 0.75, 1]) : 1;
  const cursorClickBell = frame >= 42 && frame <= 47 ? interpolate(frame, [42, 44, 47], [1, 0.75, 1]) : 1;
  const cursorScale = cursorClickSub * cursorClickBell;

  // Subscribe button squash & transformation
  const isSubscribed = frame >= 23;
  const subBtnSquash = frame >= 21 && frame <= 28
    ? interpolate(frame, [21, 23, 28], [1, 0.90, 1])
    : 1;

  // Bell ring vibration & transformation
  const isBellActive = frame >= 45;
  const bellRingAngle = frame >= 44
    ? Math.sin((frame - 44) * 2.2) * 20 * Math.exp(-(frame - 44) * 0.09)
    : 0;
  const bellSquash = frame >= 43 && frame <= 49
    ? interpolate(frame, [43, 45, 49], [1, 0.85, 1])
    : 1;

  // Expanding golden shockwaves on bell ring
  const waveProgress = frame >= 44 ? (frame - 44) / 25 : 0;
  const waveRadius1 = interpolate(waveProgress, [0, 1], [24, 75], { extrapolateRight: 'clamp' });
  const waveOpacity1 = interpolate(waveProgress, [0, 0.2, 1], [0, 0.9, 0], { extrapolateRight: 'clamp' });
  const waveRadius2 = interpolate(waveProgress, [0.15, 1], [24, 90], { extrapolateRight: 'clamp' });
  const waveOpacity2 = interpolate(waveProgress, [0.15, 0.35, 1], [0, 0.7, 0], { extrapolateRight: 'clamp' });

  // Entrance spring for the entire card
  const cardScale = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const cardOpacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* Subscribe Pill Card */}
      <div
        style={{
          transform: `scale(${cardScale})`,
          opacity: cardOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          padding: '24px 36px',
          borderRadius: 9999,
          backgroundColor: 'rgba(13, 21, 34, 0.92)',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(24px)',
        }}
      >
        {/* Channel Avatar */}
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FF6B4A, #D32F2F)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(255, 107, 74, 0.4)',
            flexShrink: 0,
          }}
        >
          <span style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 26, fontFamily: 'system-ui, sans-serif' }}>
            DU
          </span>
        </div>

        {/* Channel Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 22, fontFamily: 'system-ui, sans-serif' }}>
              Dreams Untold
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={MOTION_PALETTES.cyanNeon}>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 15, fontFamily: 'ui-monospace, monospace' }}>
            1.42M subscribers · Investigative Journal
          </span>
        </div>

        {/* SUBSCRIBE BUTTON */}
        <div
          style={{
            transform: `scale(${subBtnSquash})`,
            padding: '14px 32px',
            borderRadius: 9999,
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.12)' : '#D32F2F',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 16,
            letterSpacing: '0.05em',
            fontFamily: 'system-ui, sans-serif',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            transition: 'background-color 0.15s ease',
            border: isSubscribed ? '1px solid rgba(255, 255, 255, 0.2)' : 'none',
            boxShadow: isSubscribed ? 'none' : '0 4px 15px rgba(211, 47, 47, 0.4)',
          }}
        >
          {isSubscribed ? (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#10B981">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
              <span>SUBSCRIBED</span>
            </>
          ) : (
            <span>SUBSCRIBE</span>
          )}
        </div>

        {/* NOTIFICATION BELL BUTTON */}
        <div style={{ position: 'relative' }}>
          {/* Concentric Golden Audio Waves */}
          {frame >= 44 && (
            <>
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: waveRadius1 * 2,
                  height: waveRadius1 * 2,
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%',
                  border: `2px solid ${MOTION_PALETTES.goldAccent}`,
                  opacity: waveOpacity1,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: waveRadius2 * 2,
                  height: waveRadius2 * 2,
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%',
                  border: `2px solid ${MOTION_PALETTES.highlighterAmber}`,
                  opacity: waveOpacity2,
                  pointerEvents: 'none',
                }}
              />
            </>
          )}

          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: isBellActive ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.08)',
              border: isBellActive ? '1.5px solid #F59E0B' : '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${bellSquash}) rotate(${bellRingAngle}deg)`,
              transformOrigin: 'top center',
            }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill={isBellActive ? MOTION_PALETTES.goldAccent : '#FFFFFF'}
            >
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
              {isBellActive && (
                <>
                  <path d="M7.58 4.08L6.15 2.65C3.75 4.48 2.17 7.3 2.03 10.5h2c.15-2.65 1.51-4.97 3.55-6.42zM16.42 4.08c2.04 1.45 3.4 3.77 3.55 6.42h2c-.14-3.2-1.72-6.02-4.12-7.85l-1.43 1.43z" />
                </>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* Vector Gliding Cursor */}
      <div
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          transform: `scale(${cursorScale})`,
          transformOrigin: 'top left',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.5))',
        }}
      >
        <svg width="34" height="34" viewBox="0 0 24 24">
          <path
            d="M3 3l7 18 3-7 7-3L3 3z"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 62: LiveSubCounterOdometer
// Mechanical 3D odometer flipping numbers with realistic blur and million milestone confetti.
// ----------------------------------------------------------------------------
export const LiveSubCounterOdometer: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  // Target milestone: 999,994 -> 1,000,000
  const milestoneFrame = 45;
  const currentCount = Math.floor(
    interpolate(frame, [0, milestoneFrame], [999994, 1000000], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    })
  );

  const formattedCount = currentCount.toLocaleString('en-US');
  const isMilestone = frame >= milestoneFrame;

  // Milestone banner slam
  const bannerProgress = frame >= milestoneFrame
    ? spring({ frame: frame - milestoneFrame, fps, config: SPRING_PRESETS.slam })
    : 0;

  // Digital glow pulse
  const glowIntensity = isMilestone ? Math.sin((frame - milestoneFrame) * 0.3) * 0.5 + 0.5 : 0;

  // Deterministic 40 Confetti Particles
  const confettiList = Array.from({ length: 42 }).map((_, i) => {
    const angle = (i / 42) * Math.PI * 2 + (i % 3) * 0.2;
    const speed = 12 + (i % 7) * 4;
    const progress = frame >= milestoneFrame ? (frame - milestoneFrame) / 30 : 0;
    const x = Math.cos(angle) * speed * progress * 28;
    const y = Math.sin(angle) * speed * progress * 28 + (progress * progress * 160);
    const rot = i * 45 + progress * 720;
    const opacity = interpolate(progress, [0, 0.1, 0.8, 1], [0, 1, 0.9, 0], { extrapolateRight: 'clamp' });
    const colors = [
      MOTION_PALETTES.goldAccent,
      MOTION_PALETTES.cyanNeon,
      MOTION_PALETTES.emeraldGlow,
      MOTION_PALETTES.hazardOrange,
      '#FFFFFF',
      '#EC4899',
    ];
    const color = colors[i % colors.length];
    return { x, y, rot, opacity, color, size: (i % 3) * 4 + 8 };
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
      }}
    >
      {/* Live Studio Badge & Channel Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(211, 47, 47, 0.2)',
            border: '1.5px solid #D32F2F',
            padding: '6px 14px',
            borderRadius: 9999,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#D32F2F',
              boxShadow: '0 0 10px #D32F2F',
            }}
          />
          <span style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 14, letterSpacing: '0.1em' }}>
            LIVE FEED
          </span>
        </div>
        <span
          style={{
            color: MOTION_PALETTES.mutedText,
            fontSize: 16,
            fontWeight: 700,
            fontFamily: 'ui-monospace, monospace',
            letterSpacing: '0.15em',
          }}
        >
          DREAMS UNTOLD · GLOBAL SUBSCRIBER ODOMETER
        </span>
      </div>

      {/* Main Odometer Drum Box */}
      <div
        style={{
          position: 'relative',
          padding: '40px 80px',
          borderRadius: 24,
          backgroundColor: 'rgba(13, 21, 34, 0.94)',
          border: isMilestone ? '2px solid #F59E0B' : '1.5px solid rgba(255, 255, 255, 0.15)',
          boxShadow: isMilestone
            ? `0 0 ${40 + glowIntensity * 40}px rgba(245, 158, 11, 0.4), inset 0 0 30px rgba(245, 158, 11, 0.2)`
            : '0 30px 60px rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(30px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <span
          style={{
            fontSize: 96,
            fontWeight: 900,
            fontFamily: 'ui-monospace, monospace',
            color: isMilestone ? '#F59E0B' : '#FFFFFF',
            letterSpacing: '0.08em',
            textShadow: isMilestone ? '0 0 25px rgba(245, 158, 11, 0.8)' : '0 4px 15px rgba(0, 0, 0, 0.6)',
          }}
        >
          {formattedCount}
        </span>

        {/* Milestone Confetti Explosion */}
        {isMilestone &&
          confettiList.map((c, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: c.size,
                height: c.size * 0.6,
                backgroundColor: c.color,
                borderRadius: 2,
                transform: `translate(${c.x}px, ${c.y}px) rotate(${c.rot}deg)`,
                opacity: c.opacity,
                pointerEvents: 'none',
              }}
            />
          ))}
      </div>

      {/* Milestone Slam Banner */}
      {isMilestone && (
        <div
          style={{
            transform: `scale(${bannerProgress})`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '12px 36px',
            borderRadius: 9999,
            background: 'linear-gradient(90deg, #F59E0B, #FF6600)',
            boxShadow: '0 0 30px rgba(245, 158, 11, 0.6)',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
          <span style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 18, letterSpacing: '0.12em' }}>
            1,000,000 SUBSCRIBERS MILESTONE REACHED
          </span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 63: RetentionHookProgressBar
// Sleek top/bottom progress indicator with chapter milestones and keyframe diamond ticks.
// ----------------------------------------------------------------------------
export const RetentionHookProgressBar: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const totalDuration = 120;
  const progressPercent = interpolate(frame % totalDuration, [0, totalDuration], [0, 100], {
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });

  const chapters = [
    { title: 'THE HOOK', atPercent: 15, label: '01:15' },
    { title: 'THE EVIDENCE', atPercent: 42, label: '04:12' },
    { title: 'THE TURNING POINT', atPercent: 72, label: '08:45' },
    { title: 'THE VERDICT', atPercent: 92, label: '12:30' },
  ];

  // Active chapter title determination
  let currentChapter = 'INTRODUCTION';
  if (progressPercent >= 15 && progressPercent < 42) currentChapter = '01 // THE HOOK';
  else if (progressPercent >= 42 && progressPercent < 72) currentChapter = '02 // THE EVIDENCE';
  else if (progressPercent >= 72 && progressPercent < 92) currentChapter = '03 // THE TURNING POINT';
  else if (progressPercent >= 92) currentChapter = '04 // THE VERDICT';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 80,
        right: 80,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      {/* Floating Active Chapter Indicator */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: MOTION_PALETTES.cyanNeon,
              boxShadow: `0 0 10px ${MOTION_PALETTES.cyanNeon}`,
            }}
          />
          <span
            style={{
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 15,
              fontFamily: 'ui-monospace, monospace',
              letterSpacing: '0.1em',
            }}
          >
            ACTIVE CHAPTER: {currentChapter}
          </span>
        </div>
        <span
          style={{
            color: MOTION_PALETTES.mutedText,
            fontSize: 14,
            fontFamily: 'ui-monospace, monospace',
          }}
        >
          {Math.floor(progressPercent)}% COMPLETE
        </span>
      </div>

      {/* Progress Track */}
      <div
        style={{
          position: 'relative',
          height: 10,
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          borderRadius: 9999,
          backdropFilter: 'blur(10px)',
          overflow: 'visible',
        }}
      >
        {/* Filled Gradient Bar */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: `${progressPercent}%`,
            background: `linear-gradient(90deg, ${MOTION_PALETTES.tapeCyan}, ${MOTION_PALETTES.cyanNeon})`,
            borderRadius: 9999,
            boxShadow: `0 0 15px ${MOTION_PALETTES.cyanNeon}`,
          }}
        />

        {/* Playhead Diamond */}
        <div
          style={{
            position: 'absolute',
            left: `${progressPercent}%`,
            top: '50%',
            transform: 'translate(-50%, -50%) rotate(45deg)',
            width: 18,
            height: 18,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${MOTION_PALETTES.cyanNeon}`,
            boxShadow: `0 0 12px ${MOTION_PALETTES.cyanNeon}`,
            zIndex: 10,
          }}
        />

        {/* Chapter Boundary Diamond Markers */}
        {chapters.map((ch, idx) => {
          const isPassed = progressPercent >= ch.atPercent;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${ch.atPercent}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 5,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  transform: 'rotate(45deg)',
                  backgroundColor: isPassed ? MOTION_PALETTES.cyanNeon : 'rgba(255, 255, 255, 0.3)',
                  border: '1.5px solid rgba(0, 0, 0, 0.6)',
                  boxShadow: isPassed ? `0 0 8px ${MOTION_PALETTES.cyanNeon}` : 'none',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: 16,
                  color: isPassed ? '#FFFFFF' : MOTION_PALETTES.mutedText,
                  fontSize: 11,
                  fontFamily: 'ui-monospace, monospace',
                  whiteSpace: 'nowrap',
                  fontWeight: 700,
                }}
              >
                {ch.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 64: ChapterCardTitleSlam
// Kinetic act chapter intro card with heavy grotesque typography and quick spring exit.
// ----------------------------------------------------------------------------
export interface ChapterCardTitleSlamProps extends MotionComponentProps {
  actNumber?: string;
  title?: string;
  subtitle?: string;
  classification?: string;
  docketInfo?: string;
}

export const ChapterCardTitleSlam: React.FC<ChapterCardTitleSlamProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  actNumber = 'ACT III // CORROBORATING EVIDENCE',
  title = 'THE 300 BILLION DOLLAR ILLUSION',
  subtitle = 'Internal regulatory disclosures show that artificial capacity commitments were booked as recurring software revenue—without a single megawatt connected to the regional power grid.',
  classification = 'CLASSIFICATION: PUBLIC RECORD · EXHIBIT #49',
  docketInfo = 'DREAMS UNTOLD INVESTIGATIVE DOSSIER // SEC DOCKET 2026-X89',
}) => {
  // Slam physics entrance
  const slamScale = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const slamProgress = interpolate(slamScale, [0, 1], [1.35, 1], { extrapolateRight: 'clamp' });

  // Camera rumble on impact (frames 8 to 14)
  const rumbleX = frame >= 8 && frame <= 14 ? (Math.random() - 0.5) * 8 : 0;
  const rumbleY = frame >= 8 && frame <= 14 ? (Math.random() - 0.5) * 8 : 0;

  // Stamp opacity
  const stampOpacity = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  // Spring exit at frame 75+
  const exitProgress = frame >= 75
    ? interpolate(frame, [75, 90], [0, 1], { extrapolateRight: 'clamp', easing: Easing.in(Easing.quad) })
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translate(${rumbleX}px, ${rumbleY}px) translateY(${-exitProgress * 150}px)`,
        opacity: 1 - exitProgress,
      }}
    >
      {/* Dossier Card Container */}
      <div
        style={{
          width: 1360,
          padding: '50px 72px',
          borderRadius: 24,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: `10px solid ${MOTION_PALETTES.peachHighlight}`,
          boxShadow: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          transform: `scale(${slamProgress})`,
        }}
      >
        {/* Act Classification Pill */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: 'rgba(255, 255, 255, 0.28)',
              border: '1px solid rgba(255, 255, 255, 0.55)',
              padding: '6px 16px',
              borderRadius: 6,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: MOTION_PALETTES.peachHighlight,
              }}
            />
            <span
              style={{
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: 15,
                letterSpacing: '0.15em',
                fontFamily: 'ui-monospace, monospace',
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              {actNumber}
            </span>
          </div>

          <span
            style={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontFamily: 'ui-monospace, monospace',
              fontSize: 13,
              letterSpacing: '0.05em',
              textShadow: '0 1px 4px rgba(0,0,0,0.7)',
            }}
          >
            {classification}
          </span>
        </div>

        {/* Kinetic Title Slam */}
        <h1
          style={{
            margin: 0,
            fontSize: 78,
            fontWeight: 900,
            fontFamily: 'Impact, -apple-system, sans-serif',
            color: '#FFFFFF',
            letterSpacing: '0.04em',
            lineHeight: 1.05,
            textTransform: 'uppercase',
            textShadow: '0 8px 30px rgba(0, 0, 0, 0.8)',
          }}
        >
          {title}
        </h1>

        {/* Narrative Subtitle */}
        <p
          style={{
            margin: 0,
            fontSize: 24,
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.95)',
            fontFamily: 'Georgia, serif',
            lineHeight: 1.45,
            maxWidth: 1080,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        >
          {subtitle}
        </p>

        {/* Bottom Timecode Footnote */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: 18,
            marginTop: 10,
          }}
        >
          <span style={{ color: MOTION_PALETTES.mutedText, fontFamily: 'ui-monospace, monospace', fontSize: 13 }}>
            {docketInfo}
          </span>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontFamily: 'ui-monospace, monospace', fontSize: 13 }}>
            TIMECODE: 00:14:22:08
          </span>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 65: NotificationBellRingerWithWave
// Bell icon vibrating with expanding concentric golden audio waves.
// ----------------------------------------------------------------------------
export const NotificationBellRingerWithWave: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  // Bell vibration physics
  const ringProgress = frame >= 12 ? frame - 12 : 0;
  const bellAngle = frame >= 12
    ? Math.sin(ringProgress * 2.3) * 24 * Math.exp(-ringProgress * 0.07)
    : 0;

  // Concentric Wave Arcs emitting at intervals
  const waves = [
    { startFrame: 15, maxRadius: 160 },
    { startFrame: 28, maxRadius: 210 },
    { startFrame: 42, maxRadius: 260 },
  ];

  // Toggle switch animation (frame 38)
  const isToggleActive = frame >= 38;
  const toggleSlide = isToggleActive
    ? spring({ frame: frame - 38, fps, config: SPRING_PRESETS.snappy })
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 36,
      }}
    >
      {/* Bell Center Container with Waves */}
      <div style={{ position: 'relative', width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Expanding Golden Waves */}
        {waves.map((w, idx) => {
          if (frame < w.startFrame) return null;
          const p = (frame - w.startFrame) / 30;
          const radius = interpolate(p, [0, 1], [50, w.maxRadius], { extrapolateRight: 'clamp' });
          const opacity = interpolate(p, [0, 0.2, 1], [0, 0.85, 0], { extrapolateRight: 'clamp' });
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: radius * 2,
                height: radius * 2,
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
                border: `2px solid ${MOTION_PALETTES.goldAccent}`,
                boxShadow: `0 0 20px ${MOTION_PALETTES.goldAccent}`,
                opacity,
                pointerEvents: 'none',
              }}
            />
          );
        })}

        {/* Bell Body */}
        <div
          style={{
            transform: `rotate(${bellAngle}deg)`,
            transformOrigin: 'top center',
            filter: 'drop-shadow(0 15px 35px rgba(245, 158, 11, 0.45))',
          }}
        >
          <svg width="100" height="100" viewBox="0 0 24 24" fill={MOTION_PALETTES.goldAccent}>
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
          </svg>
        </div>
      </div>

      {/* Notification Toggle Callout Card */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          padding: '18px 36px',
          borderRadius: 9999,
          backgroundColor: 'rgba(13, 21, 34, 0.92)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 20,
            fontFamily: 'system-ui, sans-serif',
            letterSpacing: '0.04em',
          }}
        >
          ALL NOTIFICATIONS
        </span>

        {/* Toggle Switch */}
        <div
          style={{
            width: 68,
            height: 36,
            borderRadius: 9999,
            backgroundColor: isToggleActive ? MOTION_PALETTES.goldAccent : 'rgba(255, 255, 255, 0.15)',
            border: isToggleActive ? '1px solid #F59E0B' : '1px solid rgba(255, 255, 255, 0.25)',
            position: 'relative',
            padding: 3,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
              transform: `translateX(${interpolate(toggleSlide, [0, 1], [0, 32])}px)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 66: LikeCounterHeartExplosion
// Thumb up/heart icon expanding with colorful particle pop and count increment.
// ----------------------------------------------------------------------------
export const LikeCounterHeartExplosion: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const triggerFrame = 22;
  const isTriggered = frame >= triggerFrame;

  // Heart squash, overshoot & settle
  const heartSpring = isTriggered
    ? spring({ frame: frame - triggerFrame, fps, config: SPRING_PRESETS.bouncy })
    : 0;
  const heartScale = isTriggered
    ? interpolate(heartSpring, [0, 1], [0.75, 1])
    : 1;

  // Like Count rolling ticker (24,891 -> 25,000)
  const currentLikes = Math.floor(
    interpolate(frame, [0, 40], [24891, 25000], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    })
  );

  // Radial Heart Particles
  const particles = Array.from({ length: 24 }).map((_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const speed = 14 + (i % 4) * 3;
    const p = isTriggered ? (frame - triggerFrame) / 24 : 0;
    const x = Math.cos(angle) * speed * p * 16;
    const y = Math.sin(angle) * speed * p * 16;
    const opacity = interpolate(p, [0, 0.2, 0.8, 1], [0, 1, 0.8, 0], { extrapolateRight: 'clamp' });
    const colors = ['#FF3B5C', '#FF6B4A', '#FFD166', '#06D6A0', '#118AB2'];
    return { x, y, opacity, color: colors[i % colors.length] };
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '20px 42px',
          borderRadius: 9999,
          backgroundColor: 'rgba(13, 21, 34, 0.94)',
          border: isTriggered ? '2px solid #FF3B5C' : '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow: isTriggered
            ? '0 20px 50px rgba(255, 59, 92, 0.4)'
            : '0 20px 50px rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(24px)',
          position: 'relative',
        }}
      >
        {/* Heart Icon Container with Particles */}
        <div style={{ position: 'relative' }}>
          {isTriggered &&
            particles.map((p, idx) => (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: p.color,
                  transform: `translate(${p.x}px, ${p.y}px)`,
                  opacity: p.opacity,
                  pointerEvents: 'none',
                }}
              />
            ))}

          <div style={{ transform: `scale(${heartScale})` }}>
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill={isTriggered ? '#FF3B5C' : 'rgba(255, 255, 255, 0.4)'}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        {/* Counter and Label */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              fontFamily: 'ui-monospace, monospace',
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            {currentLikes.toLocaleString('en-US')}
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: isTriggered ? '#FF3B5C' : MOTION_PALETTES.mutedText,
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: '0.08em',
            }}
          >
            {isTriggered ? 'LIKED BY VIEWER' : 'CLICK TO LIKE'}
          </span>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 67: CommentCalloutHighlight
// Realistic pinned YouTube comment card with avatar, heart from creator, and spotlight glow.
// ----------------------------------------------------------------------------
export const CommentCalloutHighlight: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  // Entrance spring
  const enterScale = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  // Highlighter draw across key sentence (frame 25 to 55)
  const highlightWidth = interpolate(frame, [25, 55], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Spotlight Glow */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(2, 132, 199, 0.18) 0%, rgba(0, 0, 0, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Pinned Comment Box */}
      <div
        style={{
          width: 960,
          padding: '36px 48px',
          borderRadius: 20,
          backgroundColor: 'rgba(13, 21, 34, 0.94)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(28px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          transform: `scale(${enterScale})`,
        }}
      >
        {/* Pinned Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={MOTION_PALETTES.tapeCyan}>
            <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" />
          </svg>
          <span
            style={{
              color: MOTION_PALETTES.tapeCyan,
              fontSize: 14,
              fontWeight: 800,
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: '0.05em',
            }}
          >
            Pinned by Dreams Untold
          </span>
        </div>

        {/* User Avatar + Comment Body */}
        <div style={{ display: 'flex', gap: 20 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              backgroundColor: '#1E293B',
              border: `2px solid ${MOTION_PALETTES.cyanNeon}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 20,
              flexShrink: 0,
            }}
          >
            AR
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 18 }}>
                @AlexRivers_Investigates
              </span>
              <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 14 }}>
                3 hours ago
              </span>
            </div>

            <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.9)', fontSize: 20, lineHeight: 1.5 }}>
              This 12-minute breakdown cited more primary source records than six months of corporate media coverage.{' '}
              <span
                style={{
                  position: 'relative',
                  display: 'inline',
                  color: '#FFFFFF',
                  fontWeight: 700,
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: `${highlightWidth}%`,
                    backgroundColor: 'rgba(255, 230, 0, 0.35)',
                    borderBottom: '2px solid #FFE600',
                    zIndex: -1,
                  }}
                />
                The paper trail at 08:42 is completely undeniable.
              </span>
            </p>
          </div>
        </div>

        {/* Creator Heart Stamp */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: 16,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: 'rgba(255, 59, 92, 0.15)',
              padding: '6px 14px',
              borderRadius: 9999,
              border: '1px solid rgba(255, 59, 92, 0.3)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF3B5C">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span style={{ color: '#FFFFFF', fontSize: 13, fontWeight: 700 }}>
              Loved by Dreams Untold
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 68: EndScreenDualVideoFrame
// YouTube 16:9 end screen layout with video thumbnail placeholders and subscribe circle.
// ----------------------------------------------------------------------------
export interface EndScreenDualVideoFrameProps extends MotionComponentProps {
  bannerText?: string;
  leftTag?: string;
  leftTitle?: string;
  leftMeta?: string;
  rightTag?: string;
  rightTitle?: string;
  rightMeta?: string;
  channelName?: string;
}

export const EndScreenDualVideoFrame: React.FC<EndScreenDualVideoFrameProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  bannerText = 'NEXT INVESTIGATION // UP NEXT',
  leftTag = 'BEST FOR VIEWER',
  leftTitle = 'The BlackRock Monopoly: How They Bought Everything',
  leftMeta = '24:18 · 1.8M views',
  rightTag = 'WATCH NEXT',
  rightTitle = 'The Trillion-Dollar AI Bubble: Part II',
  rightMeta = '19:45 · 940K views',
  channelName = 'DU',
}) => {
  const card1Spring = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const card2Spring = frame >= 10 ? spring({ frame: frame - 10, fps, config: SPRING_PRESETS.snappy }) : 0;
  const subSpring = frame >= 20 ? spring({ frame: frame - 20, fps, config: SPRING_PRESETS.bouncy }) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
      }}
    >
      {/* Top Banner Header */}
      <span
        style={{
          color: MOTION_PALETTES.mutedText,
          fontSize: 16,
          letterSpacing: '0.2em',
          fontWeight: 800,
          fontFamily: 'ui-monospace, monospace',
        }}
      >
        {bannerText}
      </span>

      {/* Main End Screen Cards Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
        {/* Left Video Placeholder */}
        <div
          style={{
            width: 480,
            height: 270,
            borderRadius: 16,
            backgroundColor: 'rgba(13, 21, 34, 0.94)',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            transform: `scale(${card1Spring})`,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 20,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              padding: '4px 10px',
              borderRadius: 4,
              backgroundColor: MOTION_PALETTES.hazardOrange,
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 12,
            }}
          >
            {leftTag}
          </div>
          <div>
            <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: 18, fontWeight: 800 }}>
              {leftTitle}
            </h3>
            <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 13, fontFamily: 'ui-monospace, monospace' }}>
              {leftMeta}
            </span>
          </div>
        </div>

        {/* Center Subscribe Circle */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            transform: `scale(${subSpring})`,
          }}
        >
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF6B4A, #D32F2F)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 35px rgba(255, 107, 74, 0.5)',
              border: '3px solid #FFFFFF',
            }}
          >
            <span style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 44 }}>{channelName}</span>
          </div>
          <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 16 }}>SUBSCRIBE</span>
        </div>

        {/* Right Video Placeholder */}
        <div
          style={{
            width: 480,
            height: 270,
            borderRadius: 16,
            backgroundColor: 'rgba(13, 21, 34, 0.94)',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            transform: `scale(${card2Spring})`,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 20,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              padding: '4px 10px',
              borderRadius: 4,
              backgroundColor: MOTION_PALETTES.cyanNeon,
              color: '#000000',
              fontWeight: 800,
              fontSize: 12,
            }}
          >
            {rightTag}
          </div>
          <div>
            <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: 18, fontWeight: 800 }}>
              {rightTitle}
            </h3>
            <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 13, fontFamily: 'ui-monospace, monospace' }}>
              {rightMeta}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 69: SponsorIntegrationLowerThird
// High-end brand sponsor banner sliding in from bottom-left with logo and promo code.
// ----------------------------------------------------------------------------
export const SponsorIntegrationLowerThird: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  // Slide in from bottom-left
  const slideProgress = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const shimmerPos = (frame * 5) % 300;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        transform: `translateX(${interpolate(slideProgress, [0, 1], [-500, 0])}px)`,
        opacity: slideProgress,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '20px 32px',
          borderRadius: 18,
          backgroundColor: 'rgba(10, 19, 31, 0.95)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          borderLeft: `6px solid ${MOTION_PALETTES.hazardOrange}`,
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(24px)',
        }}
      >
        {/* Brand Shield Logo */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 12,
            backgroundColor: 'rgba(255, 102, 0, 0.18)',
            border: `1.5px solid ${MOTION_PALETTES.hazardOrange}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill={MOTION_PALETTES.hazardOrange}>
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
          </svg>
        </div>

        {/* Sponsor Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 12, fontWeight: 900, letterSpacing: '0.1em' }}>
              SPONSORED BY
            </span>
            <span style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 800 }}>
              CYBERVAULT SECURE VPN
            </span>
          </div>
          <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: 14 }}>
            Get 80% Off + 3 Months Free · Link in Description
          </span>
        </div>

        {/* Coupon Code Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            borderRadius: 8,
            border: '1.5px dashed rgba(255, 255, 255, 0.4)',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <span style={{ color: '#FFFFFF', fontWeight: 800, fontFamily: 'ui-monospace, monospace', fontSize: 14 }}>
            CODE: DREAMS26
          </span>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 70: CommunityPollPieChart
// Live community poll card with vote options expanding into percentage bars upon click.
// ----------------------------------------------------------------------------
export const CommunityPollPieChart: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const clickFrame = 25;
  const isVoted = frame >= clickFrame;

  const bar1Width = isVoted
    ? interpolate(frame, [clickFrame, clickFrame + 25], [0, 64], {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;
  const bar2Width = isVoted
    ? interpolate(frame, [clickFrame, clickFrame + 25], [0, 26], {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;
  const bar3Width = isVoted
    ? interpolate(frame, [clickFrame, clickFrame + 25], [0, 10], {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 820,
          padding: '36px 48px',
          borderRadius: 22,
          backgroundColor: 'rgba(13, 21, 34, 0.94)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(28px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: '#D32F2F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 800,
              }}
            >
              DU
            </div>
            <div>
              <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 16 }}>Dreams Untold Community Poll</span>
              <div style={{ color: MOTION_PALETTES.mutedText, fontSize: 13 }}>18.4K votes · Public Survey</div>
            </div>
          </div>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 13, fontFamily: 'ui-monospace, monospace' }}>
            {isVoted ? 'VOTE RECORDED' : 'TAP TO VOTE'}
          </span>
        </div>

        {/* Question */}
        <h2 style={{ margin: 0, color: '#FFFFFF', fontSize: 24, fontWeight: 700 }}>
          Will AI data centers trigger an electric grid collapse before 2028?
        </h2>

        {/* Option 1 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFFFFF', fontWeight: 600 }}>
            <span>Yes, utility bills are already spiking</span>
            {isVoted && <span>{Math.round(bar1Width)}%</span>}
          </div>
          <div style={{ height: 12, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 6, overflow: 'hidden' }}>
            <div
              style={{
                width: `${bar1Width}%`,
                height: '100%',
                background: `linear-gradient(90deg, #10B981, #00F5A0)`,
              }}
            />
          </div>
        </div>

        {/* Option 2 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFFFFF', fontWeight: 600 }}>
            <span>No, nuclear & solar will bridge the gap</span>
            {isVoted && <span>{Math.round(bar2Width)}%</span>}
          </div>
          <div style={{ height: 12, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 6, overflow: 'hidden' }}>
            <div
              style={{
                width: `${bar2Width}%`,
                height: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.4)',
              }}
            />
          </div>
        </div>

        {/* Option 3 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFFFFF', fontWeight: 600 }}>
            <span>Undecided / View results</span>
            {isVoted && <span>{Math.round(bar3Width)}%</span>}
          </div>
          <div style={{ height: 12, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 6, overflow: 'hidden' }}>
            <div
              style={{
                width: `${bar3Width}%`,
                height: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 71: PatreonMembershipTiers
// Membership badge ladder with bronze, silver, gold tier perks popping in.
// ----------------------------------------------------------------------------
export const PatreonMembershipTiers: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const tier1Spring = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const tier2Spring = frame >= 12 ? spring({ frame: frame - 12, fps, config: SPRING_PRESETS.snappy }) : 0;
  const tier3Spring = frame >= 24 ? spring({ frame: frame - 24, fps, config: SPRING_PRESETS.bouncy }) : 0;

  const tiers = [
    {
      title: 'ARCHIVIST',
      price: '$5 / MO',
      scale: tier1Spring,
      color: '#CD7F32',
      perks: ['Early 48h Video Access', 'Member Discord Channel', 'Behind-The-Scenes Notes'],
    },
    {
      title: 'INVESTIGATOR',
      price: '$15 / MO',
      scale: tier2Spring,
      color: '#C0C0C0',
      perks: ['Uncut Primary Dossiers', 'Name in Video Credits', 'Monthly Q&A Livestreams'],
    },
    {
      title: 'EXECUTIVE',
      price: '$50 / MO',
      scale: tier3Spring,
      color: '#F59E0B',
      isGold: true,
      perks: ['Executive Producer Title', 'Direct 1-on-1 Topic Pitch', 'Physical Archival Kit'],
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ margin: 0, fontSize: 36, color: '#FFFFFF', fontWeight: 900 }}>
          SUPPORT INDEPENDENT INVESTIGATIVE JOURNALISM
        </h2>
        <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 16, fontFamily: 'ui-monospace, monospace' }}>
          PATREON MEMBERSHIP DOSSIER
        </span>
      </div>

      <div style={{ display: 'flex', gap: 32 }}>
        {tiers.map((t, idx) => (
          <div
            key={idx}
            style={{
              width: 340,
              padding: '36px 28px',
              borderRadius: 20,
              backgroundColor: 'rgba(13, 21, 34, 0.94)',
              border: `2px solid ${t.color}`,
              boxShadow: t.isGold ? '0 0 35px rgba(245, 158, 11, 0.4)' : '0 15px 40px rgba(0, 0, 0, 0.5)',
              transform: `scale(${t.scale})`,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              backdropFilter: 'blur(20px)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: t.color, fontWeight: 900, fontSize: 18, letterSpacing: '0.1em' }}>
                {t.title}
              </span>
              <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 16 }}>{t.price}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {t.perks.map((p, pIdx) => (
                <div key={pIdx} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={t.color}>
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: 14 }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 72: ShortsToLongformConversionArrow
// 9:16 mobile frame expanding outward into 16:9 cinematic widescreen documentary.
// ----------------------------------------------------------------------------
export const ShortsToLongformConversionArrow: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  // Expansion animation (frames 20 to 50)
  const morphProgress = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const frameWidth = interpolate(morphProgress, [0, 1], [340, 960]);
  const frameHeight = interpolate(morphProgress, [0, 1], [600, 540]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
      }}
    >
      <div
        style={{
          width: frameWidth,
          height: frameHeight,
          borderRadius: 24,
          backgroundColor: 'rgba(10, 19, 31, 0.95)',
          border: '2px solid rgba(255, 255, 255, 0.25)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 30,
          boxSizing: 'border-box',
        }}
      >
        <span
          style={{
            color: MOTION_PALETTES.cyanNeon,
            fontFamily: 'ui-monospace, monospace',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.15em',
          }}
        >
          {morphProgress > 0.5 ? '16:9 FULL DOCUMENTARY' : '9:16 SHORT PREVIEW'}
        </span>

        <h2
          style={{
            color: '#FFFFFF',
            fontSize: morphProgress > 0.5 ? 36 : 24,
            fontWeight: 900,
            textAlign: 'center',
            margin: '16px 0',
          }}
        >
          WANT THE FULL UNEDITED STORY?
        </h2>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: '#D32F2F',
            padding: '12px 28px',
            borderRadius: 9999,
            color: '#FFFFFF',
            fontWeight: 800,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M8 5v14l11-7z" />
          </svg>
          <span>WATCH 42-MIN INVESTIGATION</span>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 73: AudioSoundbiteWaveformPlayer
// Spotify/Podcast style minimalist audio bar with seek head and track title.
// ----------------------------------------------------------------------------
export const AudioSoundbiteWaveformPlayer: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const barsCount = 36;
  const seekProgress = (frame % 90) / 90;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 120,
        left: 100,
        right: 100,
        padding: '24px 36px',
        borderRadius: 20,
        backgroundColor: 'rgba(10, 19, 31, 0.94)',
        border: '1.5px solid rgba(255, 255, 255, 0.18)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(24px)',
        display: 'flex',
        alignItems: 'center',
        gap: 32,
      }}
    >
      {/* Play/Pause Button */}
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: '50%',
          backgroundColor: MOTION_PALETTES.cyanNeon,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000">
          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
        </svg>
      </div>

      {/* Speaker & Audio Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 280, flexShrink: 0 }}>
        <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 16 }}>
          SENATE ANTITRUST HEARING
        </span>
        <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 13, fontFamily: 'ui-monospace, monospace' }}>
          OFFICIAL AUDIO RECORDING #04
        </span>
      </div>

      {/* Waveform EQ Display */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          flex: 1,
          height: 48,
          position: 'relative',
        }}
      >
        {Array.from({ length: barsCount }).map((_, i) => {
          const isPlayed = i / barsCount <= seekProgress;
          const barHeight = 10 + Math.sin(frame * 0.2 + i * 0.4) * 16 + (i % 5) * 4;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${barHeight}px`,
                backgroundColor: isPlayed ? MOTION_PALETTES.cyanNeon : 'rgba(255, 255, 255, 0.2)',
                borderRadius: 4,
              }}
            />
          );
        })}
      </div>

      {/* Timecode */}
      <span
        style={{
          color: '#FFFFFF',
          fontFamily: 'ui-monospace, monospace',
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        01:24 / 03:45
      </span>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 74: QuoteOfAuthorityCard
// Prominent testimonial quote with quotation marks scaling up and byline credential tag.
// ----------------------------------------------------------------------------
export interface QuoteOfAuthorityCardProps extends MotionComponentProps {
  quote?: string;
  author?: string;
  credentials?: string;
}

export const QuoteOfAuthorityCard: React.FC<QuoteOfAuthorityCardProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  quote = 'If you look at the capital expenditures, none of this math adds up unless power costs are externalized onto the public grid.',
  author = 'JIM COVELLO',
  credentials = 'Head of Global Equity Research, Goldman Sachs · Leaked Memorandum',
}) => {
  const enterSpring = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const highlightWidth = interpolate(frame, [20, 45], [0, 100], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 175,
        left: 0,
        right: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 980,
          padding: '24px 36px',
          borderRadius: 18,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          borderLeft: `8px solid ${MOTION_PALETTES.peachHighlight}`,
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          boxShadow: 'none',
          transform: `scale(${enterSpring})`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill={MOTION_PALETTES.peachHighlight}>
            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
          </svg>
          <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 18, textShadow: '0 2px 8px rgba(0,0,0,0.85)' }}>{author}</span>
          <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: 13, fontFamily: 'ui-monospace, monospace' }}>
            {credentials}
          </span>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: 25,
            fontFamily: 'Georgia, serif',
            color: '#FFFFFF',
            lineHeight: 1.4,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
          }}
        >
          "{quote}"
        </p>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 75: MythVsFactSplitScreen
// Left-right split screen slamming "MYTH" in red vs "FACT" in emerald green.
// ----------------------------------------------------------------------------
export interface MythVsFactSplitScreenProps extends MotionComponentProps {
  mythTitle?: string;
  mythText?: string;
  mythSource?: string;
  factTitle?: string;
  factText?: string;
  factSource?: string;
}

export const MythVsFactSplitScreen: React.FC<MythVsFactSplitScreenProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  mythTitle = 'THE MYTH',
  mythText = 'AI data centers run entirely on dedicated off-grid renewable energy.',
  mythSource = 'CORPORATE PR STATEMENT · 2024',
  factTitle = 'THE FACT',
  factText = 'Local utility grids re-fired 14 decommissioned coal plants across 3 states to meet baseline demand.',
  factSource = 'FERC REGULATORY FILING #2025-09 · VERIFIED RECORD',
}) => {
  const leftSlam = spring({ frame, fps, config: SPRING_PRESETS.slam });
  const rightSlam = frame >= 18 ? spring({ frame: frame - 18, fps, config: SPRING_PRESETS.slam }) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 80px',
        gap: 40,
      }}
    >
      {/* Left Card: MYTH */}
      <div
        style={{
          flex: 1,
          height: 520,
          padding: 48,
          borderRadius: 24,
          backgroundColor: 'rgba(211, 47, 47, 0.12)',
          border: '2px solid #D32F2F',
          boxShadow: '0 20px 50px rgba(211, 47, 47, 0.3)',
          transform: `scale(${leftSlam})`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="#D32F2F">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
          <span style={{ color: '#D32F2F', fontSize: 32, fontWeight: 900 }}>{mythTitle}</span>
        </div>
        <p style={{ fontSize: 28, color: '#FFFFFF', lineHeight: 1.4, margin: 0 }}>
          {mythText}
        </p>
        <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 14, fontFamily: 'ui-monospace, monospace' }}>
          {mythSource}
        </span>
      </div>

      {/* Right Card: FACT */}
      <div
        style={{
          flex: 1,
          height: 520,
          padding: 48,
          borderRadius: 24,
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          border: '2px solid #10B981',
          boxShadow: '0 20px 50px rgba(16, 185, 129, 0.3)',
          transform: `scale(${rightSlam})`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="#10B981">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
          <span style={{ color: '#10B981', fontSize: 32, fontWeight: 900 }}>{factTitle}</span>
        </div>
        <p style={{ fontSize: 28, color: '#FFFFFF', lineHeight: 1.4, margin: 0 }}>
          {factText}
        </p>
        <span style={{ color: MOTION_PALETTES.emeraldGlow, fontSize: 14, fontFamily: 'ui-monospace, monospace' }}>
          {factSource}
        </span>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 76: ProsAndConsChecklist
// Dual-column checklist with red crosses and green ticks animating with stagger timing.
// ----------------------------------------------------------------------------
export const ProsAndConsChecklist: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const promises = [
    'Instant 40% labor productivity boost',
    'Autonomous enterprise code generation',
    'Accelerated scientific drug discovery',
  ];

  const realities = [
    'Massive grid strain & household tariff hikes',
    '95% of enterprise pilots stall before scale',
    'Trillion-dollar debt maturities looming in 2027',
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 100px',
        gap: 60,
      }}
    >
      {/* Left Column: The Promises */}
      <div
        style={{
          flex: 1,
          padding: 40,
          borderRadius: 20,
          backgroundColor: 'rgba(10, 19, 31, 0.94)',
          border: '1.5px solid rgba(255, 255, 255, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <h3 style={{ margin: 0, color: '#10B981', fontSize: 22, fontWeight: 900 }}>
          THE PROMISES
        </h3>
        {promises.map((p, i) => {
          const itemSpring = frame >= i * 12 ? spring({ frame: frame - i * 12, fps, config: SPRING_PRESETS.snappy }) : 0;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${itemSpring})` }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#10B981">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
              <span style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 600 }}>{p}</span>
            </div>
          );
        })}
      </div>

      {/* Right Column: The Realities */}
      <div
        style={{
          flex: 1,
          padding: 40,
          borderRadius: 20,
          backgroundColor: 'rgba(10, 19, 31, 0.94)',
          border: '1.5px solid rgba(255, 255, 255, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <h3 style={{ margin: 0, color: '#D32F2F', fontSize: 22, fontWeight: 900 }}>
          THE REALITY
        </h3>
        {realities.map((r, i) => {
          const itemSpring = frame >= 24 + i * 12 ? spring({ frame: frame - (24 + i * 12), fps, config: SPRING_PRESETS.snappy }) : 0;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${itemSpring})` }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#D32F2F">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
              <span style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 600 }}>{r}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 77: AudienceRetentionDropVisualizer
// Line chart showing YouTube viewer retention curve with "The 30-Second Cliff".
// ----------------------------------------------------------------------------
export const AudienceRetentionDropVisualizer: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const drawProgress = interpolate(frame, [0, 50], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 1040,
          padding: '40px 50px',
          borderRadius: 24,
          backgroundColor: 'rgba(10, 19, 31, 0.95)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 18 }}>
            AUDIENCE RETENTION · 28-DAY BENCHMARK
          </span>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 14, fontFamily: 'ui-monospace, monospace' }}>
            TOP 1% RETENTION PROFILE
          </span>
        </div>

        {/* Retention SVG Graph */}
        <div style={{ position: 'relative', width: '100%', height: 260 }}>
          <svg width="100%" height="260" viewBox="0 0 900 260">
            {/* Grid Lines */}
            <line x1="0" y1="50" x2="900" y2="50" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="4 4" />
            <line x1="0" y1="130" x2="900" y2="130" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="4 4" />
            <line x1="0" y1="210" x2="900" y2="210" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="4 4" />

            {/* Retention Curve */}
            <path
              d="M 50 50 Q 150 160 300 170 T 900 180"
              fill="none"
              stroke={MOTION_PALETTES.cyanNeon}
              strokeWidth="4"
              strokeDasharray="1200"
              strokeDashoffset={1200 * (1 - drawProgress)}
            />
          </svg>

          {/* Danger Callout at 0:30 Cliff */}
          {frame >= 25 && (
            <div
              style={{
                position: 'absolute',
                left: 170,
                top: 80,
                backgroundColor: 'rgba(211, 47, 47, 0.9)',
                padding: '6px 14px',
                borderRadius: 6,
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              THE 30-SECOND CLIFF (-42% DROP)
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 78: VideoSpeedMultiplierBadge
// 1x -> 2x speed badge with motion blur streaks accelerating elements.
// ----------------------------------------------------------------------------
export const VideoSpeedMultiplierBadge: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const isHyper = frame >= 30;
  const speedText = isHyper ? '2.0x' : '1.25x';

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        right: 80,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 24px',
          borderRadius: 9999,
          backgroundColor: isHyper ? 'rgba(255, 102, 0, 0.25)' : 'rgba(13, 21, 34, 0.9)',
          border: isHyper ? `2px solid ${MOTION_PALETTES.hazardOrange}` : '1.5px solid rgba(255, 255, 255, 0.2)',
          boxShadow: isHyper ? '0 0 25px rgba(255, 102, 0, 0.5)' : 'none',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill={isHyper ? MOTION_PALETTES.hazardOrange : '#FFFFFF'}>
          <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" />
        </svg>
        <span
          style={{
            color: '#FFFFFF',
            fontWeight: 900,
            fontSize: 20,
            fontFamily: 'ui-monospace, monospace',
          }}
        >
          {speedText} SPEED
        </span>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 79: SourceCitationFootnoteBadge
// Clean minimalist academic/editorial citation badge anchored to screen bottom.
// ----------------------------------------------------------------------------
export const SourceCitationFootnoteBadge: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterSpring = spring({ frame, fps, config: SPRING_PRESETS.snappy });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        transform: `translateY(${interpolate(enterSpring, [0, 1], [60, 0])}px)`,
        opacity: enterSpring,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          padding: '14px 28px',
          borderRadius: 12,
          backgroundColor: 'rgba(10, 19, 31, 0.94)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 15px 40px rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div
          style={{
            padding: '4px 10px',
            borderRadius: 4,
            backgroundColor: 'rgba(16, 185, 129, 0.18)',
            border: '1px solid #10B981',
            color: '#10B981',
            fontSize: 12,
            fontWeight: 900,
            fontFamily: 'ui-monospace, monospace',
          }}
        >
          PRIMARY RECORD
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 14 }}>
            SOURCE: U.S. SECURITIES & EXCHANGE COMMISSION (SEC)
          </span>
          <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 12, fontFamily: 'ui-monospace, monospace' }}>
            FORM 10-K ANNUAL REPORT · FISCAL YEAR 2025 · ITEM 1A, P. 48
          </span>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// COMPONENT 80: CreatorAvatarVerifiedBadge
// Pulsing creator profile avatar with animated spinning blue checkmark ring.
// ----------------------------------------------------------------------------
export const CreatorAvatarVerifiedBadge: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const spinRing = (frame * 2) % 360;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        right: 80,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
      }}
    >
      {/* Avatar Container with Spinning Ring */}
      <div style={{ position: 'relative', width: 68, height: 68 }}>
        {/* Spinning Dash Ring */}
        <div
          style={{
            position: 'absolute',
            inset: -4,
            borderRadius: '50%',
            border: `2px dashed ${MOTION_PALETTES.cyanNeon}`,
            transform: `rotate(${spinRing}deg)`,
          }}
        />

        {/* Avatar */}
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FF6B4A, #D32F2F)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontWeight: 900,
            fontSize: 24,
          }}
        >
          DU
        </div>

        {/* Verified Badge Checkmark */}
        <div
          style={{
            position: 'absolute',
            bottom: -2,
            right: -2,
            width: 22,
            height: 22,
            borderRadius: '50%',
            backgroundColor: MOTION_PALETTES.cyanNeon,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#000000">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 18 }}>DREAMS UNTOLD</span>
        <span style={{ color: MOTION_PALETTES.mutedText, fontSize: 13, fontFamily: 'ui-monospace, monospace' }}>
          OFFICIAL VERIFIED CHANNEL · 1.4M SUBSCRIBERS
        </span>
      </div>
    </div>
  );
};
