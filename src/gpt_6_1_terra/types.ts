/**
 * Core type definitions for GPT-6.1 Terra Master Feature Documentary (~18 Minutes)
 * Enforces frame-accurate timing, Remotion standards, and clean component interfaces.
 */

export interface AudioSegment {
  id: string;
  filename: string;
  type: 'voiceover' | 'soundbite';
  chapter: number;
  chapterTitle: string;
  durationSec: number;
  durationFrames: number;
  startFrame: number;
  endFrame: number;
  text: string;
  speaker?: string;
  isUnmuted: boolean;
  videoClip: string;
  muteVideo: boolean;
  telemetryComponent?: string;
}

export interface ChapterTimeline {
  chapter: number;
  id: string;
  title: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  segments: AudioSegment[];
}

export interface MasterAudioManifest {
  totalDurationSec: number;
  totalDurationFrames: number;
  fps: number;
  chapters: ChapterTimeline[];
}
