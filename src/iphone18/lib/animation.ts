import { interpolate, spring } from 'remotion';

// The "Viral" Spring - Snappy, overshoot slightly
export const viralSpring = (frame: number, start: number, end: number) => 
  spring({ frame, fps: 60, config: { damping: 120, stiffness: 180 } });

// Text Reveal (Character Stagger)
export const staggerChars = (text: string, frame: number, startFrame: number, duration: number) =>
  text.split('').map((char, i) => ({
    char,
    opacity: interpolate(frame - startFrame - i * 2, [0, duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    y: interpolate(frame - startFrame - i * 2, [0, duration], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  }));

// Chart Race Bar Growth
export const barGrow = (frame: number, start: number, maxFrames: number, value: number) =>
  interpolate(frame, [start, start + maxFrames], [0, value], { extrapolateRight: 'clamp' });
