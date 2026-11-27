// src/components/review/BarCompareApolloIphone.tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { EDITORIAL_SERIF, MONO, DOC_PALETTE, DocumentaryTexture } from './DocumentaryTexture';

interface RowProps {
  label: string;
  widthPx: number;
  maxW: number;
  color: string;
  colorEnd: string;
  valueText: string;
  valueColor: string;
}

const Row: React.FC<RowProps> = ({ label, widthPx, maxW, color, colorEnd, valueText, valueColor }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
    <div style={{ width: 250, textAlign: 'right', color: DOC_PALETTE.paperDim, fontSize: 16, fontFamily: EDITORIAL_SERIF }}>
      {label}
    </div>
    <div
      style={{
        width: maxW,
        height: 38,
        background: 'rgba(255,255,255,0.04)',
        borderRadius: 2,
        overflow: 'hidden',
        border: '1px solid rgba(201,192,166,0.08)',
      }}
    >
      <div
        style={{
          width: widthPx,
          height: '100%',
          background: `linear-gradient(90deg, ${color}, ${colorEnd})`,
        }}
      />
    </div>
    <div style={{ fontFamily: MONO, fontSize: 15, color: valueColor, width: 210 }}>{valueText}</div>
  </div>
);

export const BarCompareApolloIphone: React.FC<{
  apolloLabel?: string;
  iphoneLabel?: string;
  apolloMHz?: number;
  iphoneMHz?: number;
  apolloRamKB?: number;
  iphoneRamGB?: number;
}> = ({
  apolloLabel = 'Apollo Guidance Computer',
  iphoneLabel = 'iPhone 16 Pro',
  apolloMHz    = 0.043,
  iphoneMHz    = 3900,
  apolloRamKB  = 4,
  iphoneRamGB  = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 90, stiffness: 110, mass: 0.9 } });

  const maxW    = 880;
  const apolloW = Math.max(6, (apolloMHz / iphoneMHz) * maxW * p);
  const iphoneW = Math.max(6, maxW * p);
  const ratio   = Math.round(iphoneMHz / apolloMHz).toLocaleString();

  return (
    <div
      style={{
        position: 'relative',
        width: 1200,
        maxWidth: '94vw',
        background: DOC_PALETTE.panelBg,
        border: `1px solid ${DOC_PALETTE.panelBorder}`,
        borderRadius: 3,
        padding: '24px 32px',
        color: DOC_PALETTE.paper,
        fontFamily: EDITORIAL_SERIF,
        boxShadow: '0 18px 60px rgba(0,0,0,0.55)',
        overflow: 'hidden',
      }}
    >
      <DocumentaryTexture intensity={0.08} />

      <div
        style={{
          fontSize: 18,
          letterSpacing: 3.5,
          color: DOC_PALETTE.gold,
          textTransform: 'uppercase',
          marginBottom: 18,
        }}
      >
        Computing Power Compared
      </div>

      <Row
        label={apolloLabel}
        widthPx={apolloW}
        maxW={maxW}
        color={DOC_PALETTE.crimson}
        colorEnd={DOC_PALETTE.crimsonBright}
        valueText={`${apolloMHz} MHz · ${apolloRamKB} KB`}
        valueColor={DOC_PALETTE.crimsonBright}
      />
      <div style={{ height: 12 }} />
      <Row
        label={iphoneLabel}
        widthPx={iphoneW}
        maxW={maxW}
        color={DOC_PALETTE.tealInk}
        colorEnd={DOC_PALETTE.tealBright}
        valueText={`${iphoneMHz.toLocaleString()} MHz · ${iphoneRamGB} GB`}
        valueColor={DOC_PALETTE.tealBright}
      />

      <div
        style={{
          marginTop: 20,
          fontFamily: MONO,
          fontSize: 17,
          color: DOC_PALETTE.paperDim,
          textAlign: 'center',
          letterSpacing: 1,
        }}
      >
        ≈ {ratio}× MORE POWERFUL
      </div>
    </div>
  );
};
