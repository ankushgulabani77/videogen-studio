import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Video,
} from 'remotion';
import { GATES_THEME } from '../types';
import { EditorialCard } from '../components/EditorialCard';
import { NetflixDocumentaryTitle } from '../components/NetflixDocumentaryTitle';
import { QuoteOfAuthorityCard } from '../../components/motion/library';

export const Scene2AtomicShadow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Act 2 exact relative frames: 0 to 2119
  // Segment 1: VO 05 (0 to 195) + Pause (195 to 207) -> Total 207f
  // Segment 2: VO 06 (207 to 466) + Pause (466 to 478) -> Total 271f
  // Segment 3: VO 07 (478 to 914) + Pause (914 to 926) -> Total 448f
  // Segment 4: VO 08 (926 to 1341) + Pause (1341 to 1353) -> Total 427f
  // Segment 5: VO 09 (1353 to 1721) + Pause (1721 to 1733) -> Total 380f
  // Segment 6: VO 10 (1733 to 2103) + Pause (2103 to 2119) -> Total 386f

  return (
    <AbsoluteFill style={{ backgroundColor: GATES_THEME.bg }}>
      {/* ================================================================== */}
      {/* 100% CONTINUOUS AUTHENTIC 1080P BROADCAST FOOTAGE (ZERO REPEATS)    */}
      {/* ================================================================== */}

      {/* SEGMENT 1 FOOTAGE: Earth At Night From Orbit (Frames 0 to 207) -> Matches VO 05 */}
      <Sequence from={0} durationInFrames={207}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_space_grid_lights.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 2 FOOTAGE: Authentic AFP Natanz Uranium Centrifuges (Frames 207 to 478) -> Matches VO 06 */}
      <Sequence from={207} durationInFrames={271}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/afp_uranium_centrifuges.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 3 FOOTAGE: High Voltage Substation & Cooling Yard (Frames 478 to 926) -> Matches VO 07 */}
      <Sequence from={478} durationInFrames={448}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_grid_high_voltage_datacenter.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 4 FOOTAGE: Maxar Satellite Nuclear Facility Imagery (Frames 926 to 1353) -> Matches VO 08 */}
      <Sequence from={926} durationInFrames={427}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_satellite_nuclear_complex.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 5 FOOTAGE: Cleanroom Silicon Wafer Handling Robotics (Frames 1353 to 1733) -> Matches VO 09 */}
      <Sequence from={1353} durationInFrames={380}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/cleanroom_silicon_wafer_robot.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 6 FOOTAGE: Cyber Download Terminal Interface (Frames 1733 to 2119) -> Matches VO 10 */}
      <Sequence from={1733} durationInFrames={386}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/terminal_code_download_cli.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* ================================================================== */}
      {/* SURGICAL MOTION GRAPHICS OVERLAYS (ZERO SHADOWS, CRISP FROSTED GLASS) */}
      {/* ================================================================== */}

      {/* OVERLAY 1: Netflix-Grade Chapter Title (Frames 15 to 105 = 3.0s burst) */}
      <Sequence from={15} durationInFrames={90}>
        <NetflixDocumentaryTitle
          kicker="PART I // PHYSICAL ASYMMETRY"
          title="THE ATOMIC SHADOW"
          subtitle="Why Nuclear Weapons Required An Empire of Physical Constraints"
          durationInFrames={90}
        />
      </Sequence>

      {/* OVERLAY 2: Authority Card on Nuclear Verification (Frames 220 to 350 = 130 frames = 4.3s) */}
      <Sequence from={220} durationInFrames={130}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <QuoteOfAuthorityCard
            frame={frame - 220}
            fps={fps}
            width={width}
            height={height}
            quote="Every enrichment cascade requires continuous physical surveillance. Fissile material cannot hide from orbital sensors."
            author="IAEA SAFEGUARDS DIRECTORATE"
            credentials="International Atomic Energy Agency · Verification Factsheet"
          />
        </div>
      </Sequence>

      {/* OVERLAY 3: Editorial Card on Centrifuge Industrial Scale (Frames 500 to 620 = 4.0s burst) */}
      <Sequence from={500} durationInFrames={120}>
        <EditorialCard
          category="THE INDUSTRIAL BOTTLENECK"
          headline="10,000 High-Speed Centrifuges"
          subtext="Weapons-grade enrichment requires massive industrial complexes, cooling towers, and multi-megawatt draw."
          statNumber="9"
          statLabel="NATIONS WITH CAPABILITY"
          source="IAEA Nuclear Safeguards Directorate"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 4: Editorial Card on Satellite Orbital Verification (Frames 950 to 1070 = 4.0s burst) */}
      <Sequence from={950} durationInFrames={120}>
        <EditorialCard
          category="ORBITAL SURVEILLANCE"
          headline="Zero Concealment Possible"
          subtext="Thermal infrared satellites detect thermal plumes from space. Fissile material cannot be moved secretly."
          source="Maxar Commercial Satellite Directorate"
          variant="glass"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 5: Editorial Card on Software Asymmetry (Frames 1380 to 1500 = 4.0s burst) */}
      <Sequence from={1380} durationInFrames={120}>
        <EditorialCard
          category="THE ZERO-SIGNATURE WEAPON"
          headline="Software Inverts The Laws Of War"
          subtext="No radiation. No thermal plume. The code travels at the speed of light and copies in twelve seconds."
          statNumber="12s"
          statLabel="TRANSFER LATENCY"
          source="Defense Advanced Research Projects Agency"
          durationInFrames={120}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
