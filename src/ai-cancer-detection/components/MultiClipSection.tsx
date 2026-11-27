import React from 'react';
import { AbsoluteFill, Video, staticFile, interpolate, useCurrentFrame } from 'remotion';

// ═══════════════════════════════════════════════════════════════════════════
// MultiClipSection — auto-splits long single-source sections into 2-3 sub-cuts
//
// Problem: Remotion architecture plays ONE file for an entire section.
// A 13-second unbroken static shot = amateur hour, regardless of quality.
//
// Solution: MultiClipSection takes 2-3 clip variants (same subject, different
// startFrom offsets or alternate angle files) and crossfades between them,
// creating natural edit rhythm within a single section without touching audio timing.
//
// This fixes:
//   id 4  (412 frames = 13.7s)  dir_cells_multiplying.mp4
//   id 16 (409 frames = 13.6s)  real_016_deepmind_alphafold.mp4
//   id 43 (386 frames = 12.9s)  dir_robotic_arm_factory.mp4
//   id 46 (361 frames = 12.0s)  repo_robotic_surgery.mp4
// ═══════════════════════════════════════════════════════════════════════════

interface ClipVariant {
  filename: string;
  startFrom: number;
}

interface MultiClipSectionProps {
  clips: ClipVariant[];       // 2-3 variants of same subject matter
  totalDuration: number;      // section.durationFrames
  colorFilter?: string;       // optional CSS filter override (for bookend grading)
}

const CROSSFADE_FRAMES = 8; // frames for fade-in/out at each cut

export const MultiClipSection: React.FC<MultiClipSectionProps> = ({
  clips,
  totalDuration,
  colorFilter,
}) => {
  const frame = useCurrentFrame();
  const perClip = Math.ceil(totalDuration / clips.length);

  return (
    <AbsoluteFill style={{ backgroundColor: '#060810' }}>
      {clips.map((clip, i) => {
        const clipStart = i * perClip;
        const clipEnd = Math.min((i + 1) * perClip, totalDuration);

        // Opacity: fade in at clipStart, hold, fade out at clipEnd
        const opacity = Math.min(
          interpolate(frame, [clipStart, clipStart + CROSSFADE_FRAMES], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          }),
          interpolate(frame, [clipEnd - CROSSFADE_FRAMES, clipEnd], [1, 0], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          })
        );

        // Only render when near-visible (performance optimization)
        if (frame < clipStart - 5 || frame > clipEnd + 5) return null;

        return (
          <AbsoluteFill key={i} style={{ opacity }}>
            <Video
              src={staticFile(clip.filename)}
              muted
              startFrom={clip.startFrom}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: colorFilter ?? 'contrast(1.12) saturate(1.08) brightness(0.96)',
              }}
            />
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
