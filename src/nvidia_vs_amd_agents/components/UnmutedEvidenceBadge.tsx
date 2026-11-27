import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { CORAL, PEACH, AMBER, WHITE, GLASS_BG, GLASS_BORDER, PEACH_BORDER } from '../constants';

export type UnmutedBadgeVariant = 'broadcast' | 'keynote' | 'congressional' | string;

export interface SubtitleWord {
  word: string;
  startFrame: number;
  endFrame: number;
  highlight?: boolean;
}

export interface SubtitleCue {
  text: string;
  startFrame: number;
  endFrame: number;
  words?: SubtitleWord[];
}

export interface UnmutedEvidenceBadgeProps {
  badgeType?: UnmutedBadgeVariant;
  customLabel?: string;
  speakerName?: string;
  speakerRole?: string;
  sourceText?: string;
  subtitleText?: string;
  cues?: SubtitleCue[];
  words?: SubtitleWord[];
  topOffset?: number;
  bottomOffset?: number;
  maxWidth?: number;
  entryDelay?: number;
  durationInFrames?: number;
}

/**
 * Pre-calibrated word timestamps for Cold Open (Frames 0–220 / 7.33s):
 * Katie Tarasov on CNBC: "When Meta launched Muse in September, it overtook ChatGPT as the most downloaded free iOS app in less than two weeks."
 */
export const COLD_OPEN_CUES: SubtitleCue[] = [
  {
    startFrame: 0,
    endFrame: 65,
    text: 'When Meta launched Muse in September,',
    words: [
      { word: 'When', startFrame: 0, endFrame: 8 },
      { word: 'Meta', startFrame: 8, endFrame: 18 },
      { word: 'launched', startFrame: 18, endFrame: 27 },
      { word: 'Muse', startFrame: 27, endFrame: 38 },
      { word: 'in', startFrame: 38, endFrame: 46 },
      { word: 'September,', startFrame: 46, endFrame: 65 },
    ],
  },
  {
    startFrame: 65,
    endFrame: 110,
    text: 'it overtook ChatGPT',
    words: [
      { word: 'it', startFrame: 65, endFrame: 67 },
      { word: 'overtook', startFrame: 67, endFrame: 85 },
      { word: 'ChatGPT', startFrame: 85, endFrame: 110, highlight: true },
    ],
  },
  {
    startFrame: 110,
    endFrame: 169,
    text: 'as the most downloaded free iOS app',
    words: [
      { word: 'as', startFrame: 110, endFrame: 118 },
      { word: 'the', startFrame: 118, endFrame: 121 },
      { word: 'most', startFrame: 121, endFrame: 133 },
      { word: 'downloaded', startFrame: 133, endFrame: 149 },
      { word: 'free', startFrame: 149, endFrame: 160 },
      { word: 'iOS', startFrame: 160, endFrame: 169 },
    ],
  },
  {
    startFrame: 169,
    endFrame: 220,
    text: 'in less than two weeks.',
    words: [
      { word: 'app', startFrame: 169, endFrame: 181 },
      { word: 'in', startFrame: 181, endFrame: 187 },
      { word: 'less', startFrame: 187, endFrame: 192 },
      { word: 'than', startFrame: 192, endFrame: 198 },
      { word: 'two', startFrame: 198, endFrame: 205 },
      { word: 'weeks.', startFrame: 205, endFrame: 213, highlight: true },
    ],
  },
];

/**
 * Pre-calibrated word timestamps for Act 3 Smoking Gun Breakout (Frames 0–510 / 17.0s):
 * CNBC / Tom's Hardware: "And it's AMD CPUs that are now reportedly being used to run Muse, and dots that OpenAI launched three weeks later, saying each individual AI agent would have its own virtual computer inside of OpenAI's cloud, similar to how Meta says Muse runs on a dedicated secure virtual machine."
 */
export const SMOKING_GUN_CUES: SubtitleCue[] = [
  {
    startFrame: 0,
    endFrame: 102,
    text: "And it's AMD CPUs that are now reportedly being used",
    words: [
      { word: 'And', startFrame: 0, endFrame: 5 },
      { word: "it's", startFrame: 5, endFrame: 14 },
      { word: 'AMD', startFrame: 14, endFrame: 26, highlight: true },
      { word: 'CPUs', startFrame: 26, endFrame: 54, highlight: true },
      { word: 'that', startFrame: 54, endFrame: 57 },
      { word: 'are', startFrame: 57, endFrame: 61 },
      { word: 'now', startFrame: 61, endFrame: 68 },
      { word: 'reportedly', startFrame: 68, endFrame: 82 },
      { word: 'being', startFrame: 82, endFrame: 94 },
      { word: 'used', startFrame: 94, endFrame: 102 },
    ],
  },
  {
    startFrame: 102,
    endFrame: 218,
    text: 'to run Muse and dots that OpenAI launched three weeks later,',
    words: [
      { word: 'to', startFrame: 102, endFrame: 110 },
      { word: 'run', startFrame: 110, endFrame: 116 },
      { word: 'Muse', startFrame: 116, endFrame: 124, highlight: true },
      { word: 'and', startFrame: 124, endFrame: 147 },
      { word: 'dots', startFrame: 147, endFrame: 157, highlight: true },
      { word: 'that', startFrame: 157, endFrame: 167 },
      { word: 'OpenAI', startFrame: 167, endFrame: 178 },
      { word: 'launched', startFrame: 178, endFrame: 191 },
      { word: 'three', startFrame: 191, endFrame: 199 },
      { word: 'weeks', startFrame: 199, endFrame: 207 },
      { word: 'later,', startFrame: 207, endFrame: 218 },
    ],
  },
  {
    startFrame: 218,
    endFrame: 375,
    text: "saying each individual AI agent would have its own virtual computer inside OpenAI's cloud.",
    words: [
      { word: 'saying', startFrame: 223, endFrame: 230 },
      { word: 'each', startFrame: 230, endFrame: 242 },
      { word: 'individual', startFrame: 242, endFrame: 258 },
      { word: 'AI', startFrame: 258, endFrame: 266 },
      { word: 'agent', startFrame: 266, endFrame: 278, highlight: true },
      { word: 'would', startFrame: 278, endFrame: 283 },
      { word: 'have', startFrame: 283, endFrame: 287 },
      { word: 'its', startFrame: 287, endFrame: 292 },
      { word: 'own', startFrame: 292, endFrame: 301 },
      { word: 'virtual', startFrame: 301, endFrame: 311, highlight: true },
      { word: 'computer', startFrame: 311, endFrame: 325, highlight: true },
      { word: 'inside', startFrame: 325, endFrame: 341 },
      { word: 'of', startFrame: 341, endFrame: 348 },
      { word: "OpenAI's", startFrame: 348, endFrame: 366 },
      { word: 'cloud.', startFrame: 366, endFrame: 375 },
    ],
  },
  {
    startFrame: 375,
    endFrame: 510,
    text: 'Similar to how Meta says Muse runs on a dedicated secure virtual machine.',
    words: [
      { word: 'Similar', startFrame: 384, endFrame: 395 },
      { word: 'to', startFrame: 395, endFrame: 401 },
      { word: 'how', startFrame: 401, endFrame: 404 },
      { word: 'Meta', startFrame: 404, endFrame: 413 },
      { word: 'says', startFrame: 413, endFrame: 422 },
      { word: 'Muse', startFrame: 422, endFrame: 428 },
      { word: 'runs', startFrame: 428, endFrame: 440 },
      { word: 'on', startFrame: 440, endFrame: 447 },
      { word: 'a', startFrame: 447, endFrame: 450 },
      { word: 'dedicated', startFrame: 450, endFrame: 462, highlight: true },
      { word: 'secure', startFrame: 462, endFrame: 476, highlight: true },
      { word: 'virtual', startFrame: 476, endFrame: 491, highlight: true },
      { word: 'machine.', startFrame: 491, endFrame: 502, highlight: true },
    ],
  },
];

/**
 * Pre-calibrated word timestamps for Act 4 Computex Slide (Frames 0–400):
 * Jensen Huang: "We call it Vera. This is CPU for agents. All the CPUs of the past, we built for humans. This CPU is built for agents."
 */
export const COMPUTEX_SLIDE_CUES: SubtitleCue[] = [
  {
    startFrame: 0,
    endFrame: 65,
    text: 'We call it Vera.',
    words: [
      { word: 'We', startFrame: 0, endFrame: 32 },
      { word: 'call', startFrame: 32, endFrame: 39 },
      { word: 'it', startFrame: 39, endFrame: 47 },
      { word: 'Vera.', startFrame: 47, endFrame: 65, highlight: true },
    ],
  },
  {
    startFrame: 65,
    endFrame: 185,
    text: 'This is CPU for agents.',
    words: [
      { word: 'This', startFrame: 83, endFrame: 104 },
      { word: 'is', startFrame: 104, endFrame: 109 },
      { word: 'CPU', startFrame: 109, endFrame: 121, highlight: true },
      { word: 'for', startFrame: 121, endFrame: 169 },
      { word: 'agents.', startFrame: 169, endFrame: 185, highlight: true },
    ],
  },
  {
    startFrame: 185,
    endFrame: 305,
    text: 'All the CPUs of the past, we built for humans.',
    words: [
      { word: 'All', startFrame: 217, endFrame: 223 },
      { word: 'the', startFrame: 223, endFrame: 228 },
      { word: 'CPUs', startFrame: 228, endFrame: 244 },
      { word: 'of', startFrame: 244, endFrame: 245 },
      { word: 'the', startFrame: 245, endFrame: 248 },
      { word: 'past,', startFrame: 248, endFrame: 259 },
      { word: 'we', startFrame: 268, endFrame: 283 },
      { word: 'built', startFrame: 283, endFrame: 289 },
      { word: 'for', startFrame: 289, endFrame: 294 },
      { word: 'humans.', startFrame: 294, endFrame: 305 },
    ],
  },
  {
    startFrame: 305,
    endFrame: 400,
    text: 'This CPU is built for agents.',
    words: [
      { word: 'This', startFrame: 338, endFrame: 342 },
      { word: 'CPU', startFrame: 342, endFrame: 355, highlight: true },
      { word: 'is', startFrame: 355, endFrame: 371 },
      { word: 'built', startFrame: 371, endFrame: 377 },
      { word: 'for', startFrame: 377, endFrame: 382 },
      { word: 'agents.', startFrame: 382, endFrame: 400, highlight: true },
    ],
  },
];

export const UnmutedEvidenceBadge: React.FC<UnmutedEvidenceBadgeProps> = ({
  badgeType = 'broadcast',
  customLabel,
  speakerName,
  speakerRole,
  sourceText = 'CNBC TELEVISION ARCHIVE · VERIFIED BROADCAST',
  subtitleText,
  cues,
  words,
  topOffset,
  bottomOffset = 180, // strictly above 160px CC safe zone
  maxWidth = 820,
  entryDelay = 0,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const effectiveFrame = Math.max(0, frame - entryDelay);

  // Entrance spring animation
  const entrySpring = spring({
    frame: effectiveFrame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  // Smooth exit interpolation if duration is given
  const exitProgress =
    durationInFrames !== undefined
      ? interpolate(
          effectiveFrame,
          [durationInFrames - 15, durationInFrames],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        )
      : 0;

  const badgeOpacity =
    interpolate(entrySpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY =
    interpolate(entrySpring, [0, 1], [25, 0]) +
    interpolate(exitProgress, [0, 1], [0, -10]);

  // Resolve Header Label
  let label = 'AUTHENTIC BROADCAST · UNMUTED SPEECH';
  if (customLabel) {
    label = customLabel;
  } else if (badgeType === 'keynote' || badgeType === 'congressional') {
    label = 'CONGRESSIONAL / KEYNOTE ARCHIVE · UNMUTED SPEECH';
  } else if (badgeType === 'broadcast') {
    label = 'AUTHENTIC BROADCAST · UNMUTED SPEECH';
  }

  // 10-Band Broadcast Spectrum Equalizer using Remotion spring physics
  const barWeights = [0.45, 0.85, 0.65, 1.0, 0.75, 0.5, 0.9, 0.6, 0.8, 0.4];
  const barColors = [
    CORAL,
    PEACH,
    CORAL,
    AMBER,
    PEACH,
    CORAL,
    AMBER,
    PEACH,
    CORAL,
    PEACH,
  ];

  // Resolve active cue and active words
  const activeCue = cues
    ? cues.find((c) => effectiveFrame >= c.startFrame && effectiveFrame < c.endFrame)
    : undefined;

  const currentWords = activeCue?.words || words;

  return (
    <div
      style={{
        position: 'absolute',
        top: topOffset !== undefined ? topOffset : undefined,
        bottom: topOffset === undefined ? bottomOffset : undefined,
        left: 80,
        zIndex: 100,
        opacity: badgeOpacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        pointerEvents: 'none',
        maxWidth,
      }}
    >
      {/* Top Header Pill: Flat Crisp Editorial Broadcast Badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 14,
          padding: '8px 20px',
          backgroundColor: 'rgba(7, 11, 20, 0.95)',
          borderRadius: 8,
          border: '1.5px solid rgba(255, 255, 255, 0.20)',
          borderLeft: `5px solid ${CORAL}`,
          maxWidth: 'fit-content',
        }}
      >
        {/* Animated Real-Time Audio Wave Bars */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            height: 18,
            paddingRight: 4,
          }}
        >
          {barWeights.map((weight, i) => {
            const waveSpring = spring({
              frame: effectiveFrame + i * 3,
              fps,
              config: { damping: 10, stiffness: 140 },
            });
            const osc = Math.sin(effectiveFrame * 0.42 + i * 1.15);
            const dynamicHeight = interpolate(
              osc * waveSpring,
              [-1, 1],
              [4, 18 * weight],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            return (
              <div
                key={i}
                style={{
                  width: 3.5,
                  height: dynamicHeight,
                  borderRadius: 2,
                  backgroundColor: barColors[i % barColors.length],
                }}
              />
            );
          })}
        </div>

        {/* Live Broadcast Recording Dot */}
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#EF4444',
            opacity: Math.sin(effectiveFrame * 0.22) > -0.2 ? 1 : 0.4,
          }}
        />

        {/* Badge Label */}
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: WHITE,
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>

        {/* Source Archive Tag */}
        {sourceText && (
          <>
            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 16 }}>•</span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 16,
                fontWeight: 700,
                color: PEACH,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {sourceText}
            </span>
          </>
        )}
      </div>

      {/* Main Glass Subtitle & Speaker Dock */}
      {(speakerName || subtitleText || activeCue || currentWords) && (
        <div
          style={{
            width: '100%',
            padding: '18px 30px',
            backgroundColor: 'rgba(7, 11, 20, 0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 12,
            border: '1.5px solid rgba(255, 255, 255, 0.20)',
            borderLeft: `6px solid ${CORAL}`,
            boxShadow: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {/* Speaker Identification Line */}
          {speakerName && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: 34,
                  letterSpacing: '0.04em',
                  color: WHITE,
                  lineHeight: 1,
                }}
              >
                {speakerName.toUpperCase()}
              </span>
              {speakerRole && (
                <>
                  <span style={{ color: CORAL, fontSize: 18, fontWeight: 700 }}>/</span>
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 18,
                      fontWeight: 700,
                      color: AMBER,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {speakerRole}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Synchronized Kinetic Subtitle Box */}
          <div
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 32,
              fontStyle: 'italic',
              lineHeight: 1.34,
              color: '#FFFFFF',
              letterSpacing: '0.01em',
            }}
          >
            {currentWords && currentWords.length > 0 ? (
              <span style={{ display: 'inline' }}>
                &ldquo;
                {currentWords.map((item, idx) => {
                  const isPast = effectiveFrame >= item.startFrame;
                  const isCurrent =
                    effectiveFrame >= item.startFrame && effectiveFrame <= item.endFrame;

                  // Dynamic highlight for speaking cadence
                  let wordColor = 'rgba(255, 255, 255, 0.45)';

                  if (isCurrent) {
                    wordColor = item.highlight ? AMBER : WHITE;
                  } else if (isPast) {
                    wordColor = item.highlight ? PEACH : WHITE;
                  }

                  return (
                    <span
                      key={idx}
                      style={{
                        display: 'inline',
                        color: wordColor,
                        fontWeight: item.highlight || isCurrent ? 700 : 500,
                      }}
                    >
                      {item.word}
                      {idx < currentWords.length - 1 ? ' ' : ''}
                    </span>
                  );
                })}
                &rdquo;
              </span>
            ) : activeCue ? (
              <span>&ldquo;{activeCue.text}&rdquo;</span>
            ) : subtitleText ? (
              <span>&ldquo;{subtitleText}&rdquo;</span>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};
