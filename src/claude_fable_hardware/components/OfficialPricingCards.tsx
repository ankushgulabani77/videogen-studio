import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Official Anthropic Pricing & 69-Cent Calculator Overlay
 * Clean, authentic UI matching Anthropic's official console styling
 */
export const OfficialAnthropicPriceCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle spring entrance
  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Progressive calculation reveal
  const calcStep = interpolate(frame, [30, 60, 90], [0, 1, 2], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 80,
        width: 640,
        backgroundColor: 'rgba(10, 15, 25, 0.94)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: 14,
        padding: '28px 32px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85)',
        fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
        color: '#F8FAFC',
        opacity,
        transform: `translateY(${interpolate(entrance, [0, 1], [30, 0])}px)`,
        zIndex: 50,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981' }} />
          <span style={{ fontSize: 13, letterSpacing: '0.12em', color: '#94A3B8', textTransform: 'uppercase', fontWeight: 600 }}>
            Official Anthropic API Pricing
          </span>
        </div>
        <span style={{ fontSize: 13, color: '#38BDF8', fontWeight: 600 }}>CLAUDE FABLE 5.2</span>
      </div>

      {/* Official Rates Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 22 }}>
        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 4 }}>Standard Input</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#F8FAFC' }}>$8.00</div>
          <div style={{ fontSize: 11, color: '#64748B' }}>per 1M tokens</div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px 14px', borderRadius: 8, border: '1px solid rgba(56,189,248,0.25)' }}>
          <div style={{ fontSize: 11, color: '#38BDF8', marginBottom: 4 }}>Cached Read (-90%)</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#38BDF8' }}>$0.80</div>
          <div style={{ fontSize: 11, color: '#64748B' }}>per 1M tokens</div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 4 }}>Standard Output</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#F8FAFC' }}>$24.00</div>
          <div style={{ fontSize: 11, color: '#64748B' }}>per 1M tokens</div>
        </div>
      </div>

      {/* Real-World 69-Cent Calculation */}
      <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.30)', borderRadius: 10, padding: '16px 20px' }}>
        <div style={{ fontSize: 12, color: '#10B981', fontWeight: 600, letterSpacing: '0.08em', marginBottom: 8, textTransform: 'uppercase' }}>
          Real Project Math: Full-Stack React App from CSV
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 14, color: '#CBD5E1' }}>
            50,000 Input ($0.40) + 12,000 Output ($0.29)
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#10B981' }}>
            $0.69 TOTAL
          </div>
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: '#94A3B8', display: 'flex', justifyContent: 'space-between' }}>
          <span>Same task on OpenAI GPT-4.5: $5.55</span>
          <span style={{ color: '#10B981', fontWeight: 700 }}>89% Price Collapse</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Higgsfield MCP Video Campaign Cost Callout
 */
export const HiggsfieldMcpCostBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 100,
        right: 80,
        backgroundColor: 'rgba(10, 15, 25, 0.92)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: 12,
        padding: '20px 26px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.80)',
        fontFamily: "'Space Grotesk', -apple-system, sans-serif",
        color: '#F8FAFC',
        opacity,
        zIndex: 50,
      }}
    >
      <div style={{ fontSize: 12, color: '#38BDF8', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 6 }}>
        HIGGSFIELD MCP · MULTI-MODEL CAMPAIGN
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <span style={{ fontSize: 32, fontWeight: 800, color: '#F8FAFC' }}>$0.28</span>
        <span style={{ fontSize: 14, color: '#94A3B8' }}>Claude Token Cost</span>
      </div>
      <div style={{ fontSize: 12, color: '#64748B', marginTop: 4 }}>
        Directing Kling 3.0 & Seedance in chat
      </div>
    </div>
  );
};

/**
 * Physical Hardware Design Cost Callout
 */
export const HardwareCostBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        right: 80,
        backgroundColor: 'rgba(10, 15, 25, 0.92)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: 12,
        padding: '20px 28px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.80)',
        fontFamily: "'Space Grotesk', -apple-system, sans-serif",
        color: '#F8FAFC',
        opacity,
        zIndex: 50,
      }}
    >
      <div style={{ fontSize: 12, color: '#10B981', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 6 }}>
        PHYSICAL HARDWARE DESIGN
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <span style={{ fontSize: 32, fontWeight: 800, color: '#10B981' }}>$2.64</span>
        <span style={{ fontSize: 14, color: '#94A3B8' }}>Total Engineering Tokens</span>
      </div>
      <div style={{ fontSize: 12, color: '#CBD5E1', marginTop: 4 }}>
        4-Layer PCB + 3D CAD Case · Revision 1 Zero Patch Wires
      </div>
    </div>
  );
};

/**
 * Claude Pro ($20/mo) vs Pay-As-You-Go API Side-by-Side Comparison
 */
export const ClaudeProVsApiCard: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 820,
        backgroundColor: 'rgba(10, 15, 25, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: 16,
        padding: '36px 44px',
        boxShadow: '0 30px 90px rgba(0, 0, 0, 0.90)',
        fontFamily: "'Space Grotesk', -apple-system, sans-serif",
        color: '#F8FAFC',
        opacity,
        zIndex: 50,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontSize: 13, color: '#38BDF8', letterSpacing: '0.12em', fontWeight: 700, textTransform: 'uppercase' }}>
          Decision Guide // How You Should Pay
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>
          Claude Pro vs Pay-As-You-Go API
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Left: Claude Pro */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '24px' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#CBD5E1' }}>Claude Pro Subscription</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#F8FAFC', margin: '8px 0' }}>$20 <span style={{ fontSize: 14, color: '#94A3B8' }}>/ month flat</span></div>
          <div style={{ fontSize: 13, color: '#94A3B8', lineHeight: '1.6' }}>
            ✓ Simple predictable billing<br />
            ✓ Great for casual chatting in browser<br />
            ⚠️ Hourly message rate limits<br />
            ❌ No Claude Code terminal access<br />
            ❌ Cannot plug into MCP developer tools
          </div>
        </div>

        {/* Right: Anthropic API */}
        <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.35)', borderRadius: 12, padding: '24px' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#10B981' }}>Pay-As-You-Go API</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#10B981', margin: '8px 0' }}>$8–$10 <span style={{ fontSize: 14, color: '#94A3B8' }}>/ typical month</span></div>
          <div style={{ fontSize: 13, color: '#CBD5E1', lineHeight: '1.6' }}>
            ✓ Build 10 complete apps for ~$7.00<br />
            ✓ Full Claude Code terminal access<br />
            ✓ Connect Higgsfield MCP & CAD tools<br />
            ✓ Zero hourly message caps<br />
            ✓ Pay strictly for what you use
          </div>
        </div>
      </div>
    </div>
  );
};
