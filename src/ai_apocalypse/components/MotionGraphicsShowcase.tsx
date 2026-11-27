import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile } from 'remotion';
import { EditorialChyron } from './EditorialChyron';
import { UnmutedSpeechBadge } from './UnmutedSpeechBadge';
import { DocumentHighlighter } from './DocumentHighlighter';
import { ValuationVsRevenue } from './ValuationVsRevenue';
import { RegulatoryMoatDiagram } from './RegulatoryMoatDiagram';
import { HistoricalParallel } from './HistoricalParallel';
import { BurryQuotePunch } from './BurryQuotePunch';
import { RivalrySplitScreen } from './RivalrySplitScreen';
import { KineticWordPunch } from './KineticWordPunch';
import { RapidPhotoTickSequence } from './RapidPhotoTickSequence';

export const MotionGraphicsShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* 0 - 100: Editorial Chyron */}
      <Sequence from={0} durationInFrames={100}>
        <Img
          src={staticFile('ai_apocalypse/assets/images/altman_senate_wide.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65)' }}
        />
        <EditorialChyron
          category="CONGRESSIONAL INQUIRY"
          headline="Sam Altman Testifies on Severe Existential AI Hazards"
          sourceTag="U.S. SENATE JUDICIARY"
          delay={5}
          duration={90}
        />
      </Sequence>

      {/* 100 - 200: Unmuted Speech Badge */}
      <Sequence from={100} durationInFrames={100}>
        <Img
          src={staticFile('ai_apocalypse/assets/images/altman_fears_closeup.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65)' }}
        />
        <UnmutedSpeechBadge
          speaker="SAM ALTMAN"
          role="CHIEF EXECUTIVE OFFICER, OPENAI"
          source="U.S. SENATE HEARING"
          quote="My worst fear is that we cause significant, severe harm to the world."
          delay={5}
          duration={90}
        />
      </Sequence>

      {/* 200 - 300: Document Highlighter */}
      <Sequence from={200} durationInFrames={100}>
        <Img
          src={staticFile('ai_apocalypse/assets/images/senate_committee_blumenthal.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65)' }}
        />
        <DocumentHighlighter
          publication="U.S. SENATE OFFICIAL RECORD"
          headline="Testimony on Oversight of Artificial Intelligence"
          quote="Development of superhuman machine intelligence is probably the greatest threat to the continued existence of humanity."
          byline="Hearing Before the Subcommittee on Privacy, Technology, and the Law"
          date="May 16, 2023"
          sourceTag="SWORN TESTIMONY"
          delay={5}
          highlightDelay={25}
          duration={90}
        />
      </Sequence>

      {/* 300 - 400: Valuation vs Revenue (With NYSE background) */}
      <Sequence from={300} durationInFrames={100}>
        <ValuationVsRevenue
          delay={5}
          duration={90}
          bgImage="ai_apocalypse/assets/images/wiki_nyse.jpg"
        />
      </Sequence>

      {/* 400 - 500: Regulatory Moat Diagram (With Datacenter Alley background) */}
      <Sequence from={400} durationInFrames={100}>
        <RegulatoryMoatDiagram
          delay={5}
          duration={90}
          bgImage="ai_apocalypse/assets/images/wiki_datacenter.jpg"
        />
      </Sequence>

      {/* 500 - 600: Historical Parallel Triptych (With 3 authentic photos & market background) */}
      <Sequence from={500} durationInFrames={100}>
        <HistoricalParallel
          delay={5}
          duration={90}
          bgImage="ai_apocalypse/assets/images/wiki_nyse.jpg"
        />
      </Sequence>

      {/* 600 - 700: Burry Quote Punch Memo (With Wall Street backdrop) */}
      <Sequence from={600} durationInFrames={100}>
        <BurryQuotePunch
          delay={5}
          duration={90}
          bgImage="ai_apocalypse/assets/images/wiki_nyse.jpg"
        />
      </Sequence>

      {/* 700 - 800: Rivalry Split Screen (With authentic portraits of Hinton and LeCun) */}
      <Sequence from={700} durationInFrames={100}>
        <RivalrySplitScreen
          leftTitle="GEOFFREY HINTON"
          leftSub="Existential Extinction Risk · Pre-deployment Licensure · Closed Moats"
          leftTag="DOOMSTER DOCTRINE"
          leftPhoto="ai_apocalypse/assets/images/hinton_cbs_interview.jpg"
          rightTitle="YANN LeCUN"
          rightSub="Auto-regressive Limit · Open Source Weights · Physical Grounding"
          rightTag="SCIENTIFIC SKEPTIC"
          rightPhoto="ai_apocalypse/assets/images/lecun_keynote_stage.jpg"
          delay={5}
          duration={90}
        />
      </Sequence>

      {/* 800 - 900: Kinetic Word Punch Over Rapid Photo Tick Sequence */}
      <Sequence from={800} durationInFrames={100}>
        <RapidPhotoTickSequence
          photos={[
            { src: 'ai_apocalypse/assets/images/altman_senate_wide.jpg', caption: 'Sam Altman // OpenAI' },
            { src: 'ai_apocalypse/assets/images/amodei_speaking_ai.jpg', caption: 'Dario Amodei // Anthropic' },
            { src: 'ai_apocalypse/assets/images/musk_economist_speech.jpg', caption: 'Elon Musk // xAI' },
            { src: 'ai_apocalypse/assets/images/senate_committee_blumenthal.jpg', caption: 'Capitol Hill AI Summit' },
          ]}
          durationInFrames={100}
          framesPerPhoto={25}
        />
        <KineticWordPunch
          category="ANTITRUST CONSPIRACY"
          word1="THE REGULATORY"
          word2="CARTEL"
          highlightWord="CARTEL"
          subtext="HOW FEAR NARRATIVES ELIMINATE OPEN SOURCE COMPETITION"
          delay={5}
          duration={90}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
