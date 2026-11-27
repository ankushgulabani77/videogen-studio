import { useMemo, useRef } from 'react';
import { useAudioData, visualizeAudio } from '@remotion/media-utils';
import { staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export type AudioReactiveData = {
  ready: boolean;
  level: number;   // 0..1 overall
  bass: number;    // 0..1 low band
  mid: number;     // 0..1 mid band
  treble: number;  // 0..1 high band
  bins: number[];  // normalized spectrum bins
};

// Simple low-pass smoother to avoid flicker
const smooth = (prev: number, next: number, alpha = 0.6) =>
  prev * alpha + next * (1 - alpha);

export const useAudioReactive = (audioSrc: string, samples = 128): AudioReactiveData => {
  const frame     = useCurrentFrame();
  const { fps }   = useVideoConfig();
  const audioData = useAudioData(staticFile(audioSrc));
  const prev      = useRef({ level: 0, bass: 0, mid: 0, treble: 0 });

  return useMemo<AudioReactiveData>(() => {
    if (!audioData) return { ready: false, level: 0, bass: 0, mid: 0, treble: 0, bins: [] };

    const bins = visualizeAudio({ fps, frame, audioData, numberOfSamples: samples }) as number[];
    const norm = bins.map((v) => Math.max(0, Math.min(1, v)));
    const N    = norm.length || 1;

    const bEnd = Math.max(1, Math.floor(N * 0.10));
    const mEnd = Math.max(bEnd + 1, Math.floor(N * 0.50));

    const avg = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

    const bass   = avg(norm.slice(0, bEnd));
    const mid    = avg(norm.slice(bEnd, mEnd));
    const treble = avg(norm.slice(mEnd));
    const levelRaw = avg(norm);

    const level  = smooth(prev.current.level,  levelRaw);
    const bassS  = smooth(prev.current.bass,   bass);
    const midS   = smooth(prev.current.mid,    mid);
    const trebS  = smooth(prev.current.treble, treble);
    prev.current = { level, bass: bassS, mid: midS, treble: trebS };

    return { ready: true, level, bass: bassS, mid: midS, treble: trebS, bins: norm };
  }, [audioData, frame, fps, samples]);
};
