// src/components/qa/DebugHUD.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';

export const DebugHUD: React.FC<{
  enabled?: boolean;
  sectionId?: number;
  text?: string;
  audioFile?: string;
  chartType?: string;
}> = ({ enabled = false, sectionId, text, audioFile, chartType }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  if (!enabled) return null;

  const time  = (frame / fps).toFixed(2);
  const total = (durationInFrames / fps).toFixed(2);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Safe-area guide */}
      <div
        style={{
          position: 'absolute',
          left:   Math.round(width  * 0.05),
          top:    Math.round(height * 0.05),
          right:  Math.round(width  * 0.05),
          bottom: Math.round(height * 0.05),
          border: '1px dashed rgba(255,255,255,0.18)',
        }}
      />
      {/* Info panel */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 24,
          padding: '10px 14px',
          background: 'rgba(0,0,0,0.55)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 8,
          color: '#d6e3f0',
          fontFamily: FONT,
          fontSize: 14,
          lineHeight: 1.45,
          maxWidth: 560,
        }}
      >
        <div>Frame: {frame} / {durationInFrames} ({time}s / {total}s @ {fps}fps)</div>
        {typeof sectionId !== 'undefined' && <div>Section ID: {sectionId}</div>}
        {chartType  && <div>Chart: {chartType}</div>}
        {audioFile  && <div>Audio: {audioFile}</div>}
        {text       && <div style={{ opacity: 0.85, marginTop: 6 }}>Text: "{text}"</div>}
      </div>
    </AbsoluteFill>
  );
};
