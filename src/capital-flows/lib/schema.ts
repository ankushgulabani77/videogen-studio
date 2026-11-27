import { z } from 'zod';

// ─── Zod Schema for script.json ──────────────────────────────────────────────

export const CitationSchema = z.object({
  label: z.string(),
  url:   z.string().url(),
});

const VISUAL_TYPES = ['HoldingSankey','DataTable','CashPileGauge','ConvictionRadar','SectorTreemap','MacroChart'] as const;

export const VisualSchema = z.object({
  type:    z.enum(VISUAL_TYPES),
  dataKey: z.string(),
  config:  z.record(z.string(), z.any()).default({}),
});

export const SceneSchema = z.object({
  id:           z.string(),
  startFrame:   z.number(),
  endFrame:     z.number(),
  narration:    z.string(),
  visual:       VisualSchema,
  brollQueries: z.array(z.string()),
  citations:    z.array(CitationSchema).default([]),
});

export const ScriptSchema = z.object({
  metadata: z.object({
    title:         z.string(),
    fund:          z.string(),
    quarter:       z.string(),
    durationFrames:z.number(),
    fps:           z.number().default(30),
    aspect:        z.enum(['16:9','9:16']).default('16:9'),
    filedAt:       z.string().optional(),
    secUrl:        z.string().url().optional(),
  }),
  audio: z.object({
    mainVoUrl:      z.string(),
    timestampsUrl:  z.string().optional(),
  }).optional(),
  data: z.object({
    holdingsKey:    z.string().optional(),
    macroKey:       z.string().optional(),
  }).optional(),
  scenes: z.array(SceneSchema),
});

export type Script    = z.infer<typeof ScriptSchema>;
export type Scene     = z.infer<typeof SceneSchema>;
export type Visual    = z.infer<typeof VisualSchema>;
export type Citation  = z.infer<typeof CitationSchema>;

// ─── Holdings Data Types ──────────────────────────────────────────────────────
export interface Holding {
  name:          string;
  cusip:         string;
  ticker:        string;
  value_usd:     number;   // in thousands (as filed)
  shares:        number;
  put_call:      string | null;
  sector:        string;
  industry:      string;
  currentPrice:  number;
  marketCap:     number;
  shares_chg_pct:number;   // vs prev quarter
  value_chg:     number;
  action:        'buy' | 'sell' | 'hold' | 'new' | 'exit';
  conviction_pct:number;   // % of total portfolio
}

export interface HoldingsData {
  fund:      string;
  quarter:   string;
  filedAt:   string;
  secUrl:    string;
  totalValue:number;       // in thousands
  cashPile:  number;       // Berkshire-specific
  holdings:  Holding[];
}

export interface MacroPoint {
  date:  string;
  value: number;
}

export interface MacroData {
  rrp:     MacroPoint[];
  tga:     MacroPoint[];
  ffr:     MacroPoint[];
  t10y2y:  MacroPoint[];
}
