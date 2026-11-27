import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  Img,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { RapidPhotoTickSequence } from '../components/RapidPhotoTickSequence';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';
import { UnmutedSpeechBadge } from '../components/UnmutedSpeechBadge';

export const SCENE_0_DURATION = 1660;

export const Scene0_ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: UNMUTED COLD OPEN — AKASH AMBANI (0 -> 366 frames)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={366}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/akash_clean_hook.mp4')}
            startFrom={0}
            endAt={366}
            volume={1.0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>

        {/* Top-Right Authentic Evidence Badge */}
        <UnmutedSpeechBadge
          speakerName="AKASH AMBANI"
          role="Reliance Jio // India AI Summit 2026"
        />

        {/* Synchronized Kinetic Subtitle Strip */}
        <div
          style={{
            position: 'absolute',
            bottom: 165,
            left: 120,
            right: 120,
            textAlign: 'center',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(20, 23, 31, 0.88)',
              backdropFilter: 'blur(20px)',
              padding: '16px 28px',
              borderRadius: 14,
              border: '1.5px solid rgba(255, 255, 255, 0.22)',
              borderLeft: '5px solid #FF6B4A',
              maxWidth: 960,
            }}
          >
            <span
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 24,
                fontStyle: 'italic',
                color: '#FAF7F0',
                lineHeight: 1.4,
                textShadow: '0 2px 10px rgba(0,0,0,0.9)',
              }}
            >
              "You don't have to have particular expertise or have the costly infrastructure that comes with building an AI business."
            </span>
          </div>
        </div>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2: TITLE SLAM & BASS DROP (366 -> 430 frames | 2.1s)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={366} durationInFrames={64}>
        <RapidPhotoTickSequence
          totalFrames={64}
          framesPerPhoto={16}
          photos={[
            'ai_tax/assets/independent_photos/retail_indian_smartphone_market.jpg',
            'ai_tax/assets/independent_photos/hardware_smartphone_motherboard_chip.jpg',
            'ai_tax/assets/independent_photos/india_mobile_retail.jpg',
            'ai_tax/assets/independent_photos/hardware_ddr_dram_memory_module.jpg',
          ]}
        />
        <KineticWordPunch
          word="THE AI TAX"
          color="#FFFFFF"
          subtext="THE HIDDEN SURCHARGE ON EVERYTHING YOU OWN"
          transparentBg={true}
          fontSize={130}
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: COLD OPEN NARRATION (430 -> 1660 frames)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={430} durationInFrames={1230}>
        <Audio
          src={staticFile('ai_tax/audio/vo_cold_open.mp3')}
          volume={1.0}
        />
        <Audio
          src={staticFile('ai_tax/audio/music_calculated_risk.mp3')}
          volume={0.20}
        />

        {/* 1. Real Consumer Electronics Retail Floor (0 -> 270) */}
        <Sequence from={0} durationInFrames={270}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/real_consumer_electronics_retail.mp4')}
              startFrom={0}
              endAt={270}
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
          <Sequence from={20} durationInFrames={160}>
            <KineticWordPunch
              word="₹1,34,900"
              color="#D97706"
              subtext="BASELINE IPHONE FLAGSHIP LAUNCH IN INDIA"
              transparentBg={true}
              fontSize={100}
            />
          </Sequence>
        </Sequence>

        {/* 2. Flagship Price Shock & Benchmark Chyron (270 -> 750 | 480 frames) */}
        <Sequence from={270} durationInFrames={480}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/reuters_apple_store_floor.mp4')}
              startFrom={0}
              endAt={480}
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

          <Sequence from={20} durationInFrames={160}>
            <KineticWordPunch
              word="₹1,89,900+"
              color="#FF6B4A"
              subtext="+₹55,000 HARDWARE INFLATION TAX"
              transparentBg={true}
              fontSize={115}
            />
          </Sequence>

          <Sequence from={200} durationInFrames={260}>
            <EditorialChyron
              lines={[
                'FLAGSHIP SMARTPHONE INFLATION: ₹1.89 LAKHS BENCHMARK',
                'Source: Counterpoint Premium Tech Index / Bloomberg Intelligence, 2026',
              ]}
              accentColor="#FF6B4A"
            />
          </Sequence>
        </Sequence>

        {/* 4. MacBook Pro, NVMe SSD & The Utility Invoice (750 -> 990 | 240 frames) */}
        <Sequence from={750} durationInFrames={240}>
          {/* Sub-beat A: MacBook Pro & Hardware Markups (0 -> 110) */}
          <Sequence from={0} durationInFrames={110}>
            <AbsoluteFill>
              <Video
                src={staticFile('ai_tax/assets/footage/apple_macbook_pro_hardware_demanding.mp4')}
                startFrom={90}
                endAt={200}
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
            <Sequence from={15} durationInFrames={95}>
              <KineticWordPunch
                word="+$400 TAX"
                color="#FF6B4A"
                subtext="M-SERIES MACBOOK PRO & HIGH-SPEED SSD MARKUP"
                transparentBg={true}
                fontSize={105}
              />
            </Sequence>
          </Sequence>

          {/* Sub-beat B: CNBC Electric Bills Investigation & The Invoice (110 -> 240) */}
          <Sequence from={110} durationInFrames={130}>
            <AbsoluteFill>
              <Video
                src={staticFile('ai_tax/assets/footage/cnbc_electric_bills_surge.mp4')}
                startFrom={400}
                endAt={530}
                volume={0}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(7, 12, 22, 0.45)',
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
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(20, 23, 31, 0.88)',
                  backdropFilter: 'blur(20px)',
                  padding: '24px 36px',
                  borderRadius: 14,
                  border: '1.5px solid rgba(255, 255, 255, 0.22)',
                  borderLeft: '6px solid #FF6B4A',
                  maxWidth: 920,
                  textAlign: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    fontSize: 28,
                    fontStyle: 'italic',
                    color: '#FAF7F0',
                    lineHeight: 1.4,
                    textShadow: '0 2px 10px rgba(0,0,0,0.9)',
                  }}
                >
                  "You didn't vote for the AI revolution. But you are already paying the invoice."
                </span>
              </div>
            </div>
            <Sequence from={10} durationInFrames={120}>
              <EditorialChyron
                lines={[
                  'CONSUMER UTILITY SURCHARGE · AI CAPITAL LOADED ONTO RATEPAYERS',
                  'Source: CNBC Energy Investigation & U.S. EIA Data, 2026',
                ]}
                accentColor="#FF6B4A"
                exitAtFrame={115}
              />
            </Sequence>
          </Sequence>
        </Sequence>

        {/* 5. Power Grid Substation & Utility Invoice (990 -> 1230) */}
        <Sequence from={990} durationInFrames={240}>
          <AbsoluteFill>
            <Video
              src={staticFile('ai_tax/assets/footage/bloomberg_power_grid_rebuild.mp4')}
              startFrom={0}
              endAt={240}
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
            word="ON YOUR BILL"
            color="#FFFFFF"
            subtext="AI INFRASTRUCTURE CAPITAL LOADED ONTO MONTHLY UTILITY METERS"
            transparentBg={true}
            fontSize={110}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
