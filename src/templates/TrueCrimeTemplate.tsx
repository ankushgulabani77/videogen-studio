import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import React from 'react';
import { ProSceneWrapper, PRO_STYLE } from '../utils/StyleMigrator';
import { RealFootageBackground, SourceChip } from '../DeliveryComponents';

export const TrueCrimeTemplate: React.FC<{
  caseName: string;
  location: string;
  date: string;
  evidence: Array<{ label: string; description: string }>;
  suspects: Array<{ name: string; role: string }>;
}> = ({ caseName, location, date, evidence, suspects }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg }}>
      {/* COLD OPEN - Mystery violet */}
      <Sequence from={0} durationInFrames={fps * 6}>
        <ProSceneWrapper accent="mystery" vignette={true}>
          <RealFootageBackground src="footage/delivery/bubble_burst.mp4" overlay="dark" />
          <div style={{ position: 'absolute', bottom: '20%', left: 60 }}>
            <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 22,
              color: PRO_STYLE.colors.mystery, fontWeight: 700, letterSpacing: 3,
              textTransform: 'uppercase' }}>
              CASE FILE #4092
            </div>
            <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 80,
              color: PRO_STYLE.colors.text, marginTop: 12, maxWidth: 800, lineHeight: 1.1 }}>
              {caseName}
            </div>
            <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 24,
              color: PRO_STYLE.colors.muted, marginTop: 16 }}>
              {location} • {date}
            </div>
          </div>
          <SourceChip sourceName="POLICE ARCHIVES" />
        </ProSceneWrapper>
      </Sequence>

      {/* EVIDENCE BOARD */}
      <Sequence from={fps * 6} durationInFrames={fps * 12}>
        <ProSceneWrapper accent="mystery" vignette={true}>
          <div style={{ padding: 60 }}>
            <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 60,
              color: PRO_STYLE.colors.text, marginBottom: 40 }}>EVIDENCE</div>
            <div style={{ display: 'grid', gap: 20 }}>
              {evidence.map((item, i) => (
                <div key={i} style={{ background: 'rgba(168,85,247,0.08)',
                  border: `1px solid ${PRO_STYLE.colors.mystery}44`, padding: 24,
                  borderRadius: 12, borderLeft: `4px solid ${PRO_STYLE.colors.mystery}` }}>
                  <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 28,
                    color: PRO_STYLE.colors.mystery, fontWeight: 800 }}>
                    EXHIBIT {String.fromCharCode(65 + i)}: {item.label}
                  </div>
                  <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 24,
                    color: PRO_STYLE.colors.text, marginTop: 8 }}>
                    {item.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ProSceneWrapper>
      </Sequence>

      {/* SUSPECT LINEUP */}
      <Sequence from={fps * 18} durationInFrames={fps * 10}>
        <ProSceneWrapper accent="mystery">
          <div style={{ padding: 60 }}>
            <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 60,
              color: PRO_STYLE.colors.loss, marginBottom: 40 }}>PERSONS OF INTEREST</div>
            <div style={{ display: 'flex', gap: 30, justifyContent: 'center' }}>
              {suspects.map((s, i) => (
                <div key={i} style={{ background: 'rgba(13,14,18,0.9)',
                  border: `2px solid ${PRO_STYLE.colors.loss}`, padding: 20,
                  borderRadius: 8, filter: 'grayscale(0.7)' }}>
                  <div style={{ width: 200, height: 250, background: '#333', marginBottom: 12 }} />
                  <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 24,
                    color: PRO_STYLE.colors.text, fontWeight: 700 }}>{s.name}</div>
                  <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 18,
                    color: PRO_STYLE.colors.muted }}>{s.role}</div>
                </div>
              ))}
            </div>
          </div>
        </ProSceneWrapper>
      </Sequence>
    </AbsoluteFill>
  );
};
