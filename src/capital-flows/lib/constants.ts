// ─── Capital Flows — Constants ──────────────────────────────────────────────
export const COLORS = {
  buy:     '#34d399', // Emerald
  sell:    '#f87171', // Rose
  hold:    '#60a5fa', // Blue
  accent:  '#a78bfa', // Violet
  gold:    '#fbbf24', // Amber
  bg:      '#050d1a',
  bgCard:  '#0d1f35',
  bgGlass: 'rgba(13,31,53,0.7)',
  border:  '#1a3358',
  text:    '#e2e8f0',
  textMuted: '#64748b',
};

export const FUND_CIKS: Record<string, string> = {
  BRK:  '0001067983', // Berkshire Hathaway
  AAPL: '0000320193',
  BLK:  '0001364742', // BlackRock
  SOROS: '0001029160',
};

export const FRED_SERIES = {
  RRP:        'RRPONTSYD',   // Reverse Repos
  TGA:        'WDTGAL',      // Treasury General Account
  FFR:        'DFF',          // Fed Funds Rate
  T10Y2Y:     'T10Y2Y',      // Yield Curve Spread
  T10Y3M:     'T10Y3M',      // 10Y-3M Spread
};

export const API_ENDPOINTS = {
  SEC_SUBMISSIONS: (cik: string) =>
    `https://data.sec.gov/submissions/CIK${cik.padStart(10,'0')}.json`,
  SEC_FILING: (accessionNo: string) =>
    `https://www.sec.gov/Archives/edgar/data/${accessionNo.replace(/-/g,'')}/index.json`,
  CLEARBIT_LOGO: (domain: string) =>
    `https://logo.clearbit.com/${domain}`,
  FRED: (series: string, apiKey: string) =>
    `https://api.stlouisfed.org/fred/series/observations?series_id=${series}&api_key=${apiKey}&file_type=json&sort_order=desc&limit=12`,
  PEXELS_VIDEO: (query: string, apiKey: string) =>
    `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=3&orientation=landscape`,
};

export const SCENE_TYPES = ['HoldingSankey','DataTable','CashPileGauge','ConvictionRadar','SectorTreemap','MacroChart'] as const;
export type SceneType = typeof SCENE_TYPES[number];
