import React from 'react';
import { HookCounter } from './motion/HookCounter';
import { ViralTextReveal } from './motion/ViralTextReveal';
import { RetentionHook } from './motion/RetentionHook';
import { ComparisonTable } from './motion/ComparisonTable';
import { InfographicCallout } from './motion/InfographicCallout';
import { MoleculeOrbit } from './motion/MoleculeOrbit';
import { IndiaStateMap } from './motion/IndiaStateMap';
import { StatTimeline } from './motion/StatTimeline';

export const OVERLAY_GROUPS = [
  // Section 1 — Hook opening
  {
    sectionId: 1,
    overlays: [
      {
        type: 'HookCounter',
        topLabel: 'YEARS SINCE WE DECLARED WAR ON CANCER',
        bigNumber: '52',
        bottomLabel: 'National Cancer Act signed · 1971',
        accentColor: '#b5453a',
        startFrame: 45,
        fromOffset: 40,
        duration: 120,
      }
    ]
  },
  
  // Section 4 — The 10 million hit
  {
    sectionId: 4,
    overlays: [
      {
        type: 'HookCounter',
        topLabel: 'NEW DIAGNOSES IN INDIA · 2024',
        bigNumber: '10M',
        bottomLabel: 'One every 3.1 seconds',
        accentColor: '#b5453a',
        startFrame: 0,
        fromOffset: 30,
        duration: 110,
      }
    ]
  },
  
  // Section 5 — "Until maybe now."
  {
    sectionId: 5,
    overlays: [
      {
        type: 'ViralTextReveal',
        lines: ['For 52 years.', 'No cure.', 'Until maybe now.'],
        accentLineIndex: 2,
        accentColor: '#c8a24d',
        fontSize: 80,
        staggerFrames: 20,
        startFrame: 0,
        fromOffset: 10,
        duration: 160,
      }
    ]
  },

  // Section 6 — Nobel Prize context
  {
    sectionId: 6,
    overlays: [
      {
        type: 'ViralTextReveal',
        lines: ['In 2024, an AI won', 'the Nobel Prize in Chemistry.'],
        accentLineIndex: 0,
        accentColor: '#c8a24d',
        fontSize: 68,
        staggerFrames: 22,
        startFrame: 0,
        fromOffset: 8,
        duration: 140,
      }
    ]
  },

  // Section 7 — "Most people have no idea"
  {
    sectionId: 7,
    overlays: [
      {
        type: 'RetentionHook',
        questionText: 'Most people outside science have no idea',
        answerText: 'What just changed.',
        accentColor: '#c8a24d',
        startFrame: 0,
        fromOffset: 20,
        duration: 160,
      }
    ]
  },

  // Section 9 — Protein 3D shape visualization
  {
    sectionId: 9,
    overlays: [
      {
        type: 'MoleculeOrbit',
        startFrame: 0,
        fromOffset: 10,
        duration: 120,
      }
    ]
  },

  // Section 10 — $2.3B drug failure cost
  {
    sectionId: 10,
    overlays: [
      {
        type: 'InfographicCallout',
        value: '$2.3B',
        label: 'Cost of one failed drug',
        sublabel: 'Average R&D · 2023',
        accentColor: '#b5453a',
        valueColor: '#e8c9c4',
        position: 'left',
        startFrame: 0,
        durationFrames: 130,
        fromOffset: 30,
        duration: 140,
      }
    ]
  },

  // Section 11 — 10^300 shapes — orbital complexity
  {
    sectionId: 11,
    overlays: [
      {
        type: 'MoleculeOrbit',
        label: '10^300 SHAPES',
        startFrame: 0,
        fromOffset: 20,
        duration: 140,
      }
    ]
  },

  // Section 12 — 50 years vs AlphaFold full comparison
  {
    sectionId: 12,
    overlays: [
      {
        type: 'ComparisonTable',
        title: 'The AlphaFold Leap',
        beforeLabel: '50 Years of Science',
        afterLabel: 'AlphaFold · 48 Hours',
        rows: [
          { metric: 'Proteins mapped', before: '170,000', after: '214,000,000' },
          { metric: 'Cost per structure', before: '$100M+', after: '$0.001' },
          { metric: 'Time per structure', before: '5–10 years', after: '< 1 second' },
          { metric: 'Accuracy', before: '~60%', after: '92.4%' },
        ],
        startFrame: 0,
        fromOffset: 20,
        duration: 220,
      }
    ]
  },

  // Sections 19/20 — Drug design timeline
  {
    sectionId: 19,
    overlays: [
      {
        type: 'StatTimeline',
        title: 'Drug Design: Then vs Now',
        milestones: [
          { year: 'YEAR 1', label: 'Target identification', value: '6 months', color: '#b5453a' },
          { year: 'YEAR 1–2', label: 'Lead compound', value: '18 months', color: '#b5453a' },
          { year: 'YEAR 2–3', label: 'Optimization', value: '12 months', color: '#b5453a' },
          { year: 'AI ERA', label: 'Full pipeline', value: '21 days', color: '#c8a24d', isHighlight: true },
        ],
        startFrame: 0,
        fromOffset: 20,
        duration: 240,
      }
    ]
  },
  
  // Section 22 — Western data bias
  {
    sectionId: 22,
    overlays: [
      {
        type: 'InfographicCallout',
        value: '88%',
        label: 'Western data bias',
        sublabel: 'Global genetic datasets',
        accentColor: '#b5453a',
        valueColor: '#e8c9c4',
        position: 'right',
        startFrame: 0,
        durationFrames: 130,
        fromOffset: 10,
        duration: 140,
      }
    ]
  },

  // Sections 24–27 — India Act
  {
    sectionId: 24,
    overlays: [
      {
        type: 'IndiaStateMap',
        title: 'India · AI Oncology Coverage',
        pins: [
          { x: 165, y: 285, label: 'Mumbai', sublabel: 'Tata Memorial · AI Hub', color: '#c8a24d', delay: 0 },
          { x: 210, y: 160, label: 'New Delhi', sublabel: 'AIIMS AI Diagnostics', color: '#4f948f', delay: 10 },
          { x: 280, y: 200, label: 'Uttar Pradesh', sublabel: 'Mobile van deployment', color: '#b5453a', delay: 20 },
          { x: 290, y: 240, label: 'Bihar', sublabel: 'Rural screening camps', color: '#b5453a', delay: 30 },
        ],
        startFrame: 0,
        fromOffset: 15,
        duration: 280,
      }
    ]
  },

  // Section 34 — Survival rates
  {
    sectionId: 34,
    overlays: [
      {
        type: 'ComparisonTable',
        title: 'Lung Cancer · 5-Year Survival',
        beforeLabel: 'Late Detection',
        afterLabel: 'AI Early Detection',
        rows: [
          { metric: 'Stage detected', before: 'Stage IV', after: 'Stage I' },
          { metric: 'Survival rate', before: '7%', after: '61.2%' },
          { metric: 'Treatment options', before: '1–2', after: '6–8' },
          { metric: 'Avg. survival', before: '8 months', after: '7+ years' },
        ],
        startFrame: 0,
        fromOffset: 30,
        duration: 240,
      }
    ]
  },

  // Section 37 — Nvidia biology obsession
  {
    sectionId: 37,
    overlays: [
      {
        type: 'InfographicCallout',
        value: '$39B',
        label: 'Nvidia healthcare AI revenue · 2025',
        sublabel: 'Goldman Sachs estimate',
        accentColor: '#c8a24d',
        valueColor: '#ffffff',
        position: 'right',
        startFrame: 0,
        durationFrames: 120,
        fromOffset: 20,
        duration: 130,
      }
    ]
  },

  // Section 38 — $52.4B investment timeline
  {
    sectionId: 38,
    overlays: [
      {
        type: 'StatTimeline',
        title: 'Global AI Oncology Investment',
        milestones: [
          { year: '2020', label: 'Pre-COVID baseline', value: '$4.2B', color: '#8a9ab0' },
          { year: '2021', label: 'Post-AlphaFold surge', value: '$8.1B', color: '#4f948f' },
          { year: '2022', label: 'FDA approvals spike', value: '$14.3B', color: '#4f948f' },
          { year: '2023', label: 'LLM integration', value: '$27.9B', color: '#c8a24d' },
          { year: '2024', label: 'Nobel Prize effect', value: '$52.4B', color: '#c8a24d', isHighlight: true },
        ],
        startFrame: 0,
        fromOffset: 30,
        duration: 260,
      }
    ]
  },
  
  // Section 39 - FDA Approvals
  {
    sectionId: 39,
    overlays: [
      {
        type: 'InfographicCallout',
        value: '910',
        label: 'FDA AI Approvals',
        sublabel: 'Up from 45 in 2020',
        accentColor: '#4f948f',
        valueColor: '#ffffff',
        position: 'center',
        startFrame: 0,
        durationFrames: 130,
        fromOffset: 20,
        duration: 140,
      }
    ]
  }
];
