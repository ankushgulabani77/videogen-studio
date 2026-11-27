import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
  useCurrentFrame,
  Img,
} from 'remotion';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';
import { DocumentHighlighter } from '../components/DocumentHighlighter';

export const SCENE_6_DURATION = 2000;

export const Scene6_ThreePaths: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: VO + CINEMATIC MUSIC
          vo_act6.mp3: 1960 frames (0 -> 1960)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={1960}>
        <Audio src={staticFile('ai_tax/audio/vo_act6.mp3')} volume={1.0} />
      </Sequence>

      <Audio src={staticFile('ai_tax/audio/music_unseen_ledger.mp3')} volume={0.20} />

      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: PATH 1 — NEW SUPPLY LAG (0 -> 650 frames)
          VO: "How does the AI Tax end? Historically, semiconductor cycles resolve in one of three ways..."
          100% Real 1080p Video Footage
          ───────────────────────────────────────────────────────────── */}
      {/* 0 -> 350: Intel Megasite Fab Drone Construction */}
      <Sequence from={0} durationInFrames={350}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/intel_drone_megafab.mp4')}
            startFrom={0}
            endAt={350}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={60} durationInFrames={180}>
          <KineticWordPunch
            word="PATH 1: NEW SUPPLY"
            color="#D97706"
            subtext="3 TO 5 YEARS & $20 BILLION PER ADVANCED FOUNDRY"
            transparentBg={true}
            fontSize={105}
            duration={180}
          />
        </Sequence>
      </Sequence>

      {/* 350 -> 650: TSMC Arizona Drone Clean */}
      <Sequence from={350} durationInFrames={300}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/tsmc_az_drone_clean.mp4')}
            startFrom={0}
            endAt={300}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={20} durationInFrames={260}>
          <EditorialChyron
            lines={[
              'Advanced Fab Construction Lead Time',
              'TSMC Arizona, Samsung Taylor & Micron New York will not ease consumer supplies this year',
            ]}
            accentColor="#D97706"
            exitAtFrame={240}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2: PATH 2 — ANTITRUST ENFORCEMENT (650 -> 1300 frames)
          VO: "Path Two: Antitrust Enforcement. If the federal court in California enforces Section One..."
          ───────────────────────────────────────────────────────────── */}
      {/* 650 -> 1000: Silicon Semiconductor Fab Cleanroom & Pods */}
      <Sequence from={650} durationInFrames={350}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/supply_chain_silicon_fab.mp4')}
            startFrom={0}
            endAt={350}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={50} durationInFrames={180}>
          <KineticWordPunch
            word="PATH 2: ANTITRUST"
            color="#DC2626"
            subtext="SHERMAN ACT SECTION 1 · MANDATORY QUOTAS & TREBLE DAMAGES"
            transparentBg={true}
            fontSize={105}
            duration={180}
          />
        </Sequence>
      </Sequence>

      {/* 1000 -> 1300: Sherman Act § 1 Legal Document & Federal Oversight */}
      <Sequence from={1000} durationInFrames={300}>
        {/* 1000 -> 1160 (160 frames): Tactile 3D Document Reveal with Highlighter */}
        <Sequence from={0} durationInFrames={160}>
          <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#070C16' }}>
            <Img
              src={staticFile('ai_tax/assets/independent_photos/legal_sherman_antitrust_act_document.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'contrast(1.08) brightness(0.92)',
                transform: 'scale(1.04)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at center, rgba(7, 12, 22, 0.45) 0%, rgba(7, 12, 22, 0.85) 100%)',
              }}
            />
          </AbsoluteFill>
          <DocumentHighlighter
            publication="U.S. DISTRICT COURT // N.D. CALIFORNIA"
            headline="Sherman Antitrust Act § 1 Enforcement Action"
            quote="Mandatory consumer memory allocations & treble damages for artificial supply restriction."
            byline="Federal Trade Commission & U.S. Department of Justice"
            date="July 2026"
            sourceTag="LEGAL EXHIBIT"
            color="#DC2626"
            startFrame={0}
            duration={150}
          />
        </Sequence>

        {/* 1160 -> 1300 (140 frames): Federal Court Exterior & Editorial Chyron */}
        <Sequence from={160} durationInFrames={140}>
          <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#070C16' }}>
            <Img
              src={staticFile('ai_tax/assets/independent_photos/legal_us_supreme_court_exterior.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'contrast(1.08) brightness(0.92)',
                transform: 'scale(1.04)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at center, rgba(7, 12, 22, 0.45) 0%, rgba(7, 12, 22, 0.85) 100%)',
              }}
            />
          </AbsoluteFill>
          <EditorialChyron
            lines={[
              'Federal Court Oversight · N.D. California Docket',
              'Court order could legally compel foundries to restore minimum consumer memory supplies',
            ]}
            accentColor="#DC2626"
            exitAtFrame={125}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: PATH 3 — WALL STREET CAPEX DEFLATION (1300 -> 2000 frames)
          VO: "Path Three: The Wall Street Deflation. Analysts at Goldman Sachs and Sequoia have begun questioning..."
          100% Real 1080p Video Footage
          ───────────────────────────────────────────────────────────── */}
      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: PATH 3 — WALL STREET CAPEX DEFLATION & HBM CONVERSION (1300 -> 2000 frames)
          VO: "Path Three: The Wall Street Deflation. Analysts at Goldman Sachs and Sequoia have begun questioning whether $760 billion in annual capex can ever generate economic returns. If hyperscaler capex contracts, memory makers will have no choice but to convert HBM lines back to consumer silicon."
          100% Real 1080p Semiconductor Cleanroom & Wafer Lithography Footage (Zero News Anchors)
          ───────────────────────────────────────────────────────────── */}
      {/* 1300 -> 1620 (320 frames): ASML EUV Cleanroom Mega-Facility & Goldman Sachs Capex Interrogation */}
      <Sequence from={1300} durationInFrames={320}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/asml_euv_cleanroom_fab.mp4')}
            startFrom={0}
            endAt={320}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.85) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={20} durationInFrames={120}>
          <KineticWordPunch
            word="PATH 3: CAPEX CRACK"
            color="#00A3E0"
            subtext="$760 BILLION ANNUAL INFRASTRUCTURE SPENDING SCRUTINY"
            transparentBg={true}
            fontSize={100}
            duration={120}
          />
        </Sequence>

        {/* 130 -> 310 (180 frames): Goldman Sachs Equity Research Leaked Dossier on $760B Capex */}
        <Sequence from={130} durationInFrames={185}>
          <DocumentHighlighter
            publication="GOLDMAN SACHS EQUITY RESEARCH · TOP OF MIND (ISSUE 129)"
            headline="Gen AI: Too Much Spend, Too Little Benefit?"
            byline="JIM COVELLO, HEAD OF GLOBAL EQUITY RESEARCH · GOLDMAN SACHS"
            quote="What $1 trillion problem will AI solve? Replacing low-cost jobs with tremendously expensive technology is the polar opposite of prior tech transitions."
            date="July 2024"
            sourceTag="CAPEX SCRUTINY"
            color="#00A3E0"
            duration={185}
          />
        </Sequence>
      </Sequence>

      {/* 1620 -> 2000 (380 frames): ASML Sub-Nanometer Lithography Wafer Stage & HBM Conversion */}
      <Sequence from={1620} durationInFrames={380}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/asml_wafer_stage_lithography.mp4')}
            startFrom={0}
            endAt={380}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.85) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={30} durationInFrames={160}>
          <KineticWordPunch
            word="HBM LINE RECONVERSION"
            color="#10B981"
            subtext="FOUNDRIES FORCED TO RESTORE CONSUMER SILICON WAFER CAPACITY"
            transparentBg={true}
            fontSize={95}
            duration={160}
          />
        </Sequence>

        <Sequence from={180} durationInFrames={190}>
          <EditorialChyron
            lines={[
              'Automated Fab Line Reallocation',
              'When hyperscaler capex freezes, wafer lines automatically revert to consumer DDR5 & NAND memory',
            ]}
            accentColor="#10B981"
            exitAtFrame={180}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
