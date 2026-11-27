/**
 * Core type definitions for Claude Code: The Autonomous Engineering Revolution
 * Enforces frame-accurate timing, Remotion standards, and clean component interfaces.
 */

export interface TickItem {
  src: string;
  caption?: string;
  badge?: string;
  duration_frames?: number;
}

export interface TimelineSegment {
  id: string;
  type: 'voiceover' | 'soundbite' | 'motion' | 'tick_sequence' | string;
  chapter: number;
  chapter_title: string;
  audio_file: string;
  video_file?: string;
  video_start_offset_frames?: number;
  tick_images?: TickItem[];
  mute_video: boolean;
  is_unmuted_primary: boolean;
  speaker: string;
  spoken_text: string;
  duration_sec: number;
  duration_frames: number;
  start_frame: number;
  end_frame: number;
  chyron_title?: string;
  chyron_subtitle?: string;
  pattern_step?: string;
}

export interface ManifestData {
  title: string;
  project: string;
  fps: number;
  width: number;
  height: number;
  total_duration_sec: number;
  total_duration_frames: number;
  total_duration_formatted: string;
  segments: TimelineSegment[];
}

export interface ClaudeCodeMasterProps {
  manifest?: ManifestData;
}
