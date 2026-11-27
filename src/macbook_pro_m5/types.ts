/**
 * Core type definitions for MacBook Pro PROLED XDR Master Feature Documentary (~14.5 Minutes)
 * Enforces frame-accurate timing, Remotion standards, and clean component interfaces.
 */

export interface AudioSegment {
  id: string;
  filename: string;
  type: 'voiceover' | 'soundbite';
  act: number;
  actTitle: string;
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

export interface ActTimeline {
  act: number;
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
  acts: ActTimeline[];
}
