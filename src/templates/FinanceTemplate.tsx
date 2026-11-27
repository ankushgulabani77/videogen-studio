import { AbsoluteFill, Sequence, useVideoConfig, Audio, staticFile } from 'remotion';
import React from 'react';
import { ProSceneWrapper, PRO_STYLE } from '../utils/StyleMigrator';
import { StockChart, BarRace, PullQuote, HeadlineFlash, Timeline } from '../components/ProCharts';
import { RealFootageBackground, SourceChip, LegalCard } from '../DeliveryComponents';

export const FinanceTemplate: React.FC<{
  title: string;
  ticker?: string;
  villain?: string;
  stockData: number[];
  crashPercent: number;
  keyDates: Array<{ year: string; title: string }>;
  quote: { text: string; author: string; role: string };
}> = ({ title, ticker, villain, stockData, crashPercent, keyDates, quote }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg }}>
      <Audio src={staticFile('delivery_voiceover.mp3')} />

      {/* SCENE 1: The Hook (0-5s) - Crimson accent for loss */}
      <Sequence from={0} durationInFrames={fps * 5}>
        <ProSceneWrapper accent="loss">
          <RealFootageBackground src="footage/delivery/money_burning_fast.mp4" overlay="dark" />
          <SourceChip sourceName="BLOOMBERG" />
          <div style={{ position: 'absolute', top: '30%', left: '50%',
            transform: 'translateX(-50%)', width: '86%',
            background: 'rgba(13,14,18,0.92)', padding: 40, borderRadius: 20,
            border: `2px solid ${PRO_STYLE.colors.loss}`, textAlign: 'center' }}>
            <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 100,
              color: PRO_STYLE.colors.loss }}>−{crashPercent}%</div>
            <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 32,
              color: PRO_STYLE.colors.text, fontWeight: 800, marginTop: 12 }}>
              {ticker} COLLAPSE
            </div>
          </div>
        </ProSceneWrapper>
      </Sequence>

      {/* SCENE 2: The Chart (5-15s) */}
      <Sequence from={fps * 5} durationInFrames={fps * 10}>
        <StockChart data={stockData} label={ticker || 'STOCK'} change={-crashPercent}
          color={PRO_STYLE.colors.loss} />
      </Sequence>

      {/* SCENE 3: Headline Evidence (15-20s) */}
      <Sequence from={fps * 15} durationInFrames={fps * 5}>
        <HeadlineFlash headline={`${ticker} Loses Market Cap in Sudden Crash`}
          publication="WALL STREET JOURNAL" date="MARCH 2024" />
      </Sequence>

      {/* SCENE 4: Timeline of Events (20-30s) */}
      <Sequence from={fps * 20} durationInFrames={fps * 10}>
        <Timeline events={keyDates} accent={PRO_STYLE.colors.loss} />
      </Sequence>

      {/* SCENE 5: Expert Quote (30-38s) */}
      <Sequence from={fps * 30} durationInFrames={fps * 8}>
        <PullQuote quote={quote.text} author={quote.author} role={quote.role}
          accent={PRO_STYLE.colors.money} />
      </Sequence>

      {/* SCENE 6: Legal + CTA (38-45s) */}
      <Sequence from={fps * 38} durationInFrames={fps * 7}>
        <ProSceneWrapper accent="money">
          <RealFootageBackground src="footage/delivery/money_burning.mp4" overlay="warm" />
          <LegalCard />
        </ProSceneWrapper>
      </Sequence>
    </AbsoluteFill>
  );
};
