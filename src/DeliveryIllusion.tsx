// DeliveryIllusion.tsx
// The 10-Minute Delivery Illusion - Human-First Vertical Documentary
// 1080×1920 | 30fps | 60 seconds
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Sequence,
  spring,
  staticFile,
  Audio,
} from 'remotion';
import React from 'react';
import {
  VerticalLiquidTransition,
  MobileParticleUniverse,
  VerticalKineticText,
  VerticalStatCard,
  MobileLensFlare,
  VerticalLightLeak,
  MobileText,
  IndiaMapAnimation,
  CostBreakdownChart,
  MoneyBurnAnimation,
  ComparisonSplitScreen,
  VCBattleVisualization,
  RealFootageBackground,
  SourceChip,
  LegalCard,
} from './DeliveryComponents';

// ─────────────────────────────────────────────
// SCENE 1: THE HOOK (0-5s) - REAL FOOTAGE & AUTHENTIC VOICE
// ─────────────────────────────────────────────
const Scene1Hook: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      {/* 0-2s: Real app footage */}
      <Sequence from={0} durationInFrames={fps * 2}>
        <RealFootageBackground 
          src="footage/delivery/customer_ordering.mp4" 
          startTime={0}
          endTime={2}
          overlay="dark" 
        />
        <SourceChip clipId="S1A" />
        
        {/* Loss indicator overlay - clean documentary style */}
        <div style={{
          position: 'absolute',
          top: '25%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '90%',
        }}>
          <div style={{
            background: 'rgba(0,0,0,0.92)',
            padding: '40px 45px',
            borderRadius: 24,
            border: '3px solid #E50914',
            boxShadow: '0 10px 40px rgba(0,0,0,0.9), 0 0 40px rgba(229,9,20,0.4)',
            transform: `scale(${spring({ 
              frame: frame, 
              fps, 
              config: { damping: 85, stiffness: 160 } 
            })})`,
          }}>
            <div style={{
              fontFamily: 'Impact, sans-serif',
              fontSize: 90,
              fontWeight: 900,
              color: '#E50914',
              textAlign: 'center',
              letterSpacing: 4,
              textShadow: '0 4px 15px rgba(0,0,0,0.9)',
              lineHeight: 1.1,
            }}>
              ₹47 LOSS
            </div>
            <div style={{
              fontFamily: 'Arial, sans-serif',
              fontSize: 28,
              color: '#F5F5F5',
              textAlign: 'center',
              marginTop: 12,
              fontWeight: 700,
              letterSpacing: 1,
            }}>
              PER DELIVERY
            </div>
          </div>
        </div>
      </Sequence>

      {/* Transition */}
      <Sequence from={fps * 1.8} durationInFrames={fps * 0.4}>
        <VerticalLiquidTransition 
          progress={interpolate(frame - fps * 1.8, [0, fps * 0.4], [0, 1])} 
          direction="center-out" 
        />
      </Sequence>

      {/* 2-5s: Real delivery rider footage */}
      <Sequence from={fps * 2} durationInFrames={fps * 3}>
        <RealFootageBackground 
          src="footage/delivery/rider_racing.mp4" 
          startTime={0}
          endTime={3}
          overlay="cold"
          playbackRate={1.1}
        />
        <SourceChip clipId="S1B" />

        {/* Bottom hook text */}
        <Sequence from={fps * 0.5} durationInFrames={fps * 2.5}>
          <div style={{
            position: 'absolute',
            bottom: '14%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '88%',
          }}>
            <div style={{
              background: 'rgba(10,10,10,0.92)',
              padding: '30px 35px',
              borderRadius: 20,
              border: '2px solid rgba(255,255,255,0.2)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.8)',
            }}>
              <MobileText size="medium" effect="glow" delay={0}>
                Here's the math they're hiding from you.
              </MobileText>
            </div>
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// SCENE 2: DARK STORES REVEAL (5-15s)
// ─────────────────────────────────────────────
const Scene2DarkStores: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      {/* 0-5s: Inside dark store footage */}
      <Sequence from={0} durationInFrames={fps * 5}>
        <RealFootageBackground 
          src="footage/delivery/dark_store_inside.mp4" 
          startTime={0}
          endTime={5}
          overlay="dark" 
        />
        <SourceChip clipId="S2A" />

        <div style={{
          position: 'absolute',
          top: '18%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '90%',
        }}>
          <VerticalKineticText 
            text="DARK STORES" 
            size={90} 
            color="#A855F7" 
            assembleDelay={0} 
          />
        </div>

        <Sequence from={fps * 1.5} durationInFrames={fps * 3.5}>
          <div style={{
            position: 'absolute',
            bottom: '16%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '88%',
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.90)',
              padding: '28px 35px',
              borderRadius: 20,
              border: '2px solid rgba(168,85,247,0.4)',
            }}>
              <MobileText size="large" effect="glow" delay={0}>
                500+ hidden mini-warehouses across India
              </MobileText>
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* 5-10s: India map visualization */}
      <Sequence from={fps * 5} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ background: '#090A0F' }}>
          <IndiaMapAnimation 
            cities={['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune']}
            warehouseCount={500}
          />
        </AbsoluteFill>

        <Sequence from={fps * 2} durationInFrames={fps * 3}>
          <div style={{
            position: 'absolute',
            bottom: '14%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '88%',
          }}>
            <VerticalStatCard 
              value="₹3-5L"
              label="Rent Per Month"
              sublabel="Per warehouse location"
              color="#F97316"
              icon="🏢"
              delay={0}
            />
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// SCENE 3: THE BRUTAL MATH (15-28s)
// ─────────────────────────────────────────────
const Scene3BrutalMath: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* 0-4s: Real app screen ordering */}
      <Sequence from={0} durationInFrames={fps * 4}>
        <RealFootageBackground 
          src="footage/delivery/app_shopping.mp4" 
          startTime={0}
          endTime={4}
          overlay="warm" 
        />
        <SourceChip clipId="S3A" />

        <div style={{
          position: 'absolute',
          top: '28%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
        }}>
          <div style={{
            background: 'rgba(10,30,10,0.92)',
            padding: '40px 50px',
            borderRadius: 28,
            border: '4px solid #22C55E',
            boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
          }}>
            <div style={{
              fontFamily: 'Impact, sans-serif',
              fontSize: 110,
              fontWeight: 900,
              color: '#22C55E',
              textAlign: 'center',
              letterSpacing: 4,
            }}>
              ₹525
            </div>
            <div style={{
              fontFamily: 'Arial, sans-serif',
              fontSize: 32,
              color: '#FFFFFF',
              textAlign: 'center',
              marginTop: 12,
              fontWeight: 700,
            }}>
              Average Order Value
            </div>
          </div>
        </div>
      </Sequence>

      {/* 4-13s: Cost breakdown chart */}
      <Sequence from={fps * 4} durationInFrames={fps * 9}>
        <AbsoluteFill style={{ background: '#0F0F12' }}>
          <CostBreakdownChart 
            orderValue={525}
            costs={[
              { label: 'Delivery Rider', amount: 35, color: '#EF4444' },
              { label: 'Picker', amount: 25, color: '#F87171' },
              { label: 'Packaging', amount: 15, color: '#FCA5A5' },
              { label: 'Rent per delivery', amount: 30, color: '#F59E0B' },
              { label: 'Platform cost', amount: 20, color: '#EC4899' },
              { label: 'Product Cost', amount: 447, color: '#4B5563' },
            ]}
          />
        </AbsoluteFill>

        {/* Final loss reveal */}
        <Sequence from={fps * 6} durationInFrames={fps * 3}>
          <div style={{
            position: 'absolute',
            bottom: '8%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '88%',
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.96)',
              padding: '38px 45px',
              borderRadius: 24,
              border: '4px solid #EF4444',
              boxShadow: '0 10px 40px rgba(239,68,68,0.6)',
            }}>
              <div style={{
                fontFamily: 'Impact, sans-serif',
                fontSize: 95,
                fontWeight: 900,
                color: '#EF4444',
                textAlign: 'center',
                letterSpacing: 4,
              }}>
                -₹47
              </div>
              <div style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: 30,
                color: '#FFFFFF',
                textAlign: 'center',
                marginTop: 10,
                fontWeight: 700,
                textTransform: 'uppercase',
              }}>
                Loss On Every Order
              </div>
            </div>
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// SCENE 4: THE HIDDEN TAX (28-45s)
// ─────────────────────────────────────────────
const Scene4HiddenTax: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* 0-8s: Split screen price comparison */}
      <Sequence from={0} durationInFrames={fps * 8}>
        <ComparisonSplitScreen 
          leftVideo="footage/delivery/app_shopping.mp4"
          rightVideo="footage/delivery/local_store.mp4"
          leftPrice={50}
          rightPrice={40}
          leftLabel="App Price"
          rightLabel="Kirana Store"
        />

        <Sequence
          from={fps * 2.5}
          durationInFrames={fps * 5.5}
          style={{
            translate: "115px 64.2px"
          }}>
          <div style={{
            position: 'absolute',
            top: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '86%',
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.92)',
              padding: '30px 35px',
              borderRadius: 22,
              border: '3px solid #F59E0B',
            }}>
              <MobileText size="large" effect="glow" delay={0}>
                You're paying the "Speed Tax"
              </MobileText>
            </div>
          </div>
        </Sequence>
      </Sequence>
      {/* 8-17s: Commission & brand margin reveal */}
      <Sequence from={fps * 8} durationInFrames={fps * 9}>
        <RealFootageBackground 
          src="footage/delivery/product_chips.mp4" 
          startTime={0}
          endTime={9}
          overlay="dark" 
        />
        <SourceChip clipId="S4D" />

        <div style={{
          position: 'absolute',
          top: '22%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '88%',
        }}>
          <div style={{
            background: 'rgba(20,5,5,0.94)',
            padding: '45px 50px',
            borderRadius: 28,
            border: '4px solid #F97316',
            boxShadow: '0 10px 40px rgba(0,0,0,0.9)',
          }}>
            <div style={{
              fontFamily: 'Impact, sans-serif',
              fontSize: 120,
              fontWeight: 900,
              color: '#F97316',
              textAlign: 'center',
              letterSpacing: 6,
            }}>
              20-35%
            </div>
            <div style={{
              fontFamily: 'Arial, sans-serif',
              fontSize: 32,
              color: '#FFFFFF',
              textAlign: 'center',
              marginTop: 15,
              fontWeight: 700,
            }}>
              Platform Commission
            </div>
          </div>
        </div>

        <Sequence from={fps * 4} durationInFrames={fps * 5}>
          <div style={{
            position: 'absolute',
            bottom: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '86%',
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.92)',
              padding: '30px 35px',
              borderRadius: 20,
              border: '2px solid rgba(255,255,255,0.3)',
            }}>
              <div style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: 28,
                color: '#E5E7EB',
                textAlign: 'center',
                fontWeight: 600,
              }}>
                ₹50 Chips Example:
              </div>
              <div style={{
                fontFamily: 'Impact, sans-serif',
                fontSize: 45,
                color: '#EF4444',
                textAlign: 'center',
                marginTop: 8,
              }}>
                Brand gives up ₹15 just to be listed
              </div>
            </div>
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// SCENE 5: THE ENDGAME (45-56s)
// ─────────────────────────────────────────────
const Scene5Endgame: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* 0-6s: Cash burn news visual */}
      <Sequence from={0} durationInFrames={fps * 6}>
        <RealFootageBackground 
          src="footage/delivery/money_burning_fast.mp4" 
          startTime={0}
          endTime={6}
          overlay="vibrant" 
        />
        <SourceChip clipId="S5A" />

        <div style={{
          position: 'absolute',
          top: '24%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '88%',
        }}>
          <div style={{
            background: 'rgba(10,10,10,0.94)',
            padding: '42px 50px',
            borderRadius: 28,
            border: '4px solid #EAB308',
            boxShadow: '0 10px 40px rgba(0,0,0,0.9)',
          }}>
            <div style={{
              fontFamily: 'Impact, sans-serif',
              fontSize: 95,
              fontWeight: 900,
              color: '#EAB308',
              textAlign: 'center',
              letterSpacing: 4,
            }}>
              ₹200 CRORE
            </div>
            <div style={{
              fontFamily: 'Arial, sans-serif',
              fontSize: 30,
              color: '#FFFFFF',
              textAlign: 'center',
              marginTop: 14,
              fontWeight: 700,
            }}>
              Burned Every Month
            </div>
          </div>
        </div>
      </Sequence>

      {/* 6-11s: Startup battle scene */}
      <Sequence from={fps * 6} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ background: '#090510' }}>
          <VCBattleVisualization 
            companies={['Blinkit', 'Zepto', 'Swiggy Instamart']}
          />
        </AbsoluteFill>
        <SourceChip clipId="S5B" />

        <Sequence from={fps * 1.5} durationInFrames={fps * 3.5}>
          <div style={{
            position: 'absolute',
            bottom: '14%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '86%',
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.92)',
              padding: '32px 38px',
              borderRadius: 22,
              border: '3px solid #EC4899',
            }}>
              <MobileText size="large" effect="glow" delay={0}>
                It's financial chicken.
              </MobileText>
            </div>
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// SCENE 6: THE LOOP (56-60s)
// ─────────────────────────────────────────────
const Scene6Loop: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <RealFootageBackground 
        src="footage/delivery/bubble_burst.mp4" 
        startTime={0}
        endTime={4}
        overlay="dark" 
      />

      <div style={{
        position: 'absolute',
        top: '45%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '88%',
      }}>
        <div style={{
          background: 'rgba(0,0,0,0.95)',
          padding: '45px 50px',
          borderRadius: 28,
          border: '4px solid #EF4444',
          boxShadow: '0 10px 40px rgba(0,0,0,0.9)',
        }}>
          <MobileText size="huge" effect="glow" delay={0}>
            What happens when the money runs out?
          </MobileText>
        </div>
      </div>

      {/* On-screen Legal Card Disclaimer */}
      <LegalCard />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// MAIN PRODUCTION COMPOSITION
// ─────────────────────────────────────────────
export const DeliveryIllusion: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* AUTHENTIC HUMAN VOICE NARATION */}
      <Audio src={staticFile('delivery_voiceover.mp3')} volume={1} />

      {/* Scene 1: Hook (0-5s) */}
      <Sequence from={0} durationInFrames={fps * 5}>
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: Dark Stores (5-15s) */}
      <Sequence from={fps * 5} durationInFrames={fps * 10}>
        <Scene2DarkStores />
      </Sequence>

      {/* Scene 3: Brutal Math (15-28s) */}
      <Sequence from={fps * 15} durationInFrames={fps * 13}>
        <Scene3BrutalMath />
      </Sequence>

      {/* Scene 4: Hidden Tax (28-45s) */}
      <Sequence from={fps * 28} durationInFrames={fps * 17}>
        <Scene4HiddenTax />
      </Sequence>

      {/* Scene 5: Endgame (45-56s) */}
      <Sequence from={fps * 45} durationInFrames={fps * 11}>
        <Scene5Endgame />
      </Sequence>

      {/* Scene 6: Loop (56-60s) */}
      <Sequence from={fps * 56} durationInFrames={fps * 4}>
        <Scene6Loop />
      </Sequence>
    </AbsoluteFill>
  );
};

export default DeliveryIllusion;
