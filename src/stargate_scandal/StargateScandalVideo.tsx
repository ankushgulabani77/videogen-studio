import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  Sequence,
  AbsoluteFill,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { TOKENS, TIMINGS } from './types';
import { DocumentHighlighter } from './components/DocumentHighlighter';
import { KineticWordPunch } from './components/KineticWordPunch';
import { RivalrySplitScreen } from './components/RivalrySplitScreen';
import { PhaseProgressTicker } from './components/PhaseProgressTicker';
import { ScaleMultiplierCallout } from './components/ScaleMultiplierCallout';
import { NuclearTelemetryHUD } from './components/NuclearTelemetryHUD';
import { NuclearDealPill } from './components/NuclearDealPill';
import { ExecutivePill } from './components/ExecutivePill';
import { UnmutedNadellaSection } from './components/UnmutedNadellaSection';
import { CornerReminder } from './components/CornerReminder';
import { EndCard } from './components/EndCard';

// Smooth continuous camera drift component (Vox & Johnny Harris signature motion)
const CameraDriftVideo: React.FC<{
  src: string;
  durationInFrames: number;
  brightness?: number;
  blur?: number;
}> = ({ src, durationInFrames, brightness = 1.0, blur = 0 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    extrapolateRight: 'clamp',
  });
  return (
    <Video
      src={staticFile(src)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: `scale(${scale})`,
        filter: `brightness(${brightness}) ${blur > 0 ? `blur(${blur}px)` : ''}`,
      }}
      muted
    />
  );
};

// Music volume ducking curve
const getMusicVolume = (frame: number): number => {
  // Duck down during Satya Nadella unmuted speech (3012 to 3227)
  if (frame >= 3000 && frame < 3012) {
    return interpolate(frame, [3000, 3012], [0.20, 0.08], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  if (frame >= 3012 && frame <= 3227) {
    return 0.08;
  }
  if (frame > 3227 && frame <= 3242) {
    return interpolate(frame, [3227, 3242], [0.08, 0.20], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  // Elevated climax volume
  if (frame >= 4100 && frame < 4788) {
    return 0.24;
  }
  if (frame >= 4788) {
    return 0.18;
  }
  return 0.20;
};

export const StargateScandalVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.NAVY }}>
      {/* ─── SOUNDTRACK & FOLEY ─── */}
      <Audio
        src={staticFile('stargate/audio/tension_bed.mp3')}
        volume={getMusicVolume(frame)}
      />

      {/* Sub-bass transition hits */}
      <Sequence from={0} durationInFrames={60}>
        <Audio src={staticFile('stargate/audio/sub_boom.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={TIMINGS.ACT2_START} durationInFrames={60}>
        <Audio src={staticFile('stargate/audio/sub_boom.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={TIMINGS.ACT3_A_START} durationInFrames={60}>
        <Audio src={staticFile('stargate/audio/sub_boom.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={TIMINGS.ACT3_UNMUTED_START} durationInFrames={60}>
        <Audio src={staticFile('stargate/audio/sub_boom.wav')} volume={0.38} />
      </Sequence>
      <Sequence from={TIMINGS.ACT4_START} durationInFrames={60}>
        <Audio src={staticFile('stargate/audio/sub_boom.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={TIMINGS.ACT5_START} durationInFrames={60}>
        <Audio src={staticFile('stargate/audio/sub_boom.wav')} volume={0.4} />
      </Sequence>

      {/* ─── 25-SECOND CHANNEL CORNER REMINDER (Frame 750 for 180 frames) ─── */}
      <Sequence from={750} durationInFrames={180}>
        <CornerReminder />
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ACT 1: THE COLD OPEN HOOK (0 - 855 frames / 28.51s)                 */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <Sequence from={TIMINGS.ACT1_START} durationInFrames={TIMINGS.ACT1_DUR}>
        {/* Voiceover Track */}
        <Audio src={staticFile('stargate/audio/act1_hook.mp3')} volume={1.0} />

        {/* 0 - 180 frames: Stargate Abilene Texas Megacomplex Drone Aerial */}
        <Sequence from={0} durationInFrames={180}>
          <CameraDriftVideo
            src="stargate/footage/stargate_abilene_drone.mp4"
            durationInFrames={180}
            brightness={0.88}
          />
        </Sequence>

        {/* 180 - 360 frames: Masayoshi Son White House $100B-$500B Announcement */}
        <Sequence from={180} durationInFrames={180}>
          <CameraDriftVideo
            src="stargate/footage/masa_whitehouse_100b.mp4"
            durationInFrames={180}
            brightness={0.92}
          />
        </Sequence>

        {/* 360 - 540 frames: Blackwell GPU Data Hall Tour with Emily Chang */}
        <Sequence from={360} durationInFrames={180}>
          <CameraDriftVideo
            src="stargate/footage/blackwell_gpu_hall.mp4"
            durationInFrames={180}
            brightness={0.88}
          />
        </Sequence>

        {/* 540 - 700 frames: Crusoe Energy Field Operations at Texas Site */}
        <Sequence from={540} durationInFrames={160}>
          <CameraDriftVideo
            src="stargate/footage/crusoe_datacenter_field.mp4"
            durationInFrames={160}
            brightness={0.92}
          />
        </Sequence>

        {/* 700 - 855 frames: OpenAI DevDay Onstage Handshake */}
        <Sequence from={700} durationInFrames={155}>
          <CameraDriftVideo
            src="stargate/footage/devday_handshake.mp4"
            durationInFrames={155}
            brightness={0.88}
          />
        </Sequence>

        {/* Micro-Burst 1A: The Information Leaked Scoop with Animated Highlighter (15 to 150 frames / 4.5s) */}
        <Sequence from={15} durationInFrames={135}>
          <DocumentHighlighter delay={10} highlightDelay={32} duration={135} />
        </Sequence>

        {/* Micro-Burst 1B: Typographic Punch-In on the $100B Stat (220 to 310 frames / 3.0s) */}
        <Sequence from={220} durationInFrames={90}>
          <KineticWordPunch
            category="CAPITAL EXPENDITURE"
            word1="ONE HUNDRED"
            word2="BILLION"
            word3="DOLLARS"
            highlightWord="BILLION"
            subtext="100X Larger Than Any Supercomputer In Human History"
            delay={5}
            duration={85}
          />
        </Sequence>

        {/* Micro-Burst 1C: Wall Street Consensus Chip (550 to 655 frames / 3.5s) */}
        <Sequence from={550} durationInFrames={105}>
          <ExecutivePill
            name="Wall Street Consensus"
            role="'The Greatest Partnership In Tech'"
            color="#FF6B4A"
            delay={5}
            duration={100}
          />
        </Sequence>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ACT 2: THE BLUEPRINT & $100B SCALE (855 - 1901 frames / 34.87s)     */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <Sequence from={TIMINGS.ACT2_START} durationInFrames={TIMINGS.ACT2_DUR}>
        {/* Voiceover Track */}
        <Audio src={staticFile('stargate/audio/act2_blueprint.mp3')} volume={1.0} />

        {/* Visual Background: Texas Stargate campus drone & Liquid cooled racks */}
        <Sequence from={0} durationInFrames={525}>
          <CameraDriftVideo
            src="stargate/footage/stargate_abilene_drone.mp4"
            durationInFrames={525}
            brightness={0.88}
          />
        </Sequence>
        <Sequence from={525} durationInFrames={521}>
          <CameraDriftVideo
            src="stargate/footage/liquid_gpu_racks.mp4"
            durationInFrames={521}
            brightness={0.88}
          />
        </Sequence>

        {/* Micro-Burst 2A: 100X Scale Multiplier Callout (30 to 170 frames / 4.6s) */}
        <Sequence from={30} durationInFrames={140}>
          <ScaleMultiplierCallout delay={10} duration={135} />
        </Sequence>

        {/* Micro-Burst 2B: Lower-Third 5-Phase Progress Ticker (250 to 420 frames / 5.6s) */}
        <Sequence from={250} durationInFrames={170}>
          <PhaseProgressTicker delay={10} duration={160} />
        </Sequence>

        {/* Micro-Burst 2C: Power Demand Stat Punch (620 to 715 frames / 3.1s) */}
        <Sequence from={620} durationInFrames={95}>
          <KineticWordPunch
            category="GRID DEMAND"
            word1="FOUR MILLION"
            word2="HOMES"
            highlightWord="HOMES"
            subtext="5 Gigawatts Of Continuous 24/7 Grid Power"
            delay={5}
            duration={85}
          />
        </Sequence>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ACT 3: THE SECRET RIFT & UNMUTED PROOF (1901 - 3227 frames / 44.2s) */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <Sequence from={TIMINGS.ACT3_A_START} durationInFrames={TIMINGS.ACT3_A_DUR + TIMINGS.ACT3_UNMUTED_DUR}>
        {/* Part 3A: Voiceover (1901 to 3012 frames / 37.03s) */}
        <Sequence from={0} durationInFrames={TIMINGS.ACT3_A_DUR}>
          <Audio src={staticFile('stargate/audio/act3_conflict.mp3')} volume={1.0} />

          {/* Micro-Burst 3A: Nadella vs Altman Rivalry Split Screen (0 to 170 frames / 5.6s) */}
          <Sequence from={0} durationInFrames={170}>
            <RivalrySplitScreen delay={5} duration={165} />
          </Sequence>

          {/* Dynamic Solo Cut 1: Sam Altman (170 to 380 frames / 7.0s) */}
          <Sequence from={170} durationInFrames={210}>
            <CameraDriftVideo
              src="stargate/footage/altman_senate.mp4"
              durationInFrames={210}
              brightness={0.92}
            />
          </Sequence>
          <Sequence from={185} durationInFrames={105}>
            <ExecutivePill
              name="Sam Altman"
              role="CEO · OpenAI"
              color="#FF6B4A"
              delay={5}
              duration={95}
            />
          </Sequence>

          {/* Dynamic Solo Cut 2: Satya Nadella (380 to 580 frames / 6.7s) */}
          <Sequence from={380} durationInFrames={200}>
            <CameraDriftVideo
              src="stargate/footage/nadella_build.mp4"
              durationInFrames={200}
              brightness={0.88}
            />
          </Sequence>
          <Sequence from={395} durationInFrames={105}>
            <ExecutivePill
              name="Satya Nadella"
              role="CEO · Microsoft"
              color="#38BDF8"
              delay={5}
              duration={95}
            />
          </Sequence>

          {/* Micro-Burst 3B: Kinetic Punch on Monopoly Standoff (580 to 675 frames / 3.1s) */}
          <Sequence from={580} durationInFrames={95}>
            <KineticWordPunch
              category="THE COMPUTE WAR"
              word1="THE MONOPOLY"
              word2="CRACKS"
              highlightWord="CRACKS"
              subtext="OpenAI Shops $100B Stargate Beyond Microsoft's Walls"
              delay={5}
              duration={85}
            />
          </Sequence>

          {/* 580 to 1111: Clean footage building tension leading into unmuted speech */}
          <Sequence from={580} durationInFrames={531}>
            <CameraDriftVideo
              src="stargate/footage/crusoe_datacenter_field.mp4"
              durationInFrames={531}
              brightness={0.88}
            />
          </Sequence>
        </Sequence>

        {/* Part 3B: UNMUTED CEO SPEECH (3012 to 3227 frames / 7.17s) */}
        {/* Narration takes a deliberate pause! Music ducks to 0.08 */}
        <Sequence from={TIMINGS.ACT3_A_DUR} durationInFrames={TIMINGS.ACT3_UNMUTED_DUR}>
          <UnmutedNadellaSection />
        </Sequence>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ACT 4: THE NUCLEAR GAMBLE (3227 - 4100 frames / 29.11s)             */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <Sequence from={TIMINGS.ACT4_START} durationInFrames={TIMINGS.ACT4_DUR}>
        {/* Voiceover Track */}
        <Audio src={staticFile('stargate/audio/act4_nuclear.mp3')} volume={1.0} />

        {/* 0 to 320 frames: Three Mile Island Nuclear Cooling Towers */}
        <Sequence from={0} durationInFrames={320}>
          <CameraDriftVideo
            src="stargate/footage/tmi_nuclear.mp4"
            durationInFrames={320}
            brightness={0.90}
          />
        </Sequence>

        {/* 320 to 590 frames: Constellation Energy Restart Press Conference */}
        <Sequence from={320} durationInFrames={270}>
          <CameraDriftVideo
            src="stargate/footage/constellation_tmi.mp4"
            durationInFrames={270}
            brightness={0.92}
          />
        </Sequence>

        {/* 590 to 873 frames: Night City Electrical Grid */}
        <Sequence from={590} durationInFrames={283}>
          <CameraDriftVideo
            src="stargate/footage/city_grid.mp4"
            durationInFrames={283}
            brightness={0.88}
          />
        </Sequence>

        {/* Micro-Burst 4A: Nuclear Telemetry HUD (160 to 285 frames / 4.2s) */}
        {/* Docked top-left, 85%+ of cooling tower video clear */}
        <Sequence from={160} durationInFrames={125}>
          <NuclearTelemetryHUD delay={10} duration={120} />
        </Sequence>

        {/* Micro-Burst 4B: Kinetic Punch on the 5 Gigawatt Shock (400 to 495 frames / 3.2s) */}
        <Sequence from={400} durationInFrames={95}>
          <KineticWordPunch
            category="PHYSICAL LIMITS"
            word1="FIVE"
            word2="GIGAWATTS"
            highlightWord="GIGAWATTS"
            subtext="Equal To 5 Commercial Nuclear Reactors Running Flat Out 24/7"
            delay={5}
            duration={85}
          />
        </Sequence>

        {/* Micro-Burst 4C: Nuclear Deal Pill (630 to 755 frames / 4.2s) */}
        {/* Docked lower-left, 835 MW 20-Year PPA */}
        <Sequence from={630} durationInFrames={125}>
          <NuclearDealPill delay={10} duration={120} />
        </Sequence>
        {/* 755 to 873 (3.9s): Clean night power grid footage */}
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ACT 5: THE FINAL VERDICT & THERMODYNAMICS (4100 - 4788 frames)      */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <Sequence from={TIMINGS.ACT5_START} durationInFrames={TIMINGS.ACT5_DUR}>
        {/* Voiceover Track */}
        <Audio src={staticFile('stargate/audio/act5_verdict.mp3')} volume={1.0} />

        {/* Fast staccato cuts accelerating into climax */}
        <Sequence from={0} durationInFrames={160}>
          <CameraDriftVideo
            src="stargate/footage/stargate_abilene_drone.mp4"
            durationInFrames={160}
            brightness={0.88}
          />
        </Sequence>

        <Sequence from={160} durationInFrames={170}>
          <CameraDriftVideo
            src="stargate/footage/blackwell_gpu_hall.mp4"
            durationInFrames={170}
            brightness={0.90}
          />
        </Sequence>

        <Sequence from={330} durationInFrames={180}>
          <CameraDriftVideo
            src="stargate/footage/tmi_nuclear.mp4"
            durationInFrames={180}
            brightness={0.90}
          />
        </Sequence>

        <Sequence from={510} durationInFrames={178}>
          <CameraDriftVideo
            src="stargate/footage/city_grid.mp4"
            durationInFrames={178}
            brightness={0.88}
          />
        </Sequence>

        {/* Micro-Burst 5: High-Impact Climax Kinetic Punch (200 to 295 frames / 3.2s) */}
        <Sequence from={200} durationInFrames={95}>
          <KineticWordPunch
            category="THE FINAL VERDICT"
            word1="WHO CONTROLS"
            word2="THE POWER"
            word3="CONTROLS AI"
            highlightWord="THE POWER"
            subtext="You Cannot Negotiate With The Laws Of Physics"
            delay={5}
            duration={85}
          />
        </Sequence>
        {/* 295 to 688 (13.1 SECONDS): 100% clean cinematic montage building to climax */}
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* CHANNEL END CARD & CALL TO ACTION (4788 - 5100 frames / 10.4s)      */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <Sequence from={TIMINGS.END_CARD_START} durationInFrames={TIMINGS.END_CARD_DUR}>
        <Video
          src={staticFile('stargate/footage/city_grid.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35) blur(4px)' }}
          muted
        />
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
