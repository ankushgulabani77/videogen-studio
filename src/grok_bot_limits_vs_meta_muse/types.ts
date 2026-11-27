/**
 * Core type definitions for:
 * AI News: Grok Bot Limits Cut 50%, Meta Muse Voice & ChatGPT Images 2.6
 * Style: Option 2: MKBHD Live Demo Blitz
 */

export interface TickItem {
  src: string;
  badge?: string;
  duration_frames?: number;
}

export interface TimelineSegment {
  id: string;
  act_num?: number;
  act_title?: string;
  type?: string;
  spoken_text: string;
  speech_text?: string;
  audio_file?: string;
  video_file?: string;
  duration_sec: number;
  duration_frames: number;
  start_frame: number;
  billboard_number?: string;
  billboard_title?: string;
  billboard_subtitle?: string;
  key_points?: string[];
  is_unmuted_soundbite?: boolean;
  speaker?: string;
  tick_images?: TickItem[];
}

export interface ManifestData {
  title: string;
  project: string;
  style?: string;
  soundtrack?: string;
  fps: number;
  width: number;
  height: number;
  total_duration_sec: number;
  total_duration_frames: number;
  segments: TimelineSegment[];
}

export interface GrokMuseMasterProps {
  manifest?: ManifestData;
}
