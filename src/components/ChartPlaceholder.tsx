// src/components/ChartPlaceholder.tsx
import React from 'react';
import { AbsoluteFill } from 'remotion';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';

export const ChartPlaceholder: React.FC<{ label: string }> = ({ label }) => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(180deg, rgba(6,10,20,0.88), rgba(6,10,20,0.92))' }}>
    <div style={{ textAlign: 'center', color: '#9fb3c8', fontFamily: FONT, fontSize: 26, letterSpacing: 2, padding: 24, border: '1px dashed rgba(159,179,200,0.45)', borderRadius: 10, background: 'rgba(0,0,0,0.24)' }}>
      {label} — will render in Part 2 (Charts)
    </div>
  </AbsoluteFill>
);
