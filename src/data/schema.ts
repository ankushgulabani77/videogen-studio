// src/data/schema.ts
export type ChartType =
  | 'DrugCostChart'
  | 'ProteinCountChart'
  | 'AlphaFoldImpactCard'
  | 'NobelCard'
  | 'TimelineCollapse'
  | 'BiasPieChart'
  | 'SensitivityChart'
  | 'SurvivalGaugeChart'
  | 'LiquidBiopsyReveal'
  | 'SurvivalBarChart'
  | 'InvestmentChart'
  | 'FDAApprovalChart';

export interface SectionInput {
  id: number;
  audioFile: string;
  durationFrames: number;

  // Visual content:
  filename?: string;                    // video/image path in /public
  startFrom?: number;                   // frame offset (skip intros)
  chartType?: ChartType;                // if present → render chart
  backgroundVideo?: string;             // blurred b-roll behind charts (Part 2)
  clips?: Array<{ filename: string; startFrom?: number }>; // multi-clip (Part 6)

  // On-screen subtitle (VO line)
  text: string;
}

export interface SectionEntry extends SectionInput {
  startFrame: number; // computed or provided by legacy
}

export interface BuildScheduleOptions {
  fps: number;
}

// Deterministic schedule for lean mode (legacy provides startFrame itself)
export const buildSchedule = (
  sections: SectionInput[],
  { fps }: BuildScheduleOptions
): { sections: SectionEntry[]; totalFrames: number; fps: number } => {
  let current = 0;
  const out: SectionEntry[] = sections.map((s) => {
    const entry: SectionEntry = {
      ...s,
      startFrame: current,
      startFrom: s.startFrom ?? 0,
    };
    current += s.durationFrames;
    return entry;
  });
  return { sections: out, totalFrames: current, fps };
};
