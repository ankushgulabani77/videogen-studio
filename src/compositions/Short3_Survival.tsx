// ============================================================
// INSTRUCTIONS FOR THE AGENT (Antigravity) — READ FIRST
// ============================================================
// 1. This file expects a fully-authored data file at:
//    ../data/shorts/short3.data.ts
//    exporting `SHORT3_SECTIONS: ShortSection[]`
//
// 2. Each section's `words` array MUST contain REAL timestamps
//    extracted from the actual VO audio — NOT evenly divided guesses.
//    Use Whisper (word-level timestamps) or ElevenLabs/Descript export
//    on `audio/master_vo.mp3`, then map the output into the
//    WordTiming[] shape shown below. This is the #1 quality lever —
//    do not skip it or approximate it.
//
// 3. Only mark 2-3 sections total with `sfx` across the ENTIRE short.
//    SFX on every highlighted word = ear fatigue = viewers swipe away.
//
// 4. `crop` and `midCutFile` are authored PER SECTION at data-entry
//    time — never hardcoded in component logic. This keeps the
//    component reusable for Short #2, #3, #4, #5 with zero code changes.
//
// 5. Set `videoIsLive: true` in the CTA config below since the full
//    documentary is publishing today — this switches the copy from
//    "coming soon" to "out now" language automatically.
// ============================================================

import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Video,
  Img,
  staticFile,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from 'remotion';

// ============================================================
// TYPES — the reusable data schema for ALL future shorts
// ============================================================

export interface WordTiming {
  text: string;
  startFrame: number; // absolute frame WITHIN the section, from real VO alignment
  type?: 'highlight' | 'shock' | 'normal';
}

export interface SectionSFX {
  file: string; // e.g. 'audio/fire-whoosh.mp3'
  frame: number; // frame within the section to fire it
  volume: number; // 0-1
}

export interface ShortSection {
  id: number;
  filename: string;
  startFrom: number; // seek point inside the source video file
  startFrame: number; // absolute frame in the short's timeline
  durationFrames: number;
  words: WordTiming[]; // real per-word timestamps
  crop?: string; // objectPosition override, e.g. '60% center'
  midCutFile?: string; // OPTIONAL: if section > 150 frames, cut to this file halfway instead of zoom-punching
  sfx?: SectionSFX; // OPTIONAL — use on max 2-3 sections total
}

export interface CTAConfig {
  videoIsLive: boolean; // true = "out now" copy, false = "coming [day]" copy
  releaseDayLabel?: string; // only used when videoIsLive is false, e.g. "Saturday"
  linkHint: string; // e.g. "Link in description"
}

// ============================================================
// CONSTANTS
// ============================================================

const WHITE = '#ffffff';
const GREEN = '#10b981';
const RED = '#ef4444';
const TEXT_SHADOW = '0 6px 30px rgba(0,0,0,1), 0 0 60px rgba(0,0,0,0.9)';
const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const MAX_ZOOM = 1.15; // hard cap — never scale past this on compressed footage
const MID_CUT_THRESHOLD = 150; // sections longer than 5s get a reset beat

// ============================================================
// WATERMARK — persistent, root-level, opacity 0.55, frame 0 to end
// ============================================================

const Watermark: React.FC<{ handle: string }> = ({ handle }) => (
  <div
    style={{
      position: 'absolute',
      top: 60,
      left: 44,
      opacity: 0.55,
      fontSize: 28,
      fontWeight: 600,
      color: WHITE,
      fontFamily: FONT_STACK,
      letterSpacing: 1,
      textShadow: '0 2px 10px rgba(0,0,0,0.9)',
      zIndex: 999,
    }}
  >
    {handle}
  </div>
);

// ============================================================
// AUDIO DUCKING — music swells only in the silent gaps BETWEEN
// sections, ducks low whenever a section (VO) is active
// ============================================================


// ============================================================
// HOOK OVERLAY — Massive text for the first 3 seconds
// ============================================================
const HookOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 80px',
        opacity,
        zIndex: 9999,
      }}
    >
      <div
        style={{
          fontFamily: FONT_STACK,
          fontWeight: 900,
          fontSize: 85,
          color: WHITE,
          textAlign: 'center',
          lineHeight: 1.1,
          textShadow: TEXT_SHADOW,
        }}
      >
        WILL YOU GET<br/>LUNG CANCER?<br/><br/>
        <span style={{ fontSize: 75, color: '#9ca3af' }}>WHO CAN TELL?</span><br/><br/>
        <span style={{ color: GREEN, textShadow: `0 0 40px ${GREEN}` }}>BUT TODAY, AI CAN DETECT IT BEFORE DOCTORS CAN.</span>
      </div>
    </AbsoluteFill>
  );
};

const DuckedMusic: React.FC<{
  file: string;
  sections: ShortSection[];
}> = ({ file, sections }) => {
  const frame = useCurrentFrame();

  // Build volume keyframes: duck during each section, swell in gaps
  let targetVolume = 0.45; // default swell (covers pre-roll / post-roll silence)

  for (const section of sections) {
    const sectionEnd = section.startFrame + section.durationFrames;
    // Duck for the full duration of any section (VO likely active)
    if (frame >= section.startFrame - 5 && frame <= sectionEnd + 5) {
      targetVolume = 0.22; // Boosted from 0.09 to push emotional music through the mix
      break;
    }
  }

  return <Audio src={staticFile(file)} volume={targetVolume} loop />;
};

// ============================================================
// SMART VIDEO CLIP — capped zoom, optional mid-cut reset beat
// ============================================================

const SmartVideoClip: React.FC<{
  section: ShortSection;
}> = ({ section }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationFrames, filename, startFrom, crop, midCutFile } = section;

  // If a mid-cut file is provided for long sections, cut to it — sharper
  // than digital zoom, no upscale softness
  if (midCutFile && durationFrames > MID_CUT_THRESHOLD) {
    const cutPoint = Math.floor(durationFrames / 2);
    if (frame >= cutPoint) {
      const localFrame = frame - cutPoint;
      const scale = interpolate(
        localFrame,
        [0, durationFrames - cutPoint],
        [1.0, MAX_ZOOM],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
      );
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            transform: `scale(${scale})`,
          }}
        >
          <Video
            src={staticFile(midCutFile)}
            startFrom={0}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: crop || 'center',
            }}
          />
        </div>
      );
    }
  }

  // Standard slow zoom, hard-capped at MAX_ZOOM — no upscale artifacts
  const scale = interpolate(frame, [0, durationFrames], [1.0, MAX_ZOOM], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        transform: `scale(${scale})`,
      }}
    >
      <Video
        src={staticFile(filename)}
        startFrom={startFrom}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: crop || 'center',
        }}
      />
    </div>
  );
};

// ============================================================
// DYNAMIC CAPTIONS — driven entirely by real word timings from data
// ============================================================

const DynamicCaptions: React.FC<{ section: ShortSection }> = ({
  section,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { words, durationFrames } = section;

  const blockOpacity = interpolate(
    frame,
    [durationFrames - 10, durationFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-start',
        alignItems: 'center',
        opacity: blockOpacity,
      }}
    >
      <div
        style={{
          width: '90%',
          marginTop: 420, // upper third — clears bottom UI + proof visuals
          textAlign: 'center',
          fontFamily: FONT_STACK,
          fontWeight: 900,
          fontSize: 70,
          color: WHITE,
          textTransform: 'uppercase',
          lineHeight: 1.1,
          textShadow: TEXT_SHADOW,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '12px 18px',
        }}
      >
        {words.map((word, i) => {
          const wordSpring = spring({
            fps,
            frame: frame - word.startFrame,
            config: { damping: 12, stiffness: 200, mass: 0.5 },
          });
          const wordOpacity = interpolate(
            frame,
            [word.startFrame, word.startFrame + 5],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          let color = WHITE;
          if (word.type === 'highlight') color = GREEN;
          if (word.type === 'shock') color = RED;

          return (
            <span
              key={i}
              style={{
                opacity: wordOpacity,
                transform: `scale(${wordSpring})`,
                color: frame >= word.startFrame ? color : WHITE,
                display: 'inline-block',
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// SECTION SFX — fires ONLY when explicitly authored in data
// (max 2-3 uses across the whole short — enforced by data discipline,
// not by code, since the agent/editor decides which moments earn it)
// ============================================================

const SectionSFX: React.FC<{ sfx?: SectionSFX }> = ({ sfx }) => {
  if (!sfx) return null;
  return (
    <Sequence from={sfx.frame} durationInFrames={30} layout="none">
      <Audio src={staticFile(sfx.file)} volume={sfx.volume} />
    </Sequence>
  );
};

// ============================================================
// CTA OVERLAY — evergreen, footage stays visible, no full blackout
// ============================================================

const CTAOverlay: React.FC<{ config: CTAConfig }> = ({ config }) => {
  const frame = useCurrentFrame();
  const translateY = interpolate(frame, [0, 15], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const headline = config.videoIsLive
    ? 'FULL DOCUMENTARY'
    : 'FULL VIDEO';
  const subline = config.videoIsLive
    ? 'OUT NOW'
    : `OUT THIS ${(config.releaseDayLabel || 'SOON').toUpperCase()}`;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 260,
      }}
    >
      {/* Gradient only — footage stays visible behind CTA, no full blackout */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '45%',
          background:
            'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.2) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          opacity,
          textAlign: 'center',
          fontFamily: FONT_STACK,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile('images/channel_logo.jpg')}
          style={{
            width: 160,
            height: 160,
            borderRadius: '50%',
            boxShadow: '0 0 40px rgba(16, 185, 129, 0.4)',
            marginBottom: 20,
            transform: `scale(${1 + Math.sin(frame / 8) * 0.05})`,
          }}
        />
        <div
          style={{
            fontSize: 60,
            fontWeight: 800,
            color: WHITE,
            textShadow: TEXT_SHADOW,
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontSize: 84,
            fontWeight: 900,
            color: GREEN,
            textShadow: TEXT_SHADOW,
            textTransform: 'uppercase',
          }}
        >
          {subline}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: WHITE,
            textShadow: TEXT_SHADOW,
            marginTop: 6,
          }}
        >
          {config.linkHint}
        </div>
        <div
          style={{
            fontSize: 70,
            marginTop: 10,
            transform: `translateY(${Math.sin(frame / 6) * 14}px)`,
          }}
        >
          ⬇️
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// LOOP BAIT ENDING — provocative question that sends viewers back to 0
// ============================================================

const LoopBait: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const l1Spring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.7 },
  });
  const l2Spring = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.7 },
  });

  const l1Opacity = interpolate(frame, [5, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const l2Opacity = interpolate(frame, [25, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: '0 60px',
      }}
    >
      <div
        style={{
          opacity: l1Opacity,
          transform: `translateY(${interpolate(l1Spring, [0, 1], [25, 0])}px)`,
          fontFamily: FONT_STACK,
          fontWeight: 700,
          fontSize: 52,
          color: WHITE,
          textAlign: 'center',
          textShadow: TEXT_SHADOW,
          marginBottom: 18,
        }}
      >
        This is where numbers stop being statistics.
      </div>
      <div
        style={{
          opacity: l2Opacity,
          transform: `scale(${interpolate(l2Spring, [0, 1], [0.6, 1])})`,
          fontFamily: FONT_STACK,
          fontWeight: 700,
          fontSize: 52,
          color: RED,
          textAlign: 'center',
          textShadow: TEXT_SHADOW,
        }}
      >
        Watch the full breakdown.
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// MAIN COMPOSITION
// ============================================================

interface ShortProps {
  sections: ShortSection[];
  ctaConfig: CTAConfig;
  channelHandle: string;
  musicFile: string;
  voFile: string;
}

export const buildShortDuration = (
  sections: ShortSection[],
  ctaFrames: number,
  loopBaitFrames: number
) => {
  if (!sections || sections.length === 0) return 100;
  const lastSection = sections[sections.length - 1];
  const contentEnd = lastSection.startFrame + lastSection.durationFrames;
  return contentEnd + ctaFrames + loopBaitFrames;
};

export const Short3_Survival: React.FC<ShortProps> = ({
  sections = [],
  ctaConfig,
  channelHandle,
  musicFile,
  voFile,
}) => {
  const CTA_DURATION = 75; // 2.5s — evergreen, not a 20s dead zone
  const LOOP_BAIT_DURATION = 60; // 2s

  if (sections.length === 0) return null;

  const lastSection = sections[sections.length - 1];
  const contentEnd = lastSection.startFrame + lastSection.durationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      
      {/* HOOK — first 3 seconds */}
      <Sequence from={0} durationInFrames={90}>
        <HookOverlay />
      </Sequence>
      {/* AUDIO */}
      <Audio src={staticFile(voFile)} startFrom={7276} />
      <DuckedMusic file={musicFile} sections={sections} />

      {/* FOOTAGE + CAPTIONS PER SECTION */}
      {sections.map((section) => (
        <Sequence
          key={`section-${section.id}`}
          from={section.startFrame}
          durationInFrames={section.durationFrames}
          layout="none"
        >
          <SmartVideoClip section={section} />
          <DynamicCaptions section={section} />
          <SectionSFX sfx={section.sfx} />
        </Sequence>
      ))}

      {/* CTA — evergreen, footage still visible underneath */}
      <Sequence from={contentEnd} durationInFrames={CTA_DURATION}>
        <SmartVideoClip
          section={{
            ...lastSection,
            startFrame: 0,
            durationFrames: CTA_DURATION,
            words: []
          }}
        />
        <CTAOverlay config={ctaConfig} />
      </Sequence>

      {/* LOOP BAIT — sends viewer back to frame 0 mentally */}
      <Sequence
        from={contentEnd + CTA_DURATION}
        durationInFrames={LOOP_BAIT_DURATION}
      >
        <AbsoluteFill style={{ backgroundColor: '#000000' }}>
          <SmartVideoClip
            section={{
              ...lastSection,
              startFrame: 0,
              durationFrames: LOOP_BAIT_DURATION,
              words: []
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
            }}
          />
          <LoopBait />
        </AbsoluteFill>
      </Sequence>

      {/* WATERMARK — always on top, frame 0 to end */}
      <Watermark handle={channelHandle} />
    </AbsoluteFill>
  );
};
