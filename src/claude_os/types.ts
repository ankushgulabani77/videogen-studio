import { CompanyBrandId } from './CompanyLogos';

export interface ClaudeTitlePunch {
  white: string;
  accent?: string;
  subtitle?: string;
  accent_color?: string;
  position?: 'bottom-left' | 'top-left';
}

export interface ClaudeBadge {
  label: string;
  sublabel?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  color?: string;
}

export interface ClaudeSubShot {
  id: string;
  duration_frames: number;
  video?: string; // If omitted, renders custom_ui component
  custom_ui?:
    | 'hero_hook'
    | 'hero_roadmap'
    | 'chapter_01'
    | 'chapter_02'
    | 'chapter_03'
    | 'chapter_04'
    | 'chapter_05'
    | 'compare_sheets'
    | 'compare_connectors'
    | 'compare_nav_plugins'
    | 'compare_design_exports'
    | 'compare_code_opus55'
    | 'whiteboard_brainstorm'
    | 'whiteboard_protip'
    | 'sheet_cell_ask'
    | 'sheet_prompt_upgrade'
    | 'connectors_hub'
    | 'plugins_and_mobile'
    | 'design_migration'
    | 'projects_orchestrator'
    | 'model_teaser'
    | 'model_matrix'
    | 'end_screen_portal';
  title_punch?: ClaudeTitlePunch;
  badge?: ClaudeBadge;
  brand_ids?: CompanyBrandId[];
  subscribe_toast?: boolean;
  entity_spotlight?: {
    name: string;
    role: string;
    metric?: string;
    logo?: string;
    accent_color?: string;
  };
  sfx_whoosh?: boolean;
}

export interface ClaudeSegment {
  id: string;
  act_id: number;
  type: 'vo_broll' | 'soundbite';
  audio: string;
  duration_frames: number;
  vo_delay_frames?: number;
  subshots?: ClaudeSubShot[];
  // For unmuted soundbite
  video?: string;
  audio_frames?: number;
  speaker?: string;
  speaker_title?: string;
  context?: string;
  transcript?: string;
  light_ui?: boolean;
}
