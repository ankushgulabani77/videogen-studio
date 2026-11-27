/**
 * Core type definitions for Google DeepMind Genie 4 Master Documentary
 * Enforces frame-accurate timing, Remotion standards, and clean component interfaces.
 */

export interface TimelineSegment {
  id: string;
  type: 'voiceover' | 'soundbite' | 'cold_open' | string;
  chapter: number;
  scene: string;
  title: string;
  audio_file: string;
  video_file: string;
  fallback_video?: string;
  mute_video: boolean;
  is_unmuted_primary: boolean;
  speaker: string;
  spoken_text: string;
  duration_sec: number;
  duration_frames: number;
  start_frame: number;
  end_frame: number;
  telemetry_component?: string | null;
  foley_file?: string;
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

export interface Genie4MasterProps {
  manifest?: ManifestData;
}
