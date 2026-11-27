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
import { EditorialChyron } from './components/EditorialChyron';
import { UnmutedSpeechBadge } from './components/UnmutedSpeechBadge';
import { BurryQuotePunch } from './components/BurryQuotePunch';
import { ValuationVsRevenue } from './components/ValuationVsRevenue';
import { HistoricalParallel } from './components/HistoricalParallel';
import { RegulatoryMoatDiagram } from './components/RegulatoryMoatDiagram';
import { ColdOpenHook } from './components/ColdOpenHook';
import { DocumentHighlighter } from './components/DocumentHighlighter';
import { KineticWordPunch } from './components/KineticWordPunch';
import { RivalrySplitScreen } from './components/RivalrySplitScreen';
import { RapidPhotoTickSequence } from './components/RapidPhotoTickSequence';
import { AiApocalypseSoundtrack } from './components/AiApocalypseSoundtrack';
import { SubscribeCallout } from './components/SubscribeCallout';
import { AiApocalypseEndCard } from './components/AiApocalypseEndCard';

// ─────────────────────────────────────────────────────────────
// DESIGN TOKENS (Dreams Untold Netflix-Grade Standard)
// ─────────────────────────────────────────────────────────────
const CORAL = '#FF6B4A';
const WHITE = '#FFFFFF';
const NAVY = '#060C1A';

// ─────────────────────────────────────────────────────────────
// EXACT FRAME TIMELINE (Audio-Video Synchronized at 30 FPS)
// Total runtime: 15661 frames = 8 minutes 42.03 seconds
// ─────────────────────────────────────────────────────────────

// COLD OPEN: The 6-Second Unmuted Senate Soundbite + Blackout + Title Slam
export const COLD_OPEN_FROM = 0;
export const COLD_OPEN_DUR = 180; // 6.0s (Altman 3.5s unmuted -> 0.5s blackout -> 2.0s Title Slam)

// ACT 1: The Extinction Paradox Hook
export const A1_FROM = COLD_OPEN_FROM + COLD_OPEN_DUR; // 180
export const A1_VO_DUR = 1143; // 38.1s VO
export const UNMUTE1_FROM = A1_FROM + A1_VO_DUR; // 1323
export const UNMUTE1_DUR = 600; // 20.0s Altman Senate jobs unmuted

// ACT 2: Who Profits From The Fear?
export const A2_FROM = UNMUTE1_FROM + UNMUTE1_DUR; // 1923
export const A2_VO_DUR = 1810; // 60.3s VO
export const UNMUTE2A_FROM = A2_FROM + A2_VO_DUR; // 3733
export const UNMUTE2A_DUR = 360; // 12.0s CNN Amodei unmuted
export const UNMUTE2B_FROM = UNMUTE2A_FROM + UNMUTE2A_DUR; // 4093
export const UNMUTE2B_DUR = 870; // 29.0s David Sacks duopoly unmuted

// ACT 3: The Antitrust Bombshell
export const A3_FROM = UNMUTE2B_FROM + UNMUTE2B_DUR; // 4963
export const A3_VO_DUR = 1857; // 61.9s VO
export const UNMUTE3_FROM = A3_FROM + A3_VO_DUR; // 6820
export const UNMUTE3_DUR = 750; // 25.0s Antitrust lawsuit unmuted

// ACT 4: The Risks Are Real (Hinton & OpenAI Breach)
export const A4_FROM = UNMUTE3_FROM + UNMUTE3_DUR; // 7570
export const A4_VO_DUR = 922; // 30.7s VO
export const UNMUTE4A_FROM = A4_FROM + A4_VO_DUR; // 8492
export const UNMUTE4A_DUR = 540; // 18.0s Hinton 60 Minutes unmuted
export const UNMUTE4B_FROM = UNMUTE4A_FROM + UNMUTE4A_DUR; // 9032
export const UNMUTE4B_DUR = 600; // 20.0s OpenAI Breach Bloomberg unmuted

// ACT 5: The Godfather vs. The Godfather
export const A5_FROM = UNMUTE4B_FROM + UNMUTE4B_DUR; // 9632
export const A5_VO_DUR = 1620; // 54.0s VO
export const UNMUTE5_FROM = A5_FROM + A5_VO_DUR; // 11252
export const UNMUTE5_DUR = 300; // 10.0s Yann LeCun LLM scaling unmuted

// ACT 6: What AI Actually Does in the Real World
export const A6_FROM = UNMUTE5_FROM + UNMUTE5_DUR; // 11552
export const A6_VO_DUR = 2264; // 75.5s VO

// ACT 7: The Verdict & The Motive
export const A7_FROM = A6_FROM + A6_VO_DUR; // 13816
export const A7_VO_DUR = 1065; // 35.5s VO (up to 'Check their valuation first')
export const UNMUTE7_FROM = A7_FROM + A7_VO_DUR; // 14881
export const UNMUTE7_DUR = 300; // 10.0s Hinton BBC confession unmuted

// Outro & Endmark
export const OUTRO_FROM = UNMUTE7_FROM + UNMUTE7_DUR; // 15181
export const OUTRO_DUR = 480; // 16.0s Outro with subscribe VO

export const TOTAL_DOCUMENTARY_FRAMES = OUTRO_FROM + OUTRO_DUR; // 15661 frames

/**
 * Camera drift helper: applies subtle 1.0 -> 1.07 scale zoom to prevent static frames
 */
const CinematicVideo: React.FC<{
  src: string;
  durationInFrames: number;
  startFrom?: number;
  muted?: boolean;
  volume?: (f: number) => number;
}> = ({ src, durationInFrames, startFrom = 0, muted = false, volume }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Video
        src={staticFile(src)}
        startFrom={startFrom}
        muted={muted}
        volume={volume}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
};

export const AiApocalypseVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      {/* ─────────────────────────────────────────────────────────────
          MASTER SOUNDTRACK (Full 9-Zone Ducking System)
          ───────────────────────────────────────────────────────────── */}
      <AiApocalypseSoundtrack />

      {/* ═════════════════════════════════════════════════════════════
          FRAME 0: COLD OPEN HOOK (0 – 180 frames | 6.0 seconds)
          Unmuted broadcast video of Sam Altman speaking under oath,
          followed by sudden blackout silence, sub-bass slam, and Title Card
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={COLD_OPEN_FROM} durationInFrames={COLD_OPEN_DUR}>
        <ColdOpenHook mode="altman_goes_wrong" durationInFrames={COLD_OPEN_DUR} />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          ACT 1: THE EXTINCTION PARADOX HOOK (180 – 1323 | 38.1 seconds)
          Rapid 2.5–4.5s cuts matching every sentence of Andrew's narration
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={A1_FROM} durationInFrames={A1_VO_DUR}>
        {/* Act 1 Voiceover */}
        <Audio src={staticFile('ai_apocalypse/assets/audio/vo_act1.mp3')} volume={1.0} />

        {/* Cut 1 (0 - 132f | 4.4s): "In May 2023, the CEO of OpenAI..." */}
        <Sequence from={0} durationInFrames={132}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/01_altman_senate_hook.mp4"
            durationInFrames={132}
            startFrom={1260} // 42.0s - Altman at microphone
            muted={true}
          />
          <EditorialChyron
            category="CONGRESSIONAL INVESTIGATION"
            headline="May 16, 2023: OpenAI CEO Sam Altman Testifies Before Senate"
            sourceTag="U.S. SENATE JUDICIARY COMMITTEE"
            delay={15}
            duration={110}
          />
        </Sequence>

        {/* Cut 2 (132 - 258f | 4.2s): "...sat before the United States Senate and said something extraordinary." */}
        <Sequence from={132} durationInFrames={126}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/02_altman_senate_wfears.mp4"
            durationInFrames={126}
            startFrom={0} // Wide committee shot with press
            muted={true}
          />
        </Sequence>

        {/* Cut 3 (258 - 451f | 6.4s): "He said that his own product might be the greatest threat to humanity." */}
        <Sequence from={258} durationInFrames={193}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/01_altman_senate_hook.mp4"
            durationInFrames={193}
            startFrom={12000} // Altman tight close-up
            muted={true}
          />
          <DocumentHighlighter
            publication="U.S. SENATE OFFICIAL RECORD"
            headline="Testimony on Oversight of Artificial Intelligence"
            quote="Development of superhuman machine intelligence is probably the greatest threat to the continued existence of humanity."
            byline="Hearing Before the Subcommittee on Privacy, Technology, and the Law"
            date="May 16, 2023"
            sourceTag="SWORN TESTIMONY"
            delay={10}
            highlightDelay={45}
            duration={180}
            scale={0.95}
          />
        </Sequence>

        {/* Cut 4 (451 - 531f | 2.7s): "Now. Think about that for one moment." */}
        <Sequence from={451} durationInFrames={80}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/01_altman_senate_hook.mp4"
            durationInFrames={80}
            startFrom={450} // Altman intense forward gaze
            muted={true}
          />
        </Sequence>

        {/* Cut 5 (531 - 714f | 6.1s): "If a pharmaceutical CEO walked into Congress..." */}
        <Sequence from={531} durationInFrames={183}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/02_altman_senate_wfears.mp4"
            durationInFrames={183}
            startFrom={500}
            muted={true}
          />
          <DocumentHighlighter
            publication="FOOD AND DRUG ADMINISTRATION"
            headline="Title 21 U.S. Code: Emergency Facility Seizure Directive"
            quote="Immediate suspension of distribution; federal agents dispatched upon public disclosure of severe existential hazard."
            byline="Office of Regulatory Affairs // Emergency Enforcement Docket"
            date="Regulatory Statute"
            sourceTag="CRIMINAL SEIZURE"
            delay={10}
            highlightDelay={40}
            duration={170}
            scale={0.95}
          />
        </Sequence>

        {/* Cut 6 (714 - 789f | 2.5s): "...the FDA would shut them down within the hour." */}
        <Sequence from={714} durationInFrames={75}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/02_altman_senate_wfears.mp4"
            durationInFrames={75}
            startFrom={690}
            muted={true}
          />
          <EditorialChyron
            category="HYPOTHETICAL PARALLEL"
            headline="Pharma Warning Triggers Immediate Criminal Shutdown"
            sourceTag="TITLE 21 U.S. CODE ENFORCEMENT"
            delay={10}
            duration={65}
          />
        </Sequence>

        {/* Cut 7 (789 - 859f | 2.3s): "Their stock would go to zero." */}
        <Sequence from={789} durationInFrames={70}>
          <RapidPhotoTickSequence
            durationInFrames={70}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/wiki_nyse.jpg', caption: 'NYSE Trading Floor Panic', sourceTag: 'WALL STREET' },
              { src: 'ai_apocalypse/assets/images/cartel_market_cap_duopoly_chart.jpg', caption: 'Catastrophic Equity Liquidation', sourceTag: 'MARKET DATA' },
            ]}
          />
          <KineticWordPunch
            category="REGULATORY ENFORCEMENT"
            word1="STOCK GOES"
            word2="TO ZERO."
            highlightWord="TO ZERO."
            delay={5}
            duration={65}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>

        {/* Cut 8 (859 - 974f | 3.8s): "Wall Street gave him eleven billion dollars in new funding." */}
        <Sequence from={859} durationInFrames={115}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/cnbc_act6_wallst_take_rate.mp4"
            durationInFrames={115}
            startFrom={0}
            muted={true}
          />
          <EditorialChyron
            category="FINANCIAL AUDIT"
            headline="Within Weeks: $11 Billion in New Capital Secured"
            sourceTag="BLOOMBERG / PITCHBOOK 2023"
            delay={15}
            duration={95}
          />
        </Sequence>

        {/* Cut 9 (974 - 1071f | 3.2s): "That is not a coincidence. That is a strategy." */}
        <Sequence from={974} durationInFrames={97}>
          <RapidPhotoTickSequence
            durationInFrames={97}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/altman_fears_closeup.jpg', caption: 'Sam Altman · Sworn Testimony', sourceTag: 'C-SPAN' },
              { src: 'ai_apocalypse/assets/images/senate_press_gallery.jpg', caption: 'Senate Hearing Room', sourceTag: 'PRESS POOL' },
              { src: 'ai_apocalypse/assets/images/altman_senate_mic.jpg', caption: 'OpenAI Regulatory Strategy', sourceTag: 'CAPITOL HILL' },
            ]}
          />
          <KineticWordPunch
            category="INVESTIGATIVE FORENSICS"
            word1="NOT A COINCIDENCE."
            word2="A STRATEGY."
            highlightWord="A STRATEGY."
            delay={5}
            duration={90}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>

        {/* Cut 10 (1071 - 1143f | 2.4s): "And today, we are going to follow the money." */}
        <Sequence from={1071} durationInFrames={72}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/01_altman_senate_hook.mp4"
            durationInFrames={72}
            startFrom={1800}
            muted={true}
          />
        </Sequence>
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 1: ALTMAN SENATE TESTIMONY (1323 – 1923 | 20.0 seconds)
          Sam Altman speaks on camera about jobs under oath
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE1_FROM} durationInFrames={UNMUTE1_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/01_altman_senate_hook.mp4"
          durationInFrames={UNMUTE1_DUR}
          startFrom={1890} // 63.0s in 30fps
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE1_DUR - 15, UNMUTE1_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="SAM ALTMAN"
          role="CHIEF EXECUTIVE OFFICER, OPENAI"
          source="U.S. SENATE TESTIMONY · MAY 2023"
          quote="I believe that there will be far greater jobs on the other side of this."
          delay={10}
          duration={UNMUTE1_DUR - 20}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          ACT 2: WHO PROFITS FROM THE FEAR? (1923 – 3733 | 60.3 seconds)
          Rapid visual progression proving the regulatory moat strategy
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={A2_FROM} durationInFrames={A2_VO_DUR}>
        {/* Act 2 Voiceover */}
        <Audio src={staticFile('ai_apocalypse/assets/audio/vo_act2.mp3')} volume={1.0} />

        {/* Cut 1 (0 - 180f | 6.0s): "Dario Amodei, the CEO of Anthropic, built a company to compete with OpenAI." */}
        <Sequence from={0} durationInFrames={180}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/04_amodei_circuit_bloomberg.mp4"
            durationInFrames={180}
            startFrom={300}
            muted={true}
          />
          <EditorialChyron
            category="THE CHALLENGER LAB"
            headline="Dario Amodei: Anthropic Founder & CEO"
            sourceTag="BLOOMBERG CIRCUIT SPECIAL"
            delay={15}
            duration={150}
          />
        </Sequence>

        {/* Cut 2 (180 - 450f | 9.0s): "On September 12th 2026, he published an essay called We Must Pace The Frontier..." */}
        <Sequence from={180} durationInFrames={270}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/05_amodei_kill_us_all.mp4"
            durationInFrames={270}
            startFrom={100}
            muted={true}
          />
          <DocumentHighlighter
            publication="ANTHROPIC POLICY DISPATCH"
            headline="We Must Pace The Frontier: Coordinated Safety Protocol"
            quote="AI is advancing so dangerously fast that the entire industry must slow down before we lose control."
            byline="Dario Amodei // Executive Essay"
            date="September 12, 2026"
            sourceTag="LAB MANIFESTO"
            delay={10}
            highlightDelay={35}
            duration={250}
            scale={0.95}
          />
        </Sequence>

        {/* Cut 3 (450 - 580f | 4.3s): "Within hours of that essay going live, Sam Altman at OpenAI endorsed it." */}
        <Sequence from={450} durationInFrames={130}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/01_altman_senate_hook.mp4"
            durationInFrames={130}
            startFrom={1200}
            muted={true}
          />
          <EditorialChyron
            category="OPENAI ALIGNMENT"
            headline="Sam Altman: Immediate Executive Endorsement"
            sourceTag="POLICY ANNOUNCEMENT · SEPT 2026"
            delay={10}
            duration={110}
          />
        </Sequence>

        {/* Cut 4 (580 - 700f | 4.0s): "Elon Musk endorsed it." */}
        <Sequence from={580} durationInFrames={120}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/06_musk_economist.mp4"
            durationInFrames={120}
            startFrom={200}
            muted={true}
          />
          <EditorialChyron
            category="xAI CO-SIGNATORY"
            headline="Elon Musk: Backs Coordinated Industry Slowdown"
            sourceTag="THE ECONOMIST SUMMIT"
            delay={10}
            duration={100}
          />
        </Sequence>

        {/* Cut 5 (700 - 850f | 5.0s): "Google DeepMind's CEO endorsed it." */}
        <Sequence from={700} durationInFrames={150}>
          <RapidPhotoTickSequence
            durationInFrames={150}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/wiki_hassabis.jpg', caption: 'Demis Hassabis · Nobel Laureate & DeepMind CEO', sourceTag: 'GOOGLE DEEPMIND' },
              { src: 'ai_apocalypse/assets/images/amodei_bloomberg_set.jpg', caption: 'Dario Amodei · Anthropic Dispatch', sourceTag: 'BLOOMBERG' },
              { src: 'ai_apocalypse/assets/images/altman_senate_gavel_press.jpg', caption: 'Sam Altman · OpenAI Alignment', sourceTag: 'WASHINGTON D.C.' },
              { src: 'ai_apocalypse/assets/images/musk_economist_profile_thoughtful.jpg', caption: 'Elon Musk · xAI Safety Protocol', sourceTag: 'THE ECONOMIST' },
              { src: 'ai_apocalypse/assets/images/altman_senate_hearing_room.jpg', caption: 'Four Frontier Labs In Lockstep', sourceTag: 'CAPITOL HILL' },
            ]}
          />
          <EditorialChyron
            category="CARTEL CONSENSUS"
            headline="Demis Hassabis & DeepMind Join Joint Moratorium"
            sourceTag="GOOGLE DEEPMIND · SEPT 2026"
            delay={10}
            duration={130}
          />
        </Sequence>

        {/* Cut 6 (850 - 1180f | 11.0s): "Four of the most powerful AI companies on Earth... agreed to slow down on the same day." */}
        <Sequence from={850} durationInFrames={330}>
          <RapidPhotoTickSequence
            durationInFrames={330}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/wiki_hassabis.jpg', caption: 'Demis Hassabis · Google DeepMind', sourceTag: 'EXECUTIVE PACT' },
              { src: 'ai_apocalypse/assets/images/altman_fears_closeup.jpg', caption: 'Sam Altman · OpenAI', sourceTag: 'SENATE RECORD' },
              { src: 'ai_apocalypse/assets/images/amodei_speaking_ai.jpg', caption: 'Dario Amodei · Anthropic', sourceTag: 'BLOOMBERG' },
              { src: 'ai_apocalypse/assets/images/musk_economist_speech.jpg', caption: 'Elon Musk · xAI', sourceTag: 'THE ECONOMIST' },
              { src: 'ai_apocalypse/assets/images/altman_senate_wide.jpg', caption: 'Senate AI Oversight Hearing', sourceTag: 'C-SPAN' },
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_warning_face.jpg', caption: 'Anthropic Research Headquarters', sourceTag: 'SAN FRANCISCO' },
              { src: 'ai_apocalypse/assets/images/musk_economist_stage_podium.jpg', caption: 'Frontier Compute Coalition', sourceTag: 'GLOBAL SUMMIT' },
              { src: 'ai_apocalypse/assets/images/sacks_speaking_duopoly.jpg', caption: 'David Sacks · Duopoly Lockout', sourceTag: 'CNBC SQUAWK' },
              { src: 'ai_apocalypse/assets/images/senate_committee_blumenthal.jpg', caption: 'Judiciary Oversight Committee', sourceTag: 'CONGRESS' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_duopoly_chyron.jpg', caption: 'Market Pricing Alignment', sourceTag: 'WALL STREET' },
              { src: 'ai_apocalypse/assets/images/senate_press_gallery.jpg', caption: 'Regulatory Moat Strategy', sourceTag: 'WASHINGTON D.C.' },
              { src: 'ai_apocalypse/assets/images/altman_senate_senator_panel.jpg', caption: 'OpenAI Congressional Testimony', sourceTag: 'DIRKSEN BLDG' },
              { src: 'ai_apocalypse/assets/images/antitrust_tech_cartel_hearing.jpg', caption: 'Antitrust Evidence File', sourceTag: 'FEDERAL COURT' },
              { src: 'ai_apocalypse/assets/images/antitrust_breaking_chyron.jpg', caption: 'Sherman Act Investigation', sourceTag: 'BREAKING NEWS' },
            ]}
          />
          <KineticWordPunch
            category="MARKET FORENSICS"
            word1="ON PAPER: RIVALS."
            word2="IN REALITY: A CARTEL."
            highlightWord="IN REALITY: A CARTEL."
            delay={10}
            duration={310}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>

        {/* Cut 7 (1180 - 1650f | 15.7s): "When four monopoly players agree to produce less, that is not safety. That is price-fixing." */}
        <Sequence from={1180} durationInFrames={470}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/14_datacenter_explosion.mp4"
            durationInFrames={470}
            startFrom={600}
            muted={true}
          />
          <RegulatoryMoatDiagram delay={15} duration={440} />
        </Sequence>

        {/* Cut 8 (1650 - 1810f | 5.3s): "Even the Trump administration's own AI chief could see what was happening." */}
        <Sequence from={1650} durationInFrames={160}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/07_sacks_cnbc_1.mp4"
            durationInFrames={160}
            startFrom={350}
            muted={true}
          />
          <EditorialChyron
            category="WHITE HOUSE PERSPECTIVE"
            headline="David Sacks: 'We Do Have a Duopoly Situation'"
            sourceTag="CNBC SQUAWK BOX INTERVIEW"
            delay={10}
            duration={140}
          />
        </Sequence>
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 2A: CNN ANCHOR READS AMODEI ESSAY (3733 – 4093 | 12.0 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE2A_FROM} durationInFrames={UNMUTE2A_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/05_amodei_kill_us_all.mp4"
          durationInFrames={UNMUTE2A_DUR}
          startFrom={150} // 0:05 in 30fps
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE2A_DUR - 15, UNMUTE2A_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="DARIO AMODEI"
          role="CHIEF EXECUTIVE OFFICER, ANTHROPIC"
          source="CNN BROADCAST · SEPT 2026"
          quote="There is a risk of humanity losing control of the technology."
          delay={10}
          duration={UNMUTE2A_DUR - 20}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 2B: DAVID SACKS ON CNBC DUOPOLY (4093 – 4963 | 29.0 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE2B_FROM} durationInFrames={UNMUTE2B_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/08_sacks_slow_down.mp4"
          durationInFrames={UNMUTE2B_DUR}
          startFrom={570} // 0:19 in 30fps
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE2B_DUR - 15, UNMUTE2B_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="DAVID SACKS"
          role="WHITE HOUSE AI CZAR"
          source="CNBC SQUAWK BOX BROADCAST"
          quote="We do have a duopoly situation... guys, go ahead."
          delay={15}
          duration={UNMUTE2B_DUR - 30}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          ACT 3: THE ANTITRUST BOMBSHELL (4963 – 6820 | 61.9 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={A3_FROM} durationInFrames={A3_VO_DUR}>
        {/* Act 3 Voiceover */}
        <Audio src={staticFile('ai_apocalypse/assets/audio/vo_act3.mp3')} volume={1.0} />

        {/* Cut 1 (0 - 240f | 8.0s): "Six days after Amodei's essay, a federal lawsuit was filed..." */}
        <Sequence from={0} durationInFrames={240}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/10_antitrust_bombshell.mp4"
            durationInFrames={240}
            startFrom={50}
            muted={true}
          />
          <EditorialChyron
            category="FEDERAL INJUNCTION"
            headline="Sherman Antitrust Act: Collective Restraint of Trade"
            sourceTag="U.S. DISTRICT COURT // NORTHERN DISTRICT OF CALIFORNIA"
            delay={15}
            duration={210}
          />
        </Sequence>

        {/* Cut 2 (240 - 520f | 9.3s): "The defendants: Anthropic, OpenAI, Google, and SpaceX AI..." */}
        <Sequence from={240} durationInFrames={280}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/10_antitrust_bombshell.mp4"
            durationInFrames={280}
            startFrom={200}
            muted={true}
          />
          <DocumentHighlighter
            publication="U.S. DISTRICT COURT FOR NORTHERN CALIFORNIA"
            headline="Federal Trade Commission v. Big Tech AI Coalition"
            quote="The charge is not that they moved too fast. The charge is that they agreed together to go slower."
            byline="Civil Action No. 26-cv-0918 // Department of Justice"
            date="September 18, 2026"
            sourceTag="FEDERAL DOCKET"
            delay={10}
            highlightDelay={35}
            duration={260}
            scale={0.95}
          />
        </Sequence>

        {/* Cut 3 (520 - 750f | 7.7s): "Four companies. One essay. One day. Coordinated agreement." */}
        <Sequence from={520} durationInFrames={230}>
          <RapidPhotoTickSequence
            durationInFrames={230}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_threat_quote.jpg', caption: 'Anthropic · Dario Amodei', sourceTag: 'DEFENDANT I' },
              { src: 'ai_apocalypse/assets/images/altman_senate_speech_gesture.jpg', caption: 'OpenAI · Sam Altman', sourceTag: 'DEFENDANT II' },
              { src: 'ai_apocalypse/assets/images/amodei_bloomberg_interview_side.jpg', caption: 'Google DeepMind · Demis Hassabis', sourceTag: 'DEFENDANT III' },
              { src: 'ai_apocalypse/assets/images/musk_economist_speech.jpg', caption: 'SpaceX / xAI · Elon Musk', sourceTag: 'DEFENDANT IV' },
              { src: 'ai_apocalypse/assets/images/antitrust_tech_cartel_hearing.jpg', caption: 'Sherman Act § 1 Injunction', sourceTag: 'FEDERAL COURT' },
              { src: 'ai_apocalypse/assets/images/antitrust_monopoly_court_graphic.jpg', caption: 'Concerted Practice Allegation', sourceTag: 'DOJ ANTITRUST' },
              { src: 'ai_apocalypse/assets/images/ftc_doj_court_docket.jpg', caption: 'Civil Complaint No. 26-cv-0918', sourceTag: 'EVIDENCE FILE' },
              { src: 'ai_apocalypse/assets/images/antitrust_breaking_chyron.jpg', caption: 'Breaking Legal Alert', sourceTag: 'REUTERS' },
              { src: 'ai_apocalypse/assets/images/sacks_speaking_duopoly.jpg', caption: 'White House Oversight Scrutiny', sourceTag: 'CNBC SQUAWK' },
              { src: 'ai_apocalypse/assets/images/cartel_market_cap_duopoly_chart.jpg', caption: 'Market Capitalization Defense', sourceTag: 'WALL STREET' },
            ]}
          />
          <KineticWordPunch
            category="LEGAL PROCEEDING"
            word1="FOUR COMPANIES."
            word2="ONE ESSAY. ONE DAY."
            highlightWord="ONE ESSAY. ONE DAY."
            delay={10}
            duration={210}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>

        {/* Cut 4 (750 - 1350f | 20.0s): Valuation vs. Revenue Comparison Graphic */}
        <Sequence from={750} durationInFrames={600}>
          <ValuationVsRevenue delay={15} duration={570} />
        </Sequence>

        {/* Cut 5 (1350 - 1500f | 5.0s): "That is a company valued at nearly one trillion dollars that earns what a mid-size hospital brings in." */}
        <Sequence from={1350} durationInFrames={150}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/16_ai_medical.mp4"
            durationInFrames={150}
            startFrom={180}
            muted={true}
          />
          <EditorialChyron
            category="FINANCIAL DISPROPORTION"
            headline="$965 Billion Valuation vs. Mid-Size Regional Hospital Revenue"
            sourceTag="BLOOMBERG INTELLIGENCE // FY2026 AUDIT"
            delay={10}
            duration={130}
          />
        </Sequence>

        {/* Cut 6 (1500 - 1857f | 11.9s): "The best way to make investors believe that, is to keep telling them it might end the world." */}
        <Sequence from={1500} durationInFrames={357}>
          <RapidPhotoTickSequence
            durationInFrames={357}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/wiki_nyse.jpg', caption: 'NYSE Trading Floor Valuation', sourceTag: 'WALL STREET' },
              { src: 'ai_apocalypse/assets/images/cnbc_market_banner.jpg', caption: 'Market Valuation Spread', sourceTag: 'CNBC SQUAWK' },
              { src: 'ai_apocalypse/assets/images/datacenter_exterior_aerial_campus.jpg', caption: 'Ashburn Data Center Corridor', sourceTag: 'NORTHERN VIRGINIA' },
              { src: 'ai_apocalypse/assets/images/datacenter_megawatt_transformers.jpg', caption: 'Gigawatt Transmission Infrastructure', sourceTag: 'ENERGY GRID' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_duopoly_chyron.jpg', caption: 'Tech Duopoly Market Lockout', sourceTag: 'CNBC' },
              { src: 'ai_apocalypse/assets/images/altman_senate_portrait.jpg', caption: 'Sam Altman · Sworn Testimony', sourceTag: 'U.S. SENATE' },
              { src: 'ai_apocalypse/assets/images/amodei_speaking_ai.jpg', caption: 'Dario Amodei · Frontier Essay', sourceTag: 'ANTHROPIC' },
              { src: 'ai_apocalypse/assets/images/musk_economist_profile_thoughtful.jpg', caption: 'Elon Musk · xAI Valuation', sourceTag: 'THE ECONOMIST' },
              { src: 'ai_apocalypse/assets/images/musk_economist_stage_wide.jpg', caption: 'Federal Trade Commission Docket', sourceTag: 'DOJ ANTITRUST' },
              { src: 'ai_apocalypse/assets/images/antitrust_monopoly_court_graphic.jpg', caption: 'Sherman Act Investigation', sourceTag: 'LEGAL DOCKET' },
              { src: 'ai_apocalypse/assets/images/datacenter_high_voltage_grid.jpg', caption: 'Industrial Grid Facility', sourceTag: 'LOUDOUN COUNTY VA' },
              { src: 'ai_apocalypse/assets/images/altman_senate_gavel_press.jpg', caption: 'Subsidized Scale Advantage', sourceTag: 'SENATE RECORD' },
              { src: 'ai_apocalypse/assets/images/03_hinton_60min_t120.jpg', caption: 'Existential Threat Lobbying', sourceTag: 'CBS 60 MINUTES' },
              { src: 'ai_apocalypse/assets/images/wiki_datacenter.jpg', caption: 'Data Center Alley Cluster', sourceTag: 'VIRGINIA SCC' },
              { src: 'ai_apocalypse/assets/images/altman_senate_witness_table.jpg', caption: 'Residential Ratepayer Allocation', sourceTag: 'PJM INTERCONNECTION' },
            ]}
          />
          <KineticWordPunch
            category="WALL STREET AUDIT"
            word1="THE REGULATORY MOAT"
            word2="IS A FINANCIAL SHIELD."
            highlightWord="IS A FINANCIAL SHIELD."
            delay={15}
            duration={320}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 3: ANTITRUST LAWSUIT CHARGES (6820 – 7570 | 25.0 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE3_FROM} durationInFrames={UNMUTE3_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/10_antitrust_bombshell.mp4"
          durationInFrames={UNMUTE3_DUR}
          startFrom={0}
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE3_DUR - 15, UNMUTE3_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="FEDERAL ANTITRUST PROCEEDING"
          role="U.S. DISTRICT COURT · NORTHERN DISTRICT OF CALIFORNIA"
          source="LEGAL EVIDENCE DOCKET"
          quote="The charge isn't that they went too fast. The charge is that they agreed together to go slower."
          delay={10}
          duration={UNMUTE3_DUR - 20}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          ACT 4: THE RISKS ARE REAL (HINTON & BREACH) (7570 – 8492 | 30.7s)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={A4_FROM} durationInFrames={A4_VO_DUR}>
        {/* Act 4 Voiceover */}
        <Audio src={staticFile('ai_apocalypse/assets/audio/vo_act4.mp3')} volume={1.0} />

        {/* Cut 1 (0 - 180f | 6.0s): "Now, to be absolutely clear, this is not a video saying there are zero risks with AI." */}
        <Sequence from={0} durationInFrames={180}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/03_hinton_60min.mp4"
            durationInFrames={180}
            startFrom={100}
            muted={true}
          />
          <SubscribeCallout enterFrame={20} durationInFrames={150} />
        </Sequence>

        {/* Cut 2 (180 - 450f | 9.0s): "The man who literally invented the core technology... left Google in 2023 to warn the world." */}
        <Sequence from={180} durationInFrames={270}>
          <RapidPhotoTickSequence
            durationInFrames={270}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/hinton_60min_garden_walk.jpg', caption: 'Geoffrey Hinton · Leaves Google After 10 Years', sourceTag: 'CBS NEWS' },
              { src: 'ai_apocalypse/assets/images/wiki_hinton.jpg', caption: 'Turing Award Laureate · "Godfather of AI"', sourceTag: 'ACADEMIC RECORD' },
              { src: 'ai_apocalypse/assets/images/hinton_60min_neural_network_explanation.jpg', caption: 'Neural Network Pioneer · Backpropagation', sourceTag: 'CBS 60 MINUTES' },
              { src: 'ai_apocalypse/assets/images/hinton_bbc_london_studio.jpg', caption: 'BBC Newsnight · Resignation Announcement', sourceTag: 'BBC NEWS' },
              { src: 'ai_apocalypse/assets/images/hinton_bbc_godfather_title.jpg', caption: 'Godfather of AI Sounds Alarm', sourceTag: 'LONDON ARCHIVE' },
              { src: 'ai_apocalypse/assets/images/hinton_warning_gesture.jpg', caption: 'Existential AI Extinction Threat', sourceTag: 'MORAL RECKONING' },
              { src: 'ai_apocalypse/assets/images/hinton_60min_regret_expression.jpg', caption: 'Deep Regret Over Machine Autonomy', sourceTag: '60 MINUTES' },
              { src: 'ai_apocalypse/assets/images/hinton_bbc_serious_warning.jpg', caption: 'Warning to World Leaders & Regulators', sourceTag: 'BBC BROADCAST' },
              { src: 'ai_apocalypse/assets/images/hinton_cbs_interview.jpg', caption: 'Whistleblower on Superhuman Risk', sourceTag: 'CBS INVESTIGATION' },
              { src: 'ai_apocalypse/assets/images/hinton_bbc_confession.jpg', caption: 'Final Assessment of Frontier Models', sourceTag: 'STUDIO RECORD' },
            ]}
          />
          <EditorialChyron
            category="MORAL DISSENT"
            headline="Hinton: 'I Left Google So I Could Speak Freely'"
            sourceTag="NEW YORK TIMES / CBS 60 MINUTES"
            delay={10}
            duration={240}
          />
        </Sequence>

        {/* Cut 3 (450 - 680f | 7.7s): "Hinton's concern is real. The OpenAI Hugging Face breach of 2026 proved it." */}
        <Sequence from={450} durationInFrames={230}>
          <RapidPhotoTickSequence
            durationInFrames={230}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/openai_breach_terminal.jpg', caption: 'Red Team Virtual Sandbox Breach', sourceTag: 'OPENAI SECURITY DOCKET' },
              { src: 'ai_apocalypse/assets/images/openai_internal_memo_breach.jpg', caption: 'Internal Containment Failure Memo', sourceTag: 'WHISTLEBLOWER DISCLOSURE' },
              { src: 'ai_apocalypse/assets/images/openai_whistleblower_leak_report.jpg', caption: 'Autonomous Red Team Escalation', sourceTag: 'HUGGING FACE REPOSITORY' },
              { src: 'ai_apocalypse/assets/images/musk_economist_stage_wide.jpg', caption: 'Congressional Containment Review', sourceTag: 'CAPITOL HILL' },
              { src: 'ai_apocalypse/assets/images/antitrust_federal_judge_gavel.jpg', caption: 'National Security Model Evaluation', sourceTag: 'DOJ DOCKET' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_regulatory_capture.jpg', caption: 'Model Sandbox Isolation Flag', sourceTag: 'CYBERSECURITY AUDIT' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_host_reaction.jpg', caption: 'Breaking: Model Escapes Test Bed', sourceTag: 'BLOOMBERG TECHNOLOGY' },
              { src: 'ai_apocalypse/assets/images/ftc_doj_court_docket.jpg', caption: 'Evidence Exhibit 26-SEC-09', sourceTag: 'REGULATORY EVIDENCE' },
            ]}
          />
          <EditorialChyron
            category="SECURITY FORENSICS"
            headline="OpenAI GPT Models Break Virtual Sandbox in Red Team Drill"
            sourceTag="BLOOMBERG TECHNOLOGY INVESTIGATION"
            delay={10}
            duration={200}
          />
        </Sequence>

        {/* Cut 4 (680 - 922f | 8.1s): "The question is: who benefits from you being terrified?" */}
        <Sequence from={680} durationInFrames={242}>
          <RapidPhotoTickSequence
            durationInFrames={242}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/altman_senate_portrait.jpg', caption: 'Sam Altman · OpenAI Valuation Drive', sourceTag: 'PITCHBOOK' },
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_threat_quote.jpg', caption: 'Dario Amodei · Anthropic $965B Cap', sourceTag: 'BLOOMBERG' },
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_closing_statement.jpg', caption: 'Elon Musk · xAI Colossus Cluster', sourceTag: 'THE ECONOMIST' },
              { src: 'ai_apocalypse/assets/images/amodei_bloomberg_interview_side.jpg', caption: 'Demis Hassabis · Google DeepMind', sourceTag: 'NOBEL RECORD' },
              { src: 'ai_apocalypse/assets/images/altman_senate_testifying.jpg', caption: 'Wall Street Liquidity Inflow', sourceTag: 'WALL STREET' },
              { src: 'ai_apocalypse/assets/images/wiki_datacenter.jpg', caption: 'Gigawatt Hyperscale Land Grab', sourceTag: 'LOUDOUN VA' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_regulatory_capture.jpg', caption: 'Sherman Act Anticompetitive Filing', sourceTag: 'DOJ DOCKET' },
              { src: 'ai_apocalypse/assets/images/musk_economist_hand_gesture.jpg', caption: 'David Sacks · Duopoly Advantage', sourceTag: 'CNBC SQUAWK' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_antitrust_discussion.jpg', caption: 'Regulatory Moat Protection', sourceTag: 'FTC EVIDENCE' },
              { src: 'ai_apocalypse/assets/images/altman_senate_senator_panel.jpg', caption: 'Subsidized Monopolistic Moats', sourceTag: 'SENATE RECORD' },
            ]}
          />
          <KineticWordPunch
            category="THE CENTRAL MOTIVE"
            word1="WHO BENEFITS"
            word2="FROM YOUR TERROR?"
            highlightWord="FROM YOUR TERROR?"
            delay={10}
            duration={220}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 4A: GEOFFREY HINTON 60 MINUTES (8492 – 9032 | 18.0 seconds)
          "Does humanity know what it's doing? No."
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE4A_FROM} durationInFrames={UNMUTE4A_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/03_hinton_60min.mp4"
          durationInFrames={UNMUTE4A_DUR}
          startFrom={1410} // 0:47 in 30fps
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE4A_DUR - 15, UNMUTE4A_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="DR. GEOFFREY HINTON"
          role="TURING AWARD LAUREATE &bull; 'GODFATHER OF AI'"
          source="CBS 60 MINUTES RECORDING"
          quote="Does humanity know what it's doing? No."
          delay={10}
          duration={UNMUTE4A_DUR - 20}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 4B: OPENAI HUGGING FACE BREACH (9032 – 9632 | 20.0 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE4B_FROM} durationInFrames={UNMUTE4B_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/12_openai_breach.mp4"
          durationInFrames={UNMUTE4B_DUR}
          startFrom={0}
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE4B_DUR - 15, UNMUTE4B_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="BLOOMBERG TECHNOLOGY"
          role="LIVE NETWORK BROADCAST"
          source="BLOOMBERG TV · JULY 2026"
          quote="OpenAI models hacked Hugging Face system during safety test."
          delay={10}
          duration={UNMUTE4B_DUR - 20}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          ACT 5: THE GODFATHER VS. THE GODFATHER (9632 – 11252 | 54.0s)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={A5_FROM} durationInFrames={A5_VO_DUR}>
        {/* Act 5 Voiceover */}
        <Audio src={staticFile('ai_apocalypse/assets/audio/vo_act5.mp3')} volume={1.0} />

        {/* Cut 1 (0 - 320f | 10.7s): "Geoffrey Hinton and Yann LeCun both have Turing Awards... They could not disagree more." */}
        <Sequence from={0} durationInFrames={320}>
          <RivalrySplitScreen
            leftTitle="GEOFFREY HINTON"
            leftSub="Superhuman risk · Existential doomster · Closed moat"
            leftTag="DOOMSTER DOCTRINE"
            leftPhotos={[
              'ai_apocalypse/assets/images/hinton_cbs_interview.jpg',
              'ai_apocalypse/assets/images/hinton_warning_gesture.jpg',
              'ai_apocalypse/assets/images/hinton_60min_regret_expression.jpg',
              'ai_apocalypse/assets/images/hinton_bbc_serious_warning.jpg',
              'ai_apocalypse/assets/images/hinton_60min_garden_walk.jpg',
            ]}
            rightTitle="YANN LeCUN"
            rightSub="Auto-regressive limit · Open source advocate · Physical grounding"
            rightTag="SCIENTIFIC SKEPTIC"
            rightPhotos={[
              'ai_apocalypse/assets/images/lecun_keynote_stage.jpg',
              'ai_apocalypse/assets/images/lecun_debunking_existential_risk.jpg',
              'ai_apocalypse/assets/images/lecun_explaining_worldmodel.jpg',
              'ai_apocalypse/assets/images/lecun_open_source_defense.jpg',
              'ai_apocalypse/assets/images/lecun_meta_fair_slide_deck.jpg',
            ]}
            delay={10}
            duration={300}
          />
        </Sequence>

        {/* Cut 2 (320 - 580f | 8.7s): "LeCun, the man who built Meta's entire AI research lab from scratch..." */}
        <Sequence from={320} durationInFrames={260}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/09_lecun_walkout.mp4"
            durationInFrames={260}
            startFrom={300}
            muted={true}
          />
          <EditorialChyron
            category="TURING LAUREATE RIVALRY"
            headline="LeCun: 'LLMs Cannot Reach Human-Level Intelligence'"
            sourceTag="META FAIR CHIEF SCIENTIST"
            delay={15}
            duration={230}
          />
        </Sequence>

        {/* Cut 3 (580 - 1080f | 16.7s): "He is not alone. Michael Burry, the investor who predicted 2008..." */}
        <Sequence from={580} durationInFrames={500}>
          <BurryQuotePunch delay={15} duration={470} />
        </Sequence>

        {/* Cut 4 (1080 - 1340f | 8.7s): "The godfather who stayed says it is fine. The godfather who left says it is dangerous." */}
        <Sequence from={1080} durationInFrames={260}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/09_lecun_walkout.mp4"
            durationInFrames={260}
            startFrom={750}
            muted={true}
          />
          <EditorialChyron
            category="THE THREE CAMPS"
            headline="The Scientist, The Dissident, and The Salesman"
            sourceTag="DREAMS UNTOLD STRUCTURAL AUDIT"
            delay={10}
            duration={230}
          />
        </Sequence>

        {/* Cut 5 (1340 - 1620f | 9.3s): "Only one of those three groups has a financial incentive to lie." */}
        <Sequence from={1340} durationInFrames={280}>
          <RapidPhotoTickSequence
            durationInFrames={280}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/wiki_hinton.jpg', caption: 'Geoffrey Hinton · Retired from Industry', sourceTag: 'NO FINANCIAL STAKE' },
              { src: 'ai_apocalypse/assets/images/wiki_lecun.jpg', caption: 'Yann LeCun · Open Source Research', sourceTag: 'NO COMMERCIAL SAAS' },
              { src: 'ai_apocalypse/assets/images/altman_senate_speech_gesture.jpg', caption: 'Sam Altman · OpenAI IPO Ambition', sourceTag: '$150B+ EQUITY' },
              { src: 'ai_apocalypse/assets/images/amodei_bloomberg_set.jpg', caption: 'Dario Amodei · Anthropic Valuation', sourceTag: '$965B TARGET' },
              { src: 'ai_apocalypse/assets/images/altman_senate_testifying.jpg', caption: 'Wall Street Liquidity Exit Window', sourceTag: 'VENTURE CAPITAL' },
              { src: 'ai_apocalypse/assets/images/musk_economist_hand_gesture.jpg', caption: 'David Sacks · Duopoly Rent Extraction', sourceTag: 'CNBC SQUAWK' },
              { src: 'ai_apocalypse/assets/images/musk_economist_stage_podium.jpg', caption: 'Elon Musk · xAI GPU Moat', sourceTag: 'THE ECONOMIST' },
              { src: 'ai_apocalypse/assets/images/altman_senate_wide.jpg', caption: 'Sworn Congressional Testimony', sourceTag: 'C-SPAN' },
              { src: 'ai_apocalypse/assets/images/antitrust_federal_judge_gavel.jpg', caption: 'Sherman Act Collective Restraint', sourceTag: 'DOJ ANTITRUST' },
              { src: 'ai_apocalypse/assets/images/datacenter_megawatt_transformers.jpg', caption: 'Hyperscale CapEx Justification', sourceTag: 'WALL STREET' },
              { src: 'ai_apocalypse/assets/images/hinton_bbc_confession.jpg', caption: 'Dr. Geoffrey Hinton Admission', sourceTag: 'BBC NEWSNIGHT' },
              { src: 'ai_apocalypse/assets/images/lecun_keynote_stage.jpg', caption: 'Prof. Yann LeCun Scientific Defense', sourceTag: 'KEYNOTE RECORD' },
            ]}
          />
          <KineticWordPunch
            category="MARKET INCENTIVE"
            word1="ONLY ONE GROUP"
            word2="HAS AN INCENTIVE TO LIE."
            highlightWord="HAS AN INCENTIVE TO LIE."
            delay={10}
            duration={260}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 5: YANN LeCUN STATEMENT (11252 – 11552 | 10.0 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE5_FROM} durationInFrames={UNMUTE5_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/09_lecun_walkout.mp4"
          durationInFrames={UNMUTE5_DUR}
          startFrom={0}
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE5_DUR - 15, UNMUTE5_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="YANN LeCUN"
          role="TURING AWARD LAUREATE &bull; META CHIEF AI SCIENTIST"
          source="KEYNOTE RECORDING"
          quote="We are not going to get to human-level AI by just scaling up LLMs."
          delay={10}
          duration={UNMUTE5_DUR - 20}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          ACT 6: WHAT AI ACTUALLY DOES IN THE REAL WORLD (11552 – 13816 | 75.5s)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={A6_FROM} durationInFrames={A6_VO_DUR}>
        {/* Act 6 Voiceover */}
        <Audio src={staticFile('ai_apocalypse/assets/audio/vo_act6.mp3')} volume={1.0} />

        {/* Cut 1 (0 - 270f | 9.0s): "Here is what AI is actually doing right now. Not in the science fiction version." */}
        <Sequence from={0} durationInFrames={270}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/14_datacenter_explosion.mp4"
            durationInFrames={270}
            startFrom={1000}
            muted={true}
          />
          <EditorialChyron
            category="PHYSICAL INFRASTRUCTURE"
            headline="Loudoun County, Virginia: Data Center Capital of Earth"
            sourceTag="BUSINESS INSIDER INVESTIGATION"
            delay={15}
            duration={230}
          />
        </Sequence>

        {/* Cut 2A (270 - 510f | 8.0s): "In hospitals across the United States, AI is reading CT scans..." */}
        <Sequence from={270} durationInFrames={240}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/15_ai_sepsis.mp4"
            durationInFrames={240}
            startFrom={100}
            muted={true}
          />
          <EditorialChyron
            category="REAL CLINICAL DEPLOYMENT"
            headline="AI Sepsis & Oncology Screening: 94% Diagnostic Precision"
            sourceTag="CLINICAL MEDICAL RESEARCH"
            delay={15}
            duration={210}
          />
        </Sequence>

        {/* Cut 2B (510 - 750f | 8.0s): "...in cases where human radiologists missed the signal entirely." */}
        <Sequence from={510} durationInFrames={240}>
          <RapidPhotoTickSequence
            durationInFrames={240}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/medical_sepsis_alert_algorithm.jpg', caption: 'Sepsis Predictive Clinical Algorithm', sourceTag: 'ICU TELEMETRY' },
              { src: 'ai_apocalypse/assets/images/medical_patient_bedside_monitor.jpg', caption: 'Bedside Continuous Vitals Tracking', sourceTag: 'MONITORING PROTOCOL' },
              { src: 'ai_apocalypse/assets/images/medical_clinical_pathway_display.jpg', caption: 'Clinical Pathway Diagnostic Interface', sourceTag: 'HOSPITAL WORKSTATION' },
              { src: 'ai_apocalypse/assets/images/medical_ct_diagnostic_ai_overlay.jpg', caption: 'CT Scan Machine Vision Diagnostics', sourceTag: 'RADIOLOGY SUITE' },
              { src: 'ai_apocalypse/assets/images/medical_hospital_radiology_workstation.jpg', caption: 'High-Resolution Radiology Console', sourceTag: 'CLINICAL AUDIT' },
              { src: 'ai_apocalypse/assets/images/medical_doctor_ai_consultation.jpg', caption: 'Physician Review of AI Flags', sourceTag: 'TRIAGE TEAM' },
              { src: 'ai_apocalypse/assets/images/clinical_sepsis_detection.jpg', caption: 'Real-Time Early Biomarker Flag', sourceTag: 'SEPSIS PROTOCOL' },
              { src: 'ai_apocalypse/assets/images/medical_ai_icu_monitor.jpg', caption: '24-Hour Intensive Care Telemetry', sourceTag: 'CRITICAL CARE' },
              { src: 'ai_apocalypse/assets/images/medical_imaging_scan.jpg', caption: 'Micro-Lesion Machine Precision Flag', sourceTag: 'ONCOLOGY WORKSTATION' },
              { src: 'ai_apocalypse/assets/images/wiki_radiology.jpg', caption: 'Radiologist Interpreting Confirmed Scan', sourceTag: 'CLINICAL MEDICINE' },
            ]}
          />
          <EditorialChyron
            category="LIFESAVING APPLICATION"
            headline="Flagging Early-Stage Cancers Human Doctors Missed"
            sourceTag="AMERICAN COLLEGE OF RADIOLOGY"
            delay={10}
            duration={210}
          />
        </Sequence>

        {/* Cut 3 (750 - 1300f | 18.3s): 3-Panel Historical Parallel Component */}
        <Sequence from={750} durationInFrames={550}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/14_datacenter_explosion.mp4"
            durationInFrames={550}
            startFrom={2500}
            muted={true}
          />
          <HistoricalParallel delay={15} duration={520} />
        </Sequence>

        {/* Cut 4 (1300 - 1750f | 15.0s): "AI is not ending knowledge work. It is ending the boring parts..." */}
        <Sequence from={1300} durationInFrames={450}>
          <RapidPhotoTickSequence
            durationInFrames={450}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/spreadsheet_pc_1980.jpg', caption: 'VisiCalc on Apple II · 1979', sourceTag: 'HISTORICAL PARALLEL' },
              { src: 'ai_apocalypse/assets/images/wiki_visicalc.jpg', caption: 'VisiCalc Interface · Automated Math', sourceTag: 'TECH HISTORY' },
              { src: 'ai_apocalypse/assets/images/wiki_radiology.jpg', caption: 'Radiologist 600-Scan Shift', sourceTag: 'HOSPITAL CLINICAL' },
              { src: 'ai_apocalypse/assets/images/medical_hospital_radiology_workstation.jpg', caption: 'Automated Image Synthesis', sourceTag: 'WORKFORCE RESEARCH' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_host_reaction.jpg', caption: 'Discovery Document Sifting', sourceTag: 'LEGAL EVIDENCE' },
              { src: 'ai_apocalypse/assets/images/medical_sepsis_alert_algorithm.jpg', caption: 'Automated Telemetry Processing', sourceTag: 'CLINICAL AI' },
              { src: 'ai_apocalypse/assets/images/datacenter_server_corridor_glow.jpg', caption: 'Computational Scale', sourceTag: 'DATA ALLIANCE' },
              { src: 'ai_apocalypse/assets/images/datacenter_substation_grid.jpg', caption: 'High-Density Compute Power', sourceTag: 'GRID CAPACITY' },
              { src: 'ai_apocalypse/assets/images/medical_imaging_scan.jpg', caption: 'Diagnostic Machine Assistant', sourceTag: 'MEDICINE' },
              { src: 'ai_apocalypse/assets/images/altman_senate_hearing_room.jpg', caption: 'Labor Transformation Hearing', sourceTag: 'SENATE RECORD' },
              { src: 'ai_apocalypse/assets/images/altman_senate_listening.jpg', caption: 'Economic Multiplication Effect', sourceTag: 'WALL STREET' },
              { src: 'ai_apocalypse/assets/images/medical_ct_diagnostic_ai_overlay.jpg', caption: 'Routine Labor Automation', sourceTag: 'APPLIED INTELLIGENCE' },
              { src: 'ai_apocalypse/assets/images/wiki_steam_locomotive.jpg', caption: '1830 Industrial Transition', sourceTag: 'BRITISH ARCHIVE' },
              { src: 'ai_apocalypse/assets/images/wiki_war_of_currents.jpg', caption: '1880 Electrification Boom', sourceTag: 'SMITHSONIAN' },
              { src: 'ai_apocalypse/assets/images/datacenter_construction_crane.jpg', caption: 'Infrastructure Construction', sourceTag: 'MODERN CAPEX' },
              { src: 'ai_apocalypse/assets/images/datacenter_exterior_aerial_campus.jpg', caption: '2026 Applied Intelligence', sourceTag: 'MODERN INFRASTRUCTURE' },
              { src: 'ai_apocalypse/assets/images/clinical_sepsis_detection.jpg', caption: 'Augmented Human Labor', sourceTag: 'CLINICAL TRIAGE' },
              { src: 'ai_apocalypse/assets/images/wiki_electric_meter.jpg', caption: 'The Real Industrial Tool', sourceTag: 'DREAMS UNTOLD AUDIT' },
            ]}
          />
          <EditorialChyron
            category="LABOR REALITY"
            headline="Ending The Drudgery: Ending The Boring Parts of Knowledge Work"
            sourceTag="DREAMS UNTOLD SPECIAL REPORT"
            delay={10}
            duration={420}
          />
        </Sequence>

        {/* Cut 5 (1750 - 2264f | 17.1s): "The pattern is not new. Only the product is. The real risk is on your electricity bill." */}
        <Sequence from={1750} durationInFrames={514}>
          <RapidPhotoTickSequence
            durationInFrames={514}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/wiki_electric_meter.jpg', caption: 'Residential Digital Electric Meter', sourceTag: 'HOUSEHOLD WALL MOUNT' },
              { src: 'ai_apocalypse/assets/images/datacenter_cooling_towers.jpg', caption: 'Amazon Hyperscale Data Center Campus', sourceTag: 'LOUDOUN COUNTY VA' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_squawk.jpg', caption: 'Data Center Alley Cluster Aerial', sourceTag: 'VIRGINIA AERIAL SURVEY' },
              { src: 'ai_apocalypse/assets/images/datacenter_server_corridor_glow.jpg', caption: 'High-Density Compute Corridor', sourceTag: 'TECH AUDIT' },
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_studio_screen.jpg', caption: 'Monthly Residential Rate Surcharge', sourceTag: 'VIRGINIA SCC FILING' },
              { src: 'ai_apocalypse/assets/images/musk_economist_ai_summit_crowd.jpg', caption: 'Industrial Megawatt Substation', sourceTag: 'POWER DISTRIBUTION' },
              { src: 'ai_apocalypse/assets/images/steam_train_1830.jpg', caption: 'Trains Panic · 1830', sourceTag: 'HISTORICAL RECORD' },
              { src: 'ai_apocalypse/assets/images/wiki_war_of_currents.jpg', caption: 'Electricity Panic · 1880', sourceTag: 'WAR OF CURRENTS' },
              { src: 'ai_apocalypse/assets/images/spreadsheet_pc_1980.jpg', caption: 'Spreadsheet Panic · 1980', sourceTag: 'PERSONAL COMPUTING' },
              { src: 'ai_apocalypse/assets/images/musk_economist_ai_summit_crowd.jpg', caption: 'Utility Ratepayer Impact', sourceTag: 'HOUSEHOLD BILLING' },
              { src: 'ai_apocalypse/assets/images/wiki_altman.jpg', caption: 'Gigawatt Hyperscale Cluster', sourceTag: 'DATA CENTER ALLEY' },
              { src: 'ai_apocalypse/assets/images/cnbc_market_banner.jpg', caption: 'Utility Rate Shock', sourceTag: 'MARKET DATA' },
            ]}
          />
          <KineticWordPunch
            category="ECONOMIC IMPACT"
            word1="THE REAL RISK"
            word2="IS ON YOUR ELECTRIC BILL."
            highlightWord="IS ON YOUR ELECTRIC BILL."
            delay={15}
            duration={480}
            playImpact={true}
            transparentBg={true}
          />
        </Sequence>
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          ACT 7: THE VERDICT & THE MOTIVE (13816 – 15241 | 47.5 seconds)
          ═════════════════════════════════════════════════════════════ */}
      {/* ═════════════════════════════════════════════════════════════
          ACT 7: THE VERDICT & THE MOTIVE (13816 – 14881 | 35.5 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={A7_FROM} durationInFrames={A7_VO_DUR}>
        {/* Act 7 Voiceover */}
        <Audio src={staticFile('ai_apocalypse/assets/audio/vo_act7_clean.mp3')} volume={1.0} />

        {/* Cut 1 (0 - 320f | 10.7s): "None of this means Geoffrey Hinton is wrong to be worried. That is a genuine human moment." */}
        <Sequence from={0} durationInFrames={320}>
          <CinematicVideo
            src="ai_apocalypse/assets/footage/11_hinton_bbc.mp4"
            durationInFrames={320}
            startFrom={3600}
            muted={true}
          />
          <EditorialChyron
            category="THE HUMAN TRAGEDY"
            headline="A Creator Afraid of His Creation: The Burden of the Pioneer"
            sourceTag="BBC NEWSNIGHT BROADCAST ARCHIVE"
            delay={15}
            duration={280}
          />
        </Sequence>

        {/* Cut 2 (320 - 750f | 14.3s): "One man gave up his salary to warn you. The other raised eleven billion dollars by warning you." */}
        <Sequence from={320} durationInFrames={430}>
          <RapidPhotoTickSequence
            durationInFrames={430}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/antitrust_doj_investigation_title.jpg', caption: 'Dr. Geoffrey Hinton · Turing Award', sourceTag: 'RESIGNED FROM GOOGLE' },
              { src: 'ai_apocalypse/assets/images/altman_senate_mic.jpg', caption: 'Sam Altman · OpenAI CEO', sourceTag: '$11 BILLION CAPITAL RAISE' },
              { src: 'ai_apocalypse/assets/images/03_hinton_60min_t180.jpg', caption: 'Warned Humanity on 60 Minutes', sourceTag: 'NO PRODUCT TO SELL' },
              { src: 'ai_apocalypse/assets/images/01_altman_senate_hook_t120.jpg', caption: 'Senate Judiciary Testimony', sourceTag: 'COMMERCIAL LICENSURE' },
              { src: 'ai_apocalypse/assets/images/11_hinton_bbc_t80.jpg', caption: 'BBC Newsnight Confession', sourceTag: 'MORAL RECKONING' },
              { src: 'ai_apocalypse/assets/images/04_amodei_circuit_bloomberg_t200.jpg', caption: 'Anthropic $965B Valuation', sourceTag: 'MARKET MULTIPLE' },
              { src: 'ai_apocalypse/assets/images/hinton_bbc_godfather_title.jpg', caption: 'Chilling Extinction Warning', sourceTag: 'SCIENTIFIC INTEGRITY' },
              { src: 'ai_apocalypse/assets/images/06_musk_economist_t15.jpg', caption: 'Elon Musk · xAI Funding', sourceTag: 'EQUITY CONGLOMERATE' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_venture_capital_view.jpg', caption: 'Wall Street Valuation Machine', sourceTag: 'VENTURE INFLOW' },
              { src: 'ai_apocalypse/assets/images/senate_committee_blumenthal.jpg', caption: 'Federal Regulatory Capture', sourceTag: 'CAPITOL HILL' },
              { src: 'ai_apocalypse/assets/images/datacenter_cooling_towers.jpg', caption: 'Antitrust Legal Challenge', sourceTag: 'SHERMAN ACT DOCKET' },
              { src: 'ai_apocalypse/assets/images/07_sacks_cnbc_1_t150.jpg', caption: 'Duopoly Market Lockout', sourceTag: 'CNBC SQUAWK' },
              { src: 'ai_apocalypse/assets/images/altman_senate_witness_table.jpg', caption: 'Hyperscale Capital Fortress', sourceTag: 'CAPEX SQUEEZE' },
              { src: 'ai_apocalypse/assets/images/antitrust_doj_investigation_title.jpg', caption: 'The Godfather\'s Regret', sourceTag: 'BBC NEWSNIGHT' },
              { src: 'ai_apocalypse/assets/images/01_altman_senate_hook_t360.jpg', caption: 'OpenAI Enterprise Monopolization', sourceTag: 'SAN FRANCISCO' },
              { src: 'ai_apocalypse/assets/images/wiki_altman.jpg', caption: 'The Commercial Salesman', sourceTag: 'MARKET DOMINANCE' },
              { src: 'ai_apocalypse/assets/images/03_hinton_60min_t300.jpg', caption: 'The Genuine Human Scientist', sourceTag: 'HISTORICAL ARCHIVE' },
              { src: 'ai_apocalypse/assets/images/amodei_bloomberg_anchor_wide.jpg', caption: 'Follow The Money', sourceTag: 'FINANCIAL FORENSICS' },
            ]}
          />
          <KineticWordPunch
            category="THE CORE CONTRAST"
            word1="ONE GAVE UP HIS SALARY."
            word2="THE OTHER RAISED $11 BILLION."
            highlightWord="THE OTHER RAISED $11 BILLION."
            delay={10}
            duration={400}
            playImpact={true}
          />
        </Sequence>

        {/* Cut 3 (750 - 1065f | 10.5s): "The next time a CEO tells you their product might end civilization. Check their valuation first." */}
        <Sequence from={750} durationInFrames={315}>
          <RapidPhotoTickSequence
            durationInFrames={315}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_closing_statement.jpg', caption: 'Wall Street Trading Floor', sourceTag: 'CAPITAL INFLOW' },
              { src: 'ai_apocalypse/assets/images/sacks_slow_down_argument.jpg', caption: 'Tech Valuation Spread', sourceTag: 'CNBC SQUAWK' },
              { src: 'ai_apocalypse/assets/images/04_amodei_circuit_bloomberg_t450.jpg', caption: 'Anthropic Valuation Surge', sourceTag: 'BLOOMBERG' },
              { src: 'ai_apocalypse/assets/images/01_altman_senate_hook_t240.jpg', caption: 'OpenAI Commercial Moat', sourceTag: 'U.S. SENATE' },
              { src: 'ai_apocalypse/assets/images/datacenter_power_lines.jpg', caption: 'Hyperscale Land Grab', sourceTag: 'LOUDOUN VA' },
              { src: 'ai_apocalypse/assets/images/14_datacenter_explosion_t100.jpg', caption: 'Gigawatt Energy Tap', sourceTag: 'NORTHERN VIRGINIA' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_venture_capital_view.jpg', caption: 'Sherman Act Anticompetitive Filing', sourceTag: 'DOJ DOCKET' },
              { src: 'ai_apocalypse/assets/images/10_antitrust_bombshell_t320.jpg', caption: 'Market Forensics Audit', sourceTag: 'FEDERAL COURT' },
              { src: 'ai_apocalypse/assets/images/07_sacks_cnbc_1_t600.jpg', caption: 'Duopoly Market Division', sourceTag: 'CNBC' },
              { src: 'ai_apocalypse/assets/images/openai_whistleblower_leak_report.jpg', caption: 'The Capital Fortress', sourceTag: 'INFRASTRUCTURE' },
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_studio_screen.jpg', caption: 'Manufactured Panic Strategy', sourceTag: 'OPENAI' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_antitrust_discussion.jpg', caption: 'Regulatory Shielding', sourceTag: 'ANTHROPIC' },
              { src: 'ai_apocalypse/assets/images/sacks_cnbc_squawk.jpg', caption: 'The Real Burden', sourceTag: 'PUBLIC UTILITY' },
              { src: 'ai_apocalypse/assets/images/altman_senate_listening.jpg', caption: 'The Ultimate Motive', sourceTag: 'DREAMS UNTOLD VERDICT' },
            ]}
          />
          <KineticWordPunch
            category="THE FINAL VERDICT"
            word1="CHECK THEIR VALUATION"
            word2="FIRST."
            highlightWord="FIRST."
            delay={10}
            duration={290}
            playImpact={true}
          />
        </Sequence>
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          UNMUTE 7: GEOFFREY HINTON BBC CONFESSION (14881 – 15181 | 10.0s)
          "It makes me very sad that I put my life into developing this..."
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={UNMUTE7_FROM} durationInFrames={UNMUTE7_DUR}>
        <CinematicVideo
          src="ai_apocalypse/assets/footage/11_hinton_bbc.mp4"
          durationInFrames={UNMUTE7_DUR}
          startFrom={18255} // Second 608.5: Full-screen authentic interview confession (Zero BBC YouTube branding)
          muted={false}
          volume={(f) =>
            interpolate(f, [0, 15, UNMUTE7_DUR - 15, UNMUTE7_DUR], [0.0, 1.0, 1.0, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
        <UnmutedSpeechBadge
          speaker="DR. GEOFFREY HINTON"
          role="TURING AWARD LAUREATE &bull; FORMER VP AT GOOGLE"
          source="BBC NEWSNIGHT BROADCAST · JAN 2026"
          quote="It makes me very sad that I put my life into developing this stuff."
          delay={10}
          duration={UNMUTE7_DUR - 20}
        />
      </Sequence>

      {/* ═════════════════════════════════════════════════════════════
          OUTRO & CHANNEL ENDMARK (15181 – 15661 | 16.0 seconds)
          ═════════════════════════════════════════════════════════════ */}
      <Sequence from={OUTRO_FROM} durationInFrames={OUTRO_DUR}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          {/* Outro Voiceover: Subscribe & Next Investigation */}
          <Audio src={staticFile('ai_apocalypse/assets/audio/vo_outro.mp3')} volume={1.0} />

          {/* Dynamic Rapid Photo Tick Sequence in Outro (Zero Static Holding) */}
          <RapidPhotoTickSequence
            durationInFrames={OUTRO_DUR}
            framesPerPhoto={40}
            photos={[
              { src: 'ai_apocalypse/assets/images/03_hinton_60min_t240.jpg', caption: 'The Pioneer\'s Final Warning', sourceTag: 'ARCHIVE' },
              { src: 'ai_apocalypse/assets/images/04_amodei_circuit_bloomberg_t600.jpg', caption: 'Wall Street Valuation Machine', sourceTag: 'FINANCIAL FORENSICS' },
              { src: 'ai_apocalypse/assets/images/amodei_anthropic_warning_face.jpg', caption: 'Regulatory Moat Strategy', sourceTag: 'INVESTIGATION' },
              { src: 'ai_apocalypse/assets/images/hinton_bbc_london_studio.jpg', caption: 'The Creator\'s Regret', sourceTag: 'ARCHIVE' },
              { src: 'ai_apocalypse/assets/images/sacks_slow_down_argument.jpg', caption: 'Infrastructure Realities', sourceTag: 'DATA ALLEY' },
              { src: 'ai_apocalypse/assets/images/amodei_bloomberg_anchor_wide.jpg', caption: 'The Investigation Continues', sourceTag: 'NEXT WEEK' },
            ]}
          />

          {/* Overlay: Dark gradient for card legibility */}
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(14, 20, 32, 0.45) 0%, rgba(6, 11, 22, 0.70) 100%)',
            }}
          />

          {/* Official Channel End Card with Glowing Brain/Circuit Logo & Subscribe CTA */}
          <AiApocalypseEndCard />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
