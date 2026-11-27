export interface WordTiming {
  word: string;
  start: number;
  end: number;
}

export interface SoundbiteConfig {
  id: string;
  file: string;
  speaker: string;
  title: string;
  badge: string;
  durationInFrames: number;
}
