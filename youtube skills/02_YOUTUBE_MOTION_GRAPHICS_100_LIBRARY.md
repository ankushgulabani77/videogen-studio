---
name: youtube-motion-graphics-100
description: Complete master catalog and usage instructions for the 100 production-grade YouTube motion graphics components in Remotion. Covers 5 domains (Financial Data, Investigative Dossiers, Geopolitics & Maps, YouTube Growth & Conversions, Deep Tech & Advanced Physics), Disney physics spring configurations, color palettes, and import patterns.
---

# YouTube Motion Graphics 100 — Master Production Library
*Official motion graphics reference for Dreams Untold investigative documentaries*

---

## 1. Overview & Philosophy
The 100 Motion Graphics Library (`src/components/motion/library/`) is a 100% vector SVG, Canvas, and procedural typography engine designed to eliminate the generic "AI black background / neon tech HUD" look. It emulates the visual authority of top documentary creators: **Vox, Johnny Harris, Cleo Abram, Magnates Media, ColdFusion, and 3Blue1Brown**.

### Core Tenets:
1. **Zero Stock Footage & Zero AI Portraits**: Every element is rendered programmatically in code.
2. **Tactile Editorial Palettes**: Manila archival paper (`#F5EFEB`), deep editorial navy (`#0A131F`), highlighter yellow (`#FFE600`), and stamp red (`#D32F2F`). Zero `#000000` pitch black backgrounds.
3. **Disney 12 Principles in Code**: Squash & stretch, anticipation, 1/3 choreography rule, secondary follow-through, and spring overshoot physics.
4. **YouTube Safe-Zone Compliance**: Bottom 160px kept clear of critical text/data for YouTube progress bar, controls, and closed captions (CC).

---

## 2. Directory Structure & Barrel Exports
All components are organized under `src/components/motion/library/`:
- `palette.ts`: Color tokens (`MOTION_PALETTES`), spring presets (`SPRING_PRESETS`), and `MotionComponentProps`.
- `Group1_FinancialData.tsx`: Components 001 – 020 (Financial Intelligence & Macroeconomics).
- `Group2_InvestigativeDossier.tsx`: Components 021 – 040 (Leaked Dossiers, Forensic Evidence & Media).
- `Group3_GeopoliticsCartography.tsx`: Components 041 – 060 (Global Maps, Flight Arcs & Supply Chains).
- `Group4_YouTubeConversion.tsx`: Components 061 – 080 (High-CTR Conversion Cards & Audience Devices).
- `Group5_DeepTechPhysics.tsx`: Components 081 – 100 (Silicon Architectures, Quantum, Physics & Sci-Fi).
- `index.ts`: Unified export of all 100 components + `MOTION_CATALOG_100` metadata array.

---

## 3. Standard Component Usage Pattern

Every component accepts the standardized `MotionComponentProps` interface:

```tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, Sequence } from 'remotion';
import { 
  VoxSplineAreaChart, 
  ScannedDossierHighlighter, 
  GreatCircleFlightPath,
  InteractiveSubscribeBellCursor,
  SiliconDieMicroarchitecture 
} from '../components/motion/library';

export const MyDocumentaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* 2.5s to 4.5s Motion Graphic Burst */}
      <Sequence from={0} durationInFrames={90}>
        <ScannedDossierHighlighter frame={frame} fps={fps} width={width} height={height} />
      </Sequence>
    </div>
  );
};
```

---

## 4. The 100 Components Master Index

### Group 1: Financial Data & Macroeconomics (001 – 020)
| # | Component Name | Description | Channel Style |
|---|---|---|---|
| 001 | `VoxSplineAreaChart` | Exponential spline with glowing area fill & live peak beacon | Vox / FT |
| 002 | `LiveCandlestickOrderBook` | Real-time financial ticker with green/red candles, wicks, & depth | Bloomberg / FT |
| 003 | `CascadingSankeyCashFlow` | Ribbon Sankey showing revenue $\to$ margin $\to$ debt flow | Visual Capitalist |
| 004 | `BillionDollarDiscrepancyBar` | Comparative bars with counting tick odometer & gap bracket | Vox / Polymatter |
| 005 | `InflationPurchasingPowerBurn` | Shrinking dollar bill animation showing purchasing power decay | Economics Explained |
| 006 | `CircularDonutCapTable` | Radial doughnut breakdown with exploding slice and % callouts | FT / Bloomberg |
| 007 | `BubbleValuationMatrix` | Packed floating bubble physics comparing corporate market caps | Visual Capitalist |
| 008 | `SpeedometerValuationGauge` | Needle tachometer swinging between Fear and Bubble Mania | CNN Fear & Greed |
| 009 | `DebtClockTicker` | Mechanical odometer with billions spinning at high velocity | US Debt Clock |
| 010 | `GdpGrowthWaterfallChart` | Step-chart waterfall tracking macroeconomic additions/subtractions | McKinsey / FT |
| 011 | `YieldCurveInversion3D` | 3D isometric surface plot showing 2Y/10Y yield curve flipping | Bloomberg Markets |
| 012 | `SubsidyTaxFlowPipes` | Procedural fluid pipe tracking taxpayer funds flowing to hyperscalers | Johnny Harris |
| 013 | `SupplyDemandEquilibriumCross` | Marshallian supply/demand curve with shifting equilibrium dot | Vox / Econ |
| 014 | `CompoundInterestRocket` | Trajectory comparison: Linear Savings vs Exponential Compound | Ali Abdaal / Vox |
| 015 | `RealEstateMortgageSpike` | House silhouette with rising interest pillar crushing foundation | Johnny Harris |
| 016 | `CommodityBarrelPriceSpike` | Volumetric cylinder with rising liquid level and pressure gauge | Bloomberg Energy |
| 017 | `CurrencyDevaluationIndex` | FX currency pair graph with falling vector and emergency stamp | FT Currencies |
| 018 | `CorporateEarningsMissAlert` | Quarterly earnings card slamming with consensus vs actual alert | CNBC / Bloomberg |
| 019 | `BailoutTreasuryTap` | Government vault doors unlocking with digital money flood particles | Magnates Media |
| 020 | `TariffBorderWallGraph` | Import duty ladder with percentage steps and trade friction arrows | Vox World |

### Group 2: Investigative Dossiers & Media Leaks (021 – 040)
| # | Component Name | Description | Channel Style |
|---|---|---|---|
| 021 | `ScannedDossierHighlighter` | Manila folder with typed report & dual-color highlighter tip | Johnny Harris |
| 022 | `UnredactedRedactionReveal` | Scanning laser beam dissolving black marker redactions | NYT Investigations |
| 023 | `RubberStampImpactSlam` | Red rubber ink stamp (`SUBPOENAED`) with ink bleed & vibration | Johnny Harris |
| 024 | `DetectiveCorkboardPins` | Corkboard with Polaroid photos, notes, pushpins, and red yarn | Netflix True Crime |
| 025 | `AudioDepositionWaveform` | Classified cassette deck with rotating reels and 36-bar EQ | Frontline / NPR |
| 026 | `MicrofilmMagnifierLoupe` | Inverted microfiche film with drifting optical loupe magnifier | BBC Panorama |
| 027 | `TornDocumentReassembly` | Shredded contract pieces snapping together magnetically with tape | Johnny Harris |
| 028 | `EncryptedTerminalDecrypt` | Forensics CLI terminal with cascading hex byte scrambling | Darknet Diaries |
| 029 | `CourtroomGavelVerdict` | Wooden courtroom dais struck by gavel with shockwave ring | LegalEagle |
| 030 | `NewspaperPressHeadlineSpin` | Vintage broadsheet spinning rapidly from 3D perspective to frame | Classic Cinema |
| 031 | `LeakedWhatsAppChatScroll` | Encrypted smartphone message thread with spring bubbles & checks | Vice News |
| 032 | `EmailThreadLeakWithMetadata` | Corporate email leak with red urgent flag and attachment card | Vox / NYT |
| 033 | `PaperClipAttachmentStack` | Stack of evidentiary exhibits with metallic paperclip shuffling in | Courtroom Exhibits |
| 034 | `FbiEvidenceLockerTag` | Kraft evidence bag with tamper tape and oscillating barcode tag | Crime Doc |
| 035 | `ThermalHeatmapSatellite` | Infrared thermal camera view with rainbow false colors & reticle | Military Recon |
| 036 | `BurnerPhoneSignalTrace` | Cell tower triangulation map with RF radio wave rings | Forensic Files |
| 037 | `IdentitySilhouetteRedact` | Whistleblower silhouette with facial pixelation & voice bars | 60 Minutes |
| 038 | `HandwrittenDiaryMarginNote` | Aged journal page with cursive fountain pen writing in margin | Historical Doc |
| 039 | `ConfidentialWaxSealBreak` | Parchment envelope with crimson wax seal cracking as memo slides | Secret Archives |
| 040 | `CorporateOrgChartHierarchy` | Multi-tier corporate ownership graph revealing shell trusts | ICIJ Panama Papers |

### Group 3: Geopolitics & Cartography (041 – 060)
| # | Component Name | Description | Channel Style |
|---|---|---|---|
| 041 | `GreatCircleFlightPath` | Curved geodesic flight arc traveling across globe with telemetry | Vox Borders / Wendover |
| 042 | `ChokepointMaritimeStrait` | Strategic naval chokepoints (Hormuz/Malacca) with tanker icons | CaspianReport |
| 043 | `UnderseaCableFiberPulse` | Submarine fiber optic cables on ocean floor with light pulses | RealLifeLore |
| 044 | `NationalBorderTerritoryShift` | Territorial border line drawing itself and filling province | Johnny Harris Maps |
| 045 | `RadarSweepTargetLock` | Circular radar sweep line with 360° phosphor fade & target lock | Naval Ops |
| 046 | `SatelliteOrbitalPassTrack` | Reconnaissance satellite orbiting space with ground footprint | NASA / Aerospace |
| 047 | `TroopMovementArrowCorridor` | Military tactical arrows advancing across topography (pincer) | Kings and Generals |
| 048 | `RareEarthSupplyNodes` | Critical resource extraction map with glowing mine nodes & routes | Bloomberg Green |
| 049 | `AirspaceNoFlyZonePolygon` | Pulsing red hazard polygon marking airspace closure | FlightRadar24 |
| 050 | `ContainerPortCargoStack` | Isometric container port with gantry cranes stacking TEU units | Freight Waves |
| 051 | `PipelineEnergyValveGrid` | Natural gas pipeline network with flow arrows and shutoff valve | Energy Intel |
| 052 | `TacticalDroneReconOverlay` | Military UAV HUD crosshair with altitude, azimuth, lat/long | Drone Recon |
| 053 | `DemographicPyramidShift` | Age-sex demographic pyramid morphing between 1980 and 2050 | UN Population |
| 054 | `IslandEncirclementRings` | Concentric naval blockade rings (12 NM, 24 NM, 100 NM) | Geopolitical Conflict |
| 055 | `RailwaySilkRoadCorridor` | Transcontinental freight rail line traversing Eurasia with sparks | Belt and Road |
| 056 | `CityClusterHeatmapGlow` | Nighttime city lights luminance map showing power consumption | Earth at Night |
| 057 | `GeopoliticalFactionTugOfWar` | Two-sided tug-of-war meter showing superpower diplomatic balance | Foreign Affairs |
| 058 | `AirDefenseDomeShield` | Ballistic missile trajectory intercepted by kinetic shield dome | Defense Tech |
| 059 | `SanctionsBlacklistCountryGlow`| World map with targeted nation darkening under diplomatic hash | Sanctions Tracker |
| 060 | `GlobalTimezoneDayNightTerminator` | Solar terminator curve sweeping continents with session clocks | Global Markets |

### Group 4: High-CTR YouTube Conversions (061 – 080)
| # | Component Name | Description | Channel Style |
|---|---|---|---|
| 061 | `InteractiveSubscribeBellCursor` | YouTube subscribe card with gliding vector cursor & ringing bell | Cleo Abram / Ali Abdaal |
| 062 | `LiveSubCounterOdometer` | Mechanical 3D odometer flipping numbers with 1M milestone confetti | MrBeast / SocialBlade |
| 063 | `RetentionHookProgressBar` | Sleek progress indicator with chapter milestones & diamond ticks | Vox / Netflix |
| 064 | `ChapterCardTitleSlam` | Kinetic act chapter intro card with heavy grotesque typography | Magnates Media |
| 065 | `NotificationBellRingerWithWave` | Bell icon vibrating with expanding concentric golden waves | MKBHD |
| 066 | `LikeCounterHeartExplosion` | Thumb up/heart icon expanding with colorful particle pop | YouTube Shorts |
| 067 | `CommentCalloutHighlight` | Pinned YouTube comment card with avatar, heart & spotlight | Colin and Samir |
| 068 | `EndScreenDualVideoFrame` | YouTube 16:9 end screen layout with thumbnail & subscribe circle | YouTube Native |
| 069 | `SponsorIntegrationLowerThird` | Brand sponsor banner sliding from bottom-left with promo code | Linus Tech Tips |
| 070 | `CommunityPollPieChart` | Live community poll card with vote options expanding into bars | YouTube Community |
| 071 | `PatreonMembershipTiers` | Membership badge ladder with bronze, silver, gold perks popping in | Nebula / Patreon |
| 072 | `ShortsToLongformConversionArrow`| 9:16 mobile frame expanding into 16:9 cinematic widescreen | Shorts Conversion |
| 073 | `AudioSoundbiteWaveformPlayer` | Podcast style minimalist audio bar with seek head & track title | The Daily / Huberman |
| 074 | `QuoteOfAuthorityCard` | Prominent testimonial quote with scaling quotation marks | Vox Opinions |
| 075 | `MythVsFactSplitScreen` | Left-right split screen slamming MYTH in red vs FACT in green | Veritasium |
| 076 | `ProsAndConsChecklist` | Dual-column checklist with red crosses and green ticks stagger | Tech Reviews |
| 077 | `AudienceRetentionDropVisualizer`| Line chart showing YouTube viewer retention & The 30-Sec Cliff | YouTube Analytics |
| 078 | `VideoSpeedMultiplierBadge` | 1x $\to$ 2x speed badge with motion blur streaks accelerating | Edutainment |
| 079 | `SourceCitationFootnoteBadge` | Clean minimalist academic citation badge anchored to screen bottom | Academic Journal |
| 080 | `CreatorAvatarVerifiedBadge` | Pulsing creator profile avatar with animated spinning blue check | Creator Branding |

### Group 5: Deep Tech, Silicon & Physics (081 – 100)
| # | Component Name | Description | Channel Style |
|---|---|---|---|
| 081 | `SiliconDieMicroarchitecture` | TSMC N3P silicon die floorplan with SM grid and HBM3e stacks | Apple / Nvidia Keynote |
| 082 | `NeuralNetworkSynapseFiring` | 4-layer perceptron node graph with electrical impulse cascade | 3Blue1Brown |
| 083 | `QuantumQubitBlochSphere` | 3D Bloch sphere vector executing Hadamard & Pauli-X precessions | Veritasium / IBM Q |
| 084 | `TransformerSelfAttentionMatrix` | 6x6 attention heatmap matrix with dependency bezier arcs | Andrej Karpathy |
| 085 | `DataCenterRackCoolingFlow` | 42U server rack wireframe with dual closed-loop liquid coolant | ColdFusion |
| 086 | `OpticalLaserInterconnect` | Co-packaged optics microchips with ribbon waveguide and WDM | Photonics / Intel |
| 087 | `RoboticArmKinematicJoints` | 6-axis industrial manipulator arm wireframe with DoF arcs | Boston Dynamics |
| 088 | `LithographyEuvLaserPulse` | ASML EUV chamber with laser vaporizing tin droplet into plasma | Asianometry |
| 089 | `AlgorithmicTokenGeneration` | Inference terminal UI streaming LLM tokens with speed gauge | Cursor / OpenAI |
| 090 | `AutonomousCarLiDARPointcloud` | 360° LiDAR top-down scan with laser sweep beam & bounding boxes | Waymo / Tesla AI |
| 091 | `BatteryEnergyDensityCylinder` | 4680 cylindrical cell cross-section showing Li+ ion migration | Munro Live |
| 092 | `DnaHelixGeneticSequencer` | 3D rotating double helix DNA strand with A-T/C-G laser scanner | Kurzgesagt |
| 093 | `SuperconductorLevitationTrack` | YBCO superconductor demonstrating Meissner effect & flux pinning | Action Lab |
| 094 | `SolarPanelPhotovoltaicGrid` | Silicon solar cell semiconductor cross-section dislodging electrons | Physics Girl |
| 095 | `FusionReactorTokamakPlasma` | Tokamak vacuum vessel with TF coils and 150M Kelvin plasma ring | ITER / Commonwealth |
| 096 | `SatelliteMeshStarlinkConstellation` | Low Earth Orbit constellation with optical laser cross-links | Everyday Astronaut |
| 097 | `MatrixVectorMultiplicationGrid` | 3Blue1Brown linear algebra transformation: Matrix A times vector x | 3Blue1Brown |
| 098 | `CybersecurityZeroDayExploit` | Multi-tier network defense diagram with CVE payload and eBPF | Computerphile |
| 099 | `SolidStateHardDriveNanoflash` | 232-layer 3D NAND flash memory vertical string with tunneling | Tech Insights |
| 100 | `MasterGrandFinaleShowcase` | Composite uniting silicon, quantum, plasma, lasers, & parallax | Dreams Untold Finale |

---

## 5. Live Review & Testing
Scrub all 100 components in Remotion Studio:
```powershell
npm run studio:dreams
```
Select **`MasterMotionCatalog100`** in the sidebar. All 100 components are previewable sequentially (60 frames / 2 seconds each = 6,000 frames total).
