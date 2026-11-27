import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ShortsHeader } from '../../shared/shorts/ShortsUI';
import { SUBTITLES_4M42S } from './subtitles_4m42s';

/**
 * Gemini 4 Argon — Option 2: The YouTuber Dynamic Multi-Ratio Short
 * Topic: Humanoid Robot Learning Backyard Physics Without Hardcoded Kinematics
 * 
 * Dynamic YouTuber Framing:
 * - 0:00 - 0:10 (Frames 0 - 300): FULL 9:16 VERTICAL PUNCH — Unmuted Rohan Thakker speaking directly to camera.
 * - 0:10 - 0:15 (Frames 300 - 450): FULL 9:16 VERTICAL PUNCH — Robot points mechanical finger directly at camera!
 * - 0:15 - 0:38 (Frames 450 - 1140): ZOOM OUT TO 4:5 RATIO (1080x1350) — Wide lab view & the physical AI dilemma.
 * - 0:38 - 0:58 (Frames 1140 - 1740): 4:5 HERO RATIO — 3D Parabolic trajectory & the impossible autonomous beanbag toss!
 * 
 * Audio: 100% authentic running master video audio (VO, unmuted soundbites, music bed). Zero new VO!
 * 
 * Target Duration: 1,740 frames (58.00 seconds @ 30fps)
 */
export const GEMINI_SHORT_YOUTUBER_ROBOT_DURATION = 1740;

interface SlimMetric {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}

interface SlimTelemetryProps {
  tag: string;
  headline: string;
  metrics: SlimMetric[];
  accentColor?: string;
  fromFrame: number;
  durationFrames: number;
}

const SlimTelemetryHUD: React.FC<SlimTelemetryProps> = ({
  tag,
  headline,
  metrics,
  accentColor = '#FACC15',
  fromFrame,
  durationFrames,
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
  const translateY = interpolate(enterSpring, [0, 1], [25, 0]) + exitProgress * 15;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: '92%',
        maxWidth: 960,
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        backdropFilter: 'blur(20px)',
        border: '1.5px solid rgba(255, 255, 255, 0.16)',
        borderLeft: `5px solid ${accentColor}`,
        borderRadius: 14,
        padding: '14px 20px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
        zIndex: 60,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            color: accentColor,
            fontFamily: 'system-ui, Inter, sans-serif',
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {tag}
        </span>
        <span
          style={{
            color: '#FFFFFF',
            fontFamily: 'system-ui, Inter, sans-serif',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '-0.01em',
          }}
        >
          {headline}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${metrics.length}, 1fr)`,
          gap: 12,
          paddingTop: 8,
          borderTop: '1px solid rgba(255, 255, 255, 0.10)',
        }}
      >
        {metrics.map((m, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.55)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              {m.label}
            </span>
            <span
              style={{
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 22,
                fontWeight: 900,
                color: m.highlight ? accentColor : '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              {m.value}
            </span>
            {m.sub && (
              <span
                style={{
                  fontFamily: 'system-ui, Inter, sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.40)',
                }}
              >
                {m.sub}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const GeminiShort02_YouTuber_Robot: React.FC = () => {
  const frame = useCurrentFrame();

  // Find active subtitle phrase
  const activeSub = SUBTITLES_4M42S.find(
    (s) => frame >= s.start && frame < s.end
  );

  // Dynamic Aspect Ratio Switch: Full 9:16 (frames 0 - 450) vs 4:5 Centered (frames 450 - 1740)
  const isFull9x16 = frame < 450;

  // Smooth zoom transition from 9:16 to 4:5 between frames 430 and 465
  const transitionProgress = interpolate(frame, [430, 465], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const videoTop = interpolate(transitionProgress, [0, 1], [0, 240]);
  const videoHeight = interpolate(transitionProgress, [0, 1], [1920, 1350]);
  const videoBorderRadius = interpolate(transitionProgress, [0, 1], [0, 16]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#050811', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* 100% Authentic Running VO & Master Audio Bed */}
      <Audio
        src={staticFile('gemini_argon/assets/footage/shorts_cuts/gemini_master_4m42s_raw.mp4')}
        volume={1.0}
      />

      {/* Procedural sleek documentary background */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, #0d1527 0%, #050811 100%)',
        }}
      />

      {/* Subtle vignette scrim */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,17,0.85) 0%, rgba(5,8,17,0.2) 15%, transparent 30%, transparent 68%, rgba(5,8,17,0.5) 82%, rgba(5,8,17,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* =========================================================================
          TOP HEADER HOOK (Sticky at top: 120px)
          ========================================================================= */}
      <ShortsHeader
        category="GOOGLE DEEPMIND // EMBODIED ROBOTICS"
        title="AI Learned Physics From Video"
        accentColor="#FACC15"
        top={120}
      />

      {/* =========================================================================
          DYNAMIC HERO VIDEO WINDOW (9:16 Full Bleed -> 4:5 Centered Card)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: videoTop,
          left: 0,
          width: 1080,
          height: videoHeight,
          overflow: 'hidden',
          backgroundColor: '#000000',
          borderRadius: videoBorderRadius,
          boxShadow: isFull9x16 ? 'none' : '0 30px 90px rgba(0, 0, 0, 0.95), 0 0 50px rgba(250, 204, 21, 0.20)',
          borderTop: isFull9x16 ? 'none' : '1.5px solid rgba(255, 255, 255, 0.16)',
          borderBottom: isFull9x16 ? 'none' : '1.5px solid rgba(255, 255, 255, 0.16)',
          zIndex: 40,
        }}
      >
        {/* Clip 1 (Frames 0 - 120 / 0:00 - 0:04): Humanoid robot ready in lab */}
        <Sequence from={0} durationInFrames={120}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/robot_lab_intro.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.35)',
              transformOrigin: '65% 40%',
            }}
            muted
          />
        </Sequence>

        {/* Clip 2 (Frames 120 - 240 / 0:04 - 0:08): Rohan Thakker speaking directly to camera */}
        <Sequence from={120} durationInFrames={120}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/robot_rohan_hook.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.70)',
              transformOrigin: '50% 32%',
            }}
            muted
          />
        </Sequence>

        {/* Clip 3 (Frames 240 - 450 / 0:08 - 0:15): Robot ready stance in lab */}
        <Sequence from={240} durationInFrames={210}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/robot_lab_intro.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.40)',
              transformOrigin: '65% 42%',
            }}
            muted
          />
        </Sequence>

        {/* Clip 4 (Frames 450 - 1100 / 0:15 - 0:36.6): MuJoCo simulation & digital twin in 4:5 card */}
        <Sequence from={450} durationInFrames={650}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/robot_mujoco_sim.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.10)',
              transformOrigin: 'center 45%',
            }}
            muted
          />
        </Sequence>

        {/* Clip 5 (Frames 1100 - 1740 / 0:36.6 - 0:58): Robot Stance widening, trajectory & hit! */}
        <Sequence from={1100} durationInFrames={640}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/robot_throw_hit.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.18)',
              transformOrigin: 'center 45%',
            }}
            muted
          />
        </Sequence>

        {/* Bottom gradient scrim: provides subtle contrast backing for HUD */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: isFull9x16 ? 360 : 280,
            background:
              'linear-gradient(to top, rgba(5,8,17,0.96) 0%, rgba(5,8,17,0.80) 45%, transparent 100%)',
            zIndex: 45,
            pointerEvents: 'none',
          }}
        />

        {/* =========================================================================
            DYNAMIC KINETIC CAPTIONS
            ========================================================================= */}
        {activeSub && (
          <div
            style={{
              position: 'absolute',
              bottom: isFull9x16 ? 240 : 155,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '90%',
              maxWidth: 880,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '6px 10px',
              zIndex: 55,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(5, 8, 16, 0.88)',
                backdropFilter: 'blur(16px)',
                padding: '10px 22px',
                borderRadius: 12,
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.8)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '6px 10px',
              }}
            >
              {activeSub.text.split(' ').map((w, idx) => {
                const isHighlighted =
                  activeSub.highlight &&
                  w.toLowerCase().includes(activeSub.highlight.toLowerCase());
                return (
                  <span
                    key={idx}
                    style={{
                      fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                      fontSize: 30,
                      fontWeight: 900,
                      color: isHighlighted ? '#FACC15' : '#FFFFFF',
                      textTransform: 'uppercase',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.2,
                      textShadow: isHighlighted
                        ? '0 0 16px rgba(250, 204, 21, 0.65)'
                        : '0 2px 8px rgba(0,0,0,0.9)',
                    }}
                  >
                    {w}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            SLIMLINE TELEMETRY HUD
            ========================================================================= */}
        {/* Act 1 (0 - 450): Autonomous Challenge Intro */}
        <SlimTelemetryHUD
          fromFrame={0}
          durationFrames={450}
          tag="AUTONOMOUS ROBOTICS"
          headline="DeepMind Lab Challenge"
          accentColor="#FACC15"
          metrics={[
            { label: 'CHALLENGE', value: 'CORNHOLE', sub: 'Backyard Physics' },
            { label: 'AGENT', value: 'GEMINI 4', sub: 'Endurance Model', highlight: true },
          ]}
        />

        {/* Act 2 (450 - 1140): Breaking The Text Box */}
        <SlimTelemetryHUD
          fromFrame={450}
          durationFrames={690}
          tag="PHYSICAL AI GAP"
          headline="Breaking The Text Box"
          accentColor="#EF4444"
          metrics={[
            { label: 'COMMON SENSE', value: 'DIGITAL BOX', sub: 'Trapped in Text' },
            { label: 'GRAVITY SENSE', value: '0% SENSORY', sub: 'Never Felt Gravity', highlight: true },
          ]}
        />

        {/* Act 3 (1140 - 1740): Zero Kinematics */}
        <SlimTelemetryHUD
          fromFrame={1140}
          durationFrames={600}
          tag="ZERO MANUAL KINEMATICS"
          headline="Learned From Human Video"
          accentColor="#22C55E"
          metrics={[
            { label: 'MOTOR CODE', value: '0 LINES', sub: 'No Trajectories Coded' },
            { label: 'RELEASE ANGLES', value: 'AUTONOMOUS', sub: 'Zero Hardcoding', highlight: true },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};
