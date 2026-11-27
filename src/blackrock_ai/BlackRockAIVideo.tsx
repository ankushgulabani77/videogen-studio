import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, Audio, staticFile, CanvasImage, interpolate } from 'remotion';
import { KineticCaption } from './components/KineticCaption';
import { LowerThird } from './components/LowerThird';
import { StatCounter } from './components/StatCounter';
import { SourceCredit } from './components/SourceCredit';
import { GAIIPPartnershipDiagram } from './components/GAIIPPartnershipDiagram';
import { HyperscalerDebtChart } from './components/HyperscalerDebtChart';
import { PanamaPortsMap } from './components/PanamaPortsMap';
import { BarclaysISharesCard } from './components/BarclaysISharesCard';
import { BlackRockEarningsCard } from './components/BlackRockEarningsCard';
import { LehmanCrisisCard } from './components/LehmanCrisisCard';
import { BlackRockLogoReveal } from './components/BlackRockLogoReveal';
import { BLKStockTickerCard } from './components/BLKStockTickerCard';
import { RapidReactionMontage } from './components/RapidReactionMontage';
import { BlackRockBrandIntro } from './components/BlackRockBrandIntro';
import { BlackRockAUMComparisonCard } from './components/BlackRockAUMComparisonCard';
import { AIInfrastructureBlueprintCard } from './components/AIInfrastructureBlueprintCard';
import { AIEnergySpikeCard } from './components/AIEnergySpikeCard';
import { BlackRockAssetRotationCard } from './components/BlackRockAssetRotationCard';
import { ISharesMobileCard } from './components/ISharesMobileCard';
import { RetirementPortfolioCard } from './components/RetirementPortfolioCard';
import { PanamaPortsGeopoliticsCard } from './components/PanamaPortsGeopoliticsCard';
import { InfrastructurePatternHUD } from './components/InfrastructurePatternHUD';
import { RapidCutMontage } from './components/RapidCutMontage';
import { DreamsUntoldCornerReminder } from './components/DreamsUntoldCornerReminder';
import { DocumentarySoundtrack } from './components/DocumentarySoundtrack';
import {
  coldOpenInvestigationItems,
  saferPlaysItems,
  retirementCapitalItems,
  hyperscalerDebtItems,
  passiveSaversItems,
  systemicRiskItems1,
  systemicRiskItems2,
  closingExposureItems,
} from './data/montageData';

export const BlackRockAIVideo: React.FC = () => {
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: '#0B0F19' }}>
      
        {/* ========================================================
            MASTER DOCUMENTARY SOUNDTRACK
            4-Movement Gemini Music Score with Ducking & 3s Crossfades
            ======================================================== */}
        <DocumentarySoundtrack />
      
        {/* ========================================================
            25-SECOND CORNER REMINDER: DREAMS UNTOLD SUBSCRIBE
            (Global Frame 750 to 930 | 25.0s to 31.0s)
            ======================================================== */}
        <Sequence from={750} durationInFrames={180}>
          <DreamsUntoldCornerReminder />
        </Sequence>
      
        {/* ========================================================
            ACT 0: COLD OPEN (0:00 - 0:58 | Frames 0 to 1747)
            ======================================================== */}
      
        {/* 0:00 - 0:10.5 (Frames 0 to 315) | NARRATOR SETUP */}
        <Sequence from={0} durationInFrames={315}>
          <Audio src={staticFile('blackrock/audio/ai_script/01a_cold_open_setup.mp3')} volume={1.0} />
          <OffthreadVideo
            src={staticFile('blackrock/footage/fink_waco_event_wide.mp4')}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Bottom letterbox backing to cleanly occlude raw archival captions */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 120,
              background: 'linear-gradient(to top, #090D16 90%, transparent 100%)',
              zIndex: 10,
            }}
          />
          {/* Clamped to 115 frames so LowerThird exits cleanly before camera cut to Gov. Abbott */}
          <Sequence from={20} durationInFrames={115}>
            <div style={{ position: 'relative', zIndex: 20 }}>
              <LowerThird
                name="Larry Fink & Gov. Greg Abbott"
                title="Texas Future Builders Initiative · Texas State Technical College"
                from={0}
              />
            </div>
          </Sequence>
          <div style={{ position: 'relative', zIndex: 20 }}>
            <SourceCredit text="BlackRock Future Builders Event, Texas — May 2026" from={25} />
          </div>
        </Sequence>
      
        {/* 0:10.5 - 0:23.3 (Frames 315 to 699) | UNMUTED REAL CLIP — FULL COMPLETE SPEECH (12.8s / 384 frames) */}
        <Sequence from={315} durationInFrames={384}>
          <OffthreadVideo
            src={staticFile('blackrock/footage/fink_waco_closeup.mp4')}
            volume={1.0} // REAL UNMUTED AUDIO OF LARRY FINK — COMPLETE UNBROKEN SENTENCE
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Unmuted Badge */}
          <div
            style={{
              position: 'absolute',
              top: 40,
              left: 50,
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              padding: '12px 28px',
              borderRadius: 999,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 22,
              letterSpacing: '0.08em',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFF' }} />
            AUTHENTIC RECORDING · UNMUTED SPEECH
          </div>
      
          <SourceCredit text="TSTC Waco Campus Fireside Chat · Primary Source" from={10} durationInFrames={370} top={40} />
      
          {/* Solid letterbox backing to fully occlude archival burnt-in captions */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 220,
              background: 'linear-gradient(to top, #090D16 90%, transparent 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              paddingBottom: 55,
              zIndex: 20,
            }}
          >
            {/* Subtitle Part 1: Frames 0 to 228 (0.0s to 7.6s) */}
            <Sequence from={0} durationInFrames={228}>
              <div
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(30px) saturate(190%)',
                  WebkitBackdropFilter: 'blur(30px) saturate(190%)',
                  border: '1.5px solid rgba(255, 255, 255, 0.55)',
                  borderBottom: '5px solid #FF6B4A',
                  borderRadius: 999,
                  padding: '16px 48px',
                  textAlign: 'center',
                  maxWidth: 1400,
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
                }}
              >
                <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 36, color: '#FFFFFF', textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)', letterSpacing: '-0.01em' }}>
                  "...it was very clear to us that we needed to think about{' '}
                  <span style={{ color: '#FF6B4A', fontWeight: 900 }}>not just investing in projects</span>..."
                </div>
              </div>
            </Sequence>
      
            {/* Subtitle Part 2: Frames 228 to 384 (7.6s to 12.8s) */}
            <Sequence from={228} durationInFrames={156}>
              <div
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(30px) saturate(190%)',
                  WebkitBackdropFilter: 'blur(30px) saturate(190%)',
                  border: '1.5px solid rgba(255, 255, 255, 0.55)',
                  borderBottom: '5px solid #FF6B4A',
                  borderRadius: 999,
                  padding: '16px 48px',
                  textAlign: 'center',
                  maxWidth: 1400,
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
                }}
              >
                <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 36, color: '#FFFFFF', textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)', letterSpacing: '-0.01em' }}>
                  "...we now needed to find ways to{' '}
                  <span style={{ color: '#FF6B4A', fontWeight: 900 }}>invest in people</span> and their own personal growth."
                </div>
              </div>
            </Sequence>
          </div>
        </Sequence>
      
        {/* 0:23.3 - 1:06.0 (Frames 699 to 1981) | NARRATOR REACTION (High Velocity 1,282 frames) */}
        <Sequence from={699} durationInFrames={1282}>
          <Audio src={staticFile('blackrock/audio/ai_script/01b_cold_open_reaction.mp3')} volume={1.0} />
      
          {/* 1. Rapid Reaction Tick-Tick-Tick Montage: 6 fast cuts (0 to 420 frames / 14s) */}
          <Sequence from={0} durationInFrames={420}>
            <RapidReactionMontage />
          </Sequence>
      
          {/* 2. Microsoft Hyperscale AI Data Center Servers (420 to 650 frames / 7.6s) */}
          <Sequence from={420} durationInFrames={230}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/msft_datacenter_servers.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <KineticCaption text="At a Scale Most People Don't Realize" style="popIn" from={15} />
            <SourceCredit text="Microsoft AI Data Center · Hyperscale Supercomputing Infrastructure" from={10} top={50} />
          </Sequence>
      
          {/* Rapid Documentary Montage: The Trillion-Dollar Buildout & Debt Alarm */}
          <Sequence from={650} durationInFrames={632}>
            <RapidCutMontage items={coldOpenInvestigationItems} durationInFrames={632} />
            <KineticCaption text="A $100 Billion Debt Problem?" style="popIn" from={25} />
          </Sequence>
        </Sequence>
      
        {/* ========================================================
            ACT 1: WHO IS BLACKROCK (Frames 1981 to 3613)
            ======================================================== */}
        <Sequence from={1981} durationInFrames={1632}>
          <Audio src={staticFile('blackrock/audio/ai_script/02_act1_who_is_blackrock.mp3')} volume={1.0} />
      
          {/* 1: 50 Hudson Yards Manhattan Global HQ Entrance & Official Brand Intro */}
          <Sequence from={0} durationInFrames={280}>
            <BlackRockBrandIntro from={10} />
            <SourceCredit text="50 Hudson Yards, Manhattan · BlackRock Global Headquarters (AP Photo)" from={10} />
          </Sequence>
      
          {/* 2: BlackRock AUM vs World Economies over NYSE exterior video */}
          <Sequence from={280} durationInFrames={280}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/nyse_exterior_wide.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <BlackRockAUMComparisonCard from={10} />
          </Sequence>
      
          {/* 3: BlackRock Trading Operations + StatCounter */}
          <Sequence from={560} durationInFrames={340}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/blackrock_trading_floor.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <StatCounter endValue={15} prefix="$" suffix=" Trillion" label="Global Wealth Under Aladdin Surveillance" from={20} />
            <SourceCredit text="BlackRock Aladdin Operations · Global Portfolio Surveillance Desks" from={10} />
          </Sequence>
      
          {/* 4: Real 2008 Lehman Archival News Video + Maiden Lane Crisis HUD */}
          <Sequence from={900} durationInFrames={360}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/lehman_2008_archival.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <LehmanCrisisCard from={10} />
            <SourceCredit text="Archival Broadcast Footage · September 15, 2008" from={10} />
          </Sequence>
      
          {/* 5: Real NYSE Market Ticker Floor + Barclays Acquisition HUD */}
          <Sequence from={1260} durationInFrames={372}>
            {/* Unmute authentic NYSE bell ringing & crowd clapping during narrator pause at 1:53 */}
            <Audio
              src={staticFile('blackrock/audio/nyse_bell_clapping.mp3')}
              volume={(f) =>
                interpolate(f, [100, 140, 330, 365], [0.05, 0.35, 0.35, 0.10], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              }
            />
            <OffthreadVideo
              src={staticFile('blackrock/footage/blackrock_nyse_bell.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <BarclaysISharesCard from={10} />
            <SourceCredit text="New York Stock Exchange · BlackRock Leadership Rings Opening Bell" from={10} />
          </Sequence>
        </Sequence>
      
        {/* ========================================================
            ACT 2: THE $100B AI PARTNERSHIP (Frames 3613 to 5479)
            ======================================================== */}
        <Sequence from={3613} durationInFrames={1866}>
          <Audio src={staticFile('blackrock/audio/ai_script/03_act2_ai_partnership.mp3')} volume={1.0} />
      
          {/* Satya Nadella */}
          <Sequence from={0} durationInFrames={340}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/nadella_msft_build.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <LowerThird name="Satya Nadella" title="Chairman & CEO, Microsoft" logo="blackrock/logos/microsoft_logo.svg" accentColor="#00A4EF" from={15} />
            <SourceCredit text="Microsoft Build Keynote — May 2026" from={20} />
          </Sequence>
      
          {/* GAIIP $100B Diagram over Real Aligned Data Center Campus Exterior */}
          <Sequence from={340} durationInFrames={400}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/aligned_datacenter_exterior.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <GAIIPPartnershipDiagram from={15} />
            <SourceCredit text="Aligned Data Centers · Hyperscale AI Infrastructure Campus" from={10} />
          </Sequence>
      
          {/* Physical Infrastructure Blueprint over Real Data Center Heavy Construction */}
          <Sequence from={740} durationInFrames={380}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/datacenter_heavy_construction.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <AIInfrastructureBlueprintCard from={10} />
            <SourceCredit text="Industrial Construction Site · Hyperscale AI Data Center Facility" from={10} />
          </Sequence>
      
          {/* AI Energy Demand Spike Card over Real High-Voltage Power Substation */}
          <Sequence from={1120} durationInFrames={360}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/power_substation_grid.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <AIEnergySpikeCard from={10} />
            <SourceCredit text="National Electrical Grid · High-Voltage Power Substation & Transmission" from={10} />
          </Sequence>
      
          {/* Rapid Documentary Montage: Retirement Capital Sunk into AI Infrastructure */}
          <Sequence from={1480} durationInFrames={386}>
            <RapidCutMontage items={retirementCapitalItems} durationInFrames={386} />
            <KineticCaption text="Your Pension. Your 401(k). Pointed at AI." style="popIn" from={20} />
          </Sequence>
        </Sequence>
      
        {/* ========================================================
            ACT 3: EARNINGS + THE WARNING (Frames 5479 to 7431)
            ======================================================== */}
        <Sequence from={5479} durationInFrames={1952}>
          <Audio src={staticFile('blackrock/audio/ai_script/04_act3_earnings_and_warning.mp3')} volume={1.0} />
      
          {/* BlackRock Record Earnings Card over Real Larry Fink CNBC Broadcast */}
          <Sequence from={0} durationInFrames={440}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/fink_cnbc_earnings_ai.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <BlackRockEarningsCard from={10} />
            <SourceCredit text="CNBC Broadcast · Larry Fink on BlackRock Earnings & AI Infrastructure" from={10} durationInFrames={420} top={50} right={60} />
          </Sequence>
      
          {/* Real BlackRock Aladdin Operations Floor + BLK Stock Performance Ticker */}
          <Sequence from={440} durationInFrames={400}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/blackrock_aladdin_operations.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <BLKStockTickerCard from={15} />
            <SourceCredit text="Bloomberg Documentary · BlackRock Aladdin Operations & Trading Floor" from={15} />
          </Sequence>
      
          {/* Rapid Documentary Montage: $100B Hyperscaler Debt & Cash Burn */}
          <Sequence from={840} durationInFrames={400}>
            <RapidCutMontage items={hyperscalerDebtItems} durationInFrames={400} />
            <KineticCaption text="A $100 Billion Debt Problem?" style="popIn" from={20} />
          </Sequence>
      
          {/* Jensen Huang + Hyperscaler Debt Chart */}
          <Sequence from={1240} durationInFrames={400}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/jensen_huang_nvidia_event.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <LowerThird name="Jensen Huang" title="Founder & CEO, NVIDIA" logo="blackrock/logos/nvidia_logo.svg" accentColor="#76B900" from={15} />
            <HyperscalerDebtChart from={20} />
          </Sequence>
      
          {/* Real Larry Fink Bloomberg TV on $100B AI Debt Spike */}
          <Sequence from={1640} durationInFrames={312}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/fink_bloomberg_ai_bubble.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <KineticCaption text="Over-Borrowing to Keep the Race Going" style="popIn" from={20} bottom={70} />
            <SourceCredit text="Bloomberg Television · Larry Fink on $100B AI Debt Surge" from={15} top={50} right={60} />
          </Sequence>
        </Sequence>
      
        {/* ========================================================
            ACT 4: WHY BOTH AT ONCE (Frames 7431 to 9042)
            ======================================================== */}
        <Sequence from={7431} durationInFrames={1611}>
          <Audio src={staticFile('blackrock/audio/ai_script/05_act4_why_both_at_once.mp3')} volume={1.0} />
      
          {/* Real BlackRock Larry Fink Live on CNBC from NYSE Floor */}
          <Sequence from={0} durationInFrames={420}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/blackrock_fink_nyse_infrastructure.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <KineticCaption text="It gets paid either way." style="popIn" from={20} bottom={70} />
            <SourceCredit text="CNBC Squawk on the Street · Larry Fink on BlackRock AI Infrastructure & Record AUM" from={15} top={50} right={60} />
          </Sequence>
      
          {/* Rapid Documentary Montage: 12 Fast-Cutting "Safer Plays" (Chips, Power, Real Estate) */}
          <Sequence from={420} durationInFrames={400}>
            <RapidCutMontage items={saferPlaysItems} durationInFrames={400} />
            <KineticCaption text="Chips. Power. Data-Center Real Estate." style="popIn" from={20} />
          </Sequence>

          {/* BlackRock Asset Rotation Card over Real Bloomberg Institutional Analysis */}
          <Sequence from={820} durationInFrames={400}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/blackrock_fink_profile_bloomberg.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <BlackRockAssetRotationCard from={10} />
            <SourceCredit text="Bloomberg Television · BlackRock Fee Engine & Institutional Scale Analysis" from={10} top={50} right={60} />
          </Sequence>
      
          {/* Rapid Documentary Montage: Savers Exposure (No Vote, Moving Through Funds) */}
          <Sequence from={1220} durationInFrames={391}>
            <RapidCutMontage items={passiveSaversItems} durationInFrames={391} />
            <KineticCaption text="Savers Who Never Got a Vote" style="popIn" from={15} />
          </Sequence>
        </Sequence>
      
        {/* ========================================================
            ACT 5: THE PATTERN - PANAMA (Frames 9042 to 10872)
            ======================================================== */}
        <Sequence from={9042} durationInFrames={1830}>
          <Audio src={staticFile('blackrock/audio/ai_script/06_act5_the_pattern_panama.mp3')} volume={1.0} />
      
          {/* Panama Canal Ships + PanamaPortsMap */}
          <Sequence from={0} durationInFrames={500}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/panama_canal_ships.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <PanamaPortsMap from={15} />
          </Sequence>
      
          {/* China Government Review: Beijing Great Hall of the People + Honor Guard */}
          <Sequence from={500} durationInFrames={480}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/china_beijing_great_hall.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <SourceCredit text="Beijing, China · Great Hall of the People / National Security Review" from={10} top={50} right={60} />
            <PanamaPortsGeopoliticsCard from={10} />
          </Sequence>

          {/* Chinese State Shipping Giant: COSCO Shipping Vessel Counter-Intervention */}
          <Sequence from={980} durationInFrames={380}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/cosco_shipping_vessel.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <SourceCredit text="China COSCO Shipping Corporation · State Maritime Fleet" from={10} />
            <InfrastructurePatternHUD from={0} />
          </Sequence>
      
          {/* Energy Grid Infrastructure Spike over Real 4K Power Grid Timelapse */}
          <Sequence from={1360} durationInFrames={470}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/city_power_grid_night.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <AIEnergySpikeCard from={10} />
            <SourceCredit text="National Energy Grid · Metropolitan Power Grid Infrastructure" from={10} />
          </Sequence>
        </Sequence>
      
        {/* ========================================================
            ACT 6: WHAT IT MEANS FOR YOU (Frames 10872 to 11741)
            ======================================================== */}
        <Sequence from={10872} durationInFrames={869}>
          <Audio src={staticFile('blackrock/audio/ai_script/07_act6_what_it_means.mp3')} volume={1.0} />
      
          {/* Rapid Documentary Montage: Asset Manager Scale & Strategic Positioning */}
          <Sequence from={0} durationInFrames={420}>
            <RapidCutMontage items={systemicRiskItems1} durationInFrames={420} />
            <KineticCaption text="Finding Where the Money Wants to Go" style="popIn" from={20} />
          </Sequence>

          {/* Rapid Documentary Montage: Systemic Risk & Savings Absorption */}
          <Sequence from={420} durationInFrames={449}>
            <RapidCutMontage items={systemicRiskItems2} durationInFrames={449} />
            <KineticCaption text="Whose Savings Quietly Absorb the Risk?" style="popIn" from={20} />
          </Sequence>
        </Sequence>
      
        {/* ========================================================
            ACT 7: CLOSING VERDICT (Frames 11741 to 13676)
            ======================================================== */}
        <Sequence from={11741} durationInFrames={1935}>
          <Audio src={staticFile('blackrock/audio/ai_script/08_act7_closing_verdict.mp3')} volume={1.0} />
      
          {/* Part A: 401(k) Retirement Portfolio Breakdown HUD (Frames 0 to 230 / 7.6s) */}
          <Sequence from={0} durationInFrames={230}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/blackrock_aladdin_operations.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <RetirementPortfolioCard from={10} />
            <SourceCredit text="Investment Company Institute (ICI Fact Book) · Default 401(k) Portfolios" from={10} />
          </Sequence>

          {/* Part B: iShares S&P 500 Mobile Card over Real Aladdin Technology Floor (Frames 230 to 460 / 7.6s) */}
          <Sequence from={230} durationInFrames={230}>
            <OffthreadVideo
              src={staticFile('blackrock/footage/aladdin_bloomberg_analysis.mp4')}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <ISharesMobileCard from={10} />
            <SourceCredit text="Bloomberg Television · BlackRock Aladdin Technology & Market Analysis" from={10} bottom={190} />
          </Sequence>
      
          {/* Rapid Documentary Montage: The Entire Chain (401k -> Index Funds -> AI Buildout) */}
          <Sequence from={460} durationInFrames={460}>
            <RapidCutMontage items={closingExposureItems} durationInFrames={460} />
            <KineticCaption text="Is Your Own Money Riding on the Answer?" style="popIn" from={20} />
          </Sequence>
      
          {/* BlackRock Minimalist Logo Reveal (Replaced blurry video) */}
          <Sequence from={920} durationInFrames={550}>
            <BlackRockLogoReveal from={10} />
          </Sequence>
      
          {/* YouTube Subscribe End Card */}
          <Sequence from={1470} durationInFrames={465}>
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
              <Img
                src={staticFile('blackrock/montage/unique/pool_nvidia_engineering.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(6px) brightness(0.45)' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
              <div
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.82)',
                  backdropFilter: 'blur(30px) saturate(190%)',
                  WebkitBackdropFilter: 'blur(30px) saturate(190%)',
                  borderRadius: 28,
                  padding: '36px 52px',
                  border: '1.5px solid rgba(255, 255, 255, 0.45)',
                  borderLeft: '6px solid #FF6B4A',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 32,
                  maxWidth: 1050,
                }}
              >
                {/* Official Dreams Untold Channel Logo */}
                <div
                  style={{
                    width: 76,
                    height: 76,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '3px solid #FF6B4A',
                    boxShadow: '0 0 20px rgba(255, 107, 74, 0.55)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#000000',
                  }}
                >
                  <Img
                    src={staticFile('blackrock/images/dreams_untold_logo.jpg')}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: 'Inter, -apple-system, sans-serif',
                      fontWeight: 900,
                      fontSize: 32,
                      color: '#FFFFFF',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    DREAMS UNTOLD
                  </div>
                  <div
                    style={{
                      fontFamily: 'Inter, -apple-system, sans-serif',
                      fontWeight: 700,
                      fontSize: 20,
                      color: '#FF8A65',
                      letterSpacing: '0.02em',
                      marginTop: 3,
                      textTransform: 'uppercase',
                      textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    Investigative Documentaries · Technology & Sovereign Finance
                  </div>
                  <div
                    style={{
                      fontFamily: 'Inter, -apple-system, sans-serif',
                      fontWeight: 600,
                      fontSize: 18,
                      color: '#CBD5E1',
                      marginTop: 4,
                      textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    Uncovering the physical, financial, and political systems that run everyday life.
                  </div>
                </div>

                {/* Professional YouTube Subscribe Button with Vector SVG Bell */}
                <div
                  style={{
                    backgroundColor: '#FF6B4A',
                    color: '#FFFFFF',
                    fontFamily: 'Inter, -apple-system, sans-serif',
                    fontWeight: 900,
                    fontSize: 20,
                    padding: '16px 36px',
                    borderRadius: 999,
                    boxShadow: '0 4px 18px rgba(255, 107, 74, 0.45)',
                    border: '1.5px solid rgba(255, 255, 255, 0.60)',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <span>SUBSCRIBE</span>
                  {/* Clean Vector SVG Bell Icon (Zero Emojis) */}
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </Sequence>
        </Sequence>
      
      </AbsoluteFill>
    </>
  );
};

