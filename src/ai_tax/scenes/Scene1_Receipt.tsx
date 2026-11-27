import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  Img,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';
import { DocumentHighlighter } from '../components/DocumentHighlighter';

export const SCENE_1_DURATION = 2500;

export const Scene1_Receipt: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      <Audio src={staticFile('ai_tax/audio/vo_act1.mp3')} volume={1.0} />
      <Audio
        src={staticFile('ai_tax/audio/music_unseen_ledger.mp3')}
        volume={0.20}
      />

      {/* ─────────────────────────────────────────────────────────────
          BEAT 1: HARDWARE INFLATION TAX INTRO (0 -> 182 | 6.08s)
          VO: "Every technology company on Earth has spent the last 18 months raising prices on their flagship hardware."
          Covering 58.0 seconds total documentary time!
          Video: Reuters Mumbai Apple BKC Flagship Store Exterior Crowds
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={182}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/reuters_apple_store_exterior.mp4')}
            startFrom={0}
            endAt={182}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={25} durationInFrames={150}>
          <KineticWordPunch
            word="THE HARDWARE TAX"
            color="#FFFFFF"
            subtext="EVERY TECH COMPANY ON EARTH RAISING PRICES"
            transparentBg={true}
            fontSize={105}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          BEAT 2: IPHONE 18 PRO MAX 1TB IN INDIAN RUPEES (182 -> 403 | 7.36s)
          VO: "In India, a top spec iPhone 18 Pro Max with one terabyte of storage just crossed 1,99,000 rupees, an unprecedented 64,000 rupee jump."
          Video: Official Apple iPhone 16 Pro Titanium Hardware Reveal
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={182} durationInFrames={221}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/apple_iphone16_pro_titanium_reveal.mp4')}
            startFrom={600}
            endAt={821}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={20} durationInFrames={120}>
          <KineticWordPunch
            word="₹1,99,000"
            color="#FF6B4A"
            subtext="IPHONE 18 PRO MAX 1TB // INDIA RETAIL BENCHMARK"
            transparentBg={true}
            fontSize={110}
          />
        </Sequence>

        <Sequence from={130} durationInFrames={91}>
          <EditorialChyron
            lines={[
              'India Flagship Inflation: Top-Tier Specs Cross ₹1.99 Lakhs',
              'Source: Counterpoint Research / Apple India Retail Index 2026',
            ]}
            accentColor="#FF6B4A"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          BEAT 3: M4 MAX MACBOOK PRO (403 -> 722 | 10.64s)
          VO: "In laptops, an M4 Max MacBook Pro is $400 more expensive."
          Video: Official Apple MacBook Pro M4 Max Reveal
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={403} durationInFrames={319}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/apple_macbook_pro_m4_official.mp4')}
            startFrom={400}
            endAt={719}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={20} durationInFrames={140}>
          <KineticWordPunch
            word="+$400 SURCHARGE"
            color="#FAF7F0"
            subtext="M4 MAX MACBOOK PRO // APPLE SILICON TAX"
            transparentBg={true}
            fontSize={100}
          />
        </Sequence>

        <Sequence from={160} durationInFrames={159}>
          <EditorialChyron
            lines={[
              'M4 MAX MACBOOK PRO: +$400 SURCHARGE',
              'Source: Wall Street Journal Premium Hardware Index, 2026',
            ]}
            accentColor="#D97706"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          BEAT 4: XBOX CONSOLE SURPRISE HIKE (722 -> 945 | 7.44s)
          VO: "In gaming, even legacy consoles like the Xbox Series X-Saw Surprise Price Hikes."
          Video: Official Xbox Series X Hardware Showcase
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={722} durationInFrames={223}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/xbox_series_x_hardware.mp4')}
            startFrom={0}
            endAt={223}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={20} durationInFrames={190}>
          <KineticWordPunch
            word="+$150 HIKE"
            color="#FFFFFF"
            subtext="ON A 6-YEAR-OLD CONSOLE // XBOX SERIES X"
            transparentBg={true}
            fontSize={110}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          BEAT 5: 4TB NVMe SSDs SURGE +200% (945 -> 1387 | 14.72s)
          VO: "An enterprise-grade four terabyte SSDs, the hardware that software engineers, filmmakers, and creators depend on, surged over 200% in under 15 months."
          Video: CNBC Micron Memory Cutoff Report
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={945} durationInFrames={442}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/cnbc_micron_memory_cutoff.mp4')}
            startFrom={0}
            endAt={442}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <DocumentHighlighter
          text="ENTERPRISE 4TB NVMe FLASH: +200% IN 15 MONTHS"
          color="#FF6B4A"
          startFrame={25}
          width={880}
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          BEAT 6: RETAIL AISLES & CORPORATE SCAPEGOATS (1387 -> 1768 | 12.72s)
          VO: "Apple, Microsoft, Lenovo, and Sony all-issued Polish press releases pointing to the exact same scapegoat, rising component cost driven by artificial intelligence. But here is what none of them put on their seat."
          Video: Business Insider Datacenter Explosion
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1387} durationInFrames={381}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/bi_datacenter_explosion.mp4')}
            startFrom={0}
            endAt={381}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={25} durationInFrames={340}>
          <EditorialChyron
            lines={[
              'CONSUMER ELECTRONICS INFLATION ATTRIBUTED TO "AI COMPONENT COSTS"',
              'Apple, Microsoft, Sony, Lenovo Press Releases, 2026',
            ]}
            accentColor="#00A3E0"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          BEAT 7: $760 BILLION ANNUAL BIG TECH CAPEX (1768 -> 2035 | 8.88s)
          VO: "Big tech is currently spending money at a velocity never before witnessed in capitalism. $760 billion in annual capital expenditure that is larger than the entire GDP of Switzerland."
          Video: AI Capex Audit Trillion
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1768} durationInFrames={267}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/ai_capex_audit_trillion.mp4')}
            startFrom={900}
            endAt={1167}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Solid bottom base + gradient to completely conceal third-party burnt-in subtitle */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 160,
              backgroundColor: '#070C16',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 160,
              left: 0,
              right: 0,
              height: 120,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 1) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={20} durationInFrames={230}>
          <KineticWordPunch
            word="$760 BILLION"
            color="#991B1B"
            subtext="ANNUAL BIG TECH AI CAPITAL EXPENDITURE"
            transparentBg={true}
            fontSize={115}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          BEAT 8: THE 30-CENTIMETER SILICON WAFER (2035 -> 2500 | 15.49s)
          VO: "And every single cent of that spending depends on one fragile physical object, a 30-centimeter disc of Polish silicon."
          Video: Authentic Intel Cleanroom Technician & 300mm Silicon Lithography Wafer
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={2035} durationInFrames={465}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/real_300mm_silicon_wafer.mp4')}
            startFrom={660}
            endAt={1125}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={20} durationInFrames={140}>
          <KineticWordPunch
            word="30CM SILICON WAFER"
            color="#FFFFFF"
            subtext="THE PHYSICAL BOTTLENECK OF ARTIFICIAL INTELLIGENCE"
            transparentBg={true}
            fontSize={105}
          />
        </Sequence>
        <Sequence from={170} durationInFrames={280}>
          <EditorialChyron
            lines={[
              '300mm Monocrystalline Silicon Ingot & Lithography Wafer',
              'Intel Fab Cleanroom // Extreme Ultraviolet (EUV) Patterning Tool',
            ]}
            accentColor="#38BDF8"
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
