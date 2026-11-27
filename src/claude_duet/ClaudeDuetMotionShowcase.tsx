import React from 'react';
import { Img, Sequence, staticFile } from 'remotion';
import {
  Dave2DFloatingTelemetry,
  Dave2DTransparentSpecTable,
  EditorialCallout,
  SubscribeButton12s,
} from './components';

/**
 * ClaudeDuetMotionShowcase
 * 
 * PRO YOUTUBER EDITING STANDARD (Dave2D / Vox / Apple Keynote):
 * - 100% TRANSPARENT FLOATING TYPOGRAPHY (Zero dark cards, zero heavy drop shadows blocking the video!).
 * - Overlaid directly ON TOP OF authentic 1080p B-roll footage and high-res mobile UI captures.
 * - Under 10% screen occupancy — video is 90%+ completely unblocked and visible!
 * - Mechanical odometer rolling counters (<Roll> from Cinetic).
 * - Hairline 1px horizontal dividers, zero vertical lines.
 */
export const ClaudeDuetMotionShowcase: React.FC = () => {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#060B14',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* 1. Act 1: Floating Cloud VM Telemetry over Phone Dashboard (Frames 0 - 120) */}
      <Sequence from={0} durationInFrames={120} name="Dave2D Floating Cloud VM Telemetry">
        <div style={{ position: 'absolute', inset: 0 }}>
          <Img
            src={staticFile('claude_duet/assets/footage/still_20s.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <Dave2DFloatingTelemetry
          startFrame={10}
          durationInFrames={100}
          categoryTag="AUTONOMOUS CLOUD VM"
          metricValue={6000}
          metricSuffix="+"
          label="LIVE WORKSPACE CONNECTORS"
          subLabel="24/7 BACKGROUND POLLING · 0% PHONE BATTERY DRAIN"
          position="bottom-left"
        />
      </Sequence>

      {/* 2. Act 2: Floating Revenue & Cash Runway Telemetry (Frames 120 - 240) */}
      <Sequence from={120} durationInFrames={120} name="Dave2D Floating Executive Revenue">
        <div style={{ position: 'absolute', inset: 0 }}>
          <Img
            src={staticFile('claude_duet/assets/footage/still_30s.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <Dave2DFloatingTelemetry
          startFrame={10}
          durationInFrames={100}
          categoryTag="5:30 AM SYNTHESIS"
          metricPrefix="$"
          metricValue={159}
          metricSuffix="K"
          label="WEEKLY REVENUE RECONCILED"
          subLabel="12 MONTHS RUNWAY · 3 CRITICAL ALERTS RESOLVED OVERNIGHT"
          position="bottom-left"
        />
      </Sequence>

      {/* 3. Act 3: Editorial Document Annotation over Offer Letter (Frames 240 - 360) */}
      <Sequence from={240} durationInFrames={120} name="Editorial Document Annotation">
        <div style={{ position: 'absolute', inset: 0 }}>
          <Img
            src={staticFile('claude_duet/assets/footage/still_50s.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <EditorialCallout
          startFrame={10}
          durationInFrames={100}
          badgeText="HUMAN-IN-THE-LOOP GUARDRAIL"
          badgeType="guardrail"
          headline="MANDATORY CONFIRMATION GATE: CANNOT TRANSMIT FUNDS OR EMAILS WITHOUT ONE-TAP APPROVAL"
          position="bottom-left"
        />
      </Sequence>

      {/* 4. Act 4: Dave2D Transparent Comparison Spec Table (Frames 360 - 480) */}
      <Sequence from={360} durationInFrames={120} name="Dave2D Transparent Comparison Table">
        <div style={{ position: 'absolute', inset: 0 }}>
          <Img
            src={staticFile('claude_duet/assets/footage/still_10s.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <Dave2DTransparentSpecTable
          startFrame={10}
          durationInFrames={100}
          title="FRONTIER AGENT ARCHITECTURE"
          columnAHeader="CLAUDE DUET (OPUS 5.5)"
          columnBHeader="OPENAI OPERATOR / DOTS"
          rows={[
            {
              label: 'EXECUTION MODEL',
              duetValue: 'Headless Linux Cloud VM',
              competitorValue: 'Desktop Mouse GUI Vision',
              highlightDuet: true,
            },
            {
              label: 'DEVICE OVERHEAD',
              duetValue: '0% Local Battery / Off',
              competitorValue: 'Active Screen Locked',
              highlightDuet: true,
            },
            {
              label: 'PROACTIVITY',
              duetValue: 'Autonomous Event Triggers',
              competitorValue: 'Prompt Initiated',
              highlightDuet: true,
            },
            {
              label: 'SAFETY MODEL',
              duetValue: 'Hard Permission Gates',
              competitorValue: 'Live Human Watching',
              highlightDuet: true,
            },
          ]}
        />
      </Sequence>

      {/* 5. Act 5: Dave2D Transparent Pricing Spec Table (Frames 480 - 600) */}
      <Sequence from={480} durationInFrames={120} name="Dave2D Transparent Pricing Table">
        <div style={{ position: 'absolute', inset: 0 }}>
          <Img
            src={staticFile('claude_duet/assets/footage/still_20s.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <Dave2DTransparentSpecTable
          startFrame={10}
          durationInFrames={100}
          title="CLAUDE DUET SUBSCRIPTION TIERS"
          columnAHeader="CLAUDE PRO"
          columnBHeader="CLAUDE MAX TIER"
          rows={[
            {
              label: 'BASE MONTHLY PRICE',
              duetValue: '$20 / Month',
              competitorValue: '$100 – $200 / Month',
              highlightDuet: true,
            },
            {
              label: 'ASYNC CLOUD VM COMPUTE',
              duetValue: 'Standard Task Quota',
              competitorValue: 'Continuous 24/7 Compute',
              highlightDuet: false,
            },
            {
              label: 'OPUS 5.5 REASONING',
              duetValue: 'Included In Quota',
              competitorValue: 'High Priority Uncapped',
              highlightDuet: false,
            },
            {
              label: 'RECOMMENDED FOR',
              duetValue: 'Casual / Solo Creators',
              competitorValue: 'Agencies / Founders',
              highlightDuet: true,
            },
          ]}
        />
      </Sequence>

      {/* Subscribe Button Callout (Frames 600 - 700) */}
      <Sequence from={600} durationInFrames={105} name="Subscribe Callout">
        <SubscribeButton12s startFrame={0} durationInFrames={105} />
      </Sequence>
    </div>
  );
};
