import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  ShortsHeader,
  ShortsSubscribePop,
  ShortsEndCallToAction,
} from '../../shared/shorts/ShortsUI';
import { SUBTITLES_4M42S } from './subtitles_4m42s';

/**
 * Gemini 4 Argon — 4:5 Centered Ratio Master Cut (From 4:42 in Master Video)
 * Topic: Humanoid Robot Learning Backyard Physics Without Hardcoded Kinematics
 * 
 * 4:5 Ratio Layout (1080x1350):
 * - Fills 70.3% of vertical screen (the exact size requested by user)
 * - Video container centered vertically at top: 240px (y = 240 to 1590px)
 * - Bottom 330px reserved for YouTube native mobile title and controls
 * - Bottom gradient scrim conceals legacy master 16:9 lower-thirds from cutting
 * - Slimline telemetry HUD docked at bottom of 4:5 window (82% of video unblocked)
 * - Dynamic kinetic subtitles floating above telemetry HUD
 * - 100% authentic running master video audio & soundbites (Zero new VO)
 * 
 * Target Duration: 1,740 frames (58.00 seconds @ 30fps)
 */
export const GEMINI_SHORT_4M42S_DURATION = 1740;

interface VideoLayout {
  width: number;
  height: number;
  left: number;
  top: number;
}

/**
 * Pixel-accurate framing controller:
 * Overcomes 16:9 to 4:5 cropping by setting exact pixel bounds for each act.
 * 1. 0:00 - 08.17 (Frames 0 - 252): Zoom on Apollo robot in lab (centered on robot's body)
 * 2. 08.17 - 16.97 (Frames 253 - 508): Zoom out full screen as prompt is typed (zero edges cut)
 * 3. 16.97 - 31.17 (Frames 509 - 934): Focus tightly on the robot (lab & MuJoCo twin)
 * 4. 31.17 - 42.25 (Frames 935 - 1273): Zoom out full screen for throw trajectory & board
 * 5. 42.25 - 58.00 (Frames 1274 - 1740): Focus on robot thumbs up celebration & waving
 */
const getRobotLayout = (frame: number): VideoLayout => {
  // 1. Start: Zoom on robot in lab (0:00 to 08:17) — centered on Apollo's torso
  if (frame < 253) {
    const H = 1600;
    const W = Math.round(H * (16 / 9)); // 2844
    // Robot center at x = 70% of W = 1991px -> center in 1080 canvas
    return { width: W, height: H, left: 540 - 1991, top: Math.round((1350 - H) / 2) };
  }
  // 2. 08:17: Zoom out full screen as prompt is typed (Apollo real2sim Cornhole)
  if (frame < 509) {
    const W = 1080;
    const H = Math.round(W * (9 / 16)); // 608
    return { width: W, height: H, left: 0, top: Math.round((1350 - H) / 2) }; // 371px
  }
  // 3. Zoom in again and focus only on the robot (16.97s to 31.17s)
  if (frame < 632) {
    // Lab robot watching human motion (robot on left side at x ~ 35%)
    const H = 1500;
    const W = Math.round(H * (16 / 9)); // 2667
    return { width: W, height: H, left: 540 - Math.round(0.35 * W), top: Math.round((1350 - H) / 2) };
  }
  if (frame < 752) {
    // MuJoCo simulation digital twin (robot on right side at x ~ 65%)
    const H = 1450;
    const W = Math.round(H * (16 / 9)); // 2578
    return { width: W, height: H, left: 540 - Math.round(0.65 * W), top: -50 };
  }
  if (frame < 935) {
    // Lab robot preparing to throw (robot on left side at x ~ 32%)
    const H = 1500;
    const W = Math.round(H * (16 / 9)); // 2667
    return { width: W, height: H, left: 540 - Math.round(0.32 * W), top: Math.round((1350 - H) / 2) };
  }
  // 4. Zoom out again at 31.17 till 42.25 to see full throwing action, board & physics
  if (frame < 1274) {
    const W = 1080;
    const H = Math.round(W * (9 / 16)); // 608
    return { width: W, height: H, left: 0, top: Math.round((1350 - H) / 2) };
  }
  // 5. 42.25 till end: Again focus on the robot!
  if (frame < 1466) {
    // Frontal Apollo robot celebrating with two thumbs up (centered at x ~ 50%)
    const H = 1450;
    const W = Math.round(H * (16 / 9)); // 2578
    return { width: W, height: H, left: Math.round((1080 - W) / 2), top: -50 };
  }
  if (frame < 1555) {
    // Full screen prompt summary typing
    const W = 1080;
    const H = Math.round(W * (9 / 16)); // 608
    return { width: W, height: H, left: 0, top: Math.round((1350 - H) / 2) };
  }
  // MuJoCo robot waving to camera (robot on right at x ~ 70%)
  const H = 1450;
  const W = Math.round(H * (16 / 9)); // 2578
  return { width: W, height: H, left: 540 - Math.round(0.70 * W), top: -50 };
};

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
        backgroundColor: 'rgba(8, 12, 22, 0.92)',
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

export const GeminiShort02_Master4m42s_Robot: React.FC = () => {
  const frame = useCurrentFrame();
  const layout = getRobotLayout(frame);

  // Find active subtitle phrase
  const activeSub = SUBTITLES_4M42S.find(
    (s) => frame >= s.start && frame < s.end
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#050811', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* =========================================================================
          AMBIENT LAYER: High-End Sleek Radial Ambient Lighting (Zero Duplicate Video)
          ========================================================================= */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 32%, #1e1b4b 0%, #0a0e1f 50%, #050811 100%)',
        }}
      />

      {/* Subtle top & bottom vignette */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,17,0.85) 0%, rgba(5,8,17,0.2) 15%, transparent 30%, transparent 68%, rgba(5,8,17,0.5) 82%, rgba(5,8,17,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* =========================================================================
          TOP HEADER HOOK (top: 120px — clears YouTube Search UI)
          ========================================================================= */}
      <ShortsHeader
        category="GOOGLE DEEPMIND // EMBODIED ROBOTICS"
        title="AI Learned Physics From Video"
        accentColor="#FACC15"
        top={120}
      />

      {/* =========================================================================
          4:5 RATIO HERO VIDEO WINDOW (1080x1350 at top: 240px)
          Fills 70.3% of screen. Dynamic framing keeps robot clearly visible & centered.
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 0,
          width: 1080,
          height: 1350,
          overflow: 'hidden',
          backgroundColor: '#000000',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.95), 0 0 50px rgba(250, 204, 21, 0.20)',
          borderTop: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderBottom: '1.5px solid rgba(255, 255, 255, 0.16)',
          zIndex: 40,
        }}
      >
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/shorts_cuts/gemini_master_4m42s_raw.mp4')}
          style={{
            position: 'absolute',
            width: layout.width,
            height: layout.height,
            left: layout.left,
            top: layout.top,
          }}
          volume={1.0}
        />

        {/* Sleek bottom gradient scrim: hides cut-off 16:9 master lower thirds */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 240,
            background:
              'linear-gradient(to top, rgba(5,8,17,0.96) 0%, rgba(5,8,17,0.85) 45%, transparent 100%)',
            zIndex: 45,
            pointerEvents: 'none',
          }}
        />

        {/* =========================================================================
            DYNAMIC KINETIC CAPTIONS (inside 4:5 frame, at bottom: 155px)
            ========================================================================= */}
        {activeSub && (
          <div
            style={{
              position: 'absolute',
              bottom: 155,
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
            SLIMLINE TELEMETRY HUD (inside 4:5 frame, docked at bottom: 24px)
            Leaves top 82% of video completely open and unblocked.
            Synced with user-directed zoom sections.
            ========================================================================= */}
        {/* Act 1 (0 - 245 / 0 - 08.17s): Robot Challenge Intro in Lab */}
        <SlimTelemetryHUD
          fromFrame={0}
          durationFrames={245}
          tag="AUTONOMOUS ROBOTICS"
          headline="DeepMind Lab Challenge"
          accentColor="#FACC15"
          metrics={[
            { label: 'CHALLENGE', value: 'CORNHOLE', sub: 'Backyard Physics' },
            { label: 'AGENT', value: 'GEMINI 4', sub: 'Endurance Model', highlight: true },
          ]}
        />

        {/* Act 2 (509 - 935 / 16.97 - 31.17s): Robot Observation & In-Context Sim */}
        <SlimTelemetryHUD
          fromFrame={509}
          durationFrames={426}
          tag="PHYSICAL AI GAP"
          headline="Breaking The Text Box"
          accentColor="#EF4444"
          metrics={[
            { label: 'COMMON SENSE', value: 'DIGITAL BOX', sub: 'Trapped in Text' },
            { label: 'GRAVITY SENSE', value: '0% SENSORY', sub: 'Never Felt Gravity', highlight: true },
          ]}
        />

        {/* Act 3 (1274 - 1740 / 42.25 - 58.00s): Real-World Execution Verdict */}
        <SlimTelemetryHUD
          fromFrame={1274}
          durationFrames={466}
          tag="ZERO MANUAL KINEMATICS"
          headline="Learned From Human Video"
          accentColor="#22C55E"
          metrics={[
            { label: 'MOTOR CODE', value: '0 LINES', sub: 'No Trajectories Coded' },
            { label: 'RELEASE ANGLES', value: 'AUTONOMOUS', sub: 'Zero Hardcoding', highlight: true },
          ]}
        />
      </div>

      {/* =========================================================================
          AUDIENCE CONVERSION OVERLAYS (Docked at top: 1615px below 4:5 hero window)
          ========================================================================= */}
      {/* 1. Unobtrusive 5-Second Subscribe Request (Frames 150 - 255 / 5.0 - 8.5s) */}
      <ShortsSubscribePop
        fromFrame={150}
        durationFrames={105}
        top={1615}
        channelName="DREAMS UNTOLD"
      />

      {/* 2. End Call-To-Action: Subscribe + Watch Full Video + Bouncing Down Arrow (Frames 1560 - 1740) */}
      <ShortsEndCallToAction
        fromFrame={1560}
        durationFrames={180}
        top={1612}
        accentColor="#FACC15"
        promptText="WATCH FULL BREAKDOWN"
      />
    </AbsoluteFill>
  );
};
