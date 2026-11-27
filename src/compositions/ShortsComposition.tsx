import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Video,
  Img,
  staticFile,
} from 'remotion';
import { SECTIONS } from '../data/legacy/SectionTimings';
import { ShortsOverlay } from '../components/motion/ShortsOverlay';

export interface ShortsCompositionProps {
  shortId: number;
}

// ─── SHORT DEFINITIONS ─────────────────────────────────────
// Each short has: section IDs from main doc, hook text, and accent color.
// Subtitle text is pulled directly from the real voiceover script.

const SHORTS_DATA: Record<number, {
  sectionIds: number[];
  hookLines: string[];
  accentColor: string;
}> = {
  1: {
    // Hook: "52 years. Cancer kept winning." — pulls sections 1-5 + 14-15
    sectionIds: [1, 2, 3, 4, 5, 14, 15],
    hookLines: [
      "52 YEARS.",
      "BILLIONS SPENT.",
      "CANCER KEPT WINNING.",
    ],
    accentColor: "#f59e0b", // amber
  },
  2: {
    // Blood test 2 years early — liquid biopsy story
    sectionIds: [28, 29, 30, 31, 32, 33],
    hookLines: [
      "ONE TUBE OF BLOOD.",
      "2 YEARS EARLY WARNING.",
      "AI JUST CHANGED CANCER FOREVER.",
    ],
    accentColor: "#3b82f6", // blue
  },
  3: {
    // Lung cancer survival 5% → 60%
    sectionIds: [33, 34, 35, 36],
    hookLines: [
      "LUNG CANCER SURVIVAL:",
      "5% → 60%",
      "ONE AI CHANGED THIS.",
    ],
    accentColor: "#22c55e", // green
  },
  4: {
    // Robot surgeon liability
    sectionIds: [44, 45, 46, 47, 48],
    hookLines: [
      "A ROBOT SURGEON.",
      "MAKES A MISTAKE.",
      "WHO GOES TO PRISON?",
    ],
    accentColor: "#ef4444", // red
  },
  5: {
    // Nobel Prize + AlphaFold
    sectionIds: [6, 15, 16, 17, 18],
    hookLines: [
      "THE 2024 NOBEL PRIZE.",
      "WAS FOR THIS.",
      "MOST PEOPLE DON'T KNOW IT.",
    ],
    accentColor: "#a855f7", // purple
  },
};

// ─── Build subtitle lines from section text ─────────────────
// Maps each section's text to a startFrame relative to frame 105
// (where hook fades out). Each section gets ~90 frames to display.
function buildSubtitleLines(sectionIds: number[]) {
  const subtitleLines: { text: string; startFrame: number }[] = [];
  let runningFrame = 105; // start after hook fades
  const sections = sectionIds
    .map(id => SECTIONS.find(s => s.id === id))
    .filter(Boolean) as typeof SECTIONS;

  // Each section duration is used to time the subtitle (capped at real voice timing)
  sections.forEach(s => {
    if (s.text && s.text.trim()) {
      subtitleLines.push({ text: s.text, startFrame: runningFrame });
      runningFrame += Math.max(s.durationFrames, 60); // at least 2s per line
    }
  });
  return subtitleLines;
}

// ─── Build video track: maps sections to a continuous timeline ─
function buildVideoTimeline(sectionIds: number[]) {
  let accFrame = 0;
  return sectionIds
    .map(id => SECTIONS.find(s => s.id === id))
    .filter(Boolean)
    .map(s => {
      const start = accFrame;
      accFrame += s!.durationFrames;
      return { ...s!, localStart: start };
    });
}

// ─── Total duration for a short ─────────────────────────────
function calcTotalFrames(sectionIds: number[]) {
  return sectionIds
    .map(id => SECTIONS.find(s => s.id === id))
    .filter(Boolean)
    .reduce((sum, s) => sum + s!.durationFrames, 0);
}

// ─── MAIN COMPOSITION ───────────────────────────────────────
export const ShortsComposition: React.FC<ShortsCompositionProps> = ({ shortId }) => {
  const config = SHORTS_DATA[shortId];
  if (!config) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#08090e', justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ color: 'white', fontSize: 40 }}>Invalid shortId: {shortId}</p>
      </AbsoluteFill>
    );
  }

  const videoTimeline = buildVideoTimeline(config.sectionIds);
  const subtitleLines = buildSubtitleLines(config.sectionIds);

  return (
    <AbsoluteFill style={{ backgroundColor: '#08090e' }}>
      {/* ── BACKGROUND MUSIC ─────────────────────────── */}
      <Audio
        src={staticFile('audio/music/track_03_drive.mp3')}
        volume={0.18}
        loop
      />

      {/* ── VOICEOVER (use main VO but only the relevant sections) ── */}
      {/* We don't include the master VO here since timings won't match.
          The narration will come from the subtitle overlays for shorts. */}

      {/* ── VIDEO TRACKS ─────────────────────────────── */}
      {videoTimeline.map((s, idx) => {
        const isImage = /\.(jpeg|jpg|png|webp|gif)$/i.test(s.filename);
        return (
          <Sequence
            key={`vid-${s.id}-${idx}`}
            from={s.localStart}
            durationInFrames={s.durationFrames}
            layout="none"
          >
            {isImage ? (
              <Img
                src={staticFile(s.filename)}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <Video
                src={staticFile(s.filename)}
                muted
                startFrom={s.startFrom ?? 0}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </Sequence>
        );
      })}

      {/* ── CINEMATIC OVERLAY (hook + subtitles + badge + ticker) ── */}
      <ShortsOverlay
        hookLines={config.hookLines}
        subtitleLines={subtitleLines}
        accentColor={config.accentColor}
      />
    </AbsoluteFill>
  );
};
