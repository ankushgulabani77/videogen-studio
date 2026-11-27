import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import React from 'react';
import { ProSceneWrapper, PRO_STYLE } from '../utils/StyleMigrator';
import { BarRace, WorldMap, Timeline } from '../components/ProCharts';
import { RealFootageBackground } from '../DeliveryComponents';

export const TechTemplate: React.FC<{
  title: string;
  company: string;
  metrics: Array<{ label: string; value: number }>;
  globalPresence: Array<{ name: string; x: number; y: number }>;
  timeline: Array<{ year: string; title: string }>;
}> = ({ title, company, metrics, globalPresence, timeline }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg }}>
      {/* HOOK: Tech blue accent */}
      <Sequence from={0} durationInFrames={fps * 5}>
        <ProSceneWrapper accent="tech">
          <RealFootageBackground src="footage/delivery/dark_store_inside.mp4" overlay="cold" />
          <div style={{ position: 'absolute', top: '35%', width: '100%', textAlign: 'center' }}>
            <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 120,
              color: PRO_STYLE.colors.tech, letterSpacing: PRO_STYLE.spacing.wide }}>
              {company}
            </div>
            <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 32,
              color: PRO_STYLE.colors.text, marginTop: 20 }}>
              {title}
            </div>
          </div>
        </ProSceneWrapper>
      </Sequence>

      {/* METRICS BAR RACE */}
      <Sequence from={fps * 5} durationInFrames={fps * 8}>
        <BarRace items={metrics.map(m => ({ ...m, color: PRO_STYLE.colors.tech }))}
          title="BY THE NUMBERS" unit="M" />
      </Sequence>

      {/* GLOBAL MAP */}
      <Sequence from={fps * 13} durationInFrames={fps * 7}>
        <WorldMap hotspots={globalPresence} title="GLOBAL FOOTPRINT" accent={PRO_STYLE.colors.tech} />
      </Sequence>

      {/* HISTORICAL TIMELINE */}
      <Sequence from={fps * 20} durationInFrames={fps * 10}>
        <Timeline events={timeline} accent={PRO_STYLE.colors.tech} />
      </Sequence>
    </AbsoluteFill>
  );
};
