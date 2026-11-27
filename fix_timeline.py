import re

file_path = r"c:\Users\dell\Downloads\videogen-studio\src\ai_tax\AiTaxVideo.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# FIX 1
fix1_old = """        <Sequence from={615} durationInFrames={345}>
          <AbsoluteFill>
            <Img
              src={staticFile('ai_tax/assets/real_images/smartphone_retail_modern_hd.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>

          <Sequence from={20} durationInFrames={45}>
            <KineticWordPunch word="15,000" color="#D97706" />
          </Sequence>

          <Sequence from={75} durationInFrames={55}>
            <KineticWordPunch word="18,500" color="#991B1B" subtext="+21% PRICE SURGE" />
          </Sequence>

          <EditorialChyron
            lines={["India: Smartphone prices +21% in 12 months", "Source: Business Standard / Mint Research, 2026"]}
            accentColor="#D97706"
          />
        </Sequence>"""
        
fix1_new = """        <Sequence from={615} durationInFrames={345}>
          <RapidPhotoTickSequence
            totalFrames={345}
            framesPerPhoto={22}
            photos={[
              'ai_tax/assets/real_images/smartphone_retail_india_hd.jpg',
              'ai_tax/assets/real_images/macbook_pro_retail_hd.jpg',
              'ai_tax/assets/real_images/xbox_series_x_retail_hd.jpg',
              'ai_tax/assets/real_images/nvme_ssd_hardware_hd.jpg',
              'ai_tax/assets/real_images/datacenter_exterior_hd.jpg',
              'ai_tax/assets/real_images/smartphone_retail_modern_hd.jpg',
            ]}
          />
          <Sequence from={20} durationInFrames={45}>
            <KineticWordPunch word="15,000" color="#D97706" transparentBg={true} />
          </Sequence>
          <Sequence from={75} durationInFrames={55}>
            <KineticWordPunch word="18,500" color="#991B1B" subtext="+21% PRICE SURGE" transparentBg={true} />
          </Sequence>
          <EditorialChyron
            lines={["India: Smartphone prices +21% in 12 months", "Source: Business Standard / Mint Research, 2026"]}
            accentColor="#D97706"
          />
        </Sequence>"""

content = content.replace(fix1_old, fix1_new)

# FIX 2 - Part 1
fix2_p1_old = """        {/* Real HD Wafer Macro Still with Ken Burns Push */}
        <Sequence from={0} durationInFrames={400}>
          <AbsoluteFill>
            <Img
              src={staticFile('ai_tax/assets/real_images/silicon_wafer_macro_hd.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
        </Sequence>"""
        
fix2_p1_new = """        {/* Real HD Wafer Macro Still with Ken Burns Push */}
        <Sequence from={0} durationInFrames={400}>
          <RapidPhotoTickSequence
            totalFrames={400}
            framesPerPhoto={20}
            photos={[
              'ai_tax/assets/real_images/silicon_wafer_macro_hd.jpg',
              'ai_tax/assets/real_images/semiconductor_cleanroom_hd.jpg',
            ]}
          />
        </Sequence>"""

content = content.replace(fix2_p1_old, fix2_p1_new)

# FIX 2 - Part 2
fix2_p2_old = """        {/* Real HD Cleanroom Photography */}
        <Sequence from={400} durationInFrames={400}>
          <AbsoluteFill>
            <Img
              src={staticFile('ai_tax/assets/real_images/semiconductor_cleanroom_hd.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
        </Sequence>"""

fix2_p2_new = """        {/* Real HD Cleanroom Photography */}
        <Sequence from={400} durationInFrames={400}>
          <RapidPhotoTickSequence
            totalFrames={400}
            framesPerPhoto={20}
            photos={[
              'ai_tax/assets/real_images/semiconductor_cleanroom_hd.jpg',
              'ai_tax/assets/real_images/samsung_headquarters_hd.jpg',
            ]}
          />
          <EditorialChyron
            lines={["TSMC, Samsung, SK Hynix — The Only Fabs That Exist", "Each wafer takes 90 days to grow"]}
            accentColor="#00A3E0"
          />
        </Sequence>"""

content = content.replace(fix2_p2_old, fix2_p2_new)

# FIX 2 - Part 3
fix2_p3_old = """        {/* Zero-Sum Punch */}
        <Sequence from={1800} durationInFrames={200}>
          <KineticWordPunch word="ZERO-SUM" color="#FFFFFF" />
        </Sequence>"""

fix2_p3_new = """        {/* Zero-Sum Punch */}
        <Sequence from={1800} durationInFrames={200}>
          <Video src={staticFile('ai_tax/assets/footage/tsmc_wafer_stacking_hbm.mp4')} startFrom={900} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }} />
          <KineticWordPunch word="ZERO-SUM" color="#FFFFFF" transparentBg={true} />
        </Sequence>"""

content = content.replace(fix2_p3_old, fix2_p3_new)

# FIX 3
fix3_old = """        {/* Lawsuit Filing */}
        <Sequence from={400} durationInFrames={500}>
          <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
            <DocumentHighlighter
              text="Garciaguirre v. Samsung Electronics — N.D. Cal. Filed June 25, 2026"
              color="#F59E0B"
              startFrame={0}
              width={900}
            />
            <EditorialChyron
              lines={[
                "Sherman Antitrust Act — Section 1",
                "Allegation: Coordinated restriction of consumer memory supply"
              ]}
              accentColor="#991B1B"
            />
          </AbsoluteFill>
        </Sequence>"""

fix3_new = """        {/* Lawsuit Filing */}
        <Sequence from={400} durationInFrames={500}>
          <AbsoluteFill>
            <Img
              src={staticFile('ai_tax/assets/real_images/doj_antitrust_hd.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.30 }}
            />
          </AbsoluteFill>
          <DocumentHighlighter
            text="Garciaguirre v. Samsung Electronics — N.D. Cal. Filed June 25, 2026"
            color="#F59E0B"
            startFrame={0}
            width={900}
          />
          <EditorialChyron
            lines={['Sherman Antitrust Act — Section 1', 'Allegation: Coordinated restriction of consumer memory supply']}
            accentColor="#991B1B"
          />
        </Sequence>"""

content = content.replace(fix3_old, fix3_new)

# FIX 4
fix4_old = """        {/* Unmuted Clip 3 (Local 2380 - 2560 / Global 9840 - 10020): Cleanroom Wafer Inspection */}
        <Sequence from={2380} durationInFrames={180}>
          <Video
            src={staticFile('ai_tax/assets/footage/cleanroom_wafer_inspection.mp4')}
            startFrom={0}
            volume={1.0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <UnmutedSpeechBadge speakerName="SEMICONDUCTOR FAB" role="300mm DRAM Wafer Production" />
          <EditorialChyron
            lines={[
              "Cleanroom Wafer Inspection",
              "Advanced wafer capacity diverted to AI HBM stacks",
              "Source: Global Semiconductor Supply Chain Audit"
            ]}
            accentColor="#00A3E0"
          />
        </Sequence>

        <Sequence from={2560} durationInFrames={790}>
          <Video
            src={staticFile('ai_tax/assets/footage/ai_capex_audit_trillion.mp4')}
            startFrom={300} // t=10s * 30fps
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>"""

fix4_new = """        {/* Unmuted Clip 3 (Local 2380 - 2560 / Global 9840 - 10020): Cleanroom Wafer Inspection */}
        <Sequence from={2380} durationInFrames={450}>
          <Video
            src={staticFile('ai_tax/assets/footage/cleanroom_wafer_inspection.mp4')}
            startFrom={0}
            volume={1.0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <UnmutedSpeechBadge speakerName="SEMICONDUCTOR FAB" role="300mm DRAM Wafer Production" />
          <EditorialChyron
            lines={[
              "Cleanroom Wafer Inspection",
              "Advanced wafer capacity diverted to AI HBM stacks",
              "Source: Global Semiconductor Supply Chain Audit"
            ]}
            accentColor="#00A3E0"
          />
        </Sequence>

        <Sequence from={2830} durationInFrames={520}>
          <Video
            src={staticFile('ai_tax/assets/footage/ai_capex_audit_trillion.mp4')}
            startFrom={300} // t=10s * 30fps
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>"""

content = content.replace(fix4_old, fix4_new)

# FIX 5
fix5_old = """        {/* Real Community Protest HD Still with Kinetic Scale */}
        <Sequence from={570} durationInFrames={360}>
          <AbsoluteFill>
            <Img
              src={staticFile('ai_tax/assets/real_images/community_protest_hd.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
        </Sequence>"""

fix5_new = """        {/* Real Community Protest HD Still with Kinetic Scale */}
        <Sequence from={570} durationInFrames={360}>
          <RapidPhotoTickSequence
            totalFrames={360}
            framesPerPhoto={22}
            photos={[
              'ai_tax/assets/real_images/community_protest_hd.jpg',
              'ai_tax/assets/real_images/india_water_crisis_hd.jpg',
              'ai_tax/assets/real_images/power_grid_transmission_hd.jpg',
            ]}
          />
          <EditorialChyron
            lines={['142 Community Protests Across 42 US States', '$68 Billion in AI Data Center Projects Blocked']}
            accentColor="#991B1B"
          />
        </Sequence>"""

content = content.replace(fix5_old, fix5_new)

# FIX 6
fix6_old = """        {/* Cinematic Global Tech Pullback Final Words */}
        <Sequence from={460} durationInFrames={860}>
          <Video
            src={staticFile('ai_tax/assets/footage/global_tech_pullback.mp4')}
            startFrom={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>"""

fix6_new = """        {/* Cinematic Global Tech Pullback Final Words */}
        {/* First 211 frames: global_tech_pullback.mp4 (full clip) */}
        <Sequence from={460} durationInFrames={211}>
          <Video src={staticFile('ai_tax/assets/footage/global_tech_pullback.mp4')} startFrom={0} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Sequence>
        {/* Remaining 649 frames: india_datacenter_water_scarcity.mp4 from a different timestamp */}
        <Sequence from={671} durationInFrames={649}>
          <Video src={staticFile('ai_tax/assets/footage/india_datacenter_water_scarcity.mp4')} startFrom={900} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <EditorialChyron
            lines={['The AI infrastructure bill is already on your doorstep', 'Dreams Untold — Special Investigation']}
            accentColor="#FF6B4A"
          />
        </Sequence>"""

content = content.replace(fix6_old, fix6_new)


# FIX 7
fix7_old = """        {/* 760 Billion Capex Reveal over Bloomberg Hyperscaler Infrastructure */}
        <Sequence from={1380} durationInFrames={1580}>
          <Video
            src={staticFile('ai_tax/assets/footage/bloomberg_hyperscale_capex.mp4')}
            startFrom={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <EditorialChyron
            lines={[
              "$760,000,000,000",
              "Big Tech AI infrastructure spend in 2026 alone",
              "Bigger than the GDP of the Netherlands or Switzerland"
            ]}
            accentColor="#D97706"
          />
        </Sequence>"""

fix7_new = """        {/* 760 Billion Capex Reveal over Bloomberg Hyperscaler Infrastructure */}
        <Sequence from={1380} durationInFrames={1350}>
          <Video
            src={staticFile('ai_tax/assets/footage/bloomberg_hyperscale_capex.mp4')}
            startFrom={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <EditorialChyron
            lines={[
              "$760,000,000,000",
              "Big Tech AI infrastructure spend in 2026 alone",
              "Bigger than the GDP of the Netherlands or Switzerland"
            ]}
            accentColor="#D97706"
          />
        </Sequence>
        <Sequence from={2730} durationInFrames={230}>
          <Video src={staticFile('ai_tax/assets/footage/supply_chain_silicon_fab.mp4')} startFrom={300} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Sequence>"""

content = content.replace(fix7_old, fix7_new)


# FIX 8
fix8_old = """        {/* Power Grid Real HD Stills Montage */}
        <Sequence from={1170} durationInFrames={800}>
          <RapidPhotoTickSequence
            totalFrames={800}
            framesPerPhoto={30}
            photos={[
              'ai_tax/assets/real_images/power_grid_transmission_hd.jpg',
              'ai_tax/assets/real_images/power_substation_hd.jpg',
            ]}
          />
        </Sequence>"""

fix8_new = """        {/* Power Grid Real HD Stills Montage */}
        <Sequence from={1170} durationInFrames={800}>
          <RapidPhotoTickSequence
            totalFrames={800}
            framesPerPhoto={30}
            photos={[
              'ai_tax/assets/real_images/power_grid_transmission_hd.jpg',
              'ai_tax/assets/real_images/power_substation_hd.jpg',
              'ai_tax/assets/real_images/smart_electricity_meter_hd.jpg',
              'ai_tax/assets/real_images/datacenter_exterior_hd.jpg',
            ]}
          />
        </Sequence>"""

content = content.replace(fix8_old, fix8_new)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Replacement complete.")
