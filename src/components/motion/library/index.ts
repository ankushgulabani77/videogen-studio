// ============================================================================
// DREAMS UNTOLD — MASTER MOTION GRAPHICS SUITE (100 PRODUCTION COMPONENTS)
// Complete master catalog & barrel exports for all 5 groups
// ============================================================================

import React from 'react';
import { MotionComponentProps } from './palette';

// Export Palette tokens
export * from './palette';

// Group 1: Financial Data & Macroeconomic Intelligence (01 - 20)
export * from './Group1_FinancialData';

// Group 2: Investigative Dossiers & Forensic Media Leaks (21 - 40)
export * from './Group2_InvestigativeDossier';

// Group 3: Geopolitics, Cartography & Global Aerospace (41 - 60)
export * from './Group3_GeopoliticsCartography';

// Group 4: High-CTR YouTube Growth & Conversion Devices (61 - 80)
export * from './Group4_YouTubeConversion';

// Group 5: Deep Tech, Physics, Silicon Architecture & Sci-Fi (81 - 100)
export * from './Group5_DeepTechPhysics';

// Re-import components to construct the master catalog array
import {
  VoxSplineAreaChart,
  LiveCandlestickOrderBook,
  CascadingSankeyCashFlow,
  BillionDollarDiscrepancyBar,
  InflationPurchasingPowerBurn,
  CircularDonutCapTable,
  BubbleValuationMatrix,
  SpeedometerValuationGauge,
  DebtClockTicker,
  GdpGrowthWaterfallChart,
  YieldCurveInversion3D,
  SubsidyTaxFlowPipes,
  SupplyDemandEquilibriumCross,
  CompoundInterestRocket,
  RealEstateMortgageSpike,
  CommodityBarrelPriceSpike,
  CurrencyDevaluationIndex,
  CorporateEarningsMissAlert,
  BailoutTreasuryTap,
  TariffBorderWallGraph,
} from './Group1_FinancialData';

import {
  ScannedDossierHighlighter,
  UnredactedRedactionReveal,
  RubberStampImpactSlam,
  DetectiveCorkboardPins,
  AudioDepositionWaveform,
  MicrofilmMagnifierLoupe,
  TornDocumentReassembly,
  EncryptedTerminalDecrypt,
  CourtroomGavelVerdict,
  NewspaperPressHeadlineSpin,
  LeakedWhatsAppChatScroll,
  EmailThreadLeakWithMetadata,
  PaperClipAttachmentStack,
  FbiEvidenceLockerTag,
  ThermalHeatmapSatellite,
  BurnerPhoneSignalTrace,
  IdentitySilhouetteRedact,
  HandwrittenDiaryMarginNote,
  ConfidentialWaxSealBreak,
  CorporateOrgChartHierarchy,
} from './Group2_InvestigativeDossier';

import {
  GreatCircleFlightPath,
  ChokepointMaritimeStrait,
  UnderseaCableFiberPulse,
  NationalBorderTerritoryShift,
  RadarSweepTargetLock,
  SatelliteOrbitalPassTrack,
  TroopMovementArrowCorridor,
  RareEarthSupplyNodes,
  AirspaceNoFlyZonePolygon,
  ContainerPortCargoStack,
  PipelineEnergyValveGrid,
  TacticalDroneReconOverlay,
  DemographicPyramidShift,
  IslandEncirclementRings,
  RailwaySilkRoadCorridor,
  CityClusterHeatmapGlow,
  GeopoliticalFactionTugOfWar,
  AirDefenseDomeShield,
  SanctionsBlacklistCountryGlow,
  GlobalTimezoneDayNightTerminator,
} from './Group3_GeopoliticsCartography';

import {
  InteractiveSubscribeBellCursor,
  LiveSubCounterOdometer,
  RetentionHookProgressBar,
  ChapterCardTitleSlam,
  NotificationBellRingerWithWave,
  LikeCounterHeartExplosion,
  CommentCalloutHighlight,
  EndScreenDualVideoFrame,
  SponsorIntegrationLowerThird,
  CommunityPollPieChart,
  PatreonMembershipTiers,
  ShortsToLongformConversionArrow,
  AudioSoundbiteWaveformPlayer,
  QuoteOfAuthorityCard,
  MythVsFactSplitScreen,
  ProsAndConsChecklist,
  AudienceRetentionDropVisualizer,
  VideoSpeedMultiplierBadge,
  SourceCitationFootnoteBadge,
  CreatorAvatarVerifiedBadge,
} from './Group4_YouTubeConversion';

import {
  SiliconDieMicroarchitecture,
  NeuralNetworkSynapseFiring,
  QuantumQubitBlochSphere,
  TransformerSelfAttentionMatrix,
  DataCenterRackCoolingFlow,
  OpticalLaserInterconnect,
  RoboticArmKinematicJoints,
  LithographyEuvLaserPulse,
  AlgorithmicTokenGeneration,
  AutonomousCarLiDARPointcloud,
  BatteryEnergyDensityCylinder,
  DnaHelixGeneticSequencer,
  SuperconductorLevitationTrack,
  SolarPanelPhotovoltaicGrid,
  FusionReactorTokamakPlasma,
  SatelliteMeshStarlinkConstellation,
  MatrixVectorMultiplicationGrid,
  CybersecurityZeroDayExploit,
  SolidStateHardDriveNanoflash,
  MasterGrandFinaleShowcase,
} from './Group5_DeepTechPhysics';

export interface MotionCatalogItem {
  id: number;
  name: string;
  group: 'Financial Data' | 'Investigative Dossiers' | 'Geopolitics & Maps' | 'YouTube Conversions' | 'Deep Tech & Physics';
  description: string;
  component: React.FC<MotionComponentProps>;
}

export const MOTION_CATALOG_100: MotionCatalogItem[] = [
  // GROUP 1: FINANCIAL DATA (1 - 20)
  { id: 1, name: 'VoxSplineAreaChart', group: 'Financial Data', description: 'Multi-line exponential spline with glowing area fill & live peak beacon', component: VoxSplineAreaChart },
  { id: 2, name: 'LiveCandlestickOrderBook', group: 'Financial Data', description: 'Financial ticker with green/red candle bars, wicks, and depth chart', component: LiveCandlestickOrderBook },
  { id: 3, name: 'CascadingSankeyCashFlow', group: 'Financial Data', description: 'Flowing ribbon Sankey diagram showing revenue -> margins -> net debt', component: CascadingSankeyCashFlow },
  { id: 4, name: 'BillionDollarDiscrepancyBar', group: 'Financial Data', description: 'Bar comparison with live counting tick odometer & gap delta bracket', component: BillionDollarDiscrepancyBar },
  { id: 5, name: 'InflationPurchasingPowerBurn', group: 'Financial Data', description: 'Shrinking dollar bill animation showing purchasing power decay over time', component: InflationPurchasingPowerBurn },
  { id: 6, name: 'CircularDonutCapTable', group: 'Financial Data', description: 'Radial doughnut breakdown with exploding slice and percentage tags', component: CircularDonutCapTable },
  { id: 7, name: 'BubbleValuationMatrix', group: 'Financial Data', description: 'Packed floating bubble physics simulation comparing corporate market caps', component: BubbleValuationMatrix },
  { id: 8, name: 'SpeedometerValuationGauge', group: 'Financial Data', description: 'Needle tachometer gauge swinging between Extreme Fear and Bubble Mania', component: SpeedometerValuationGauge },
  { id: 9, name: 'DebtClockTicker', group: 'Financial Data', description: 'Odometer digital ticker with millions/billions spinning at hyper velocity with blur', component: DebtClockTicker },
  { id: 10, name: 'GdpGrowthWaterfallChart', group: 'Financial Data', description: 'Waterfall step-chart tracking economic additions and subtractions', component: GdpGrowthWaterfallChart },
  { id: 11, name: 'YieldCurveInversion3D', group: 'Financial Data', description: '3D isometric surface plot showing 2Y/10Y Treasury yield curve flipping', component: YieldCurveInversion3D },
  { id: 12, name: 'SubsidyTaxFlowPipes', group: 'Financial Data', description: 'Procedural animated fluid pipe graphic showing taxpayer funds flowing to hyperscalers', component: SubsidyTaxFlowPipes },
  { id: 13, name: 'SupplyDemandEquilibriumCross', group: 'Financial Data', description: 'Interactive Marshallian supply/demand curve with shifting equilibrium dot', component: SupplyDemandEquilibriumCross },
  { id: 14, name: 'CompoundInterestRocket', group: 'Financial Data', description: 'Exponential trajectory comparison (Linear Savings vs Compound Interest)', component: CompoundInterestRocket },
  { id: 15, name: 'RealEstateMortgageSpike', group: 'Financial Data', description: 'House silhouette with rising interest rate percentage pillar crushing foundation', component: RealEstateMortgageSpike },
  { id: 16, name: 'CommodityBarrelPriceSpike', group: 'Financial Data', description: 'Crude oil barrel volumetric cylinder with liquid level rise', component: CommodityBarrelPriceSpike },
  { id: 17, name: 'CurrencyDevaluationIndex', group: 'Financial Data', description: 'FX currency pair graph with falling currency vector and emergency intervention stamp', component: CurrencyDevaluationIndex },
  { id: 18, name: 'CorporateEarningsMissAlert', group: 'Financial Data', description: 'Quarterly earnings card slamming with consensus vs actual and red alert glow', component: CorporateEarningsMissAlert },
  { id: 19, name: 'BailoutTreasuryTap', group: 'Financial Data', description: 'Government vault doors unlocking with digital money flood particles into banking tiers', component: BailoutTreasuryTap },
  { id: 20, name: 'TariffBorderWallGraph', group: 'Financial Data', description: 'Import duty ladder with percentage steps and cross-border trade friction arrows', component: TariffBorderWallGraph },

  // GROUP 2: INVESTIGATIVE DOSSIERS (21 - 40)
  { id: 21, name: 'ScannedDossierHighlighter', group: 'Investigative Dossiers', description: 'Manila folder opening with authentic typed report and live dual-color highlighter pen tip', component: ScannedDossierHighlighter },
  { id: 22, name: 'UnredactedRedactionReveal', group: 'Investigative Dossiers', description: 'Scanning laser beam dissolving black marker redactions to reveal shocking hidden text', component: UnredactedRedactionReveal },
  { id: 23, name: 'RubberStampImpactSlam', group: 'Investigative Dossiers', description: 'High-impact rubber ink stamp (SUBPOENAED / TOP SECRET) with ink bleed and spring bounce', component: RubberStampImpactSlam },
  { id: 24, name: 'DetectiveCorkboardPins', group: 'Investigative Dossiers', description: 'Corkboard with Polaroid photos, note cards, red pushpins, and live connecting yarn threads', component: DetectiveCorkboardPins },
  { id: 25, name: 'AudioDepositionWaveform', group: 'Investigative Dossiers', description: 'Classified cassette deck with rotating tape reels and 36-bar reactive audio equalizer', component: AudioDepositionWaveform },
  { id: 26, name: 'MicrofilmMagnifierLoupe', group: 'Investigative Dossiers', description: 'Inverted microfiche film negative backdrop with drifting brass optical loupe revealing micro text', component: MicrofilmMagnifierLoupe },
  { id: 27, name: 'TornDocumentReassembly', group: 'Investigative Dossiers', description: 'Shredded contract pieces snapping together magnetically and sealing with cellophane tape', component: TornDocumentReassembly },
  { id: 28, name: 'EncryptedTerminalDecrypt', group: 'Investigative Dossiers', description: 'Cyber forensics terminal with cascading hex byte scrambling resolving to plaintext leak', component: EncryptedTerminalDecrypt },
  { id: 29, name: 'CourtroomGavelVerdict', group: 'Investigative Dossiers', description: 'Courtroom sound block struck by gavel with shockwave ring and federal verdict badge', component: CourtroomGavelVerdict },
  { id: 30, name: 'NewspaperPressHeadlineSpin', group: 'Investigative Dossiers', description: 'Vintage broadsheet newspaper spinning rapidly from deep 3D perspective to full frame', component: NewspaperPressHeadlineSpin },
  { id: 31, name: 'LeakedWhatsAppChatScroll', group: 'Investigative Dossiers', description: 'Encrypted smartphone messaging interface with spring-loaded chat bubbles and blue checks', component: LeakedWhatsAppChatScroll },
  { id: 32, name: 'EmailThreadLeakWithMetadata', group: 'Investigative Dossiers', description: 'Corporate email leak with red urgent flag, exposed BCC field, and spreadsheet attachment', component: EmailThreadLeakWithMetadata },
  { id: 33, name: 'PaperClipAttachmentStack', group: 'Investigative Dossiers', description: 'Stack of evidentiary legal exhibits with metallic paperclip shuffling onto screen', component: PaperClipAttachmentStack },
  { id: 34, name: 'FbiEvidenceLockerTag', group: 'Investigative Dossiers', description: 'Kraft evidence bag with red tamper-evident tape and oscillating barcode tag under laser', component: FbiEvidenceLockerTag },
  { id: 35, name: 'ThermalHeatmapSatellite', group: 'Investigative Dossiers', description: 'Infrared thermal surveillance camera view with rainbow false colors and targeting reticle', component: ThermalHeatmapSatellite },
  { id: 36, name: 'BurnerPhoneSignalTrace', group: 'Investigative Dossiers', description: 'Cell tower triangulation map with RF radio wave rings locating burner phone IMEI', component: BurnerPhoneSignalTrace },
  { id: 37, name: 'IdentitySilhouetteRedact', group: 'Investigative Dossiers', description: 'Whistleblower silhouette with facial pixelation scramble grid and voice frequency bars', component: IdentitySilhouetteRedact },
  { id: 38, name: 'HandwrittenDiaryMarginNote', group: 'Investigative Dossiers', description: 'Aged journal page with cursive fountain pen writing in margin tracked by gold nib', component: HandwrittenDiaryMarginNote },
  { id: 39, name: 'ConfidentialWaxSealBreak', group: 'Investigative Dossiers', description: 'Parchment envelope with crimson wax seal cracking in two as classified memo slides out', component: ConfidentialWaxSealBreak },
  { id: 40, name: 'CorporateOrgChartHierarchy', group: 'Investigative Dossiers', description: 'Ownership graph connecting operating entities to offshore shell trusts and beneficial owner', component: CorporateOrgChartHierarchy },

  // GROUP 3: GEOPOLITICS & MAPS (41 - 60)
  { id: 41, name: 'GreatCircleFlightPath', group: 'Geopolitics & Maps', description: 'Curved geodesic flight arc traveling across globe with real-time polar telemetry', component: GreatCircleFlightPath },
  { id: 42, name: 'ChokepointMaritimeStrait', group: 'Geopolitics & Maps', description: 'Strategic naval chokepoints (Hormuz/Malacca) with tanker ship icons and constriction calipers', component: ChokepointMaritimeStrait },
  { id: 43, name: 'UnderseaCableFiberPulse', group: 'Geopolitics & Maps', description: 'Submarine fiber optic cables on ocean floor with high-speed light packet pulses', component: UnderseaCableFiberPulse },
  { id: 44, name: 'NationalBorderTerritoryShift', group: 'Geopolitics & Maps', description: 'Territorial border line drawing itself and filling province with sovereignty color', component: NationalBorderTerritoryShift },
  { id: 45, name: 'RadarSweepTargetLock', group: 'Geopolitics & Maps', description: 'Circular radar sweep line with 360-degree phosphor fade and blinking military target lock', component: RadarSweepTargetLock },
  { id: 46, name: 'SatelliteOrbitalPassTrack', group: 'Geopolitics & Maps', description: 'Reconnaissance satellite orbiting in space with ground swath footprint scanning territory', component: SatelliteOrbitalPassTrack },
  { id: 47, name: 'TroopMovementArrowCorridor', group: 'Geopolitics & Maps', description: 'Military tactical arrows advancing across topography with double pincer movement', component: TroopMovementArrowCorridor },
  { id: 48, name: 'RareEarthSupplyNodes', group: 'Geopolitics & Maps', description: 'Global critical resource extraction map with glowing mine nodes and shipping routes', component: RareEarthSupplyNodes },
  { id: 49, name: 'AirspaceNoFlyZonePolygon', group: 'Geopolitics & Maps', description: 'Pulsing red hazard polygon marking airspace closure with civilian reroutes', component: AirspaceNoFlyZonePolygon },
  { id: 50, name: 'ContainerPortCargoStack', group: 'Geopolitics & Maps', description: 'Isometric shipping container port with gantry cranes stacking TEU units', component: ContainerPortCargoStack },
  { id: 51, name: 'PipelineEnergyValveGrid', group: 'Geopolitics & Maps', description: 'Natural gas pipeline network with directional flow arrows and rotating shutoff valve', component: PipelineEnergyValveGrid },
  { id: 52, name: 'TacticalDroneReconOverlay', group: 'Geopolitics & Maps', description: 'Military UAV HUD camera crosshair with altitude, azimuth, lat/long, and laser rangefinder', component: TacticalDroneReconOverlay },
  { id: 53, name: 'DemographicPyramidShift', group: 'Geopolitics & Maps', description: 'Age-sex demographic population pyramid morphing between 1980 and 2050', component: DemographicPyramidShift },
  { id: 54, name: 'IslandEncirclementRings', group: 'Geopolitics & Maps', description: 'Concentric naval blockade rings (12 NM, 24 NM, 100 NM) surrounding strategic island', component: IslandEncirclementRings },
  { id: 55, name: 'RailwaySilkRoadCorridor', group: 'Geopolitics & Maps', description: 'Transcontinental freight rail line traversing Eurasia with train spark markers', component: RailwaySilkRoadCorridor },
  { id: 56, name: 'CityClusterHeatmapGlow', group: 'Geopolitics & Maps', description: 'Nighttime city lights luminance map showing power grid consumption density', component: CityClusterHeatmapGlow },
  { id: 57, name: 'GeopoliticalFactionTugOfWar', group: 'Geopolitics & Maps', description: 'Two-sided tug-of-war meter showing diplomatic influence balance between superpowers', component: GeopoliticalFactionTugOfWar },
  { id: 58, name: 'AirDefenseDomeShield', group: 'Geopolitics & Maps', description: 'Ballistic missile trajectory intercepted by kinetic shield dome with mid-air destruction', component: AirDefenseDomeShield },
  { id: 59, name: 'SanctionsBlacklistCountryGlow', group: 'Geopolitics & Maps', description: 'World map with targeted nation darkening under diplomatic sanction hash-shading', component: SanctionsBlacklistCountryGlow },
  { id: 60, name: 'GlobalTimezoneDayNightTerminator', group: 'Geopolitics & Maps', description: 'Solar terminator curve sweeping across continents with global market session clocks', component: GlobalTimezoneDayNightTerminator },

  // GROUP 4: YOUTUBE CONVERSIONS (61 - 80)
  { id: 61, name: 'InteractiveSubscribeBellCursor', group: 'YouTube Conversions', description: 'YouTube subscribe card with gliding vector cursor, squash click, and ringing bell', component: InteractiveSubscribeBellCursor },
  { id: 62, name: 'LiveSubCounterOdometer', group: 'YouTube Conversions', description: 'Mechanical 3D odometer flipping numbers with 1,000,000 milestone banner & confetti', component: LiveSubCounterOdometer },
  { id: 63, name: 'RetentionHookProgressBar', group: 'YouTube Conversions', description: 'Sleek progress indicator with chapter milestones and keyframe diamond ticks', component: RetentionHookProgressBar },
  { id: 64, name: 'ChapterCardTitleSlam', group: 'YouTube Conversions', description: 'Kinetic act chapter intro card with heavy grotesque typography and quick spring exit', component: ChapterCardTitleSlam },
  { id: 65, name: 'NotificationBellRingerWithWave', group: 'YouTube Conversions', description: 'Bell icon vibrating with expanding concentric golden audio waves and toggle switch', component: NotificationBellRingerWithWave },
  { id: 66, name: 'LikeCounterHeartExplosion', group: 'YouTube Conversions', description: 'Thumb up/heart icon expanding with colorful particle pop and count increment', component: LikeCounterHeartExplosion },
  { id: 67, name: 'CommentCalloutHighlight', group: 'YouTube Conversions', description: 'Pinned YouTube comment card with avatar, creator heart, animated highlight, and spotlight', component: CommentCalloutHighlight },
  { id: 68, name: 'EndScreenDualVideoFrame', group: 'YouTube Conversions', description: 'YouTube 16:9 end screen layout with video thumbnail placeholders and subscribe circle', component: EndScreenDualVideoFrame },
  { id: 69, name: 'SponsorIntegrationLowerThird', group: 'YouTube Conversions', description: 'High-end brand sponsor banner sliding in from bottom-left with logo and promo code', component: SponsorIntegrationLowerThird },
  { id: 70, name: 'CommunityPollPieChart', group: 'YouTube Conversions', description: 'Live community poll card with vote options expanding into percentage bars upon click', component: CommunityPollPieChart },
  { id: 71, name: 'PatreonMembershipTiers', group: 'YouTube Conversions', description: 'Membership badge ladder with bronze, silver, gold tier perks popping in', component: PatreonMembershipTiers },
  { id: 72, name: 'ShortsToLongformConversionArrow', group: 'YouTube Conversions', description: '9:16 mobile frame expanding outward into 16:9 cinematic widescreen documentary', component: ShortsToLongformConversionArrow },
  { id: 73, name: 'AudioSoundbiteWaveformPlayer', group: 'YouTube Conversions', description: 'Podcast style minimalist audio bar with seek head and track title', component: AudioSoundbiteWaveformPlayer },
  { id: 74, name: 'QuoteOfAuthorityCard', group: 'YouTube Conversions', description: 'Prominent testimonial quote with quotation marks scaling up and byline credential tag', component: QuoteOfAuthorityCard },
  { id: 75, name: 'MythVsFactSplitScreen', group: 'YouTube Conversions', description: 'Left-right split screen slamming MYTH in red vs FACT in emerald green', component: MythVsFactSplitScreen },
  { id: 76, name: 'ProsAndConsChecklist', group: 'YouTube Conversions', description: 'Dual-column checklist with red crosses and green ticks animating with stagger timing', component: ProsAndConsChecklist },
  { id: 77, name: 'AudienceRetentionDropVisualizer', group: 'YouTube Conversions', description: 'Line chart showing YouTube viewer retention curve with The 30-Second Cliff', component: AudienceRetentionDropVisualizer },
  { id: 78, name: 'VideoSpeedMultiplierBadge', group: 'YouTube Conversions', description: '1x -> 2x speed badge with motion blur streaks accelerating elements', component: VideoSpeedMultiplierBadge },
  { id: 79, name: 'SourceCitationFootnoteBadge', group: 'YouTube Conversions', description: 'Clean minimalist academic/editorial citation badge anchored to screen bottom', component: SourceCitationFootnoteBadge },
  { id: 80, name: 'CreatorAvatarVerifiedBadge', group: 'YouTube Conversions', description: 'Pulsing creator profile avatar with animated spinning blue checkmark ring', component: CreatorAvatarVerifiedBadge },

  // GROUP 5: DEEP TECH & ADVANCED PHYSICS (81 - 100)
  { id: 81, name: 'SiliconDieMicroarchitecture', group: 'Deep Tech & Physics', description: 'TSMC N3P silicon die floorplan with SM/Tensor Core grid and HBM3e memory stacks', component: SiliconDieMicroarchitecture },
  { id: 82, name: 'NeuralNetworkSynapseFiring', group: 'Deep Tech & Physics', description: '4-layer perceptron node graph with electrical impulse cascade and Softmax logits', component: NeuralNetworkSynapseFiring },
  { id: 83, name: 'QuantumQubitBlochSphere', group: 'Deep Tech & Physics', description: '3D Bloch sphere vector executing Hadamard & Pauli-X precessions with dephasing telemetry', component: QuantumQubitBlochSphere },
  { id: 84, name: 'TransformerSelfAttentionMatrix', group: 'Deep Tech & Physics', description: '6x6 attention heatmap matrix for prompt tokens with dependency bezier arcs', component: TransformerSelfAttentionMatrix },
  { id: 85, name: 'DataCenterRackCoolingFlow', group: 'Deep Tech & Physics', description: '42U server rack wireframe with dual closed-loop liquid coolant manifolds and particle flow', component: DataCenterRackCoolingFlow },
  { id: 86, name: 'OpticalLaserInterconnect', group: 'Deep Tech & Physics', description: 'Co-packaged optics microchips bridged by 4-channel ribbon waveguide and WDM multiplexing', component: OpticalLaserInterconnect },
  { id: 87, name: 'RoboticArmKinematicJoints', group: 'Deep Tech & Physics', description: '6-axis industrial articulated manipulator arm wireframe with joint degree-of-freedom arcs', component: RoboticArmKinematicJoints },
  { id: 88, name: 'LithographyEuvLaserPulse', group: 'Deep Tech & Physics', description: 'ASML Extreme Ultraviolet chamber with dual-pulse laser vaporizing tin droplet into plasma', component: LithographyEuvLaserPulse },
  { id: 89, name: 'AlgorithmicTokenGeneration', group: 'Deep Tech & Physics', description: 'Inference terminal UI streaming LLM tokens with speed gauge and TTFT latency metrics', component: AlgorithmicTokenGeneration },
  { id: 90, name: 'AutonomousCarLiDARPointcloud', group: 'Deep Tech & Physics', description: '360-degree LiDAR top-down scan with laser sweep beam, range rings, and 3D bounding boxes', component: AutonomousCarLiDARPointcloud },
  { id: 91, name: 'BatteryEnergyDensityCylinder', group: 'Deep Tech & Physics', description: '4680 tabless cylindrical cell cross-section showing spiral winding and Li+ ion migration', component: BatteryEnergyDensityCylinder },
  { id: 92, name: 'DnaHelixGeneticSequencer', group: 'Deep Tech & Physics', description: '3D rotating double helix DNA strand with A-T/C-G rungs and laser read-head scanner', component: DnaHelixGeneticSequencer },
  { id: 93, name: 'SuperconductorLevitationTrack', group: 'Deep Tech & Physics', description: 'YBCO superconductor demonstrating Meissner effect and flux pinning over magnetic track', component: SuperconductorLevitationTrack },
  { id: 94, name: 'SolarPanelPhotovoltaicGrid', group: 'Deep Tech & Physics', description: 'Silicon solar cell semiconductor cross-section dislodging electrons into circuit', component: SolarPanelPhotovoltaicGrid },
  { id: 95, name: 'FusionReactorTokamakPlasma', group: 'Deep Tech & Physics', description: 'Tokamak vacuum vessel cross-section with TF coils and 150M Kelvin superheated plasma ring', component: FusionReactorTokamakPlasma },
  { id: 96, name: 'SatelliteMeshStarlinkConstellation', group: 'Deep Tech & Physics', description: 'Low Earth Orbit constellation with optical laser cross-links and RF ground beams', component: SatelliteMeshStarlinkConstellation },
  { id: 97, name: 'MatrixVectorMultiplicationGrid', group: 'Deep Tech & Physics', description: '3Blue1Brown animated linear algebra transformation: Matrix A multiplying vector x', component: MatrixVectorMultiplicationGrid },
  { id: 98, name: 'CybersecurityZeroDayExploit', group: 'Deep Tech & Physics', description: 'Multi-tier network defense diagram with anomalous CVE payload and eBPF mitigation', component: CybersecurityZeroDayExploit },
  { id: 99, name: 'SolidStateHardDriveNanoflash', group: 'Deep Tech & Physics', description: '232-layer 3D NAND flash memory vertical string with Fowler-Nordheim quantum tunneling', component: SolidStateHardDriveNanoflash },
  { id: 100, name: 'MasterGrandFinaleShowcase', group: 'Deep Tech & Physics', description: 'The tour-de-force composite uniting silicon, quantum, plasma, lasers, and camera parallax', component: MasterGrandFinaleShowcase },
];
