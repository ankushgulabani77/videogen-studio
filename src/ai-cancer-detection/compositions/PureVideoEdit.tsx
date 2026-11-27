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
import { SECTIONS, SectionEntry } from '../data/SectionTimings';
import { CinematicGrade } from '../components/CinematicGrade';
import { CHART_MAP } from '../components/Charts';
import { ActTitleCard, ACT_BREAKS } from '../components/ActTitleCard';

// ═══════════════════════════════════════════════════════════════════════════
// PureVideoEdit.tsx — BROADCAST-GRADE DOCUMENTARY COMPOSITION
// Version: 4.0 — Director's audit upgrades (Phase 2)
//
// Upgrades applied:
//   ✅ Global CinematicGrade (color grade + vignette + letterbox + grain)
//   ✅ Crossfade transitions on video (10f in / 12f out)
//   ✅ Video contrast/saturation filter on all clips
//   ✅ 12 animated chart components over LIVE BLURRED B-ROLL (director fix #1)
//   ✅ 3 breather-cut chart pairs (NobelCard/SurvivalBar/FDA) (director fix #2)
//   ✅ MultiClipSection for 150+ frame sections (director fix #3)
//   ✅ Act title card overlays on 6 act-break sections (director fix #4)
//   ✅ Cold-open title card overlay first 3s (director fix #5)
//   ✅ Bookend visual rhyme: warm grade on section 53 vs cold section 14 (fix #6)
//   ✅ Kinetic number bugs on b-roll sections (fix #9)
//   ✅ backgroundVideo passed to all chart components
// ═══════════════════════════════════════════════════════════════════════════

import { MultiClipSection } from '../components/MultiClipSection';

const FONT = '"Inter", "Helvetica Neue", "Segoe UI", Arial, sans-serif';

// ── KINETIC NUMBER BUGS — small teal stat callouts on regular b-roll sections
// These appear in the top-right corner when a hard number is spoken mid-narration
// without a dedicated chart section. "Explainer" detail without a full chart takeover.
const KINETIC_BUGS: Record<number, { text: string; startFrame: number; endFrame: number }> = {
  3:  { text: '10,000× MORE POWER', startFrame: 50, endFrame: 200 },
  27: { text: '45 SECONDS', startFrame: 20, endFrame: 180 },
};

// ── SECTION 14 vs 53 BOOKEND GRADES — director fix #6
// id 14: "We fought cancer blindfolded" — cold, desaturated, dark = blindness
// id 53: "The medical blindfold is off" — warm, bright, hopeful = sight restored
// Viewer feels the contrast even without consciously noticing the visual rhyme.
const SECTION_COLOR_OVERRIDES: Record<number, string> = {
  14: 'contrast(1.05) saturate(0.6) brightness(0.72) hue-rotate(-10deg)',   // cold/desaturated = blindfolded
  53: 'contrast(1.08) saturate(1.35) brightness(1.08) hue-rotate(10deg)',    // warm/bright = blindfold off
};

// ─── SINGLE SECTION UNIT ───────────────────────────────────────────────────
const SectionUnit: React.FC<{ section: SectionEntry }> = ({ section }) => {
  const frame = useCurrentFrame(); // LOCAL frame — 0 = start of this Sequence

  // ── Detect asset type ──────────────────────────────────────────────────
  const hasChart = !!section.chartType && CHART_MAP[section.chartType];
  const hasClips = !hasChart && !!section.clips && section.clips.length > 1; // multi-clip sections
  const isImage =
    !hasChart && !hasClips &&
    (section.filename.toLowerCase().endsWith('.jpg') ||
      section.filename.toLowerCase().endsWith('.jpeg') ||
      section.filename.toLowerCase().endsWith('.png'));
  const isVideo = !hasChart && !hasClips && !isImage;

  // ── VISUAL CROSSFADE — Video/Image fades in and out ───────────────────
  // Does NOT affect subtitle (subtitle has its own slightly offset fade)
  const FADE_IN_F = 10;
  const FADE_OUT_F = 12;
  const visualOpacity = Math.min(
    interpolate(frame, [0, FADE_IN_F], [0, 1], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    }),
    interpolate(frame, [section.durationFrames - FADE_OUT_F, section.durationFrames], [1, 0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    })
  );

  // ── SUBTITLE FADE — slightly after video fade-in for clean reading ─────
  const subtitleOpacity = Math.min(
    interpolate(frame, [6, 18], [0, 1], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    }),
    interpolate(frame, [section.durationFrames - 10, section.durationFrames - 2], [1, 0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    })
  );

  // ── Ken Burns on still images only ────────────────────────────────────
  const scale = isImage
    ? interpolate(frame, [0, section.durationFrames], [1.0, 1.06], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      })
    : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#060810', overflow: 'hidden' }}>

      {/* ── AUDIO — individual segment, perfectly locked to this Sequence */}
      <Audio src={staticFile(section.audioFile)} />

      {/* ── VISUAL with crossfade wrapper ─────────────────────────────── */}
      <AbsoluteFill style={{ opacity: visualOpacity }}>
        {hasChart ? (
          // ── ANIMATED CHART COMPONENT over live blurred b-roll ───────────
          React.createElement(CHART_MAP[section.chartType!], {
            durationFrames: section.durationFrames,
            backgroundVideo: section.backgroundVideo, // blurred footage behind chart
          })
        ) : hasClips ? (
          // ── MULTI-CLIP SECTION — auto-splits long shots into sub-cuts ───
          // Fixes 13-second unbroken static shots (sections 4, 16, 43, 46)
          <MultiClipSection
            clips={section.clips!}
            totalDuration={section.durationFrames}
            colorFilter={SECTION_COLOR_OVERRIDES[section.id]}
          />
        ) : isImage ? (
          // ── PROOF IMAGE with Ken Burns ────────────────────────────────
          <Img
            src={staticFile(section.filename)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              backgroundColor: '#060a14',
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
              filter: 'contrast(1.08) brightness(0.95)',
            }}
          />
        ) : (
          // ── VIDEO CLIP with color correction ──────────────────────────
          <Video
            src={staticFile(section.filename)}
            muted
            startFrom={section.startFrom}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              // Use per-section color override (bookend rhyme) or default grade
              filter: SECTION_COLOR_OVERRIDES[section.id]
                ?? 'contrast(1.12) saturate(1.08) brightness(0.96)',
            }}
          />
        )}
      </AbsoluteFill>

      {/* ── ACT TITLE CARD OVERLAY — only on 6 act-break sections ─────── */}
      {ACT_BREAKS[section.id] && (
        <ActTitleCard
          actNumber={ACT_BREAKS[section.id].actNumber}
          title={ACT_BREAKS[section.id].title}
          sectionDuration={section.durationFrames}
        />
      )}

      {/* ── KINETIC NUMBER BUG — small stat callout on b-roll sections ── */}
      {KINETIC_BUGS[section.id] && (() => {
        const bug = KINETIC_BUGS[section.id];
        const bugOpacity = Math.min(
          interpolate(frame, [bug.startFrame, bug.startFrame + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          interpolate(frame, [bug.endFrame - 12, bug.endFrame], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        return (
          <div style={{
            position: 'absolute', top: 110, right: 90, zIndex: 15,
            opacity: bugOpacity,
            background: 'rgba(0,0,0,0.55)',
            border: '1px solid rgba(56,217,192,0.4)',
            borderRadius: 6,
            padding: '6px 18px',
            fontFamily: FONT,
            fontSize: 22,
            fontWeight: 700,
            color: '#38d9c0',
            letterSpacing: 2,
          }}>
            {bug.text}
          </div>
        );
      })()}

      {/* ── SUBTITLE — BBC lower-third gradient scrim, left-aligned ─────
          Left-aligned = broadcast standard.
          Centered = meme/YouTube auto-caption style.
          Gradient scrim replaces the heavy black pill box.
          Position: above the letterbox bar (68px tall) = bottom: 90px minimum
      */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 280,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.82) 100%)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-start',
          padding: '0 130px 90px 130px',
          zIndex: 20,
          opacity: subtitleOpacity,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: FONT,
            fontSize: 35,
            fontWeight: 500,      // 500 not 700 — broadcast weight, not banner weight
            color: '#f0f4f8',
            letterSpacing: 0.4,
            lineHeight: 1.5,
            maxWidth: 1300,
            textShadow: '0 2px 22px rgba(0, 0, 0, 0.95)',
          }}
        >
          {section.text}
        </span>
      </div>

    </AbsoluteFill>
  );
};


// ─── MAIN COMPOSITION ──────────────────────────────────────────────────────
export const PureVideoEdit: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#060810' }}>

      {/* 55 SECTIONS — each is a self-contained locked Sequence */}
      {SECTIONS.map((section) => (
        <Sequence
          key={section.id}
          from={section.startFrame}
          durationInFrames={section.durationFrames}
          layout="none"
        >
          <SectionUnit section={section} />
        </Sequence>
      ))}

      {/* ── COLD-OPEN TITLE CARD — first 3s of the film (director fix #5) ────
          Overlays on top of section 1 (NASA footage).
          Fast title reveal then fades to let the footage breathe.
          This is the difference between "explainer video" and "documentary".
          No new Sequence needed — it's a global overlay starting at frame 0.
      */}
      <TitleCardOverlay />

      {/* ── CINEMATIC GRADE — applied ONCE globally above all sections ──────
          This is what makes 55 different source clips feel like they
          were shot by the same crew: color grade + vignette + letterbox + grain.
          Must sit above section content (zIndex 90–94) but below nothing.
      */}
      <CinematicGrade />

    </AbsoluteFill>
  );
};

// ─── COLD-OPEN TITLE CARD OVERLAY ─────────────────────────────────────────────
// Plays over the top of NASA section 1 footage for the first 90 frames (3s).
// No frame-shifting required. No audio impact. Pure overlay.
const TitleCardOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const TITLE_HOLD = 55;   // frames to hold at full opacity
  const FADE_OUT_START = TITLE_HOLD + 5;
  const FADE_OUT_END = 90;

  const opacity = Math.min(
    interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(frame, [FADE_OUT_START, FADE_OUT_END], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  if (frame > FADE_OUT_END) return null;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        zIndex: 50, // above footage, below letterbox/grade
        pointerEvents: 'none',
      }}
    >
      <div style={{
        textAlign: 'center',
        fontFamily: FONT,
        fontSize: 52,
        fontWeight: 800,
        color: '#f0f4f8',
        letterSpacing: 3,
        textShadow: '0 4px 40px rgba(0,0,0,0.95)',
        lineHeight: 1.3,
        maxWidth: 900,
      }}>
        WILL AI FINALLY CURE CANCER?
      </div>
      <div style={{
        position: 'absolute',
        bottom: 'calc(50% - 80px)',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 120,
        height: 2,
        background: 'linear-gradient(90deg, transparent, #38d9c0, transparent)',
      }} />
    </AbsoluteFill>
  );
};
