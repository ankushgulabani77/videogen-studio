// src/compositions/PureVideoEdit.tsx
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  Video,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { SECTIONS, TOTAL_FRAMES } from '../data/schedules';
import { CinematicGrade } from '../components/CinematicGrade';
import { TitleCardOverlay } from '../components/TitleCardOverlay';
import { MultiClipSection } from '../components/MultiClipSection';
import { MultiClipAuto } from '../components/MultiClipAuto';
import { CHART_MAP } from '../components/Charts';
import { ActTitleCardV2 } from '../components/ActTitleCardV2';
import { ActTitleCard, ACT_BREAKS } from '../components/ActTitleCard';
import { DebugHUD } from '../components/qa/DebugHUD';
import { NewOverlays, OVERLAY_SECTION_IDS } from './NewOverlays';
import { CinematicTextReveal } from '../components/motion/CinematicTextReveal';
import { StaggerSubtitle } from '../components/motion/StaggerSubtitle';
import { GlowKineticBug } from '../components/motion/GlowKineticBug';
import { DocumentaryTexture } from '../components/motion/DocumentaryTexture';
import { SubscribePopup } from '../components/motion/SubscribePopup';
import { EndScreen } from '../components/EndScreen';
import { MusicTrack } from '../components/MusicTrack';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';

// ── Per-section emotional color overrides ───────────────────────────────────
// id 14: "We fought cancer blindfolded" → cold/desaturated
// id 53: "The medical blindfold is off" → warm/bright bookend
const SECTION_COLOR_OVERRIDES: Record<number, string> = {
   5: 'contrast(1.08) saturate(1.25) brightness(1.06) hue-rotate(8deg)',   // warm pivot: "Until maybe now."
  14: 'contrast(1.05) saturate(0.6)  brightness(0.72) hue-rotate(-10deg)', // cold/desat: "fought blindfolded"
  53: 'contrast(1.08) saturate(1.35) brightness(1.08) hue-rotate(10deg)',  // warm/bright: "blindfold is off"
};

// ── Micro-retention kinetic number bugs ────────────────────────────────────
// Small teal stat callouts in the top-right corner on key b-roll beats.
const KINETIC_BUGS: Record<number, { text: string; start: number; end: number }> = {
  3:  { text: '1.56M NEW CASES · INDIA',  start: 40,  end: 200 },
  27: { text: 'UP TO 2 YEARS EARLY',      start: 10,  end: 160 },
  30: { text: '3.2% SURVIVAL',             start: 30,  end: 150 },
  34: { text: '5% → 91% SURVIVAL',         start: 70,  end: 220 },
  38: { text: '$53B PROJECTED BY 2034',    start: 60,  end: 210 },
  39: { text: '1,400+ FDA APPROVALS',      start: 60,  end: 210 },
};

// ── Single section unit ─────────────────────────────────────────────────────
const SectionUnit: React.FC<{
  id: number;
  audioFile: string;
  durationFrames: number;
  filename?: string;
  startFrom?: number;
  chartType?: string;
  backgroundVideo?: string;
  text: string;
  clips?: { filename: string; startFrom?: number }[];
  isDocumentSection?: boolean;
}> = ({ id, audioFile, durationFrames, filename, startFrom = 0, chartType, backgroundVideo, text, clips, isDocumentSection = false }) => {
  const frame = useCurrentFrame();

  // ── Hard Cuts (Snappy Pacing) ──────────────────────────────────────────────
  const FADE_IN_F  = 0;
  const FADE_OUT_F = 0;
  const visualOpacity = 1;

  // 💬 Subtitle — always fully visible, no fade (hard cuts only)
  const subtitleOpacity = interpolate(frame, [4, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Media file resolution ─────────────────────────────────────────────────
  // Priority: filename first (set on all sections), then backgroundVideo as fallback.
  // Chart sections now have both filename (primary footage) and chartType (lower-third overlay).
  const primaryMedia = filename && filename !== '' ? filename : backgroundVideo;

  const isImage = !!primaryMedia && (
    primaryMedia.toLowerCase().endsWith('.jpg') ||
    primaryMedia.toLowerCase().endsWith('.jpeg') ||
    primaryMedia.toLowerCase().endsWith('.png')
  );
  const isVideo = !!primaryMedia && !isImage;

  // Ken Burns for stills
  const scale = isImage
    ? interpolate(frame, [0, durationFrames], [1.0, 1.06], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 1;

  // Per-section color grade (bookend contrast rhyme + default)
  const filter = SECTION_COLOR_OVERRIDES[id] ?? 'contrast(1.12) saturate(1.08) brightness(0.96)';

  // Kinetic number bug data for this section
  const bug = KINETIC_BUGS[id];
  const bugOpacity = bug
    ? Math.min(
        interpolate(frame, [bug.start, bug.start + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        interpolate(frame, [bug.end - 12, bug.end],     [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent', overflow: 'hidden', pointerEvents: 'none' }}>
      {/* ── Audio & Video Backgrounds are now handled centrally at Root level ── */}
      {/* ❤️ Chart graphic — BBC lower-third style, renders OVER the footage ❤️ */}
      {/* Passes NO backgroundVideo — ChartOverlayWrapper is now a transparent panel only */}
      {chartType && CHART_MAP[chartType] && (() => {
        const ChartComp = CHART_MAP[chartType];
        return <ChartComp durationFrames={durationFrames} />;
      })()}
      {/* 💬 Subtitle bar — suppressed on overlay sections to prevent text collision 💬 */}
      {/* Only show subtitle when no overlay is registered for this section ID */}
      {!OVERLAY_SECTION_IDS.has(id) && (
        (!primaryMedia || primaryMedia === '') && text.length < 60 ? (
          // BLACK SCREEN mode: centered, enormous, cinematic (only id5 "Why?" hits this)
          (<CinematicTextReveal text={text} startFrame={4} accentColor="#c8a24d" />)
        ) : (
          // STANDARD B-ROLL mode: lower-third with clean gradient
          (<StaggerSubtitle text={text} startFrame={4} position={chartType ? 'top' : 'bottom'} />)
        )
      )}
      {/* ── Act title card (on act-break section IDs only) ── */}
      {ACT_BREAKS[id] && (
        <ActTitleCardV2
          actNumber={ACT_BREAKS[id].actNumber}
          title={ACT_BREAKS[id].title}
          sectionDuration={durationFrames}
        />
      )}
      {/* ── Kinetic number bug — also suppressed on overlay sections to prevent clash ── */}
      {bug && !OVERLAY_SECTION_IDS.has(id) && (
        <GlowKineticBug
          text={bug.text}
          startFrame={bug.start}
          endFrame={bug.end}
          accentColor="#38d9c0"
        />
      )}
      {/* ── Debug HUD — DISABLED for final output ── */}
      {/* <DebugHUD enabled={false} sectionId={id} chartType={chartType} audioFile={audioFile} text={text} /> */}
    </AbsoluteFill>
  );
};

// ── Document section IDs (get paper bg + no darkening) ───────────────────
const DOCUMENT_SECTION_IDS = new Set([6, 10, 15, 16, 17, 20, 24, 32, 38, 39]);

// ── Master Continuous B-Roll Engine (Merges adjacent matching filenames to eliminate short video cuts & restarts) ──
interface MergedVideoScene {
  startFrame: number;
  durationFrames: number;
  filename: string;
  startFrom: number;
  clips?: any[];
}
const MERGED_VIDEO_SCENES: MergedVideoScene[] = [];
SECTIONS.forEach((s) => {
  const prev = MERGED_VIDEO_SCENES[MERGED_VIDEO_SCENES.length - 1];
  if (prev && prev.filename === s.filename && !(s as any).clips && !prev.clips) {
    prev.durationFrames += s.durationFrames;
  } else {
    MERGED_VIDEO_SCENES.push({
      startFrame: s.startFrame,
      durationFrames: s.durationFrames,
      filename: s.filename,
      startFrom: s.startFrom || 0,
      clips: (s as any).clips,
    });
  }
});

// ── Main composition ─────────────────────────────────────────────────────────
export const PureVideoEdit: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#08090e' }}>
      {/* 🔥 MASTER FAST VOICEOVER — SINGLE CONTINUOUS PAUSE-FREE AUDIO TRACK 🔥 */}
      <Audio src={staticFile("audio/master_vo.mp3")} endAt={11735} />
      {/* =========================================================================
          🎵 4-ACT CINEMATIC MUSIC SYSTEM
          Act 1 — The Last Variable     (frames 0 → 2982)
          Act 2 — Where the Light Begins (frames 2983 → 6153)
          Act 3 — The Critical Window    (frames 6154 → 9342)
          Act 4 — Between Two Sutures    (frames 9343 → END)
          All tracks loop seamlessly. 60-frame crossfade between acts.
          ========================================================================= */}

      {/* ACT 1: THE ENIGMA (0:00 → 1:39) — Dark, unsettling, the 52-year wall */}
      <Sequence from={0} durationInFrames={2983 + 60} layout="none">
        <Audio src={staticFile('audio/music/track_01_tension.mp3')} volume={0.13} loop />
      </Sequence>

      {/* ACT 2: WHERE THE LIGHT BEGINS (1:39 → 3:25) — AlphaFold wonder, breakthrough */}
      <Sequence from={2983 - 60} durationInFrames={(6154 - 2983) + 120} layout="none">
        <Audio src={staticFile('audio/music/track_02_wonder.mp3')} volume={0.13} loop />
      </Sequence>

      {/* ACT 3: THE CRITICAL WINDOW (3:25 → 5:11) — Clinical impact, time is the war */}
      <Sequence from={6154 - 60} durationInFrames={(9343 - 6154) + 120} layout="none">
        <Audio src={staticFile('audio/music/track_03_drive.mp3')} volume={0.13} loop />
      </Sequence>

      {/* ACT 4: BETWEEN TWO SUTURES (5:11 → END) — Ethics, resolution, eyes wide open */}
      <Sequence from={9343 - 60} durationInFrames={Math.max(1, TOTAL_FRAMES - (9343 - 60))} layout="none">
        <Audio src={staticFile('audio/music/track_04_resolution.mp3')} volume={0.13} loop />
      </Sequence>
      {/* ── TRACK 1: UNIFIED CONTINUOUS B-ROLL VIDEO TRACK (Eliminates micro-stutters and 1s jumps) ── */}
      {MERGED_VIDEO_SCENES.map((sc, idx) => {
        const isImage = /\.(jpeg|jpg|png|webp|gif)$/i.test(sc.filename);
        return (
          <Sequence key={`video-scene-${idx}`} from={sc.startFrame} durationInFrames={sc.durationFrames} layout="none">
            <AbsoluteFill>
              {sc.clips && sc.clips.length > 1 ? (
                sc.clips.map((clip: any, i: number) => {
                  const perClip = Math.floor(sc.durationFrames / sc.clips.length);
                  const clipFrom = i * perClip;
                  const clipDur = i === sc.clips.length - 1 ? sc.durationFrames - clipFrom : perClip;
                  return (
                    <Sequence key={i} from={clipFrom} durationInFrames={clipDur} layout="none">
                      <Video
                        src={staticFile(clip.filename)}
                        muted
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  );
                })
              ) : isImage ? (
                <Img
                  src={staticFile(sc.filename)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <Video
                  src={staticFile(sc.filename)}
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}
            </AbsoluteFill>
          </Sequence>
        );
      })}
      {/* ── TRACK 2: AUDIO-LOCKED SUBTITLES, CHARTS & OVERLAY METADATA ── */}
      {SECTIONS.map((s) => (
        <Sequence key={s.id} from={s.startFrame} durationInFrames={s.durationFrames} layout="none">
          <SectionUnit
            id={s.id}
            audioFile={s.audioFile}
            durationFrames={s.durationFrames}
            filename={s.filename}
            startFrom={s.startFrom}
            chartType={s.chartType}
            backgroundVideo={s.backgroundVideo}
            text={s.text}
            clips={(s as any).clips}
            isDocumentSection={DOCUMENT_SECTION_IDS.has(s.id)}
          />
        </Sequence>
      ))}
      {/* Professional AE-Style Motion Overlays */}
      <NewOverlays />
      {/* Mid-Roll Subscribe Animation (Act 2 start: frame 2983) */}
      <Sequence from={2983} durationInFrames={180} layout="none">
        <SubscribePopup startFrame={0} channelName="Dreams Untold" />
      </Sequence>
      {/* Global cinematic grade — disabled to remove heavy shadows */}
      {/* <CinematicGrade /> */}
      {/* End screen — locked specifically to final Section 55 */}
      <Sequence 
        from={SECTIONS.find(s => s.id === 55)?.startFrame || TOTAL_FRAMES - 150} 
        durationInFrames={SECTIONS.find(s => s.id === 55)?.durationFrames || 150} 
        layout="none"
      >
        <EndScreen
          startFrame={0}
          channelName="YOUR CHANNEL NAME"
          nextVideoTitle="Robot Surgeons on Trial"
          nextVideoSubtitle="Who is liable when AI operates?"
          accentColor="#c8a24d"
        />
      </Sequence>
      {/* Texture overlay — lighter grain for editorial look */}
      <DocumentaryTexture
        grainIntensity={0.06}
        vignetteStrength={0}
        showDust={false}
        warmth={0.015}
      />
    </AbsoluteFill>
  );
};

export const TOTAL = TOTAL_FRAMES;
