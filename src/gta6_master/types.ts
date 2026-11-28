// GTA VI Master Types Definition

export interface EntitySpotlightData {
  name?: string;
  title?: string;
  role_or_ticker?: string;
  badge?: string;
  logo_svg?: string;
  logo?: string;
  portrait_image?: string;
  portrait?: string;
  tagline?: string;
  accent_color?: string;
  position?: 'top-right' | 'top-left' | 'center-right';
}

export interface BadgeData {
  label: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  color?: string;
  sublabel?: string;
}

export interface GTA6SubShot {
  id: string;
  duration_frames: number;
  video: string;
  title_punch?: {
    white: string;
    accent: string;
    subtitle: string;
    position?: 'bottom-left' | 'top-left';
    accent_color?: string;
    use_sunset_gradient?: boolean;
  };
  badge?: {
    label: string;
    position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
    color?: string;
  };
  spotlight?: {
    name: string;
    role: string;
    valuation: string;
    portrait?: string;
    logo: string;
  };
  stat_callout?: {
    prefix?: string;
    target: number;
    decimals?: number;
    suffix?: string;
    label: string;
  };
  headline_card?: {
    kicker: string;
    white_line: string;
    sunset_line: string;
    byline: string;
    hold_frames?: number;
  };
  diegetic_chart?: {
    variant: 'navy_board' | 'highway_green' | 'newsprint_serif';
    eyebrow?: string;
    title: string;
    source: string;
    layout: 'horizontal' | 'vertical';
    unit_suffix?: string;
    hold_frames?: number;
    bars: {
      label: string;
      value: number;
      display: string;
      highlight?: boolean;
    }[];
  };
  ticker_rail?: {
    tag: string;
    entity: string;
    primary_metric: string;
    delta: string;
    delta_positive?: boolean;
    rows: { label: string; value: string; accent?: boolean }[];
    footer_banner?: string;
  };
  paper_highlight?: {
    publication: string;
    headline: string;
    quote: string;
    highlight_phrase: string;
    hold_frames?: number;
  };
  subscribe_toast?: boolean;
  subscribe_outro?: boolean;
  soundbite_quote?: {
    speaker: string;
    title: string;
    quote: string;
  };
}

export interface GTA6TimelineSegment {
  id: string;
  act_id: number;
  is_soundbite: boolean;
  video?: string;
  audio?: string;
  audio_frames?: number;
  pause_after_frames?: number;
  duration_frames: number;
  speaker?: {
    name: string;
    role: string;
    topic: string;
  };
  sub_shots?: GTA6SubShot[];
}

export type TimelineSegment = GTA6TimelineSegment;
export type SubShot = GTA6SubShot;
