import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { THEMES } from '../motion_master/themes';
import { BrandLogoById, ClaudeMark, CompanyBrandId } from './CompanyLogos';

export interface ClaudeChapterBannerProps {
  chapterNum: string; // e.g. '01' .. '05'
  totalChapters?: string;
  title: string;
  problemSolved: string;
  stepsPreview: [string, string, string];
  accentColor: string;
  brandIds: CompanyBrandId[];
}

export const ClaudeChapterBanner: React.FC<ClaudeChapterBannerProps> = ({
  chapterNum,
  totalChapters = '05',
  title,
  problemSolved,
  stepsPreview,
  accentColor,
  brandIds,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 140], [1.0, 1.032], { extrapolateRight: 'clamp' });
  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          padding: '72px 84px 72px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Row (Right padded clear of circular channel bug) */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 185 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <ClaudeMark size={34} color={accentColor} />
            <span
              style={{
                fontFamily: theme.fontMono,
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: accentColor,
              }}
            >
              FEATURE {chapterNum} OF {totalChapters}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {brandIds.map((id) => (
              <div
                key={id}
                style={{
                  padding: '9px 14px',
                  borderRadius: 12,
                  backgroundColor: '#1B1D28',
                  border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <BrandLogoById id={id} size={26} />
              </div>
            ))}
          </div>
        </div>

        {/* Center Hero Chapter Statement */}
        <div
          style={{
            transform: `translateY(${(1 - Math.min(1, pop)) * 22}px)`,
            opacity: Math.max(0.2, Math.min(1, pop)),
            maxWidth: 1520,
          }}
        >
          <div style={{ width: 96, height: 6, backgroundColor: accentColor, borderRadius: 99, marginBottom: 26 }} />
          <div style={{ fontSize: 92, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.04, letterSpacing: '-0.03em' }}>
            {title}
          </div>
          <div style={{ fontSize: 30, fontWeight: 600, color: '#CBD5E1', marginTop: 22, lineHeight: 1.35 }}>
            {problemSolved}
          </div>
        </div>

        {/* Bottom 3-Step Roadmap Cards so viewer immediately follows along */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {stepsPreview.map((step, idx) => {
            const st = spring({
              frame: Math.max(0, frame - (10 + idx * 8)),
              fps,
              config: { damping: 14, stiffness: 130 },
            });
            return (
              <div
                key={step}
                style={{
                  backgroundColor: '#1A1C26',
                  borderRadius: 16,
                  padding: '24px 28px',
                  borderTop: `4px solid ${accentColor}`,
                  borderRight: '1px solid rgba(255,255,255,0.08)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  borderLeft: '1px solid rgba(255,255,255,0.08)',
                  opacity: Math.max(0.25, Math.min(1, st)),
                  transform: `translateY(${(1 - Math.min(1, st)) * 16}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: 18,
                    fontWeight: 900,
                    color: accentColor,
                    backgroundColor: `${accentColor}1E`,
                    padding: '8px 13px',
                    borderRadius: 10,
                  }}
                >
                  0{idx + 1}
                </span>
                <span style={{ fontSize: 22, fontWeight: 800, color: '#F8FAFC' }}>{step}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
