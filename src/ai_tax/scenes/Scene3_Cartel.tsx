import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { RapidPhotoTickSequence } from '../components/RapidPhotoTickSequence';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';
import { UnmutedSpeechBadge } from '../components/UnmutedSpeechBadge';
import { DocumentHighlighter } from '../components/DocumentHighlighter';

export const SCENE_3_DURATION = 3063; // 1440 (VO Pt1) + 418 (Sanjay clean unmute) + 1205 (VO Pt2)

export const Scene3_Cartel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: THE THREE-COMPANY STRANGLEHOLD & 2026 LAWSUIT (0 -> 1440 frames)
          VO: "Ninety percent of the world's DRAM memory and sixty percent of its NAND flash storage are controlled by just three corporations..."
          Concludes on: "...and artificially inflate global retail prices."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={1440}>
        <Audio
          src={staticFile('ai_tax/audio/vo_act3_part1.mp3')}
          volume={1.0}
        />
        <Audio
          src={staticFile('ai_tax/audio/music_calculated_risk.mp3')}
          volume={0.20}
        />

        {/* 1. Samsung Pyeongtaek Fab & 90% Monopoly Punch (0 -> 420 | 14.0s) */}
        <Sequence from={0} durationInFrames={420}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/samsung_pyeongtaek_fab.mp4')}
              startFrom={0}
              endAt={420}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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
          <KineticWordPunch
            word="THE BIG THREE"
            color="#FFFFFF"
            subtext="SAMSUNG · SK HYNIX · MICRON // 90% OF WORLD DRAM"
            transparentBg={true}
            fontSize={110}
          />
        </Sequence>

        {/* 2. Hyperscaler Pivot & Federal Antitrust Lawsuit (420 -> 940 | 520 frames) */}
        <Sequence from={420} durationInFrames={520}>
          {/* Sub-beat 2A: The 5x Margin Pivot to Hyperscalers (0 -> 240 | 8.0s) */}
          <Sequence from={0} durationInFrames={240}>
            <RapidPhotoTickSequence
              totalFrames={240}
              framesPerPhoto={60}
              photos={[
                'ai_tax/assets/independent_photos/grid_server_rack_fiber_optic_corridor.jpg',
                'ai_tax/assets/independent_photos/samsung_semiconductor_campus.jpg',
                'ai_tax/assets/independent_photos/sk_hynix_facility.jpg',
                'ai_tax/assets/independent_photos/micron_hq_boise.jpg',
              ]}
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
            <Sequence from={20} durationInFrames={180}>
              <KineticWordPunch
                word="5x MARGIN PIVOT"
                color="#D97706"
                subtext="HYPERSCALERS WAVING BLANK CHECKS // CAPACITY DIVERTED TO CLOUD GIANTS"
                transparentBg={true}
                fontSize={95}
                duration={180}
              />
            </Sequence>
          </Sequence>

          {/* Sub-beat 2B: Federal Class Action Antitrust Docket (240 -> 520 | 9.33s) */}
          <Sequence from={240} durationInFrames={280}>
            <RapidPhotoTickSequence
              totalFrames={280}
              framesPerPhoto={93}
              photos={[
                'ai_tax/assets/independent_photos/legal_us_federal_courtroom_bench.jpg',
                'ai_tax/assets/independent_photos/antitrust_legal_docket.jpg',
                'ai_tax/assets/independent_photos/legal_court_gavel_mahogany_bench.jpg',
              ]}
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
            <Sequence from={15} durationInFrames={140}>
              <DocumentHighlighter
                text="Garciaguirre v. Samsung Electronics — N.D. Cal. Filed June 25, 2026"
                color="#F59E0B"
                startFrame={0}
                duration={130}
                width={920}
              />
            </Sequence>
            <Sequence from={145} durationInFrames={135}>
              <EditorialChyron
                lines={[
                  'Sherman Antitrust Act — Section 1 Class Action',
                  'Allegation: Coordinated Throttling of Consumer Memory Under AI Pretext',
                ]}
                accentColor="#991B1B"
                duration={130}
              />
            </Sequence>
          </Sequence>
        </Sequence>

        {/* 3. CNBC SK Hynix Korea Mega-Campus Buildout (940 -> 1440 | 16.67s) */}
        <Sequence from={940} durationInFrames={500}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/cnbc_sk_hynix_korea_buildout.mp4')}
              startFrom={0}
              endAt={500}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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
          <EditorialChyron
            lines={[
              'HYPERSCALER MARGINS: 5x STANDARD CONSUMER DIE PROFIT',
              'Economic Incentive to Starve Retail Supply Chains',
            ]}
            accentColor="#D97706"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2: UNMUTED PROOF — SANJAY MEHROTRA (MICRON CEO) (1440 -> 1858 frames)
          Clean unmuted statement: 13.93s (418 frames)
          Zero collision with VO: VO Part 1 finished cleanly at 1440!
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1440} durationInFrames={418}>
        <Audio
          src={staticFile('ai_tax/audio/music_calculated_risk.mp3')}
          volume={0.08}
        />
        <AbsoluteFill>
          <Video
            src={staticFile(
              'ai_tax/assets/footage/sanjay_clean_unmute.mp4'
            )}
            startFrom={0}
            endAt={418}
            volume={1.0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>

        <UnmutedSpeechBadge
          speakerName="SANJAY MEHROTRA"
          role="CEO, Micron Technology // CNBC Davos Interview"
        />

        <div
          style={{
            position: 'absolute',
            bottom: 200,
            left: 100,
            right: 100,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(20, 23, 31, 0.90)',
              backdropFilter: 'blur(20px)',
              padding: '16px 28px',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderLeft: '5px solid #FF6B4A',
              maxWidth: 1050,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 23,
                fontWeight: 700,
                color: '#FAF7F0',
                lineHeight: 1.35,
                textShadow: '0 2px 8px rgba(0,0,0,0.85)',
              }}
            >
              &ldquo;It is also about the{' '}
              <span style={{ color: '#FF6B4A' }}>value of memory.</span>{' '}
              Memory is a key enabler of AI. It is a strategic asset today, not like just a component in the system.&rdquo;
            </div>
          </div>
        </div>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: FEDERAL CRIMINAL RECORD & HISTORICAL GUILTY PLEAS (1858 -> 3063 frames)
          VO: "Most mainstream news reports treated this as a fresh corporate dispute..."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1858} durationInFrames={1205}>
        <Audio
          src={staticFile('ai_tax/audio/vo_act3_part2.mp3')}
          volume={1.0}
        />
        <Audio
          src={staticFile('ai_tax/audio/music_calculated_risk.mp3')}
          volume={0.20}
        />

        {/* 1. Federal Criminal History & DOJ Investigation (0 -> 360 | 12.0s) */}
        <Sequence from={0} durationInFrames={360}>
          <RapidPhotoTickSequence
            totalFrames={360}
            framesPerPhoto={120}
            photos={[
              'ai_tax/assets/independent_photos/legal_doj_rfk_building_washington.jpg',
              'ai_tax/assets/independent_photos/legal_doj_antitrust_indictment_cover.jpg',
              'ai_tax/assets/independent_photos/legal_sherman_antitrust_act_document.jpg',
            ]}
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
          <Sequence from={15} durationInFrames={120}>
            <KineticWordPunch
              word="CRIMINAL HISTORY"
              color="#991B1B"
              subtext="WHAT MAINSTREAM NEWS REPORTS FORGOT TO MENTION"
              transparentBg={true}
              fontSize={100}
              duration={110}
            />
          </Sequence>
          <Sequence from={140} durationInFrames={215}>
            <DocumentHighlighter
              text="U.S. DOJ CRIMINAL CONVICTION · GUILTY PLEAS & PRISON SENTENCES"
              color="#991B1B"
              startFrame={0}
              duration={200}
              width={900}
            />
          </Sequence>
        </Sequence>

        {/* 2. Micron Cleanroom, Criminal Fines & Documented Record (360 -> 1205 | 845 frames) */}
        <Sequence from={360} durationInFrames={845}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/micron_taiwan_chip_factory.mp4')}
              startFrom={500}
              endAt={1345}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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

          <Sequence from={0} durationInFrames={320}>
            <KineticWordPunch
              word="CONVICTED"
              color="#991B1B"
              subtext="REPEAT FEDERAL OFFENDERS OF PRICE MANIPULATION"
              transparentBg={true}
              fontSize={125}
            />
          </Sequence>

          <Sequence from={320} durationInFrames={280}>
            <EditorialChyron
              lines={[
                'OVER $700,000,000 IN CRIMINAL FINES PAID TO U.S. TREASURY',
                'Source: U.S. Department of Justice Antitrust Records',
              ]}
              accentColor="#D97706"
            />
          </Sequence>

          <Sequence from={600} durationInFrames={245}>
            <KineticWordPunch
              word="DOCUMENTED RECORD"
              color="#FFFFFF"
              subtext="THE EXACT SAME PLAYBOOK EXECUTED TWENTY YEARS AGO"
              transparentBg={true}
              fontSize={95}
            />
          </Sequence>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
