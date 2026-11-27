// src/components/review/HeadlineGrid.tsx
import React from 'react';
import { Img, staticFile } from 'remotion';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';

const PLACEHOLDER_HEADLINES = [
  { outlet: 'Nature',    headline: 'AlphaFold wins 2024 Nobel Prize in Chemistry', color: '#1a6b9e' },
  { outlet: 'NYT',       headline: 'Google AI Earns Top Science Prize for Protein Work', color: '#1c1c1c' },
  { outlet: 'BBC',       headline: 'Nobel Chemistry Prize: AlphaFold creators honoured', color: '#bb1919' },
  { outlet: 'Guardian',  headline: 'AlphaFold: the AI that mapped all known proteins wins Nobel', color: '#005689' },
  { outlet: 'Science',   headline: 'Revolutionary protein structure predictions earn Nobel', color: '#8b1a1a' },
  { outlet: 'The Hindu', headline: 'AI milestone: Nobel for AlphaFold protein structure tool', color: '#b22222' },
];

export const HeadlineGrid: React.FC<{
  images?: string[]; // absolute paths to PNGs in /public/assets/headlines/
}> = ({ images = [] }) => {
  const items = images.slice(0, 6);

  return (
    <div
      style={{
        width: 1260,
        maxWidth: '94vw',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 10,
        background: 'rgba(0,0,0,0.45)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 12,
        padding: 12,
        boxShadow: '0 14px 60px rgba(0,0,0,0.5)',
      }}
    >
      {PLACEHOLDER_HEADLINES.map((ph, i) => {
        const imgPath = items[i];
        return imgPath ? (
          <Img
            key={i}
            src={staticFile(imgPath)}
            style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 8 }}
          />
        ) : (
          <div
            key={i}
            style={{
              height: 200,
              borderRadius: 8,
              background: `linear-gradient(160deg, ${ph.color}22, #060a14)`,
              border: `1px solid ${ph.color}55`,
              padding: '14px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              fontFamily: FONT,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 2, color: ph.color, textTransform: 'uppercase' }}>
              {ph.outlet}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#e8f1f8', lineHeight: 1.4 }}>
              {ph.headline}
            </div>
            <div style={{ fontSize: 11, color: '#6a8096' }}>October 9, 2024</div>
          </div>
        );
      })}
    </div>
  );
};
