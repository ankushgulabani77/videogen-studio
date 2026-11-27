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
import { GoogleGLogo } from '../components/BrandLogos';
import {
  ShortsHeader,
  ShortsSubscribePop,
  ShortsEndCallToAction,
} from '../../shared/shorts/ShortsUI';
import { SUBTITLES_7M48S } from './subtitles_7m48s';

/**
 * Gemini 4 Argon — 4:5 Centered Ratio Master Cut (Trimmed to start at "So I built...")
 * Starts directly at George saying: "So I built this 3D model of a Japanese temple complex in Blender..."
 * 
 * Framing & Motion Graphics Solution:
 * - 4:5 Hero Ratio (1080x1350 at top: 240px)
 * - Starts immediately at George's hook: "So I built this 3D model..." (First 5.7s intro cut)
 * - Native 4:5 Dave2D Comparison Table (frames 515 to 680):
 *   Completely replaces the cut-off 16:9 table with a broadcast-grade, mobile-optimized
 *   spec table (width 1000px, 40px padding). Every metric is 100% visible on mobile.
 * - Zero graphic collisions: Redundant HUDs and subtitles are cleanly suppressed during table reveal.
 * 
 * Total Duration: 1,545 frames (51.50 seconds @ 30fps)
 */
export const GEMINI_SHORT_7M48S_DURATION = 1545;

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
  accentColor = '#38BDF8',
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
                  color: 'rgba(255, 255, 255, 0.45)',
                  letterSpacing: '0.02em',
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

interface MobileComparisonRow {
  label: string;
  sublabel: string;
  argonVal: string;
  manualVal: string;
}

const COMPARISON_ROWS: MobileComparisonRow[] = [
  {
    label: 'Execution Interface',
    sublabel: 'Bypasses nested modifier menus',
    argonVal: 'HEADLESS CLI',
    manualVal: '10,000 BUTTONS',
  },
  {
    label: 'Geometry Synthesis',
    sublabel: 'Volumetric fog & meshes from code',
    argonVal: 'PROCEDURAL CODE',
    manualVal: 'MANUAL VERTICES',
  },
  {
    label: 'Production Speed',
    sublabel: 'Pagoda built while team slept',
    argonVal: 'OVERNIGHT AUTO',
    manualVal: 'WEEKS OF LABOR',
  },
  {
    label: 'Asset Storage',
    sublabel: 'Pure mathematical Python compile',
    argonVal: 'ZERO FILES',
    manualVal: 'GIGABYTES',
  },
];

/**
 * MobileDave2DComparisonTable
 * Broadcast-grade, mobile-optimized Dave2D spec comparison table.
 * Sized strictly to 1000px width inside the 1080px mobile canvas (40px margins).
 * Replaces the cut-off 16:9 master video table with 100% visible, razor-sharp typography.
 */
const MobileDave2DComparisonTable: React.FC<{
  fromFrame: number;
  durationFrames: number;
}> = ({ fromFrame, durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - fromFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  const exitProgress = interpolate(
    relFrame,
    [durationFrames - 16, durationFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]) - exitProgress * 14;

  return (
    <div
      style={{
        position: 'absolute',
        top: 380,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1000,
        maxWidth: 1000,
        backgroundColor: '#080c18',
        border: '1.5px solid rgba(255, 255, 255, 0.20)',
        borderRadius: 18,
        padding: '24px 32px 20px 32px',
        boxShadow:
          '0 30px 80px rgba(0, 0, 0, 0.98), 0 0 60px rgba(56, 189, 248, 0.25), 0 1px 1px rgba(255, 255, 255, 0.12) inset',
        zIndex: 70,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Table Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 16,
          borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <GoogleGLogo size={36} />
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: '#38BDF8',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              PROCEDURAL ASSET ARCHITECTURE
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}
            >
              3D WORLD SYNTHESIS PIPELINE
            </div>
          </div>
        </div>

        {/* Right Column Headers */}
        <div style={{ display: 'flex', gap: 24 }}>
          <div
            style={{
              width: 190,
              textAlign: 'right',
              fontSize: 15,
              fontWeight: 800,
              color: '#38BDF8',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            ARGON CLI
          </div>
          <div
            style={{
              width: 170,
              textAlign: 'right',
              fontSize: 15,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            MANUAL
          </div>
        </div>
      </div>

      {/* Rows */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {COMPARISON_ROWS.map((row, idx) => {
          const rowDelay = 3 + idx * 4;
          const rowFrame = Math.max(0, relFrame - rowDelay);
          const rowSpring = spring({
            frame: rowFrame,
            fps,
            config: { damping: 18, stiffness: 160 },
          });

          const isLast = idx === COMPARISON_ROWS.length - 1;

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 0',
                borderBottom: isLast ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                opacity: rowSpring,
                transform: `translateY(${interpolate(rowSpring, [0, 1], [10, 0])}px)`,
              }}
            >
              {/* Left Label */}
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span
                  style={{
                    fontSize: 23,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: '#94A3B8',
                    marginTop: 3,
                  }}
                >
                  {row.sublabel}
                </span>
              </div>

              {/* Right Values */}
              <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
                <div
                  style={{
                    width: 190,
                    textAlign: 'right',
                    fontSize: 26,
                    fontWeight: 900,
                    color: '#22C55E',
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {row.argonVal}
                </div>
                <div
                  style={{
                    width: 170,
                    textAlign: 'right',
                    fontSize: 21,
                    fontWeight: 700,
                    color: '#64748B',
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {row.manualVal}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const GeminiShort01_Master7m48s_Blender: React.FC = () => {
  const frame = useCurrentFrame();

  // Shift subtitles by 171 frames (5.70s) to align with "So I built..."
  const TRIM_OFFSET = 171;
  const shiftedSubs = SUBTITLES_7M48S
    .filter((s) => s.end > TRIM_OFFSET)
    .map((s) => ({
      ...s,
      start: Math.max(0, s.start - TRIM_OFFSET),
      end: s.end - TRIM_OFFSET,
    }));

  // Dave2D Table window: frames 515 to 680 in trimmed timeline
  const isTableActive = frame >= 515 && frame <= 680;

  // Active subtitle (hidden during table reveal to prevent covering table metrics)
  const activeSub = isTableActive
    ? null
    : shiftedSubs.find((s) => frame >= s.start && frame < s.end);

  // Table backdrop opacity: fades in to completely blanket the 16:9 cut-off table
  const backdropOpacity = interpolate(
    frame,
    [512, 524, 665, 680],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#050811', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* Sleek documentary dark ambient background */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, #0d1e38 0%, #050811 100%)',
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
        category="GOOGLE DEEPMIND // 3D SYNTHESIS"
        title="1 Prompt = 5-Story 3D Temple"
        accentColor="#38BDF8"
        top={120}
      />

      {/* =========================================================================
          4:5 RATIO HERO VIDEO WINDOW (1080x1350 at top: 240px)
          Fills 70.3% of screen. Prominent and centered.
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
          borderRadius: 16,
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.95), 0 0 50px rgba(56, 189, 248, 0.20)',
          borderTop: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderBottom: '1.5px solid rgba(255, 255, 255, 0.16)',
          zIndex: 40,
        }}
      >
        <OffthreadVideo
          src={staticFile('gemini_argon/assets/footage/shorts_cuts/gemini_master_7m48s_trimmed.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.15)',
            transformOrigin: 'center 42%',
          }}
          volume={1.0}
        />

        {/* Backdrop blackout layer during table reveal: blankets cut-off 16:9 master table 100% */}
        {backdropOpacity > 0 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 50%, #0d1e38 0%, #050811 100%)',
              zIndex: 65,
              opacity: backdropOpacity,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Native 4:5 Mobile Dave2D Spec Table: 100% visible, zero horizontal crop */}
        <MobileDave2DComparisonTable fromFrame={515} durationFrames={165} />

        {/* Sleek bottom gradient scrim (conceals legacy 16:9 lower-thirds) */}
        {!isTableActive && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background:
                'linear-gradient(to top, rgba(5,8,17,0.96) 0%, rgba(5,8,17,0.85) 45%, transparent 100%)',
              zIndex: 45,
              pointerEvents: 'none',
            }}
          />
        )}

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
                borderRadius: 14,
                border: '1px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.85)',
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
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: 34,
                      fontWeight: 900,
                      color: isHighlighted ? '#38BDF8' : '#FFFFFF',
                      textTransform: 'uppercase',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.2,
                      textShadow: isHighlighted
                        ? '0 0 16px rgba(56, 189, 248, 0.65)'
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
            Suppressed during Dave2D table reveal (frames 515 to 680) to eliminate overlap!
            ========================================================================= */}
        {/* Act 1 (0 - 500 / 0 - 16.7s): George Prototyping Hook */}
        <SlimTelemetryHUD
          fromFrame={0}
          durationFrames={500}
          tag="DEEPMIND CREATIVE ENGINE"
          headline="1 Single Prompt = 5 Stories"
          accentColor="#38BDF8"
          metrics={[
            { label: 'INPUT', value: '1 PROMPT', sub: 'Natural Language' },
            { label: 'OUTPUT', value: '3D COMPLEX', sub: 'Blender Viewport', highlight: true },
          ]}
        />

        {/* Act 3 (685 - 1545 / 22.8 - 51.5s): Headless Python Synthesis */}
        <SlimTelemetryHUD
          fromFrame={685}
          durationFrames={860}
          tag="PROCEDURAL ENGINE"
          headline="Headless CLI Synthesis"
          accentColor="#22C55E"
          metrics={[
            { label: 'MANUAL MESHES', value: '0 ASSETS', sub: 'Pure Python Scripts' },
            { label: 'OUTPUT CODE', value: '1,024 LINES', sub: 'Procedural Vertices', highlight: true },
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

      {/* 2. End Call-To-Action: Subscribe + Watch Full Video + Bouncing Down Arrow (Frames 1380 - 1545) */}
      <ShortsEndCallToAction
        fromFrame={1380}
        durationFrames={165}
        top={1612}
        accentColor="#38BDF8"
        promptText="WATCH FULL BREAKDOWN"
      />
    </AbsoluteFill>
  );
};
