import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

// ============================================================================
// CONSTANTS & COLOR TOKENS
// ============================================================================
const BG_COLOR = '#07090E';
const CYAN = '#00F0FF';
const CORAL = '#FF5C38';
const EMERALD = '#00F5A0';
const WHITE = '#FFFFFF';
const MUTED = 'rgba(255, 255, 255, 0.45)';
const GRID_COLOR = 'rgba(0, 240, 255, 0.07)';

// 15 Beats (1 second each = 30 frames)
const BEAT_DURATION = 30;
const BEAT_NAMES = [
  '01 // SQUASH & STRETCH',
  '02 // INTERACTIVE ANTICIPATION',
  '03 // 1/3 STAGGER CHOREOGRAPHY',
  '04 // VELOCITY-DRIVEN BLUR',
  '05 // LIVE BEZIER EASING',
  '06 // SECONDARY FOLLOW-THROUGH',
  '07 // 3D SOLID DRAWING',
  '08 // CONTINUOUS AMBIENT LIFE',
  '09 // PROGRESSION RUSH',
  '10 // INFINITY FLOW & OVERLAP',
  '11 // KINETIC UI SYSTEM',
  '12 // 3-LAYER PARALLAX DEPTH',
  '13 // EXTREME ANTICIPATION',
  '14 // EXAGGERATION & IMPACT',
  '15 // HARMONIOUS RESOLUTION',
];

export const ProMotionLabShowreel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Active beat (0 to 14)
  const currentBeat = Math.min(14, Math.floor(frame / BEAT_DURATION));
  const beatProgress = (frame % BEAT_DURATION) / BEAT_DURATION;
  const beatFrame = frame % BEAT_DURATION;

  // Global Timecode formatted string
  const totalSeconds = Math.floor(frame / fps);
  const remainingFrames = frame % fps;
  const timecodeStr = `00:00:${String(totalSeconds).padStart(2, '0')}:${String(remainingFrames).padStart(2, '0')}`;

  // Ambient layer: continuous subtle canvas drift
  const ambientDrift = Math.sin((frame / fps) * 2) * 3;
  const ambientPulse = 1 + Math.sin((frame / fps) * 3) * 0.01;

  // Master progress for bottom scrubber
  const masterProgress = frame / 450;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG_COLOR,
        color: WHITE,
        fontFamily: '"Space Mono", "Geist Mono", monospace, sans-serif',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* ─────────────────────────────────────────────────────────────
          LAYER 3 (AMBIENT): BLUEPRINT DOT GRID & BACKGROUND ELEMENTS
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(${GRID_COLOR} 1.5px, transparent 1.5px),
            linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '36px 36px, 180px 180px, 180px 180px',
          opacity: 0.85,
        }}
      />

      {/* Crosshairs & Millimeter Marks */}
      <div style={{ position: 'absolute', top: 90, left: 90, width: 24, height: 24 }}>
        <div style={{ position: 'absolute', top: 11, left: 0, right: 0, height: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
        <div style={{ position: 'absolute', left: 11, top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
      </div>
      <div style={{ position: 'absolute', top: 90, right: 90, width: 24, height: 24 }}>
        <div style={{ position: 'absolute', top: 11, left: 0, right: 0, height: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
        <div style={{ position: 'absolute', left: 11, top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
      </div>
      <div style={{ position: 'absolute', bottom: 150, left: 90, width: 24, height: 24 }}>
        <div style={{ position: 'absolute', top: 11, left: 0, right: 0, height: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
        <div style={{ position: 'absolute', left: 11, top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
      </div>
      <div style={{ position: 'absolute', bottom: 150, right: 90, width: 24, height: 24 }}>
        <div style={{ position: 'absolute', top: 11, left: 0, right: 0, height: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
        <div style={{ position: 'absolute', left: 11, top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(0,240,255,0.3)' }} />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          HUD TOP BAR (Timecode, Status, Active Beat Pill)
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 90,
          right: 90,
          height: 48,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          paddingBottom: 16,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 6,
              background: 'rgba(0, 240, 255, 0.12)',
              border: `1px solid ${CYAN}`,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: CYAN,
                boxShadow: `0 0 10px ${CYAN}`,
                transform: `scale(${1 + Math.sin(frame * 0.2) * 0.3})`,
              }}
            />
            <span style={{ fontSize: 13, fontWeight: 700, color: CYAN, letterSpacing: '0.08em' }}>
              PRO MOTION LAB
            </span>
          </div>

          <span style={{ fontSize: 13, color: MUTED }}>
            100% CODE · ZERO VIDEO · LOTTIE PRINCIPLES
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              padding: '4px 12px',
              borderRadius: 4,
              backgroundColor: 'rgba(255,255,255,0.06)',
              fontSize: 12,
              color: EMERALD,
              letterSpacing: '0.05em',
            }}
          >
            BEAT {String(currentBeat + 1).padStart(2, '0')}/15
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: WHITE,
            }}
          >
            {timecodeStr}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          CENTRAL STAGE: 15 DYNAMIC BEATS (1 BEAT PER SECOND)
          ───────────────────────────────────────────────────────────── */}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${ambientDrift}px) scale(${ambientPulse})`,
        }}
      >
        {/* BEAT 1: SQUASH & STRETCH (Disney Principle #1) */}
        {currentBeat === 0 && <Beat01SquashStretch beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 2: INTERACTIVE CURSOR & ANTICIPATION (Disney Principle #2) */}
        {currentBeat === 1 && <Beat02InteractiveCursor beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 3: 3D GLASS CARD & 1/3 STAGGER (Choreography Rule) */}
        {currentBeat === 2 && <Beat03StaggerChecklist beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 4: KINETIC TYPOGRAPHY SLAM WITH VELOCITY BLUR */}
        {currentBeat === 3 && <Beat04VelocityTypo beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 5: LIVE BEZIER EASING VISUALIZER (Interactive Graph) */}
        {currentBeat === 4 && <Beat05BezierCurveEditor beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 6: RADIAL VELOCITY BURST & TACHOMETER DIAL */}
        {currentBeat === 5 && <Beat06RadialDial beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 7: 3D SOLID DRAWING ISOMETRIC CUBE (Disney Principle #11) */}
        {currentBeat === 6 && <Beat07IsometricCube beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 8: SINE WAVE HARMONICS (Continuous Ambient Life) */}
        {currentBeat === 7 && <Beat08SineWaveMatrix beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 9: HYPER SPEED TELEMETRY COUNTER & DONUT RING */}
        {currentBeat === 8 && <Beat09SpeedTelemetry beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 10: 3D LEMNISCATE INFINITY LOOP (Follow-Through #5) */}
        {currentBeat === 9 && <Beat10InfinityLoop beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 11: FROSTED GLASS COMMAND PALETTE (Kinetic UI) */}
        {currentBeat === 10 && <Beat11CommandPalette beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 12: 3-LAYER PARALLAX CAMERA PUSH */}
        {currentBeat === 11 && <Beat12ParallaxPush beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 13: LIGHTSPEED WARP & EXTREME ANTICIPATION */}
        {currentBeat === 12 && <Beat13LightspeedWarp beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 14: GRAND FINALE SLAM ("100% CODE · ZERO VIDEO") */}
        {currentBeat === 13 && <Beat14GrandFinaleTypo beatFrame={beatFrame} fps={fps} />}

        {/* BEAT 15: RESOLUTION & MASTER BRAND SIGNATURE */}
        {currentBeat === 14 && <Beat15StudioOutro beatFrame={beatFrame} fps={fps} />}
      </AbsoluteFill>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM HUD: ACTIVE PRINCIPLE BADGE & TIMELINE SCRUBBER
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          bottom: 45,
          left: 90,
          right: 90,
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: CORAL, letterSpacing: '0.05em' }}>
              ACTIVE PRINCIPLE:
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: WHITE }}>
              {BEAT_NAMES[currentBeat]}
            </span>
          </div>

          <div style={{ fontSize: 12, color: MUTED }}>
            SPRING: stiffness=380 · damping=22 · mass=0.6
          </div>
        </div>

        {/* Timeline Bar with 15 Diamond Keyframe Markers */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 10,
            backgroundColor: 'rgba(255,255,255,0.08)',
            borderRadius: 5,
            overflow: 'visible',
          }}
        >
          {/* Active Progress Fill */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${masterProgress * 100}%`,
              backgroundColor: CYAN,
              borderRadius: 5,
              boxShadow: `0 0 12px ${CYAN}`,
            }}
          />

          {/* 15 Diamond Markers */}
          {Array.from({ length: 15 }).map((_, i) => {
            const markerPos = (i / 14) * 100;
            const isPassed = i <= currentBeat;
            const isCurrent = i === currentBeat;

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: `${markerPos}%`,
                  top: '50%',
                  transform: 'translate(-50%, -50%) rotate(45deg)',
                  width: isCurrent ? 12 : 8,
                  height: isCurrent ? 12 : 8,
                  backgroundColor: isCurrent ? WHITE : isPassed ? CYAN : 'rgba(255,255,255,0.25)',
                  boxShadow: isCurrent ? `0 0 10px ${WHITE}` : 'none',
                  transition: 'transform 0.1s ease',
                  zIndex: 2,
                }}
              />
            );
          })}

          {/* Scrubber Playhead Handle */}
          <div
            style={{
              position: 'absolute',
              left: `${masterProgress * 100}%`,
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 18,
              height: 18,
              borderRadius: '50%',
              backgroundColor: WHITE,
              boxShadow: `0 0 15px ${CYAN}`,
              border: `2px solid ${CYAN}`,
              zIndex: 3,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// BEAT 01: SQUASH & STRETCH (Ball Bounce with Arc & Onion Skin)
// ============================================================================
const Beat01SquashStretch: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  // Cycle bounce every 15 frames
  const t = (beatFrame % 15) / 15;
  const heightProgress = Math.sin(t * Math.PI);
  const y = interpolate(heightProgress, [0, 1], [220, -180]);

  // Squash at impact, stretch airborne
  let scaleX = 1;
  let scaleY = 1;
  if (t < 0.16 || t > 0.84) {
    scaleX = 1.6;
    scaleY = 0.55;
  } else {
    scaleX = 0.78;
    scaleY = 1.35;
  }

  return (
    <div style={{ position: 'relative', width: 950, height: 500, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      {/* Floor Line with Tech Scale Ticks */}
      <div style={{ position: 'absolute', bottom: 60, left: 20, right: 20, height: 2, backgroundColor: 'rgba(255,255,255,0.4)' }}>
        {Array.from({ length: 19 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${(i / 18) * 100}%`,
              top: 2,
              width: 1,
              height: i % 3 === 0 ? 12 : 6,
              backgroundColor: i % 3 === 0 ? CYAN : 'rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>

      {/* Trajectory Arc Dotted Path */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <path
          d="M 160 440 Q 475 40 790 440"
          fill="none"
          stroke="rgba(0, 240, 255, 0.45)"
          strokeWidth="3"
          strokeDasharray="8 8"
        />
      </svg>

      {/* Onion skin ghost rings */}
      {[0.15, 0.32, 0.5, 0.68, 0.85].map((ghostT, idx) => {
        const gHeight = Math.sin(ghostT * Math.PI);
        const gY = interpolate(gHeight, [0, 1], [220, -180]);
        const gX = interpolate(ghostT, [0, 1], [-315, 315]);
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              width: 88,
              height: 88,
              borderRadius: '50%',
              border: `2px dashed rgba(0, 240, 255, ${0.12 + idx * 0.12})`,
              transform: `translate(${gX}px, ${gY}px)`,
            }}
          />
        );
      })}

      {/* Hero Bouncing Ball */}
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: '50%',
          backgroundColor: CYAN,
          boxShadow: `0 0 50px ${CYAN}, 0 0 100px rgba(0,240,255,0.6)`,
          transform: `translate(${interpolate(t, [0, 1], [-280, 280])}px, ${y}px) scale(${scaleX}, ${scaleY})`,
          transition: 'transform 0.03s linear',
        }}
      />

      {/* Callout badges */}
      <div style={{ position: 'absolute', top: 30, left: 80, color: CYAN, fontSize: 18, fontWeight: 700 }}>
        ↖ SLOW IN, SLOW OUT (APEX VELOCITY = 0)
      </div>
      <div style={{ position: 'absolute', bottom: 15, color: CORAL, fontSize: 20, fontWeight: 800, letterSpacing: '0.06em' }}>
        IMPACT SQUASH [1.60x, 0.55x] · VOLUME PRESERVED
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 02: SHAPE MORPH & INTERACTIVE CURSOR CLICK
// ============================================================================
const Beat02InteractiveCursor: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame, fps }) => {
  const cursorSpring = spring({ frame: beatFrame, fps, config: { stiffness: 360, damping: 20, mass: 0.5 } });
  const cursorX = interpolate(cursorSpring, [0, 1], [400, 45]);
  const cursorY = interpolate(cursorSpring, [0, 1], [300, 30]);

  const isClicked = beatFrame >= 13 && beatFrame <= 22;
  const buttonScale = isClicked ? 0.92 : spring({ frame: Math.max(0, beatFrame - 22), fps, config: { stiffness: 420, damping: 14 } });
  const rippleProgress = beatFrame >= 14 ? (beatFrame - 14) / 16 : 0;

  return (
    <div style={{ position: 'relative', width: 750, height: 400, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      {/* Morphing Button */}
      <div
        style={{
          position: 'relative',
          padding: '28px 72px',
          borderRadius: 50,
          background: isClicked
            ? 'linear-gradient(135deg, rgba(255,92,56,0.4) 0%, rgba(0,240,255,0.2) 100%)'
            : 'linear-gradient(135deg, rgba(0,240,255,0.25) 0%, rgba(255,92,56,0.15) 100%)',
          border: `2.5px solid ${isClicked ? CORAL : CYAN}`,
          boxShadow: isClicked ? `0 0 60px ${CORAL}` : `0 0 35px rgba(0,240,255,0.35)`,
          transform: `scale(${buttonScale})`,
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          overflow: 'hidden',
        }}
      >
        {rippleProgress > 0 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: rippleProgress * 500,
              height: rippleProgress * 500,
              borderRadius: '50%',
              border: `3px solid ${CORAL}`,
              opacity: 1 - rippleProgress,
            }}
          />
        )}

        <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: isClicked ? CORAL : EMERALD, boxShadow: `0 0 15px ${isClicked ? CORAL : EMERALD}` }} />
        <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: '0.08em', color: WHITE }}>
          {isClicked ? 'PHYSICS TRIGGERED' : 'INITIALIZE ENGINE'}
        </span>
      </div>

      {/* Interactive Cursor Pointer with Trail */}
      <svg
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(${cursorX}px, ${cursorY}px)`,
          width: 48,
          height: 48,
          zIndex: 10,
          filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.8))',
          pointerEvents: 'none',
        }}
        viewBox="0 0 24 24"
      >
        <path d="M3 3l7 18 3-7 7-3L3 3z" fill={WHITE} stroke="#07090E" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

// ============================================================================
// BEAT 03: 3D ISOMETRIC GLASS CARD & 1/3 STAGGER
// ============================================================================
const Beat03StaggerChecklist: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame, fps }) => {
  const cardSpring = spring({ frame: beatFrame, fps, config: { stiffness: 300, damping: 20 } });
  const cardRotX = interpolate(cardSpring, [0, 1], [35, 14]);
  const cardRotY = interpolate(cardSpring, [0, 1], [-45, -16]);

  const items = [
    { title: 'Disney 12 Principles Adapted', sub: 'Squash, Anticipation, Arcs & Follow-Through' },
    { title: 'Three Motion Layers Active', sub: 'Hero (Primary) + Reaction Lag (Secondary) + Ambient' },
    { title: '1/3 Choreography Stagger', sub: 'Entire cascade finishes within 350ms budget' },
  ];

  return (
    <div style={{ perspective: 1200, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div
        style={{
          width: 820,
          padding: '42px 48px',
          borderRadius: 28,
          background: 'rgba(255, 255, 255, 0.06)',
          backdropFilter: 'blur(35px)',
          border: '2px solid rgba(255, 255, 255, 0.22)',
          borderLeft: `8px solid ${CYAN}`,
          boxShadow: '0 30px 80px rgba(0,0,0,0.85), inset 0 0 30px rgba(255,255,255,0.04)',
          transform: `rotateX(${cardRotX}deg) rotateY(${cardRotY}deg) scale(${interpolate(cardSpring, [0, 1], [0.85, 1])})`,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 16, color: CYAN, fontWeight: 800, letterSpacing: '0.12em' }}>
            VERIFIED ENGINE CHECKLIST
          </div>
          <div style={{ fontSize: 13, color: MUTED }}>LOTTIEFILES SPEC // 100% PASS</div>
        </div>

        {items.map((item, idx) => {
          const itemSpring = spring({ frame: Math.max(0, beatFrame - idx * 4), fps, config: { stiffness: 380, damping: 22 } });
          const isChecked = beatFrame >= idx * 5 + 6;

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '16px 24px',
                borderRadius: 14,
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                transform: `translateX(${interpolate(itemSpring, [0, 1], [50, 0])}px)`,
                opacity: interpolate(itemSpring, [0, 1], [0, 1]),
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  backgroundColor: isChecked ? EMERALD : 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#07090E',
                  fontWeight: 900,
                  fontSize: 18,
                  boxShadow: isChecked ? `0 0 20px ${EMERALD}` : 'none',
                }}
              >
                {isChecked ? '✓' : ''}
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: WHITE }}>{item.title}</div>
                <div style={{ fontSize: 14, color: MUTED }}>{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 04: KINETIC TYPOGRAPHY SLAM WITH VELOCITY BLUR
// ============================================================================
const Beat04VelocityTypo: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame, fps }) => {
  const typoSpring = spring({ frame: beatFrame, fps, config: { stiffness: 480, damping: 16, mass: 0.5 } });
  const scale = interpolate(typoSpring, [0, 1], [2.8, 1.0]);
  const blur = interpolate(typoSpring, [0, 0.8, 1], [30, 4, 0]);
  const tracking = interpolate(typoSpring, [0, 1], [40, 4]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          fontSize: 160,
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: `${tracking}px`,
          color: WHITE,
          textTransform: 'uppercase',
          filter: `blur(${blur}px)`,
          transform: `scale(${scale})`,
          textShadow: `0 0 60px rgba(0,240,255,0.7), 6px 6px 0px ${CORAL}`,
        }}
      >
        MOMENTUM
      </div>
      <div
        style={{
          marginTop: 24,
          fontSize: 24,
          fontWeight: 800,
          color: CYAN,
          letterSpacing: '0.22em',
          opacity: interpolate(typoSpring, [0.5, 1], [0, 1]),
        }}
      >
        VELOCITY-DERIVED BLUR · DIRECTIONAL IMPACT SLAM
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 05: LIVE BEZIER EASING VISUALIZER (Interactive Graph)
// ============================================================================
const Beat05BezierCurveEditor: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  const handleProgress = Math.min(1, Math.max(0, (beatFrame - 5) / 18));
  const controlY = interpolate(handleProgress, [0, 1], [240, 40]);

  const objectT = (beatFrame % 30) / 30;
  const easedX = Math.pow(objectT, 0.4) * 620;

  return (
    <div style={{ position: 'relative', width: 920, height: 480, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div
        style={{
          width: '100%',
          height: 320,
          borderRadius: 20,
          backgroundColor: 'rgba(255,255,255,0.04)',
          border: '1.5px solid rgba(255,255,255,0.18)',
          position: 'relative',
          padding: 24,
        }}
      >
        <span style={{ position: 'absolute', top: 16, left: 24, fontSize: 14, color: CYAN, fontWeight: 700 }}>
          OUTPUT POSITION (Y)
        </span>
        <span style={{ position: 'absolute', bottom: 16, right: 24, fontSize: 14, color: CYAN, fontWeight: 700 }}>
          TIME PROGRESSION (X)
        </span>

        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          {/* Tangent Handle */}
          <line x1="80" y1="260" x2="300" y2={controlY} stroke={CORAL} strokeWidth="3" />
          <circle cx="300" cy={controlY} r="9" fill={CORAL} stroke={WHITE} strokeWidth="2" />

          {/* Easing Curve */}
          <path d={`M 80 260 C 300 ${controlY}, 540 50, 840 50`} fill="none" stroke={CYAN} strokeWidth="5" />
        </svg>

        <div style={{ position: 'absolute', top: 120, left: 380, display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: 26, color: 'rgba(255,255,255,0.35)', textDecoration: 'line-through', textDecorationColor: CORAL, textDecorationThickness: 4 }}>
            linear = robotic
          </span>
        </div>

        {/* Live Cursor Handle */}
        <div style={{ position: 'absolute', left: 295, top: controlY - 8, fontSize: 26 }}>
          👆
        </div>
      </div>

      <div style={{ marginTop: 28, position: 'relative', height: 48, borderBottom: '2.5px solid rgba(255,255,255,0.25)' }}>
        <div
          style={{
            position: 'absolute',
            left: easedX,
            bottom: 8,
            width: 44,
            height: 44,
            borderRadius: 10,
            backgroundColor: EMERALD,
            boxShadow: `0 0 28px ${EMERALD}`,
          }}
        />
        <span style={{ position: 'absolute', right: 0, bottom: -28, fontSize: 14, fontWeight: 700, color: EMERALD }}>
          CUBIC-BEZIER(0.16, 1.0, 0.3, 1.0) LOCKED
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 06: RADIAL VELOCITY BURST & GAUGE DIAL
// ============================================================================
const Beat06RadialDial: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame, fps }) => {
  const dialSpring = spring({ frame: beatFrame, fps, config: { stiffness: 340, damping: 18 } });
  const needleAngle = interpolate(dialSpring, [0, 1], [-120, 105]);

  return (
    <div style={{ position: 'relative', width: 340, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Outer Glow Ring */}
      <div
        style={{
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: '50%',
          border: `2px dashed rgba(0, 240, 255, 0.4)`,
          transform: `rotate(${beatFrame * 4}deg)`,
        }}
      />

      {/* Radial Ticks */}
      {Array.from({ length: 24 }).map((_, i) => {
        const deg = (i / 24) * 360;
        const isActive = i < 18;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 3,
              height: 16,
              backgroundColor: isActive ? CYAN : 'rgba(255,255,255,0.15)',
              transform: `rotate(${deg}deg) translateY(-125px)`,
              boxShadow: isActive ? `0 0 8px ${CYAN}` : 'none',
            }}
          />
        );
      })}

      {/* Needle with spring follow-through */}
      <div
        style={{
          position: 'absolute',
          width: 4,
          height: 110,
          backgroundColor: CORAL,
          boxShadow: `0 0 15px ${CORAL}`,
          transformOrigin: 'bottom center',
          transform: `translateY(-55px) rotate(${needleAngle}deg)`,
          borderRadius: 2,
        }}
      />

      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          backgroundColor: WHITE,
          boxShadow: `0 0 20px ${WHITE}`,
          zIndex: 5,
        }}
      />

      <div style={{ position: 'absolute', bottom: 35, fontSize: 18, fontWeight: 700, color: WHITE }}>
        99.8% VELOCITY
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 07: 3D SOLID DRAWING ISOMETRIC CUBE
// ============================================================================
const Beat07IsometricCube: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  const rotX = 60 + Math.sin(beatFrame * 0.1) * 15;
  const rotZ = beatFrame * 5;

  return (
    <div style={{ perspective: 800, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div
        style={{
          width: 140,
          height: 140,
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotX}deg) rotateZ(${rotZ}deg)`,
          position: 'relative',
        }}
      >
        {/* Cube Faces */}
        {['translateZ(70px)', 'translateZ(-70px)', 'rotateY(90deg) translateZ(70px)', 'rotateY(-90deg) translateZ(70px)', 'rotateX(90deg) translateZ(70px)', 'rotateX(-90deg) translateZ(70px)'].map((t, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              width: 140,
              height: 140,
              border: `2px solid ${idx % 2 === 0 ? CYAN : CORAL}`,
              background: 'rgba(0, 240, 255, 0.08)',
              transform: t,
              boxShadow: 'inset 0 0 30px rgba(0,240,255,0.15)',
            }}
          />
        ))}
      </div>
      <div style={{ marginTop: 60, fontSize: 16, fontWeight: 700, letterSpacing: '0.12em', color: CYAN }}>
        DISNEY PRINCIPLE 11: SOLID DRAWING
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 08: SINE WAVE HARMONICS MATRIX
// ============================================================================
const Beat08SineWaveMatrix: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  const points = 60;
  const pathD = Array.from({ length: points })
    .map((_, i) => {
      const x = (i / (points - 1)) * 600;
      const y = 150 + Math.sin((i / 5) + beatFrame * 0.3) * 60 + Math.cos((i / 3) + beatFrame * 0.2) * 20;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <div style={{ width: 600, height: 300, position: 'relative' }}>
      <svg style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <path d={pathD} fill="none" stroke={CYAN} strokeWidth="5" strokeLinecap="round" />
        <path d={pathD} fill="none" stroke={CORAL} strokeWidth="2" strokeDasharray="8 8" transform="translate(0, 20)" />
      </svg>
      <div style={{ position: 'absolute', bottom: 10, left: 0, right: 0, textAlign: 'center', fontSize: 14, color: WHITE }}>
        MATHEMATICAL HARMONICS // CONTINUOUS VELOCITY FLOW
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 09: HYPER SPEED TELEMETRY COUNTER
// ============================================================================
const Beat09SpeedTelemetry: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  const count = Math.min(100, Math.floor((beatFrame / 28) * 100));

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
      {/* Circular Progress Donut */}
      <div style={{ position: 'relative', width: 200, height: 200 }}>
        <svg style={{ width: 200, height: 200, transform: 'rotate(-90deg)' }}>
          <circle cx="100" cy="100" r="80" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke={EMERALD}
            strokeWidth="12"
            fill="none"
            strokeDasharray={2 * Math.PI * 80}
            strokeDashoffset={2 * Math.PI * 80 * (1 - count / 100)}
            strokeLinecap="round"
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 48,
            fontWeight: 900,
            color: WHITE,
          }}
        >
          {count}%
        </div>
      </div>

      {/* Metrics Stack */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: CYAN }}>60.0 FPS LOCKED</div>
        <div style={{ fontSize: 18, color: MUTED }}>0 DROPPED FRAMES</div>
        <div style={{ fontSize: 18, color: CORAL }}>ZERO LATENCY ENGINE</div>
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 10: 3D LEMNISCATE INFINITY LOOP (Himanshu Showreel Homage)
// ============================================================================
const Beat10InfinityLoop: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  const dotsCount = 36;

  return (
    <div style={{ position: 'relative', width: 600, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* 36 Orbiting particles on Lemniscate Curve */}
      {Array.from({ length: dotsCount }).map((_, i) => {
        const t = (i / dotsCount) * 2 * Math.PI + (beatFrame * 0.18);
        const scale = 220;
        // Lemniscate of Bernoulli equations
        const denom = 1 + Math.sin(t) * Math.sin(t);
        const x = (scale * Math.cos(t)) / denom;
        const y = (scale * Math.sin(t) * Math.cos(t)) / denom;

        const isHead = i === 0;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: isHead ? 16 : 8,
              height: isHead ? 16 : 8,
              borderRadius: '50%',
              backgroundColor: isHead ? WHITE : i % 2 === 0 ? CYAN : CORAL,
              boxShadow: isHead ? `0 0 20px ${WHITE}` : `0 0 10px ${CYAN}`,
              transform: `translate(${x}px, ${y}px)`,
              opacity: 0.3 + (i / dotsCount) * 0.7,
            }}
          />
        );
      })}

      <div style={{ position: 'absolute', bottom: 10, fontSize: 15, fontWeight: 700, color: WHITE }}>
        LEMNISCATE INFINITY FLOW // FOLLOW-THROUGH
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 11: FROSTED GLASS COMMAND PALETTE
// ============================================================================
const Beat11CommandPalette: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  const text = '> execute motion_director.run()';
  const charCount = Math.min(text.length, Math.floor(beatFrame * 1.5));

  return (
    <div
      style={{
        width: 640,
        padding: '24px 32px',
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(30px)',
        border: '1.5px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 700, color: WHITE }}>
        {text.slice(0, charCount)}
        <span style={{ opacity: beatFrame % 6 < 3 ? 1 : 0, color: CYAN }}>|</span>
      </div>

      <div
        style={{
          padding: '6px 14px',
          borderRadius: 8,
          backgroundColor: 'rgba(0, 245, 160, 0.15)',
          border: `1px solid ${EMERALD}`,
          color: EMERALD,
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        COMPILED
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 12: 3-LAYER PARALLAX CAMERA PUSH
// ============================================================================
const Beat12ParallaxPush: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame, fps }) => {
  const pushSpring = spring({ frame: beatFrame, fps, config: { stiffness: 220, damping: 20 } });
  const zoom = interpolate(pushSpring, [0, 1], [0.85, 1.35]);

  return (
    <div style={{ perspective: 1000, transform: `scale(${zoom})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* 3 Staggered Depth Plates */}
      <div
        style={{
          width: 500,
          height: 180,
          borderRadius: 20,
          border: '1.5px solid rgba(0,240,255,0.4)',
          backgroundColor: 'rgba(0,240,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 32,
          fontWeight: 900,
          color: WHITE,
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        }}
      >
        LAYER 01: HERO
      </div>
      <div style={{ marginTop: 20, fontSize: 15, color: CYAN, letterSpacing: '0.1em' }}>
        DEPTH OF FIELD // VIRTUAL CAMERA PUSH-IN
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 13: LIGHTSPEED WARP & EXTREME ANTICIPATION
// ============================================================================
const Beat13LightspeedWarp: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame }) => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Radial Warp Streaks */}
      {Array.from({ length: 32 }).map((_, i) => {
        const deg = (i / 32) * 360;
        const length = interpolate(beatFrame, [0, 30], [20, 320]);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 2,
              height: length,
              backgroundColor: i % 2 === 0 ? CYAN : CORAL,
              transformOrigin: 'bottom center',
              transform: `rotate(${deg}deg) translateY(-${length / 2}px)`,
              opacity: 0.8,
            }}
          />
        );
      })}
      <div style={{ fontSize: 24, fontWeight: 900, color: WHITE, letterSpacing: '0.2em' }}>
        ANTICIPATION CHARGE...
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 14: GRAND FINALE SLAM ("100% CODE · ZERO VIDEO")
// ============================================================================
const Beat14GrandFinaleTypo: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame, fps }) => {
  const slamSpring = spring({ frame: beatFrame, fps, config: { stiffness: 480, damping: 16, mass: 0.5 } });
  const scale = interpolate(slamSpring, [0, 1], [3.2, 1.0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${scale})` }}>
      <div
        style={{
          fontSize: 100,
          fontWeight: 900,
          color: WHITE,
          lineHeight: 0.9,
          letterSpacing: '-2px',
          textShadow: `0 0 50px ${CYAN}`,
        }}
      >
        100% CODE
      </div>
      <div
        style={{
          fontSize: 100,
          fontWeight: 900,
          color: CORAL,
          lineHeight: 0.9,
          letterSpacing: '-2px',
          textShadow: `0 0 50px ${CORAL}`,
        }}
      >
        ZERO FOOTAGE
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 15: RESOLUTION & MASTER BRAND SIGNATURE
// ============================================================================
const Beat15StudioOutro: React.FC<{ beatFrame: number; fps: number }> = ({ beatFrame, fps }) => {
  const settleSpring = spring({ frame: beatFrame, fps, config: { stiffness: 260, damping: 24 } });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `scale(${interpolate(settleSpring, [0, 1], [0.85, 1])})`,
      }}
    >
      <div
        style={{
          padding: '12px 28px',
          borderRadius: 8,
          border: `1.5px solid ${CYAN}`,
          backgroundColor: 'rgba(0, 240, 255, 0.1)',
          fontSize: 14,
          fontWeight: 800,
          color: CYAN,
          letterSpacing: '0.2em',
          marginBottom: 16,
        }}
      >
        DREAMS UNTOLD // PRODUCTION ENGINE
      </div>

      <div style={{ fontSize: 56, fontWeight: 900, color: WHITE, letterSpacing: '-1px' }}>
        MASTER MOTION GRAPHICS
      </div>

      <div style={{ fontSize: 16, color: EMERALD, marginTop: 12, letterSpacing: '0.08em' }}>
        ✓ 15 BEATS VERIFIED · 100% PROGRAMMATIC PRECISION
      </div>
    </div>
  );
};
