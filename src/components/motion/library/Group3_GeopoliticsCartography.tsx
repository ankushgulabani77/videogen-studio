import React from 'react';
import { spring, interpolate, Easing } from 'remotion';
import { MOTION_PALETTES, SPRING_PRESETS, MotionComponentProps } from './palette';

// ============================================================================
// DREAMS UNTOLD — GROUP 3: GEOPOLITICS & CARTOGRAPHY (COMPONENTS 41 TO 60)
// High-Impact Geopolitical, Cartographic, Military, and Strategic Motion Graphics
// 100% Vector SVG, Mathematical Projections, Kinetic Telemetry & HUD Typography
// ============================================================================

// --- SHARED CARTOGRAPHIC HELPERS & STYLES ---

const GLASS_CARD_STYLE: React.CSSProperties = {
  backgroundColor: 'rgba(13, 21, 34, 0.85)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(255, 255, 255, 0.15)',
  borderLeft: `4px solid ${MOTION_PALETTES.hazardOrange}`,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)',
  borderRadius: 8,
  padding: '16px 20px',
  color: MOTION_PALETTES.pureWhite,
  fontFamily: '"Space Mono", "IBM Plex Mono", monospace',
};

const HUD_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 10px',
  borderRadius: 4,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '1.5px',
  textTransform: 'uppercase',
  fontFamily: '"Space Mono", monospace',
};

// Simplified low-poly world continent outlines for vector cartography
const WORLD_CONTINENTS_SVG = (
  <g opacity={0.35} fill={MOTION_PALETTES.techSlate} stroke="rgba(255,255,255,0.2)" strokeWidth={1}>
    {/* North America */}
    <path d="M 280,240 Q 320,180 440,210 T 560,260 L 520,380 L 460,420 L 410,410 L 390,460 L 340,440 L 290,360 Z" />
    {/* South America */}
    <path d="M 460,480 Q 520,520 540,620 T 480,780 L 440,790 L 420,680 L 430,560 Z" />
    {/* Europe */}
    <path d="M 840,220 Q 940,210 980,260 T 960,340 L 900,380 L 860,360 L 830,280 Z" />
    {/* Africa */}
    <path d="M 860,380 Q 960,390 980,480 T 940,680 L 880,720 L 840,620 L 820,480 Z" />
    {/* Eurasia / Asia */}
    <path d="M 980,220 Q 1180,190 1420,240 T 1520,400 L 1420,500 L 1320,520 L 1240,460 L 1120,440 L 1040,360 Z" />
    {/* Australia */}
    <path d="M 1440,640 Q 1520,620 1580,680 T 1520,780 L 1440,760 L 1420,690 Z" />
  </g>
);

// Graticule grid lines (Meridians & Parallels)
const GraticuleGrid: React.FC<{ width: number; height: number; opacity?: number }> = ({
  width,
  height,
  opacity = 0.15,
}) => (
  <g opacity={opacity} stroke="rgba(0, 240, 255, 0.4)" strokeWidth={0.75} strokeDasharray="3 4">
    {/* Latitude parallels */}
    {[0.2, 0.35, 0.5, 0.65, 0.8].map((lat, i) => (
      <line key={`lat-${i}`} x1={60} y1={height * lat} x2={width - 60} y2={height * lat} />
    ))}
    {/* Longitude meridians */}
    {[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((lon, i) => (
      <line key={`lon-${i}`} x1={width * lon} y1={60} x2={width * lon} y2={height - 60} />
    ))}
  </g>
);

// ============================================================================
// 41. GreatCircleFlightPath
// Curved geodesic flight arc traveling across globe with airplane & telemetry
// ============================================================================
export const GreatCircleFlightPath: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const enterSpring = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const flightProgress = interpolate(frame, [15, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });

  // Coordinates: Frankfurt / London (x1, y1) -> Tokyo / Taipei (x2, y2)
  const x1 = 860;
  const y1 = 340;
  const x2 = 1480;
  const y2 = 420;
  // Polar arc apex pulls north towards the Arctic
  const cpx = 1140;
  const cpy = 140;

  // Quadratic Bezier interpolation for current airplane coordinates
  const t = flightProgress;
  const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cpx + t * t * x2;
  const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cpy + t * t * y2;

  // Tangent angle calculation
  const dx = 2 * (1 - t) * (cpx - x1) + 2 * t * (x2 - cpx);
  const dy = 2 * (1 - t) * (cpy - y1) + 2 * t * (y2 - cpy);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  const currentDist = Math.round(interpolate(flightProgress, [0, 1], [0, 9420]));
  const currentAlt = Math.round(interpolate(flightProgress, [0, 0.15, 0.85, 1], [0, 39000, 39000, 12000]));
  const pathD = `M ${x1},${y1} Q ${cpx},${cpy} ${x2},${y2}`;

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: MOTION_PALETTES.deepSpace, overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="flightTrailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={MOTION_PALETTES.cyanNeon} stopOpacity={0.1} />
            <stop offset="80%" stopColor={MOTION_PALETTES.cyanNeon} stopOpacity={0.9} />
            <stop offset="100%" stopColor={MOTION_PALETTES.hazardOrange} stopOpacity={1} />
          </linearGradient>
          <filter id="glowArc">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <GraticuleGrid width={width} height={height} />
        {WORLD_CONTINENTS_SVG}

        {/* Departure & Arrival Rings */}
        <g opacity={enterSpring}>
          <circle cx={x1} cy={y1} r={8} fill={MOTION_PALETTES.cyanNeon} />
          <circle cx={x1} cy={y1} r={16 + (frame % 30) * 0.8} fill="none" stroke={MOTION_PALETTES.cyanNeon} opacity={1 - (frame % 30) / 30} strokeWidth={1.5} />
          <text x={x1 - 14} y={y1 + 24} fill={MOTION_PALETTES.pureWhite} fontSize={13} fontFamily="Space Mono" fontWeight="bold">FRA [ORIGIN]</text>

          <circle cx={x2} cy={y2} r={8} fill={MOTION_PALETTES.hazardOrange} />
          <circle cx={x2} cy={y2} r={16 + ((frame + 15) % 30) * 0.8} fill="none" stroke={MOTION_PALETTES.hazardOrange} opacity={1 - ((frame + 15) % 30) / 30} strokeWidth={1.5} />
          <text x={x2 - 14} y={y2 + 24} fill={MOTION_PALETTES.pureWhite} fontSize={13} fontFamily="Space Mono" fontWeight="bold">TPE [DEST]</text>
        </g>

        {/* Planned Arc Guide */}
        <path d={pathD} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} strokeDasharray="5 6" />

        {/* Dynamic Flight Trail */}
        <path
          d={pathD}
          fill="none"
          stroke="url(#flightTrailGrad)"
          strokeWidth={3.5}
          filter="url(#glowArc)"
          strokeDasharray="1200"
          strokeDashoffset={1200 * (1 - flightProgress)}
        />

        {/* Airplane Icon */}
        {flightProgress > 0.01 && (
          <g transform={`translate(${px}, ${py}) rotate(${angleDeg})`}>
            {/* Jet Exhaust Pulse */}
            <line x1={-18} y1={0} x2={-32} y2={0} stroke={MOTION_PALETTES.hazardOrange} strokeWidth={3} opacity={0.8} />
            <polygon points="16,0 -10,-12 -4,0 -10,12" fill={MOTION_PALETTES.pureWhite} stroke={MOTION_PALETTES.cyanNeon} strokeWidth={1.5} />
          </g>
        )}
      </svg>

      {/* Flight Telemetry HUD Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, right: 80, width: 380, opacity: enterSpring }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.tapeCyan, color: '#fff' }}>
            POLAR AIRWAY // PACIFIC-04
          </span>
          <span style={{ fontSize: 12, color: MOTION_PALETTES.cyanNeon }}>ACTV TRACK</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '1px', marginBottom: 8 }}>
          GREAT CIRCLE TRAJECTORY
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 10 }}>
          <div>DISTANCE: <span style={{ color: MOTION_PALETTES.cyanNeon, fontWeight: 700 }}>{currentDist} KM</span></div>
          <div>ALTITUDE: <span style={{ color: MOTION_PALETTES.hazardOrange, fontWeight: 700 }}>{currentAlt} FT</span></div>
          <div>BEARING: <span style={{ color: MOTION_PALETTES.pureWhite }}>054° POLAR</span></div>
          <div>SPEED: <span style={{ color: MOTION_PALETTES.pureWhite }}>528 KTS</span></div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 42. ChokepointMaritimeStrait
// Highlighting strategic naval chokepoints (Hormuz/Malacca) with tanker icons
// ============================================================================
export const ChokepointMaritimeStrait: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const enterSpring = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const pulse = Math.sin((frame / 15) * Math.PI) * 0.5 + 0.5;

  // Ships transit positions
  const tanker1X = interpolate(frame, [0, 150], [300, 1500]);
  const tanker2X = interpolate(frame, [0, 150], [1600, 400]);

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: MOTION_PALETTES.techSlate, overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="waterStripe" width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="20" x2="20" y2="0" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Water Channel Background */}
        <rect width={width} height={height} fill="url(#waterStripe)" />

        {/* Northern Landmass (Coastline) */}
        <path
          d="M 0,0 L 1920,0 L 1920,380 Q 1400,420 1150,490 T 720,440 Q 400,360 0,420 Z"
          fill="#060A11"
          stroke={MOTION_PALETTES.hazardOrange}
          strokeWidth={2}
        />
        {/* Southern Landmass (Coastline) */}
        <path
          d="M 0,1080 L 1920,1080 L 1920,700 Q 1500,680 1150,600 T 700,640 Q 350,720 0,660 Z"
          fill="#060A11"
          stroke={MOTION_PALETTES.hazardOrange}
          strokeWidth={2}
        />

        {/* Traffic Separation Scheme (TSS) Channel Centerline */}
        <line x1={150} y1={545} x2={1770} y2={545} stroke="rgba(255,255,255,0.3)" strokeWidth={2} strokeDasharray="12 12" />

        {/* Chokepoint Calipers / Width Measurement */}
        <g opacity={enterSpring}>
          <line x1={1150} y1={490} x2={1150} y2={600} stroke={MOTION_PALETTES.hazardOrange} strokeWidth={2.5} strokeDasharray="4 4" />
          <circle cx={1150} cy={490} r={4} fill={MOTION_PALETTES.hazardOrange} />
          <circle cx={1150} cy={600} r={4} fill={MOTION_PALETTES.hazardOrange} />
          {/* Caliper label */}
          <rect x={1170} y={530} width={190} height={32} rx={4} fill="rgba(0,0,0,0.85)" stroke={MOTION_PALETTES.hazardOrange} strokeWidth={1} />
          <text x={1182} y={552} fill={MOTION_PALETTES.hazardOrange} fontSize={13} fontFamily="Space Mono" fontWeight="bold">
            WIDTH: 21 NM [CHOKE]
          </text>
        </g>

        {/* Inbound Tanker (West -> East) */}
        <g transform={`translate(${tanker1X}, 515)`}>
          {/* Ship Wake */}
          <line x1={-35} y1={0} x2={-80} y2={-10} stroke="rgba(0, 240, 255, 0.4)" strokeWidth={1.5} />
          <line x1={-35} y1={0} x2={-80} y2={10} stroke="rgba(0, 240, 255, 0.4)" strokeWidth={1.5} />
          {/* Vessel Polygon */}
          <polygon points="30,0 15,-10 -30,-10 -35,0 -30,10 15,10" fill={MOTION_PALETTES.cyanNeon} stroke="#fff" strokeWidth={1} />
          <text x={-25} y={-18} fill={MOTION_PALETTES.cyanNeon} fontSize={11} fontFamily="Space Mono" fontWeight="bold">
            VLCC PACIFIC TITAN (310K DWT)
          </text>
        </g>

        {/* Outbound Tanker (East -> West) */}
        <g transform={`translate(${tanker2X}, 580)`}>
          {/* Ship Wake */}
          <line x1={35} y1={0} x2={80} y2={-10} stroke="rgba(255, 102, 0, 0.4)" strokeWidth={1.5} />
          <line x1={35} y1={0} x2={80} y2={10} stroke="rgba(255, 102, 0, 0.4)" strokeWidth={1.5} />
          {/* Vessel Polygon */}
          <polygon points="-30,0 -15,-10 30,-10 35,0 30,10 -15,10" fill={MOTION_PALETTES.hazardOrange} stroke="#fff" strokeWidth={1} />
          <text x={-25} y={26} fill={MOTION_PALETTES.hazardOrange} fontSize={11} fontFamily="Space Mono" fontWeight="bold">
            LNG AL-ZOUR (174K m³)
          </text>
        </g>
      </svg>

      {/* Maritime Chokepoint Dossier Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 65, left: 80, width: 440, opacity: enterSpring }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.stampRed, color: '#fff' }}>
            CRITICAL MARITIME CHOKEPOINT
          </span>
          <span style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 12, fontWeight: 700 }}>
            DEFCON LEVEL: {pulse > 0.5 ? 'ELEVATED' : 'WARNING'}
          </span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '1px', marginBottom: 6 }}>
          STRAIT OF HORMUZ / MALACCA
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Daily oil transit: <strong style={{ color: '#fff' }}>20.5M Barrels/Day</strong> (21% Global Petroleum Flow).
          Vulnerability window: Single-point mine blockage or coastal missile battery exposure.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 43. UnderseaCableFiberPulse
// Submarine fiber optic cables on ocean floor with high-speed light packet pulses
// ============================================================================
export const UnderseaCableFiberPulse: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const pulseLoop = (frame * 6) % 1000;

  // Cable coordinates: Trans-Atlantic & Trans-Pacific submarine routes
  const cables = [
    { id: 'c1', d: 'M 320,380 C 620,440 850,560 1200,420 S 1600,390 1780,480', color: MOTION_PALETTES.cyanNeon, name: 'APOLLO-NORTH // 240 Tbps' },
    { id: 'c2', d: 'M 280,520 C 580,680 920,720 1340,640 S 1580,590 1760,620', color: MOTION_PALETTES.emeraldGlow, name: 'SOUTHERN-CROSS // 180 Tbps' },
    { id: 'c3', d: 'M 440,320 C 720,290 1100,310 1480,360', color: MOTION_PALETTES.violetPulse, name: 'ARCTIC-PASSAGE // 120 Tbps' },
  ];

  const landingStations = [
    { x: 320, y: 380, label: 'HALIFAX (CA)' },
    { x: 1200, y: 420, label: 'BUDE (UK)' },
    { x: 1780, y: 480, label: 'MARSEILLE (FR)' },
    { x: 280, y: 520, label: 'MIAMI (US)' },
    { x: 1760, y: 620, label: 'FORTALEZA (BR)' },
  ];

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#030811', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Ocean Bathymetry Topographic Rings */}
        <g stroke="rgba(0, 240, 255, 0.08)" fill="none" strokeWidth={1}>
          <ellipse cx={800} cy={500} rx={600} ry={350} />
          <ellipse cx={820} cy={510} rx={480} ry={260} />
          <ellipse cx={840} cy={520} rx={360} ry={180} />
          <ellipse cx={850} cy={530} rx={220} ry={100} />
        </g>

        {WORLD_CONTINENTS_SVG}

        {/* Cable Lines */}
        {cables.map((cable) => (
          <g key={cable.id}>
            {/* Base seabed trench */}
            <path d={cable.d} fill="none" stroke="#0F243A" strokeWidth={6} strokeLinecap="round" />
            <path d={cable.d} fill="none" stroke={cable.color} strokeWidth={2} opacity={0.6} />
            {/* Pulsing Light Data Burst Packet */}
            <path
              d={cable.d}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={4}
              strokeDasharray="40 960"
              strokeDashoffset={-pulseLoop}
              filter="drop-shadow(0 0 8px #00F0FF)"
            />
          </g>
        ))}

        {/* Landing Station Terminals */}
        {landingStations.map((station, i) => (
          <g key={i} transform={`translate(${station.x}, ${station.y})`}>
            <circle cx={0} cy={0} r={5} fill={MOTION_PALETTES.pureWhite} />
            <circle cx={0} cy={0} r={12 + (frame % 20) * 0.6} fill="none" stroke={MOTION_PALETTES.cyanNeon} opacity={1 - (frame % 20) / 20} strokeWidth={1.5} />
            <text x={12} y={4} fill={MOTION_PALETTES.pureWhite} fontSize={11} fontFamily="Space Mono" fontWeight="bold">
              {station.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Submarine Cable Infrastructure Telemetry Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, left: 80, width: 420 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.tapeCyan, color: '#fff' }}>
            SUBSEA FIBER TRUNK NETWORK
          </span>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 11 }}>99.2% GLOBAL DATA</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.5px', marginBottom: 10 }}>
          OPTICAL PACKET LATENCY: 48.2ms
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          16-Pair DWDM Subsea Conduit. Chokepoint depth: 4,200m abyss. Physical anchoring vulnerability against acoustic sonar dredging.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 44. NationalBorderTerritoryShift
// Territorial border line drawing itself and filling province with sovereignty color
// ============================================================================
export const NationalBorderTerritoryShift: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const lineProgress = interpolate(frame, [10, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const fillOpacity = interpolate(frame, [70, 120], [0, 0.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Province Polygon coordinates
  const provincePath = 'M 720,380 L 1180,360 L 1260,540 L 1140,740 L 820,760 L 680,560 Z';

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: MOTION_PALETTES.techSlate, overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <GraticuleGrid width={width} height={height} />

        {/* Base Territory Contours */}
        <path d="M 400,200 L 1520,200 L 1520,880 L 400,880 Z" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />

        {/* Sovereign Territory Fill Shift */}
        <path d={provincePath} fill={MOTION_PALETTES.hazardOrange} opacity={fillOpacity} />

        {/* Animated Border Treat Line (Ceasefire / Demarcation) */}
        <path
          d={provincePath}
          fill="none"
          stroke={MOTION_PALETTES.hazardOrange}
          strokeWidth={4}
          strokeDasharray="2400"
          strokeDashoffset={2400 * (1 - lineProgress)}
        />

        {/* Frontier Pillar Markers */}
        {[
          { x: 720, y: 380, id: 'POST-01' },
          { x: 1180, y: 360, id: 'POST-02' },
          { x: 1260, y: 540, id: 'POST-03' },
          { x: 1140, y: 740, id: 'POST-04' },
          { x: 820, y: 760, id: 'POST-05' },
          { x: 680, y: 560, id: 'POST-06' },
        ].map((pt, idx) => (
          <g key={idx} opacity={lineProgress > (idx + 1) / 7 ? 1 : 0} transform={`translate(${pt.x}, ${pt.y})`}>
            <circle cx={0} cy={0} r={6} fill={MOTION_PALETTES.pureWhite} stroke={MOTION_PALETTES.hazardOrange} strokeWidth={2} />
            <text x={10} y={4} fill={MOTION_PALETTES.pureWhite} fontSize={11} fontFamily="Space Mono" fontWeight="bold">
              {pt.id}
            </text>
          </g>
        ))}
      </svg>

      {/* Annexation / Demarcation Shift Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, right: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.hazardOrange, color: '#fff' }}>
            BORDER REALIGNMENT // DE FACTO
          </span>
          <span style={{ color: MOTION_PALETTES.pureWhite, fontSize: 11 }}>UN REGISTRY: DISPUTED</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '1px', marginBottom: 6 }}>
          TERRITORIAL CONTROL SHIFT
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Demarcated corridor: <strong>43,620 km²</strong>. Treaty line established under unilateral military occupation.
          Buffer zone depth: 35 KM along the southern river axis.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 45. RadarSweepTargetLock
// Circular radar sweep line with 360-degree phosphor fade and blinking targets
// ============================================================================
export const RadarSweepTargetLock: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const sweepAngle = (frame * 4) % 360;
  const cx = width / 2;
  const cy = height / 2;
  const radarRadius = 360;

  // Target coordinates relative to center
  const targetX = cx + 180;
  const targetY = cy - 140;

  const isTargetLocked = frame > 45;

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#02070D', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="radarSweepGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 240, 255, 0.25)" />
            <stop offset="100%" stopColor="rgba(0, 240, 255, 0)" />
          </radialGradient>
        </defs>

        {/* Concentric Range Rings */}
        {[90, 180, 270, 360].map((r, i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(0, 240, 255, 0.2)" strokeWidth={1.5} />
            <text x={cx + 6} y={cy - r + 16} fill="rgba(0, 240, 255, 0.6)" fontSize={11} fontFamily="Space Mono">
              {(i + 1) * 25} NM
            </text>
          </g>
        ))}

        {/* Crosshair Cardinal Axes */}
        <line x1={cx - radarRadius} y1={cy} x2={cx + radarRadius} y2={cy} stroke="rgba(0, 240, 255, 0.25)" strokeWidth={1} />
        <line x1={cx} y1={cy - radarRadius} x2={cx} y2={cy + radarRadius} stroke="rgba(0, 240, 255, 0.25)" strokeWidth={1} />

        {/* Azimuth Angle Degree Ticks */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const tx = cx + Math.cos(rad) * (radarRadius + 16);
          const ty = cy + Math.sin(rad) * (radarRadius + 16);
          return (
            <text key={deg} x={tx} y={ty} fill="rgba(0, 240, 255, 0.5)" fontSize={10} fontFamily="Space Mono" textAnchor="middle">
              {deg}°
            </text>
          );
        })}

        {/* Rotating Radar Sweep Line */}
        <g transform={`rotate(${sweepAngle}, ${cx}, ${cy})`}>
          <line x1={cx} y1={cy} x2={cx + radarRadius} y2={cy} stroke={MOTION_PALETTES.cyanNeon} strokeWidth={2.5} />
          {/* Phosphor Sector Trail */}
          <path
            d={`M ${cx},${cy} L ${cx + radarRadius},${cy} A ${radarRadius} ${radarRadius} 0 0 0 ${cx + Math.cos((-45 * Math.PI) / 180) * radarRadius} ${cy + Math.sin((-45 * Math.PI) / 180) * radarRadius} Z`}
            fill="url(#radarSweepGradient)"
          />
        </g>

        {/* Hostile Target Blip */}
        <circle cx={targetX} cy={targetY} r={5} fill={MOTION_PALETTES.hazardOrange} />
        <circle cx={targetX} cy={targetY} r={12} fill="none" stroke={MOTION_PALETTES.hazardOrange} strokeWidth={1} opacity={0.6} />

        {/* Target Lock Reticle HUD */}
        {isTargetLocked && (
          <g transform={`translate(${targetX}, ${targetY})`}>
            <rect x={-20} y={-20} width={40} height={40} fill="none" stroke={MOTION_PALETTES.stampRed} strokeWidth={2} strokeDasharray="6 4" />
            <line x1={-26} y1={0} x2={26} y2={0} stroke={MOTION_PALETTES.stampRed} strokeWidth={1} />
            <line x1={0} y1={-26} x2={0} y2={26} stroke={MOTION_PALETTES.stampRed} strokeWidth={1} />
            <text x={26} y={-10} fill={MOTION_PALETTES.stampRed} fontSize={12} fontFamily="Space Mono" fontWeight="bold">
              TARGET LOCK // BOGEY-01
            </text>
            <text x={26} y={8} fill={MOTION_PALETTES.pureWhite} fontSize={10} fontFamily="Space Mono">
              MACH 2.4 | FL380 | FOE
            </text>
          </g>
        )}
      </svg>

      {/* Radar Operations Control HUD */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, left: 80, width: 380 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.ftCrimson, color: '#fff' }}>
            AESA RADAR TWS TRACK
          </span>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 11 }}>BAND: S/X</span>
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
          AIR SURVEILLANCE SECTOR
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText }}>
          Target Bearing: 042° TRUE | Range: 64.8 NM | Intercept vector calculated in real time.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 46. SatelliteOrbitalPassTrack
// Satellite orbiting in space with ground swath footprint scanning territory
// ============================================================================
export const SatelliteOrbitalPassTrack: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const enterSpring = spring({ frame, fps, config: SPRING_PRESETS.smooth });

  // Satellite orbit movement along diagonal track
  const satProgress = interpolate(frame, [0, 120], [0, 1]);
  const sx = interpolate(satProgress, [0, 1], [300, 1600]);
  const sy = interpolate(satProgress, [0, 1], [220, 680]);

  // Ground scan swath footprint (cone)
  const footprintW = 180;
  const footprintH = 260;

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#030710', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="swathBeam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 240, 255, 0.6)" />
            <stop offset="100%" stopColor="rgba(0, 240, 255, 0.05)" />
          </linearGradient>
        </defs>

        <GraticuleGrid width={width} height={height} opacity={0.2} />
        {WORLD_CONTINENTS_SVG}

        {/* Orbit Trajectory Line */}
        <line x1={200} y1={180} x2={1750} y2={740} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} strokeDasharray="8 8" />

        {/* Scanning Swath Ground Footprint */}
        <polygon
          points={`${sx},${sy} ${sx - footprintW},${sy + footprintH} ${sx + footprintW},${sy + footprintH}`}
          fill="url(#swathBeam)"
        />
        {/* Ground Swath Raster Lines */}
        <ellipse cx={sx} cy={sy + footprintH} rx={footprintW} ry={30} fill="none" stroke={MOTION_PALETTES.cyanNeon} strokeWidth={1.5} />
        <line
          x1={sx - footprintW}
          y1={sy + footprintH + ((frame * 4) % 30)}
          x2={sx + footprintW}
          y2={sy + footprintH + ((frame * 4) % 30)}
          stroke={MOTION_PALETTES.cyanNeon}
          strokeWidth={1}
          opacity={0.7}
        />

        {/* Reconnaissance Satellite Vector Icon */}
        <g transform={`translate(${sx}, ${sy}) rotate(25)`}>
          {/* Main Bus Body */}
          <rect x={-14} y={-10} width={28} height={20} fill={MOTION_PALETTES.pureWhite} rx={2} />
          {/* Left Solar Panel */}
          <rect x={-48} y={-8} width={30} height={16} fill="#0284C7" stroke="#fff" strokeWidth={1} />
          {/* Right Solar Panel */}
          <rect x={18} y={-8} width={30} height={16} fill="#0284C7" stroke="#fff" strokeWidth={1} />
          {/* Sensor Lens */}
          <circle cx={0} cy={10} r={5} fill={MOTION_PALETTES.hazardOrange} />
        </g>
      </svg>

      {/* Orbit & Sensor Telemetry Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, left: 80, width: 440, opacity: enterSpring }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.tapeCyan, color: '#fff' }}>
            KEYHOLE-11 / SAR IMAGERY
          </span>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 11 }}>ALT: 512 KM LEO</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.5px', marginBottom: 6 }}>
          SYNTHETIC APERTURE RADAR PASS
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Swath width: <strong>80 KM</strong> | Ground Sampling Distance: <strong>0.15m</strong>.
          Inclination: 97.4° Sun-Synchronous. Active terrain radar penetration mode.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 47. TroopMovementArrowCorridor
// Military tactical arrows advancing across topography with pincer movement
// ============================================================================
export const TroopMovementArrowCorridor: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const arrowProg = interpolate(frame, [15, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#090F17', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Topographic Contour Lines */}
        <g stroke="rgba(255,255,255,0.08)" fill="none" strokeWidth={1.5}>
          <path d="M 100,200 Q 500,280 900,180 T 1700,300" />
          <path d="M 120,400 Q 520,480 940,360 T 1720,480" />
          <path d="M 80,640 Q 480,720 920,600 T 1700,700" />
          <path d="M 140,860 Q 540,940 960,820 T 1740,920" />
        </g>

        {/* Encircled Objective Target */}
        <g transform="translate(1280, 540)">
          <circle cx={0} cy={0} r={40} fill="none" stroke={MOTION_PALETTES.ftCrimson} strokeWidth={2} strokeDasharray="6 6" />
          <circle cx={0} cy={0} r={12} fill={MOTION_PALETTES.ftCrimson} />
          <text x={-60} y={60} fill={MOTION_PALETTES.pureWhite} fontSize={13} fontFamily="Space Mono" fontWeight="bold">
            OBJECTIVE: LOGISTICS HUB
          </text>
        </g>

        {/* Northern Pincer Arrow */}
        <g opacity={arrowProg}>
          <path
            d="M 400,320 Q 820,300 1220,480"
            fill="none"
            stroke={MOTION_PALETTES.hazardOrange}
            strokeWidth={18}
            strokeLinecap="round"
          />
          {/* Arrowhead */}
          <polygon points="1240,490 1200,450 1225,510" fill={MOTION_PALETTES.hazardOrange} />
        </g>

        {/* Southern Pincer Arrow */}
        <g opacity={arrowProg}>
          <path
            d="M 400,760 Q 820,780 1220,600"
            fill="none"
            stroke={MOTION_PALETTES.hazardOrange}
            strokeWidth={18}
            strokeLinecap="round"
          />
          {/* Arrowhead */}
          <polygon points="1240,590 1200,630 1225,570" fill={MOTION_PALETTES.hazardOrange} />
        </g>

        {/* NATO Unit Symbology Badges */}
        <g transform="translate(420, 320)">
          <rect x={-35} y={-20} width={70} height={40} fill="#0A1826" stroke="#fff" strokeWidth={1.5} />
          <text x={-24} y={5} fill="#fff" fontSize={12} fontFamily="Space Mono" fontWeight="bold">1st BCD</text>
        </g>
        <g transform="translate(420, 760)">
          <rect x={-35} y={-20} width={70} height={40} fill="#0A1826" stroke="#fff" strokeWidth={1.5} />
          <text x={-24} y={5} fill="#fff" fontSize={12} fontFamily="Space Mono" fontWeight="bold">3rd MECH</text>
        </g>
      </svg>

      {/* Military Operation Tactical Dossier */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, right: 80, width: 420 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.hazardOrange, color: '#fff' }}>
            OPERATIONAL DOCTRINE // PINCER
          </span>
          <span style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 11 }}>PHASE II: SEAL</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.5px', marginBottom: 6 }}>
          DOUBLE ENVELOPMENT CORRIDOR
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Force correlation: <strong>3.4 to 1</strong>. Logistics artery interdiction achieved. Pocket perimeter closing along the rail junction.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 48. RareEarthSupplyNodes
// Global resource extraction map with glowing mine nodes and shipping routes
// ============================================================================
export const RareEarthSupplyNodes: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const nodes = [
    { x: 1280, y: 320, name: 'BAYAN OBO (CN)', elem: 'Nd/Dy', share: '70% REFINING' },
    { x: 920, y: 640, name: 'KATANGA (DRC)', elem: 'Cobalt (Co)', share: '68% MINE' },
    { x: 500, y: 720, name: 'ATACAMA (CL)', elem: 'Lithium (Li)', share: '45% BRINE' },
    { x: 1540, y: 720, name: 'PILBARA (AU)', elem: 'Iron / Spodumene', share: '52% EXPORT' },
    { x: 380, y: 340, name: 'MOUNTAIN PASS (US)', elem: 'Rare Earth Oxides', share: '15% DOMESTIC' },
  ];

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#070D18', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <GraticuleGrid width={width} height={height} opacity={0.15} />
        {WORLD_CONTINENTS_SVG}

        {/* Global Supply Route Arcs converging on Asian Refining Core */}
        {nodes.map((n, i) => (
          <path
            key={i}
            d={`M ${n.x},${n.y} Q ${(n.x + 1280) / 2},${Math.min(n.y, 320) - 100} 1280,320`}
            fill="none"
            stroke={MOTION_PALETTES.hazardOrange}
            strokeWidth={1.5}
            strokeDasharray="4 6"
            opacity={0.6}
          />
        ))}

        {/* Extraction Mine Nodes */}
        {nodes.map((n, i) => {
          const pulse = (frame + i * 15) % 30;
          return (
            <g key={i} transform={`translate(${n.x}, ${n.y})`}>
              <circle cx={0} cy={0} r={8} fill={MOTION_PALETTES.hazardOrange} />
              <circle cx={0} cy={0} r={12 + pulse * 0.8} fill="none" stroke={MOTION_PALETTES.hazardOrange} opacity={1 - pulse / 30} strokeWidth={2} />
              <text x={14} y={-4} fill={MOTION_PALETTES.pureWhite} fontSize={13} fontFamily="Space Mono" fontWeight="bold">
                {n.name}
              </text>
              <text x={14} y={12} fill={MOTION_PALETTES.cyanNeon} fontSize={11} fontFamily="Space Mono">
                {n.elem} [{n.share}]
              </text>
            </g>
          );
        })}
      </svg>

      {/* Critical Minerals Monopoly Dossier */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, left: 80, width: 460 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.stampRed, color: '#fff' }}>
            CRITICAL MINERAL CHOKEPOINT
          </span>
          <span style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 11 }}>REFINING MONOPOLY</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
          GLOBAL RARE EARTH SUPPLY
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Single-nation refining dominance exceeds <strong>78% for Neodymium & Dysprosium</strong>.
          Permanent magnet supply chains for EV motors and guided munitions face immediate embargo vulnerability.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 49. AirspaceNoFlyZonePolygon
// Pulsing red hazard polygon marking airspace closure with flashing alert
// ============================================================================
export const AirspaceNoFlyZonePolygon: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const flash = (frame % 20) > 10;
  const divertProg = interpolate(frame, [0, 100], [0, 1]);

  // Polygon vertices
  const nfzPath = 'M 640,320 L 1280,280 L 1380,680 L 780,760 Z';

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#0B0F19', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="hazardStripes" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="24" stroke="rgba(211, 47, 47, 0.3)" strokeWidth="8" />
          </pattern>
        </defs>

        <GraticuleGrid width={width} height={height} opacity={0.2} />

        {/* No Fly Zone Polygon Area */}
        <path d={nfzPath} fill="url(#hazardStripes)" stroke={MOTION_PALETTES.stampRed} strokeWidth={3} />
        {/* Pulsing Outline */}
        <path d={nfzPath} fill="none" stroke={flash ? MOTION_PALETTES.stampRed : 'transparent'} strokeWidth={6} opacity={0.7} />

        {/* Diverted Civilian Flight Path (detouring around NFZ) */}
        <path
          d="M 380,500 Q 640,240 1480,260"
          fill="none"
          stroke={MOTION_PALETTES.cyanNeon}
          strokeWidth={2.5}
          strokeDasharray="6 6"
        />
        {/* Airplane on Detour */}
        <g transform={`translate(${interpolate(divertProg, [0, 1], [380, 1480])}, ${interpolate(divertProg, [0, 0.5, 1], [500, 240, 260])})`}>
          <polygon points="12,0 -8,-7 -3,0 -8,7" fill="#fff" />
          <text x={-20} y={-14} fill={MOTION_PALETTES.cyanNeon} fontSize={11} fontFamily="Space Mono">
            CIVIL AIRWAY REROUTE
          </text>
        </g>
      </svg>

      {/* NOTAM Aviation Alert Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, right: 80, width: 420 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.stampRed, color: '#fff' }}>
            NOTAM A-0482/26 // FLIGHT RESTRICTION
          </span>
          <span style={{ color: MOTION_PALETTES.stampRed, fontSize: 11, fontWeight: 'bold' }}>
            STATUS: ACTIVE NFZ
          </span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.5px', marginBottom: 6 }}>
          NO-FLY ZONE EXCLUSION
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Ceiling: <strong>UNLIMITED</strong>. Combat Air Patrol (CAP) authorized to engage unauthorized incursions without prior warning.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 50. ContainerPortCargoStack
// Isometric shipping container port with gantry cranes stacking TEU units
// ============================================================================
export const ContainerPortCargoStack: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const craneProg = interpolate(frame, [10, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const hoistedY = interpolate(craneProg, [0, 0.5, 1], [260, 260, 480]);
  const hoistedX = interpolate(craneProg, [0, 0.5, 1], [700, 1020, 1020]);

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#0A121D', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Quay Apron & Pier Lines */}
        <polygon points="400,820 1520,820 1780,980 140,980" fill="#141E2E" stroke="rgba(255,255,255,0.2)" strokeWidth={2} />

        {/* Existing Stacked Containers (Isometric Blocks) */}
        {[
          { x: 900, y: 640, color: '#C0392B' },
          { x: 980, y: 640, color: '#0284C7' },
          { x: 1060, y: 640, color: '#10B981' },
          { x: 940, y: 580, color: '#F59E0B' },
          { x: 1020, y: 580, color: '#C0392B' },
        ].map((box, i) => (
          <g key={i} transform={`translate(${box.x}, ${box.y})`}>
            {/* Front Face */}
            <rect x={0} y={0} width={64} height={42} fill={box.color} stroke="#0A121D" strokeWidth={1.5} />
            {/* Top Isometric Face */}
            <polygon points="0,0 20,-14 84,-14 64,0" fill={box.color} opacity={0.8} stroke="#0A121D" strokeWidth={1} />
            {/* Right Face */}
            <polygon points="64,0 84,-14 84,28 64,42" fill={box.color} opacity={0.6} stroke="#0A121D" strokeWidth={1} />
          </g>
        ))}

        {/* STS Gantry Crane Structure */}
        <g stroke={MOTION_PALETTES.hazardOrange} strokeWidth={5} fill="none">
          {/* Main Tower Legs */}
          <line x1={650} y1={220} x2={600} y2={840} />
          <line x1={800} y1={220} x2={850} y2={840} />
          {/* Horizontal Boom */}
          <line x1={520} y1={220} x2={1420} y2={220} strokeWidth={8} />
          {/* Lattice Crossbracing */}
          <line x1={630} y1={520} x2={820} y2={520} strokeWidth={3} />
          <line x1={630} y1={520} x2={850} y2={840} strokeWidth={2} />
        </g>

        {/* Crane Hoist Suspension Cables & Moving Container */}
        <line x1={hoistedX} y1={220} x2={hoistedX} y2={hoistedY} stroke="#FFFFFF" strokeWidth={2} />
        <line x1={hoistedX + 64} y1={220} x2={hoistedX + 64} y2={hoistedY} stroke="#FFFFFF" strokeWidth={2} />
        <g transform={`translate(${hoistedX}, ${hoistedY})`}>
          <rect x={0} y={0} width={64} height={42} fill={MOTION_PALETTES.tapeCyan} stroke="#fff" strokeWidth={1.5} />
        </g>
      </svg>

      {/* Port Logistics Throughput Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, left: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.tapeCyan, color: '#fff' }}>
            PORT TERMINAL CAPACITY // STS CRANES
          </span>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 11 }}>THROUGHPUT: 34 TEU/HR</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
          GLOBAL CONTAINER LOGISTICS
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Quay length: 1,400m. Average dwell time: <strong>4.8 days</strong>. TEU congestion barometer operates at 92% yard saturation.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 51. PipelineEnergyValveGrid
// Natural gas pipeline network with directional flow arrows & shutoff valve meter
// ============================================================================
export const PipelineEnergyValveGrid: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const valveRotation = interpolate(frame, [20, 80], [0, 90], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });

  const flowRate = interpolate(frame, [20, 80], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#08101C', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Pipeline Trunk Network */}
        <g stroke={MOTION_PALETTES.cyanNeon} strokeWidth={8} fill="none" strokeLinecap="round">
          <path d="M 280,540 L 960,540 L 1400,380 L 1680,380" />
          <path d="M 960,540 L 1400,700 L 1680,700" />
        </g>

        {/* Directional Flow Gas Chevron Pulses */}
        {flowRate > 10 && (
          <g stroke="#FFFFFF" strokeWidth={3} fill="none">
            {[0, 200, 400, 600, 800].map((offset) => {
              const xPos = (280 + offset + ((frame * 6) % 300));
              return xPos < 940 ? (
                <path key={offset} d={`M ${xPos},532 L ${xPos + 10},540 L ${xPos},548`} />
              ) : null;
            })}
          </g>
        )}

        {/* Main Shutoff Valve Wheel Assembly */}
        <g transform="translate(960, 540)">
          <circle cx={0} cy={0} r={48} fill="#0D1E30" stroke={MOTION_PALETTES.hazardOrange} strokeWidth={4} />
          {/* Rotating Valve Spoke Wheel */}
          <g transform={`rotate(${valveRotation})`}>
            <line x1={-38} y1={0} x2={38} y2={0} stroke="#FFFFFF" strokeWidth={5} />
            <line x1={0} y1={-38} x2={0} y2={38} stroke="#FFFFFF" strokeWidth={5} />
            <circle cx={0} cy={0} r={12} fill={MOTION_PALETTES.hazardOrange} />
          </g>
          <text x={-48} y={72} fill={MOTION_PALETTES.pureWhite} fontSize={13} fontFamily="Space Mono" fontWeight="bold">
            VALVE-04: {flowRate < 10 ? 'SHUT (0%)' : 'OPEN'}
          </text>
        </g>
      </svg>

      {/* Energy Geopolitics Telemetry Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, right: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: flowRate < 10 ? MOTION_PALETTES.stampRed : MOTION_PALETTES.emeraldGlow, color: '#fff' }}>
            SUPPLY FLOW: {Math.round(flowRate)}%
          </span>
          <span style={{ color: MOTION_PALETTES.hazardOrange, fontSize: 11 }}>PRESSURE: {Math.round(flowRate * 1.8)} BAR</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
          NATURAL GAS TRANSIT LEVERAGE
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Pipeline shutoff eliminates <strong>140M m³/Day</strong> of industrial delivery.
          Storage reserves depleted to critical margin within 42 days of sustained embargo.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 52. TacticalDroneReconOverlay
// HUD camera crosshair with altitude, azimuth, lat/long, and laser rangefinder
// ============================================================================
export const TacticalDroneReconOverlay: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const cx = width / 2;
  const cy = height / 2;

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#02050A', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Gimbal Horizon Ladder */}
        <g stroke="rgba(0, 240, 255, 0.6)" strokeWidth={1.5} fill="none">
          <line x1={cx - 140} y1={cy - 60} x2={cx - 60} y2={cy - 60} />
          <line x1={cx + 60} y1={cy - 60} x2={cx + 140} y2={cy - 60} />
          <line x1={cx - 180} y1={cy} x2={cx - 80} y2={cy} />
          <line x1={cx + 80} y1={cy} x2={cx + 180} y2={cy} />
          <line x1={cx - 140} y1={cy + 60} x2={cx - 60} y2={cy + 60} />
          <line x1={cx + 60} y1={cy + 60} x2={cx + 140} y2={cy + 60} />
        </g>

        {/* Central Targeting Crosshairs */}
        <circle cx={cx} cy={cy} r={32} fill="none" stroke={MOTION_PALETTES.cyanNeon} strokeWidth={2} />
        <line x1={cx - 48} y1={cy} x2={cx + 48} y2={cy} stroke={MOTION_PALETTES.cyanNeon} strokeWidth={1.5} />
        <line x1={cx} y1={cy - 48} x2={cx} y2={cy + 48} stroke={MOTION_PALETTES.cyanNeon} strokeWidth={1.5} />

        {/* Laser Rangefinder (LRF) Brackets */}
        <g stroke={MOTION_PALETTES.hazardOrange} strokeWidth={2} fill="none">
          <path d={`M ${cx - 70},${cy - 50} L ${cx - 70},${cy - 70} L ${cx - 50},${cy - 70}`} />
          <path d={`M ${cx + 70},${cy - 50} L ${cx + 70},${cy - 70} L ${cx + 50},${cy - 70}`} />
          <path d={`M ${cx - 70},${cy + 50} L ${cx - 70},${cy + 70} L ${cx - 50},${cy + 70}`} />
          <path d={`M ${cx + 70},${cy + 50} L ${cx + 70},${cy + 70} L ${cx + 50},${cy + 70}`} />
        </g>

        {/* Target Bounding Box */}
        <g transform={`translate(${cx + 140}, ${cy - 80})`}>
          <rect x={-40} y={-30} width={80} height={60} fill="none" stroke={MOTION_PALETTES.stampRed} strokeWidth={1.5} strokeDasharray="6 4" />
          <text x={-40} y={-36} fill={MOTION_PALETTES.stampRed} fontSize={11} fontFamily="Space Mono" fontWeight="bold">
            VEHICLE CONVOY [TRACK]
          </text>
        </g>
      </svg>

      {/* Telemetry HUD Top Bar */}
      <div style={{ position: 'absolute', top: 50, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', fontFamily: 'Space Mono', color: MOTION_PALETTES.cyanNeon, fontSize: 13 }}>
        <div>LAT: 33°19'44.2"N | LON: 44°22'18.9"E</div>
        <div>SENSOR: EO/IR WHITE-HOT | ZOOM: 36X</div>
        <div>ALT: 18,500 FT AGL | TAS: 142 KTS</div>
      </div>

      {/* LRF Status Callout Bottom Left */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, left: 80, width: 360 }}>
        <div style={{ fontSize: 13, color: MOTION_PALETTES.hazardOrange, fontWeight: 'bold' }}>
          LRF: 4,820 M [PULSE CODED]
        </div>
        <div style={{ fontSize: 11, color: '#fff', marginTop: 4 }}>
          PAYLOAD: HELLFIRE AGM-114 | ARMED
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 53. DemographicPyramidShift
// Age-sex demographic population pyramid morphing between 1980 and 2050
// ============================================================================
export const DemographicPyramidShift: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const morph = interpolate(frame, [15, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const year = Math.round(interpolate(morph, [0, 1], [1980, 2050]));

  // Age Cohorts (0-4 at bottom, 80+ at top)
  const ageCohorts = ['80+', '70-79', '60-69', '50-59', '40-49', '30-39', '20-29', '10-19', '0-9'];

  // Width in 1980 vs 2050 (in pixels)
  const cohort1980 = [30, 60, 110, 180, 250, 320, 380, 420, 450];
  const cohort2050 = [280, 340, 390, 360, 310, 240, 190, 150, 120];

  const cx = width / 2;

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#060B14', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Center Vertical Axis */}
        <line x1={cx} y1={220} x2={cx} y2={840} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />

        {ageCohorts.map((cohort, i) => {
          const w = interpolate(morph, [0, 1], [cohort1980[i], cohort2050[i]]);
          const y = 260 + i * 62;

          return (
            <g key={i}>
              {/* Male Bar (Left - Blue/Cyan) */}
              <rect x={cx - w} y={y} width={w} height={48} fill={MOTION_PALETTES.cyanNeon} opacity={0.85} rx={3} />
              {/* Female Bar (Right - Salmon/Peach) */}
              <rect x={cx} y={y} width={w} height={48} fill={MOTION_PALETTES.ftSalmon} opacity={0.85} rx={3} />
              {/* Cohort Label */}
              <text x={cx} y={y + 30} fill="#FFFFFF" fontSize={12} fontFamily="Space Mono" textAnchor="middle" fontWeight="bold">
                {cohort}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Year & Demographic Indicator Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, right: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.ftCrimson, color: '#fff' }}>
            YEAR: {year} // DEMOGRAPHIC INVERSION
          </span>
          <span style={{ color: MOTION_PALETTES.pureWhite, fontSize: 11 }}>MEDIAN AGE: {Math.round(26 + morph * 22)}</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
          COLLAPSING PYRAMID STRUCTURE
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Dependency ratio shifts from <strong>6.5 workers/retiree</strong> down to <strong>1.4</strong>.
          Severe labor force contraction creates permanent sovereign pension deficit and military recruitment shortfall.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 54. IslandEncirclementRings
// Expanding concentric naval blockade rings surrounding strategic island
// ============================================================================
export const IslandEncirclementRings: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const cx = width / 2;
  const cy = height / 2;

  // Expanding rings
  const rings = [
    { r: 120, label: '12 NM TERRITORIAL', color: MOTION_PALETTES.cyanNeon },
    { r: 240, label: '24 NM CONTIGUOUS', color: MOTION_PALETTES.hazardOrange },
    { r: 380, label: '100 NM A2/AD MISSILE ENVELOPE', color: MOTION_PALETTES.stampRed },
  ];

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#050A12', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Concentric Blockade Rings */}
        {rings.map((ring, idx) => {
          const ringPulse = ring.r + ((frame * 1.5) % 40);
          return (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={ring.r} fill="none" stroke={ring.color} strokeWidth={2} strokeDasharray="8 6" />
              <circle cx={cx} cy={cy} r={ringPulse} fill="none" stroke={ring.color} strokeWidth={1} opacity={0.3} />
              <text x={cx + ring.r + 10} y={cy} fill={ring.color} fontSize={11} fontFamily="Space Mono" fontWeight="bold">
                {ring.label}
              </text>
            </g>
          );
        })}

        {/* Central Strategic Island Silhouette */}
        <path
          d={`M ${cx - 30},${cy - 80} Q ${cx + 40},${cy - 40} ${cx + 20},${cy + 60} T ${cx - 40},${cy + 90} Z`}
          fill={MOTION_PALETTES.emeraldGlow}
          stroke="#FFFFFF"
          strokeWidth={2}
        />
        <text x={cx - 30} y={cy + 120} fill="#FFFFFF" fontSize={14} fontFamily="Space Mono" fontWeight="bold">
          STRATEGIC ISLAND
        </text>

        {/* Blockade Warship Positions around Ring 2 */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const wx = cx + Math.cos(rad) * 240;
          const wy = cy + Math.sin(rad) * 240;
          return (
            <g key={i} transform={`translate(${wx}, ${wy})`}>
              <polygon points="12,0 -6,-6 -6,6" fill={MOTION_PALETTES.hazardOrange} />
            </g>
          );
        })}
      </svg>

      {/* Naval Blockade Status Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, left: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.stampRed, color: '#fff' }}>
            OPERATION: MARITIME ISOLATION
          </span>
          <span style={{ color: MOTION_PALETTES.stampRed, fontSize: 11, fontWeight: 'bold' }}>BLOCKADE SEALED</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
          ISLAND ENCIRCLEMENT GRID
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Total maritime quarantine active. Dual air-defense carrier strike groups patrolling eastern littoral approaches.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 55. RailwaySilkRoadCorridor
// Transcontinental freight rail line traversing continents with spark markers
// ============================================================================
export const RailwaySilkRoadCorridor: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const trainProgress = interpolate(frame, [0, 140], [0, 1]);

  // Trans-Eurasian Rail Path (China -> Kazakhstan -> Europe)
  const railD = 'M 1480,480 L 1180,420 L 920,380 L 620,360 L 400,380';

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#070E1A', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <GraticuleGrid width={width} height={height} opacity={0.15} />
        {WORLD_CONTINENTS_SVG}

        {/* Rail Crosstie Hatch Track */}
        <path d={railD} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="4 4" opacity={0.8} />

        {/* Dry Port Transfer Nodes */}
        {[
          { x: 1480, y: 480, name: 'YIWU (CN)' },
          { x: 1180, y: 420, name: 'KHORGOS DRY PORT' },
          { x: 920, y: 380, name: 'MALASZEWICZE (PL)' },
          { x: 400, y: 380, name: 'DUISBURG (DE)' },
        ].map((pt, i) => (
          <g key={i} transform={`translate(${pt.x}, ${pt.y})`}>
            <circle cx={0} cy={0} r={6} fill={MOTION_PALETTES.hazardOrange} />
            <text x={10} y={16} fill="#FFFFFF" fontSize={11} fontFamily="Space Mono" fontWeight="bold">
              {pt.name}
            </text>
          </g>
        ))}

        {/* Moving Freight Train Spark Icon */}
        <g transform={`translate(${interpolate(trainProgress, [0, 0.33, 0.66, 1], [1480, 1180, 920, 400])}, ${interpolate(trainProgress, [0, 0.33, 0.66, 1], [480, 420, 380, 380])})`}>
          <circle cx={0} cy={0} r={10} fill={MOTION_PALETTES.cyanNeon} filter="drop-shadow(0 0 10px #00F0FF)" />
          <polygon points="14,0 -8,-8 -8,8" fill="#fff" />
        </g>
      </svg>

      {/* Rail Bridge Telemetry Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, right: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.hazardOrange, color: '#fff' }}>
            EURASIAN LAND BRIDGE // FREIGHT
          </span>
          <span style={{ color: MOTION_PALETTES.cyanNeon, fontSize: 11 }}>TRANSIT: 14 DAYS</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
          MALACCA BYPASS CORRIDOR
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          11,200 KM overland transit vs 38 days maritime sea freight. Bypasses naval maritime chokepoints entirely.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 56. CityClusterHeatmapGlow
// Nighttime city lights luminance map showing power grid consumption density
// ============================================================================
export const CityClusterHeatmapGlow: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const clusters = [
    { x: 1380, y: 440, r: 90, label: 'PEARL RIVER DELTA (86M POP)' },
    { x: 1420, y: 360, r: 75, label: 'YANGTZE RIVER DELTA' },
    { x: 440, y: 340, r: 85, label: 'BOS-WASH CORRIDOR' },
    { x: 880, y: 320, r: 80, label: 'BLUE BANANA (EUROPE)' },
    { x: 1540, y: 380, r: 70, label: 'TOKYO MEGALOPOLIS' },
  ];

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#02050B', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="cityGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.9} />
            <stop offset="30%" stopColor={MOTION_PALETTES.goldAccent} stopOpacity={0.7} />
            <stop offset="70%" stopColor={MOTION_PALETTES.hazardOrange} stopOpacity={0.3} />
            <stop offset="100%" stopColor="transparent" stopOpacity={0} />
          </radialGradient>
        </defs>

        {WORLD_CONTINENTS_SVG}

        {/* Night Heatmap Nodes */}
        {clusters.map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={c.r + Math.sin((frame / 10) + i) * 8} fill="url(#cityGlow)" />
            <text x={c.x} y={c.y + c.r + 18} fill="#FFFFFF" fontSize={11} fontFamily="Space Mono" textAnchor="middle" fontWeight="bold">
              {c.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Megalopolis Energy Load Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, left: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.tapeCyan, color: '#fff' }}>
            SATELLITE LUMINANCE FLUX
          </span>
          <span style={{ color: MOTION_PALETTES.goldAccent, fontSize: 11 }}>CONSUMPTION: 215 GW</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
          GLOBAL URBAN CONCENTRATION
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Top 10 megacity clusters generate <strong>64% of global industrial GDP</strong>. Extreme spatial concentration of electrical demand.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 57. GeopoliticalFactionTugOfWar
// Two-sided tug-of-war meter showing diplomatic influence between superpowers
// ============================================================================
export const GeopoliticalFactionTugOfWar: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const pull = interpolate(frame, [15, 90], [50, 62], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#070D18', overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        {/* Title */}
        <div style={{ fontFamily: 'Space Mono', fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: '2px', marginBottom: 40 }}>
          GLOBAL POWER BALANCE // FACTION INFLUENCE
        </div>

        {/* Tug of War Bar */}
        <div style={{ width: 1200, height: 32, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 16, overflow: 'hidden', display: 'flex', position: 'relative' }}>
          {/* Western Coalition (Blue) */}
          <div style={{ width: `${pull}%`, backgroundColor: MOTION_PALETTES.cyanNeon, transition: 'width 0.2s' }} />
          {/* Eastern Bloc (Red/Gold) */}
          <div style={{ width: `${100 - pull}%`, backgroundColor: MOTION_PALETTES.ftCrimson, transition: 'width 0.2s' }} />

          {/* Center Tension Marker */}
          <div style={{ position: 'absolute', left: `${pull}%`, top: 0, bottom: 0, width: 6, backgroundColor: '#FFFFFF', transform: 'translateX(-50%)' }} />
        </div>

        {/* Percentage Labels */}
        <div style={{ width: 1200, display: 'flex', justifyContent: 'space-between', marginTop: 16, fontFamily: 'Space Mono', fontWeight: 800, fontSize: 22 }}>
          <div style={{ color: MOTION_PALETTES.cyanNeon }}>G7 / WESTERN ALLIANCE: {Math.round(pull)}%</div>
          <div style={{ color: MOTION_PALETTES.ftCrimson }}>BRICS+ / EASTERN BLOC: {Math.round(100 - pull)}%</div>
        </div>

        {/* Swing States Tags */}
        <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
          {['INDIA [HEDGING]', 'SAUDI ARABIA [NEUTRAL]', 'BRAZIL [SWING]', 'INDONESIA [NON-ALIGNED]'].map((tag, i) => (
            <div key={i} style={{ ...HUD_BADGE_STYLE, backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}>
              {tag}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 58. AirDefenseDomeShield
// Iron Dome style ballistic missile trajectory intercepted by kinetic shield
// ============================================================================
export const AirDefenseDomeShield: React.FC<MotionComponentProps> = ({
  frame,
  fps = 30,
  width = 1920,
  height = 1080,
}) => {
  const cx = width / 2;
  const groundY = 820;

  // Threat missile trajectory (descending parabolic arc)
  const missileProg = interpolate(frame, [10, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const mx = interpolate(missileProg, [0, 1], [300, cx]);
  const my = interpolate(missileProg, [0, 0.5, 1], [200, 350, 480]);

  // Interceptor SAM trajectory
  const samProg = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sx = interpolate(samProg, [0, 1], [cx, cx]);
  const sy = interpolate(samProg, [0, 1], [groundY, 480]);

  const exploded = frame >= 60;

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#040810', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* City Skyline Silhouette */}
        <polygon points="680,820 720,700 760,700 780,820 840,680 920,680 960,820 1020,720 1080,720 1140,820" fill="#0C1726" />
        <line x1={0} y1={groundY} x2={width} y2={groundY} stroke="rgba(255,255,255,0.2)" strokeWidth={2} />

        {/* Kinetic Dome Shield Hemisphere */}
        <path
          d={`M ${cx - 380},${groundY} A 380 380 0 0 1 ${cx + 380},${groundY} Z`}
          fill="rgba(0, 240, 255, 0.08)"
          stroke={MOTION_PALETTES.cyanNeon}
          strokeWidth={2}
          strokeDasharray="6 4"
        />

        {/* Incoming Ballistic Threat Missile */}
        {!exploded && (
          <g transform={`translate(${mx}, ${my})`}>
            <line x1={-20} y1={-15} x2={0} y2={0} stroke={MOTION_PALETTES.stampRed} strokeWidth={3} />
            <circle cx={0} cy={0} r={4} fill={MOTION_PALETTES.stampRed} />
          </g>
        )}

        {/* Surface-to-Air Interceptor Rocket */}
        {!exploded && frame >= 30 && (
          <g transform={`translate(${sx}, ${sy})`}>
            <line x1={0} y1={20} x2={0} y2={0} stroke={MOTION_PALETTES.hazardOrange} strokeWidth={3} />
            <circle cx={0} cy={0} r={3} fill="#FFFFFF" />
          </g>
        )}

        {/* Mid-Air Kinetic Explosion */}
        {exploded && (
          <g transform={`translate(${cx}, 480)`}>
            <circle cx={0} cy={0} r={18 + (frame - 60) * 1.5} fill="none" stroke={MOTION_PALETTES.hazardOrange} strokeWidth={3} opacity={Math.max(0, 1 - (frame - 60) / 40)} />
            <circle cx={0} cy={0} r={8} fill="#FFFFFF" />
            <text x={24} y={6} fill={MOTION_PALETTES.emeraldGlow} fontSize={14} fontFamily="Space Mono" fontWeight="bold">
              HIT-TO-KILL CONFIRMED
            </text>
          </g>
        )}
      </svg>

      {/* Air Defense Battery Telemetry Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, left: 80, width: 420 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.tapeCyan, color: '#fff' }}>
            PATRIOT PAC-3 / IRON DOME
          </span>
          <span style={{ color: MOTION_PALETTES.emeraldGlow, fontSize: 11 }}>STATUS: INTERCEPT</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
          KINETIC SHIELD DEFENSE
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Inbound threat Mach 3.2 eliminated at 4.2 KM altitude. Protected urban sector casualties: Zero.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 59. SanctionsBlacklistCountryGlow
// World map with targeted nation darkening under diplomatic sanction hash
// ============================================================================
export const SanctionsBlacklistCountryGlow: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  const sanctionProg = interpolate(frame, [20, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#070C16', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="sanctionHash" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="16" stroke={MOTION_PALETTES.stampRed} strokeWidth="4" />
          </pattern>
        </defs>

        <GraticuleGrid width={width} height={height} opacity={0.15} />
        {WORLD_CONTINENTS_SVG}

        {/* Targeted Nation Polygon Darkening & Hash Shading */}
        <g opacity={sanctionProg}>
          <rect x={980} y={220} width={440} height={280} fill="url(#sanctionHash)" stroke={MOTION_PALETTES.stampRed} strokeWidth={2} />
        </g>
      </svg>

      {/* Diplomatic Sanctions Stamp */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', bottom: 70, right: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.stampRed, color: '#fff' }}>
            OFAC SDN LIST // SWIFT CUTOFF
          </span>
          <span style={{ color: MOTION_PALETTES.stampRed, fontSize: 11, fontWeight: 'bold' }}>SANCTIONS ACTIVE</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
          SOVEREIGN ASSET FREEZE
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Central bank foreign reserves frozen: <strong>$320 Billion</strong>.
          Dual-use technology exports embargoed under secondary sanctions jurisdiction.
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 60. GlobalTimezoneDayNightTerminator
// Day/night solar terminator curve sweeping across continents
// ============================================================================
export const GlobalTimezoneDayNightTerminator: React.FC<MotionComponentProps> = ({
  frame,
  width = 1920,
  height = 1080,
}) => {
  // Solar terminator sinusoidal line shifting across x
  const shiftX = interpolate(frame, [0, 150], [200, 1400]);

  return (
    <div style={{ position: 'relative', width, height, backgroundColor: '#02060E', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <GraticuleGrid width={width} height={height} opacity={0.2} />
        {WORLD_CONTINENTS_SVG}

        {/* Sinusoidal Solar Terminator Night Shadow Overlay */}
        <path
          d={`M 0,0 L ${shiftX},0 Q ${shiftX + 200},540 ${shiftX - 100},1080 L 0,1080 Z`}
          fill="rgba(0, 10, 30, 0.75)"
          stroke={MOTION_PALETTES.goldAccent}
          strokeWidth={2}
        />

        {/* Financial Market Clocks */}
        {[
          { x: 440, y: 380, city: 'NEW YORK [NYSE]', time: '09:30 OPEN' },
          { x: 920, y: 320, city: 'LONDON [LSE]', time: '14:30 OPEN' },
          { x: 1540, y: 380, city: 'TOKYO [TSE]', time: '23:30 CLOSED' },
        ].map((c, i) => (
          <g key={i} transform={`translate(${c.x}, ${c.y})`}>
            <circle cx={0} cy={0} r={5} fill={MOTION_PALETTES.goldAccent} />
            <text x={10} y={4} fill="#FFFFFF" fontSize={11} fontFamily="Space Mono" fontWeight="bold">
              {c.city}
            </text>
            <text x={10} y={18} fill={MOTION_PALETTES.cyanNeon} fontSize={10} fontFamily="Space Mono">
              {c.time}
            </text>
          </g>
        ))}
      </svg>

      {/* Global Liquidity & Solar Header Card */}
      <div style={{ ...GLASS_CARD_STYLE, position: 'absolute', top: 70, left: 80, width: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ ...HUD_BADGE_STYLE, backgroundColor: MOTION_PALETTES.tapeCyan, color: '#fff' }}>
            SOLAR TERMINATOR // TIMEZONES
          </span>
          <span style={{ color: MOTION_PALETTES.goldAccent, fontSize: 11 }}>AXIAL TILT: 23.4°</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
          GLOBAL CAPITAL SESSION OVERLAP
        </div>
        <div style={{ fontSize: 12, color: MOTION_PALETTES.mutedText, lineHeight: 1.6 }}>
          Peak foreign exchange liquidity occurs during London-New York morning trading overlap.
        </div>
      </div>
    </div>
  );
};
