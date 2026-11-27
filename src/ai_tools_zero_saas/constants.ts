/**
 * Constants & Palette for AI Tools Zero-SaaS Breakdown
 * Nate Herk Visual Archetype (#1a1d27) + Dave2D Minimalist Broadcast Spec Standard
 */

export const THEME = {
  bg: '#1a1d27',
  bgGradient: 'radial-gradient(ellipse 80% 80% at 50% 20%, #252b3b 0%, #1a1d27 70%, #12141c 100%)',
  surface: '#222634',
  surfaceFrosted: 'rgba(26, 29, 39, 0.85)',
  surfaceCard: 'rgba(34, 38, 52, 0.88)',
  borderHairline: 'rgba(255, 255, 255, 0.12)',
  borderActive: 'rgba(6, 182, 212, 0.45)',
  
  // Accents
  cyan: '#06b6d4',
  cyanGlow: 'rgba(6, 182, 212, 0.25)',
  terracotta: '#d97757',
  green: '#10b981',
  redCrossout: '#ef4444',
  
  // Typography
  textPrimary: '#ffffff',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
};

export interface ActDefinition {
  id: string;
  title: string;
  subtitle: string;
  toolName?: string;
  tag?: string;
  videoAsset?: string;
  audioAsset: string;
  hasOverlayMotion: boolean;
  motionPattern: string;
}

export const ACTS_METADATA: Record<string, {
  toolName: string;
  headline: string;
  metricLabel: string;
  metricValue: string;
  costLabel: string;
  costValue: string;
  badge: string;
}> = {
  act01_hook_value_lock: {
    toolName: 'THE $180/MO AI SAAS TAX',
    headline: 'ChatGPT + Claude + Midjourney + Zapier',
    metricLabel: 'Monthly Waste',
    metricValue: '$180.00 / mo',
    costLabel: 'Real Compute Value',
    costValue: '$14.20 / mo',
    badge: 'ZERO-SAAS AUDIT',
  },
  act02_open_loop_overview: {
    toolName: '7 PAY-PER-USE ENGINES',
    headline: 'Replace 5 Fixed Subscriptions with Raw API Compute',
    metricLabel: 'Cost Reduction',
    metricValue: '92.4% Cheaper',
    costLabel: 'Monthly Run Rate',
    costValue: '< $15 / month',
    badge: 'ARCHITECTURE',
  },
  act03_tool1_claude_code: {
    toolName: 'CLAUDE CODE CLI',
    headline: 'Terminal-Native Autonomous Coding Agent',
    metricLabel: 'Task Execution Time',
    metricValue: '92 Seconds',
    costLabel: 'Token Cost',
    costValue: '$0.12',
    badge: 'TOOL 01',
  },
  act04_tool2_openrouter: {
    toolName: 'OPENROUTER ROUTING',
    headline: '500+ AI Models Behind One API Key & Automatic Failover',
    metricLabel: 'Model Support',
    metricValue: '500+ Models',
    costLabel: 'Token Routing',
    costValue: 'Wholesale Rates',
    badge: 'TOOL 02',
  },
  act05_tool3_cloud_vps: {
    toolName: 'DEDICATED CLOUD VPS',
    headline: 'Always-On Linux Server — Agents Run When Laptop Is Asleep',
    metricLabel: 'Uptime',
    metricValue: '99.99% 24/7',
    costLabel: 'Fixed Cloud Cost',
    costValue: '$5.99 / mo',
    badge: 'TOOL 03',
  },
  act06_tool4_telegram_bot: {
    toolName: 'TELEGRAM AGENT BOT',
    headline: 'Mobile Terminal Bridge — Control Cloud VPS From Phone',
    metricLabel: 'Response Latency',
    metricValue: '20 Seconds',
    costLabel: 'Custom App Cost',
    costValue: '$0.00 (Free)',
    badge: 'TOOL 04',
  },
  act07_subscribe_prompt: {
    toolName: 'DREAMS UNTOLD DEEP DIVES',
    headline: 'Token Economics & Production Architecture Weekly',
    metricLabel: 'New Videos',
    metricValue: 'Every Tuesday',
    costLabel: 'Knowledge Value',
    costValue: '100% Free',
    badge: 'RETENTION LOCK',
  },
  act08_tool5_wispr_flow: {
    toolName: 'WISPR FLOW DICTATION',
    headline: '180 WPM System-Wide Speech-to-Text Dictation',
    metricLabel: 'Input Speed',
    metricValue: '180+ WPM',
    costLabel: 'Speed Multiplier',
    costValue: '3.6x Faster',
    badge: 'TOOL 05',
  },
  act09_tool6_kie_ai: {
    toolName: 'KIE.AI MEDIA GENERATION',
    headline: 'Pay-Per-Render Video & Image Models (Veo, Kling, Flux)',
    metricLabel: 'Render Cost',
    metricValue: '$0.08 / gen',
    costLabel: 'Eliminated SaaS',
    costValue: '-$30/mo Runway',
    badge: 'TOOL 06',
  },
  act10_tool7_trigger_dev: {
    toolName: 'TRIGGER.DEV V3',
    headline: 'Serverless TypeScript Orchestration & Cron Pipelines',
    metricLabel: 'Free Events / Mo',
    metricValue: '100,000 runs',
    costLabel: 'Cloud Compute',
    costValue: '$5 Free / mo',
    badge: 'TOOL 07',
  },
  act11_scorecard_bridge: {
    toolName: 'FINAL VERDICT & SCORECARD',
    headline: 'Full Production Stack: $180/mo SaaS vs $14.20/mo Compute',
    metricLabel: 'Total Saved / Year',
    metricValue: '$1,989.60',
    costLabel: 'Next Video',
    costValue: 'Claude Code Pipeline',
    badge: 'VERDICT',
  },
};
