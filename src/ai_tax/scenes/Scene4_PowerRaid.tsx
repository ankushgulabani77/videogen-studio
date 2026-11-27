import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';
import { UnmutedSpeechBadge } from '../components/UnmutedSpeechBadge';

export const SCENE_4_DURATION = 2667; // 2052 (VO Act 4) + 255 (Jensen clean unmute) + 360 (Water drain math)

export const Scene4_PowerRaid: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: VO + DUCKED CINEMATIC MUSIC
          vo_act4.mp3: 2052 frames (0 -> 2052)
          Clean Unmuted Jensen: 255 frames (2052 -> 2307)
          Water Math & Closure: 360 frames (2307 -> 2667)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={2052}>
        <Audio src={staticFile('ai_tax/audio/vo_act4.mp3')} volume={1.0} />
      </Sequence>

      {/* 2307 -> 2667: Water Drain Math VO (340f narration + 20f breathing room) */}
      <Sequence from={2307} durationInFrames={360}>
        <Audio src={staticFile('ai_tax/audio/vo_act4_water.mp3')} volume={1.0} />
      </Sequence>

      {/* Cinematic Drone Music: Ducks from 0.20 down to 0.08 during unmuted clip */}
      <Audio
        src={staticFile('ai_tax/audio/music_pm_exit.mp3')}
        volume={(f) => {
          if (f >= 2035 && f <= 2320) {
            return interpolate(f, [2035, 2052, 2300, 2320], [0.20, 0.08, 0.08, 0.20], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.20;
        }}
      />

      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: THE RESIDENTIAL METER SURCHARGE & $23B AUDIT (0 -> 900 frames)
          VO: "The hardware tax hits your wallet at checkout. The infrastructure tax hits you every single month on your utility meter..."
          100% Real 1080p Video Footage
          ───────────────────────────────────────────────────────────── */}
      {/* 0 -> 400: Reuters Power Grid footage */}
      <Sequence from={0} durationInFrames={400}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/real_power_grid_reuters.mp4')}
            startFrom={0}
            endAt={400}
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
        <Sequence from={20} durationInFrames={160}>
          <KineticWordPunch
            word="ON YOUR METER"
            color="#FFFFFF"
            subtext="AI INFRASTRUCTURE CAPITAL LOADED ONTO MONTHLY UTILITY BILLS"
            transparentBg={true}
            fontSize={105}
            duration={160}
          />
        </Sequence>
      </Sequence>

      {/* 400 -> 900: McKinsey & WaPo $23B Audit Broadcast Proof */}
      <Sequence from={400} durationInFrames={500}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/electric_bill_paying_for_ai.mp4')}
            startFrom={0}
            endAt={500}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.08)',
              transformOrigin: 'top center',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 320,
              background: 'linear-gradient(to top, #070C16 65%, transparent)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={30} durationInFrames={180}>
          <KineticWordPunch
            word="$23 BILLION"
            color="#DC2626"
            subtext="ADDED DIRECTLY TO RESIDENTIAL ELECTRICITY BILLS"
            transparentBg={true}
            fontSize={115}
            duration={180}
          />
        </Sequence>
        <Sequence from={190} durationInFrames={290}>
          <EditorialChyron
            lines={[
              'McKinsey & Washington Post Energy Audit',
              'AI datacenter capex loaded directly onto household electricity rate-payers',
            ]}
            accentColor="#D97706"
            exitAtFrame={270}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2: GRID REBUILD & INDIAN MEGAPLEXES (900 -> 2052 frames)
          VO: "Utilities build massive transmission lines, new substations... In India, this dynamic is playing out with devastating speed..."
          100% Real 1080p Video Footage
          ───────────────────────────────────────────────────────────── */}
      {/* 900 -> 1350: Substations and Peaker Plants (Bloomberg Grid Rebuild Clean) */}
      <Sequence from={900} durationInFrames={450}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/bloomberg_grid_rebuild_clean.mp4')}
            startFrom={0}
            endAt={450}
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
        <Sequence from={20} durationInFrames={380}>
          <EditorialChyron
            lines={[
              'SUBSTATIONS & PEAKER PLANTS · CAPITAL TRANSFER',
              'High-voltage infrastructure built for AI clusters passed to domestic rate-payers',
            ]}
            accentColor="#D97706"
            exitAtFrame={360}
          />
        </Sequence>
      </Sequence>

      {/* 1350 -> 1750: Datacenter Power Crunch */}
      <Sequence from={1350} durationInFrames={400}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/datacenter_power_crunch.mp4')}
            startFrom={0}
            endAt={400}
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
        <Sequence from={20} durationInFrames={200}>
          <KineticWordPunch
            word="GRID STRAIN"
            color="#F59E0B"
            subtext="HYDERABAD · NAVI MUMBAI · VISAKHAPATNAM"
            transparentBg={true}
            fontSize={110}
            duration={200}
          />
        </Sequence>
      </Sequence>

      {/* 1750 -> 2052: Bloomberg High Voltage Datacenter (Tariff Disparity) */}
      <Sequence from={1750} durationInFrames={302}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/bloomberg_high_voltage_datacenter.mp4')}
            startFrom={0}
            endAt={302}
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
              'Tariff Disparity: Corporate PPAs vs Household Rates',
              'Big tech locks discounted bulk tariffs while residential families absorb grid stress surcharges',
            ]}
            accentColor="#00A3E0"
            exitAtFrame={240}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: UNMUTED PROOF — JENSEN HUANG (NVIDIA CEO) (2052 -> 2307 frames)
          Clean unmuted broadcast clip: 8.5 seconds (255 frames)
          Zero cut-off, complete sentence ending!
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={2052} durationInFrames={255}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/jensen_clean_unmute.mp4')}
            startFrom={0}
            endAt={255}
            volume={1.0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>

        {/* Top-Right Authentic Evidence Badge */}
        <UnmutedSpeechBadge
          speakerName="JENSEN HUANG"
          role="CEO, NVIDIA // INDIA AI SUMMIT"
        />

        {/* Word-for-word Synchronized Subtitle Strip */}
        <div
          style={{
            position: 'absolute',
            bottom: 200,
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
              &ldquo;Well, India is one of the world's leading IT industries and this is the beginning of a new IT platform.&rdquo;
            </span>
          </div>
        </div>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 4: THE 5-MILLION GALLON WATER DRAIN (2307 -> 2667 frames)
          100% Real 1080p Video Footage
          ───────────────────────────────────────────────────────────── */}
      {/* 2307 -> 2487: Bloomberg Datacenter Rooftop Cooling Chillers & Water Consumption */}
      <Sequence from={2307} durationInFrames={180}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/bloomberg_datacenter_cooling_chillers.mp4')}
            startFrom={0}
            endAt={180}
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
        <Sequence from={10} durationInFrames={160}>
          <KineticWordPunch
            word="5,000,000 GALLONS"
            color="#00A3E0"
            subtext="DAILY DRINKING WATER OF 50,000 RESIDENTS CONSUMED PER DATA CENTER"
            transparentBg={true}
            fontSize={100}
            duration={160}
          />
        </Sequence>
      </Sequence>

      {/* 2487 -> 2667: Bloomberg Datacenter Thermal Infrared Heat & Evaporation */}
      <Sequence from={2487} durationInFrames={180}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/bloomberg_datacenter_thermal_infrared.mp4')}
            startFrom={0}
            endAt={180}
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
        <Sequence from={10} durationInFrames={160}>
          <EditorialChyron
            lines={[
              'Cooling Evaporation: Municipal Aquifers Depleted',
              'Millions of gallons of potable water extracted daily to cool GPU clusters',
            ]}
            accentColor="#00A3E0"
            exitAtFrame={150}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
