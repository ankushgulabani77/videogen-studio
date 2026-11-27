import React from 'react';
import { AbsoluteFill, Audio, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from '../lib/constants';
import { TerminalGrid }    from '../components/three/TerminalGrid';
import { ProgressBar }     from '../components/ui/ProgressBar';
import { SectionTitle }    from '../components/ui/SectionTitle';
import { LowerThird }      from '../components/ui/LowerThird';
import { SourceCitation }  from '../components/ui/SourceCitation';
import { HoldingSankey }   from '../components/charts/HoldingSankey';
import { DataTable }       from '../components/charts/DataTable';
import { CashPileGauge }   from '../components/charts/CashPileGauge';
import { ConvictionRadar } from '../components/charts/ConvictionRadar';
import { SectorTreemap }   from '../components/charts/SectorTreemap';
import { MacroChart }      from '../components/charts/MacroChart';
import type { Script, Scene } from '../lib/schema';

// ─── Scene Renderer ───────────────────────────────────────────────────────────
const SceneKeyframe: React.FC<{ scene: Scene; width: number; height: number }> = ({
  scene, width, height,
}) => {
  const frame      = useCurrentFrame();
  const localFrame = frame - scene.startFrame;
  const dur        = scene.endFrame - scene.startFrame;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cfg = (scene.visual.config ?? {}) as any;


  const renderVisual = () => {
    switch (scene.visual.type) {
      case 'HoldingSankey':
        return <HoldingSankey flows={cfg.flows ?? []} width={width * 0.6} height={height * 0.65} />;

      case 'DataTable':
        return <DataTable holdings={cfg.holdings ?? []} width={width * 0.9} height={height * 0.72} maxRows={8} />;

      case 'CashPileGauge':
        return <CashPileGauge cashBillions={cfg.cashBillions ?? 277} yieldPct={cfg.yieldPct ?? 5.27} label={cfg.label} width={width * 0.5} height={height * 0.7} />;

      case 'ConvictionRadar':
        return <ConvictionRadar holdings={cfg.holdings ?? []} width={width * 0.55} height={height * 0.65} />;

      case 'SectorTreemap':
        return <SectorTreemap nodes={cfg.nodes ?? []} width={width * 0.7} height={height * 0.65} />;

      case 'MacroChart':
        return <MacroChart series={cfg.series ?? []} title={cfg.title ?? ''} unit={cfg.unit ?? '%'} width={width * 0.82} height={height * 0.65} />;

      default:
        return null;
    }
  };

  // Title per scene
  const sceneTitles: Record<string, { title: string; subtitle?: string }> = {
    hook:            { title: 'THE APPLE TRADE',        subtitle: 'Berkshire trims $90.5B position' },
    holdings_table:  { title: '13F HOLDINGS MAP',       subtitle: 'Q2 2024 · Filed 2024-08-14 · SEC.gov' },
    cash_pile:       { title: 'THE CASH FORTRESS',      subtitle: '$277B War Chest @ 5.27% T-Bill Yield' },
    conviction_radar:{ title: 'CONVICTION INDEX',       subtitle: 'Position sizing by portfolio weight' },
    sector_rotation: { title: 'SECTOR ROTATION',        subtitle: 'Tech ↓ · Financials ↔ · Energy ↑' },
    macro_context:   { title: 'MACRO PLUMBING',         subtitle: 'RRP Drain · TGA Rebuild · Yield Curve' },
    outro:           { title: 'FOLLOW SMART MONEY',     subtitle: 'Capital Flows — Weekly 13F Intelligence' },
  };

  const titleData = sceneTitles[scene.id] ?? { title: scene.id.toUpperCase() };

  return (
    <AbsoluteFill>
      {/* Background */}
      <AbsoluteFill style={{ background: COLORS.bg }} />
      <TerminalGrid width={width} height={height} />

      {/* Main Chart Area — centered */}
      <div style={{
        position: 'absolute',
        top: '14%', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', justifyContent: 'center',
      }}>
        {renderVisual()}
      </div>

      {/* Section Title — top left */}
      <div style={{ position: 'absolute', top: 60, left: 72 }}>
        <SectionTitle title={titleData.title} subtitle={titleData.subtitle} />
      </div>

      {/* Lower third */}
      <LowerThird ticker="BRK.B" name="Berkshire Hathaway" sector="Conglomerate" delay={10} />

      {/* Citations */}
      <SourceCitation citations={scene.citations ?? []} />
    </AbsoluteFill>
  );
};

// ─── Main Video Composition ────────────────────────────────────────────────────
export interface MainVideoProps {
  script: Script;
}

export const CapitalFlowsMainVideo: React.FC<MainVideoProps> = ({ script }) => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: COLORS.bg, fontFamily: 'Space Grotesk, sans-serif' }}>
      {/* Voice over — global */}
      {script.audio?.mainVoUrl && (
        <Audio src={script.audio.mainVoUrl} volume={1} />
      )}

      {/* Progress bar */}
      <ProgressBar totalFrames={script.metadata.durationFrames} />

      {/* Scenes */}
      {script.scenes.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.endFrame - scene.startFrame}
        >
          <SceneKeyframe scene={scene} width={width} height={height} />
        </Sequence>
      ))}

      {/* Channel watermark */}
      <div style={{
        position: 'absolute', top: 16, right: 24,
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 11, color: COLORS.textMuted,
        letterSpacing: '0.12em', opacity: 0.7,
      }}>
        CAPITAL FLOWS // @capitalflows
      </div>
    </AbsoluteFill>
  );
};

// ─── Default export with mock script ──────────────────────────────────────────
import scriptData from '../scripts/brk_q2_2024.script.json';

export const CapitalFlowsMainVideoDefault: React.FC = () => {
  return <CapitalFlowsMainVideo script={scriptData as unknown as Script} />;
};
