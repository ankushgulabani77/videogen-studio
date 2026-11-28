export interface AgTitlePunch {
  white: string;
  accent?: string;
  subtitle?: string;
  accent_color?: string;
  position?: 'bottom-left' | 'top-left';
}

export interface AgBadge {
  label: string;
  sublabel?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  color?: string;
}

export interface AgSubShot {
  id: string;
  duration_frames: number;
  video: string;
  title_punch?: AgTitlePunch;
  badge?: AgBadge;
  subscribe_toast?: boolean;
  subscribe_toast_delay?: number;
  sfx_whoosh?: boolean;
}

export interface AgSegment {
  id: string;
  act_id: number;
  type: 'vo_broll' | 'soundbite';
  audio: string;
  duration_frames: number;
  vo_delay_frames?: number;
  video?: string;
  audio_frames?: number;
  speaker?: string;
  speaker_title?: string;
  context?: string;
  transcript?: string;
  light_ui?: boolean;
  subshots?: AgSubShot[];
}
