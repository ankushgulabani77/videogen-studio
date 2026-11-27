import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';
import { UnmutedSpeechBadge } from '../components/UnmutedSpeechBadge';

export const SCENE_2_DURATION = 3397;

export const Scene2_WaferDrain: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: THE ZERO-SUM SILICON GEOMETRY (0 -> 1870 frames | 62.33s)
          Complete narration of silicon wafer baking, predictable allocation,
          HBM vertical stacking, and the brutal 3x-4x wafer penalty.
          VO finishes completely at 1870f with zero mid-sentence cuts!
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={1870}>
        <Audio
          src={staticFile('ai_tax/audio/vo_act2.mp3')}
          startFrom={0}
          endAt={1870}
          volume={1.0}
        />
        <Audio
          src={staticFile('ai_tax/audio/music_architecture.mp3')}
          volume={0.20}
        />

        {/* 1. 90-Day Wafer Cleanroom Inspection (0 -> 380 | 12.67s) */}
        <Sequence from={0} durationInFrames={380}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/cleanroom_wafer_inspection.mp4')}
              startFrom={0}
              endAt={380}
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
              'SILICON WAFER GEOMETRY: 90 DAYS TO BAKE',
              'Single 300mm Wafer Sliced into Hundreds of Consumer Dies',
            ]}
            accentColor="#00A3E0"
          />
        </Sequence>

        {/* 2. Predictable Allocation Across 20 Years (380 -> 780 | 13.33s) */}
        <Sequence from={380} durationInFrames={400}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/cnbc_sk_hynix_hbm.mp4')}
              startFrom={0}
              endAt={400}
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
            word="ZERO-SUM SILICON"
            color="#D97706"
            subtext="SMARTPHONES, LAPTOPS & CONSOLES DIVIDING FIXED CAPACITY"
            transparentBg={true}
            fontSize={95}
          />
        </Sequence>

        {/* 3. Samsung Semiconductor HBM Vertical 3D Towers (780 -> 1290 | 17.0s) */}
        <Sequence from={780} durationInFrames={510}>
          <AbsoluteFill>
            <Video
              src={staticFile(
                'ai_tax/assets/footage/samsung_hbm_vertical_architecture.mp4'
              )}
              startFrom={0}
              endAt={510}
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
            word="12-LAYER HBM"
            color="#FF6B4A"
            subtext="HIGH BANDWIDTH MEMORY // 3D VERTICAL STACKING DIRECTLY ON GPU"
            transparentBg={true}
            fontSize={95}
          />
        </Sequence>

        {/* 4. Through-Silicon Vias & The 3x to 4x Wafer Penalty (1290 -> 1870 | 19.33s) */}
        <Sequence from={1290} durationInFrames={580}>
          <AbsoluteFill>
            <Video
              src={staticFile(
                'ai_tax/assets/footage/samsung_hbm_tsv_microchannels.mp4'
              )}
              startFrom={0}
              endAt={580}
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
          <Sequence from={20} durationInFrames={190}>
            <KineticWordPunch
              word="THROUGH-SILICON VIAS"
              color="#FAF7F0"
              subtext="12 DIES BOUND TOGETHER WITH MICROSCOPIC VERTICAL CONDUITS"
              transparentBg={true}
              fontSize={85}
            />
          </Sequence>
          <Sequence from={220} durationInFrames={350}>
            <EditorialChyron
              duration={350}
              lines={[
                'HBM CONSUMES 3x TO 4x MORE SILICON WAFER AREA THAN SMARTPHONE RAM',
                'Source: Semiconductor Industry Technical Consensus, 2026',
              ]}
              accentColor="#991B1B"
            />
          </Sequence>
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2: UNMUTED PROOF — JAKE SILVERMAN (BLOOMBERG) (1870 -> 2980 | 37.0s)
          Direct broadcast proof confirming the 3:1 to 4:1 silicon wafer drain
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1870} durationInFrames={1110}>
        <Audio
          src={staticFile('ai_tax/audio/music_architecture.mp3')}
          volume={0.08}
        />
        <AbsoluteFill>
          <Video
            src={staticFile(
              'ai_tax/assets/footage/bloomberg_hbm_wafer_drain_unmute.mp4'
            )}
            startFrom={0}
            endAt={1110}
            volume={1.0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>

        <UnmutedSpeechBadge
          speakerName="JAKE SILVERMAN"
          role="Bloomberg Intelligence // Semiconductors Analyst"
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
                fontSize: 24,
                fontWeight: 700,
                color: '#FAF7F0',
                lineHeight: 1.35,
                textShadow: '0 2px 8px rgba(0,0,0,0.85)',
              }}
            >
              &ldquo;High Bandwidth Memory requires more wafers than a traditional DRAM die...{' '}
              <span style={{ color: '#FF6B4A' }}>
                it's going 3 to 1, and with HBM4 it's going to about 4 to 1.
              </span>{' '}
              So as demand shifts over to AI, it takes away from capacity for traditional products.&rdquo;
            </div>
          </div>
        </div>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: CONSUMER SQUEEZE & CARTEL FOREWARNING (2980 -> 3397 | 13.9s)
          VO resumes from frame 1870 to the end of vo_act2.mp3
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={2980} durationInFrames={417}>
        <Audio
          src={staticFile('ai_tax/audio/vo_act2.mp3')}
          startFrom={1870}
          volume={1.0}
        />
        <Audio
          src={staticFile('ai_tax/audio/music_architecture.mp3')}
          volume={0.20}
        />

        {/* 1. Wafer Shortage Cleanroom & Hyperscaler Squeeze (0 -> 260 | 8.67s) */}
        <Sequence from={0} durationInFrames={260}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/supply_chain_wafer_shortage.mp4')}
              startFrom={0}
              endAt={260}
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
            word="STRIPPED AWAY"
            color="#FF6B4A"
            subtext="CAPACITY FORCIBLY DIVERTED FROM CONSUMER ELECTRONICS TO AI"
            transparentBg={true}
            fontSize={105}
          />
        </Sequence>

        {/* 2. Open Loop Punch: BUT — (260 -> 417 | 5.23s) */}
        <Sequence from={260} durationInFrames={157}>
          <AbsoluteFill style={{ overflow: 'hidden' }}>
            <Video
              src={staticFile('ai_tax/assets/footage/samsung_cleanroom_wafers.mp4')}
              startFrom={0}
              endAt={157}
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
                inset: 0,
                background: 'radial-gradient(ellipse at center, transparent 40%, rgba(7, 12, 22, 0.6) 100%)',
              }}
            />
          </AbsoluteFill>
          <KineticWordPunch
            word="BUT —"
            color="#D97706"
            subtext="WHAT MAKES THIS STORY DIFFERENT FROM EVERY EXPLAINER YOU WATCHED"
            transparentBg={true}
            fontSize={120}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
