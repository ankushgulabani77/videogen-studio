import json, os

# Manifest of all verified soundbites
with open("scratch_recut_manifest.json") as f:
    sb_manifest = {item["id"]: item for item in json.load(f)}

# VO durations in frames @ 30fps
VO_FRAMES = {
    "vo_00_trailer_hook": 1584,
    "vo_01_monopoly_scale": 1601,
    "vo_02_intel_boeing_warning": 1346,
    "vo_03_reform_school": 797,
    "vo_04_cuda_bet": 826,
    "vo_05_stock_crash_alexnet": 1675,
    "vo_06_china_math": 554,
    "vo_07_rd_flywheel": 950,
    "vo_08_smuggling_myth": 730,
    "vo_09_fifty_reports": 1431,
    "vo_10_steve_jobs_warning": 600,
    "vo_11_blackwell_engineering": 1568,
    "vo_12_final_verdict": 672,
}

items = []
current_frame = 0

def add_shot(shot_id, title, shot_type, frames, badge, is_unmuted=False, video=None, audio=None, speaker=None, subtitle=None, motion_component=None, motion_frames=115, audio_start_frame=0):
    global current_frame
    item = {
        "id": shot_id,
        "title": title,
        "type": shot_type,
        "frames": frames,
        "start_frame": current_frame,
        "end_frame": current_frame + frames,
        "badge": badge,
        "is_unmuted": is_unmuted,
    }
    if video:
        item["video"] = video
    if audio:
        item["audio"] = audio
        if audio_start_frame > 0:
            item["audio_start_frame"] = audio_start_frame
    if speaker:
        item["speaker"] = speaker
    if subtitle:
        item["subtitle"] = subtitle
    if motion_component:
        item["motion_component"] = motion_component
        item["motion_frames"] = motion_frames
    
    items.append(item)
    current_frame += frames
    return item

# =========================================================================
# ACT 0: THE TRAILER HOOK (THE SUCCESSION AMBUSH)
# =========================================================================
# 1. Pitch Black Classified Tease
add_shot(
    shot_id="hook_01_classified",
    title="Classified Department of Commerce Notice",
    shot_type="broll_vo",
    frames=60,
    badge="U.S. DEPT OF COMMERCE · RESTRICTED ACCESS",
    video="broll_nvidia_hq.mp4",
)

# 2. Bloomberg Breaking News Firestorm (13.18s = 395 frames)
sb1 = sb_manifest["sb_01a_oust"]
add_shot(
    shot_id="hook_02_sb_oust",
    title="Bloomberg Breaking: Succession Firestorm",
    shot_type="video_soundbite",
    frames=sb1["frames"],
    badge="LIVE BROADCAST · BLOOMBERG SURVEILLANCE",
    is_unmuted=True,
    video="sb_01a_oust.mp4",
    audio="sb_01a_oust.wav",
    speaker="Bloomberg News Anchor",
    subtitle=sb1["text"]
)

# 3. Paris Flashbulbs
add_shot(
    shot_id="hook_03_paris_flash",
    title="Paris AI Summit Arrival",
    shot_type="video_broll",
    frames=60,
    badge="PARIS AI SUMMIT · PRESS ARRIVAL",
    video="broll_paris_arrival.mp4",
)

# 4. Emily Chang Chinese Espionage Allegation (6.26s = 188 frames)
sb1b = sb_manifest["sb_01b_spy"]
add_shot(
    shot_id="hook_04_sb_spy",
    title="The Chinese Espionage & Smuggling Allegation",
    shot_type="video_soundbite",
    frames=sb1b["frames"],
    badge="INVESTIGATIVE REPORT · BLOOMBERG ORIGINALS",
    is_unmuted=True,
    video="sb_01b_spy.mp4",
    audio="sb_01b_spy.wav",
    speaker="Emily Chang",
    subtitle=sb1b["text"]
)

# 5. Bloomberg -$312B Stock Crash
add_shot(
    shot_id="hook_05_crash_flash",
    title="Market Impact: -$312B Wipeout",
    shot_type="video_broll",
    frames=60,
    badge="MARKET TELEMETRY · -$312B SINGLE-DAY CRASH",
    video="broll_bloomberg_crash.mp4",
)

# 6. Jensen Huang in Paris: AI Agents Emergence (9.38s = 282 frames)
sb2 = sb_manifest["sb_02_paris_agents"]
add_shot(
    shot_id="hook_06_sb_paris_agents",
    title="Jensen Huang on Stage in Paris: AI Agents",
    shot_type="video_soundbite",
    frames=sb2["frames"],
    badge="AUTHENTIC RECORDING · PARIS AI SUMMIT",
    is_unmuted=True,
    video="sb_02_paris_agents.mp4",
    audio="sb_02_paris_agents.wav",
    speaker="Jensen Huang",
    subtitle=sb2["text"]
)

# 7. Jensen Huang on Being Fired / Succession (8.51s = 255 frames)
sb7 = sb_manifest["sb_07a_fired"]
add_shot(
    shot_id="hook_07_sb_fired",
    title="Jensen Huang: Just As I Can Be Fired",
    shot_type="video_soundbite",
    frames=sb7["frames"],
    badge="AUTHENTIC RECORDING · BLOOMBERG PARIS INTERVIEW",
    is_unmuted=True,
    video="sb_07a_fired.mp4",
    audio="sb_07a_fired.wav",
    speaker="Jensen Huang",
    subtitle=sb7["text"]
)

# 8. Heartbeat Silence
add_shot(
    shot_id="hook_08_heartbeat_silence",
    title="Heartbeat Detected // Dead Silence",
    shot_type="broll_vo",
    frames=60,
    badge="HEARTBEAT DETECTED · ZERO COMPUTE FALLBACK",
    video="broll_cleanroom_silicon.mp4",
)

# 9. VO 00 Trailer Hook & 3D Confidential Dossier (1584 frames total)
# Shot 9A: 3D Dossier opening (115 frames) -> cuts to Nvidia HQ (335 frames) = 450 frames
add_shot(
    shot_id="hook_09a_dossier",
    title="The Palace Coup Dossier",
    shot_type="motion_vo",
    frames=450,
    badge="THE PALACE COUP DOSSIER · DEPT OF COMMERCE",
    motion_component="TactileDossier3D",
    motion_frames=115,
    video="broll_nvidia_hq.mp4",
    audio="vo_00_trailer_hook.wav",
    audio_start_frame=0
)
# Shot 9B: Cleanroom Lithography (380 frames)
add_shot(
    shot_id="hook_09b_cleanroom",
    title="TSMC Cleanroom Lithography Drift",
    shot_type="broll_vo",
    frames=380,
    badge="TSMC FAB 18 · 3NM LITHOGRAPHY",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_00_trailer_hook.wav",
    audio_start_frame=450
)
# Shot 9C: Blackwell NVLink Racks (400 frames)
add_shot(
    shot_id="hook_09c_blackwell",
    title="Blackwell GB200 Datacenter Infrastructure",
    shot_type="broll_vo",
    frames=400,
    badge="DATACENTER TELEMETRY · GB200 NVL72 RACKS",
    video="broll_blackwell_rack.mp4",
    audio="vo_00_trailer_hook.wav",
    audio_start_frame=830
)
# Shot 9D: Executive Crowd & Ovation (354 frames)
add_shot(
    shot_id="hook_09d_crowd",
    title="Executive Keynote Ovation",
    shot_type="broll_vo",
    frames=354,
    badge="NVIDIA ARCHIVE · GLOBAL DEVELOPER ECOSYSTEM",
    video="broll_crowd_applause.mp4",
    audio="vo_00_trailer_hook.wav",
    audio_start_frame=1230
)

# 10. Trailer Title Slam
add_shot(
    shot_id="hook_10_title_slam",
    title="The Jensen Trap: Master Documentary Title Slam",
    shot_type="video_broll",
    frames=180,
    badge="DREAMS UNTOLD INVESTIGATIVE REPORT · TITLE REVEAL",
    video="broll_cleanroom_silicon.mp4",
)

# =========================================================================
# ACT 1: THE MONOPOLY SCALE & WHY WALL STREET WANTS HIM OUT (vo_01 & vo_02)
# =========================================================================
# vo_01_monopoly_scale: 1601 frames total
# Shot 11: Dave2D Spec Table (115 f) -> Cleanroom silicon (285 f) = 400 frames
add_shot(
    shot_id="act1_01_monopoly_specs",
    title="Nvidia Central Bank of Compute Spec Breakdown",
    shot_type="motion_vo",
    frames=400,
    badge="MARKET CAPITALIZATION · $3.6 TRILLION COMPUTE MONOPOLY",
    motion_component="Dave2DTranslucentTable",
    motion_frames=115,
    video="broll_cleanroom_silicon.mp4",
    audio="vo_01_monopoly_scale.wav",
    audio_start_frame=0
)
# Shot 12: Blackwell Server Racks (400 frames)
add_shot(
    shot_id="act1_02_blackwell_infrastructure",
    title="Blackwell Datacenter Racks",
    shot_type="broll_vo",
    frames=400,
    badge="DATACENTER INFRASTRUCTURE · 130KW GB200 ARCHITECTURE",
    video="broll_blackwell_rack.mp4",
    audio="vo_01_monopoly_scale.wav",
    audio_start_frame=400
)
# Shot 13: Nvidia Headquarters Aerial (400 frames)
add_shot(
    shot_id="act1_03_nvidia_hq",
    title="Nvidia Santa Clara Voyager Headquarters",
    shot_type="broll_vo",
    frames=400,
    badge="SANTA CLARA CA · VOYAGER CAMPUS",
    video="broll_nvidia_hq.mp4",
    audio="vo_01_monopoly_scale.wav",
    audio_start_frame=800
)
# Shot 14: Developer Ovation (401 frames)
add_shot(
    shot_id="act1_04_developer_monopoly",
    title="Global Developer Ecosystem Lock-In",
    shot_type="broll_vo",
    frames=401,
    badge="CUDA LOCK-IN · 5 MILLION ACTIVE DEVELOPERS",
    video="broll_crowd_applause.mp4",
    audio="vo_01_monopoly_scale.wav",
    audio_start_frame=1200
)

# vo_02_intel_boeing_warning: 1346 frames total
# Shot 15: Cleanroom Lithography (420 frames)
add_shot(
    shot_id="act1_05_intel_warning",
    title="The Intel & Boeing Cautionary Tale",
    shot_type="broll_vo",
    frames=420,
    badge="HISTORICAL ANALYSIS · THE COST OF FOUNDER REMOVAL",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_02_intel_boeing_warning.wav",
    audio_start_frame=0
)
# Shot 16: Bloomberg Crash Telemetry (300 frames)
add_shot(
    shot_id="act1_06_crash_warning",
    title="Wall Street Succession Panic",
    shot_type="broll_vo",
    frames=300,
    badge="MARKET RISK · SHAREHOLDER CAPITAL DESTRUCTION",
    video="broll_bloomberg_crash.mp4",
    audio="vo_02_intel_boeing_warning.wav",
    audio_start_frame=420
)
# Shot 17: Blackwell Server Racks (400 frames)
add_shot(
    shot_id="act1_07_blackwell_warning",
    title="Engineering Fragility",
    shot_type="broll_vo",
    frames=400,
    badge="HARDWARE TELEMETRY · 72 GPU UNIFIED COPPER FABRIC",
    video="broll_blackwell_rack.mp4",
    audio="vo_02_intel_boeing_warning.wav",
    audio_start_frame=720
)
# Shot 18: Nvidia HQ Close (226 frames)
add_shot(
    shot_id="act1_08_hq_conclusion",
    title="Voyager Campus Engineering Governance",
    shot_type="broll_vo",
    frames=226,
    badge="GOVERNANCE TELEMETRY · ZERO SUITE BUREAUCRACY",
    video="broll_nvidia_hq.mp4",
    audio="vo_02_intel_boeing_warning.wav",
    audio_start_frame=1120
)

# =========================================================================
# ACT 2: THE DISHWASHER MENTALITY (vo_03, sb_03, vo_04, vo_05)
# =========================================================================
# vo_03_reform_school: 797 frames total
# Shot 19: Oneida Reform School & Humiliation (400 frames)
add_shot(
    shot_id="act2_01_reform_school",
    title="Oneida Reform School & Cleaning Toilets",
    shot_type="broll_vo",
    frames=400,
    badge="BIOGRAPHICAL ARCHIVE · ONEIDA BAPTIST INSTITUTE (1973)",
    video="broll_nvidia_hq.mp4",
    audio="vo_03_reform_school.wav",
    audio_start_frame=0
)
# Shot 20: Denny's Dishwasher Shift (397 frames)
add_shot(
    shot_id="act2_02_dennys_dishwasher",
    title="Denny's Dishwasher & Booth 4 Founding",
    shot_type="broll_vo",
    frames=397,
    badge="FOUNDING ARCHIVE · DENNY'S SAN JOSE (1993)",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_03_reform_school.wav",
    audio_start_frame=400
)

# Soundbite 03: Stanford GSB Dishwasher (17.45s = 524 frames)
sb3 = sb_manifest["sb_03_dishwasher"]
add_shot(
    shot_id="act2_03_sb_dishwasher",
    title="Jensen Huang: I Cleaned More Toilets Than All of You Combined",
    shot_type="video_soundbite",
    frames=sb3["frames"],
    badge="AUTHENTIC RECORDING · STANFORD GSB KEYNOTE",
    is_unmuted=True,
    video="sb_03_dishwasher.mp4",
    audio="sb_03_dishwasher.wav",
    speaker="Jensen Huang",
    subtitle=sb3["text"]
)

# vo_04_cuda_bet: 826 frames total
# Shot 22: Financial Flowchart HUD (115 f) -> Cleanroom (305 f) = 420 frames
add_shot(
    shot_id="act2_04_cuda_financial",
    title="The $500M Annual CUDA Tax",
    shot_type="motion_vo",
    frames=420,
    badge="FINANCIAL ANALYSIS · $500M ANNUAL CUDA TAX (2006-2012)",
    motion_component="FinancialFlowchartHUD",
    motion_frames=115,
    video="broll_cleanroom_silicon.mp4",
    audio="vo_04_cuda_bet.wav",
    audio_start_frame=0
)
# Shot 23: Cleanroom Fab 18 (406 frames)
add_shot(
    shot_id="act2_05_cuda_fab",
    title="Silicon Lithography & CUDA Cores",
    shot_type="broll_vo",
    frames=406,
    badge="TSMC ARCHIVE · HARDWARE SILICON FABRICATION",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_04_cuda_bet.wav",
    audio_start_frame=420
)

# vo_05_stock_crash_alexnet: 1675 frames total
# Shot 24: Bloomberg 80% Crash (300 frames)
add_shot(
    shot_id="act2_06_crash_depths",
    title="The 80% Shareholder Wipeout",
    shot_type="broll_vo",
    frames=300,
    badge="MARKET TELEMETRY · 2008 CRASH (-80% RETRACE)",
    video="broll_bloomberg_crash.mp4",
    audio="vo_05_stock_crash_alexnet.wav",
    audio_start_frame=0
)
# Shot 25: TSMC Silicon (420 frames)
add_shot(
    shot_id="act2_07_silicon_survival",
    title="Betting The Entire Balance Sheet on Compute",
    shot_type="broll_vo",
    frames=420,
    badge="BALANCE SHEET CONVICTION · ZERO COMMODITY GPU PIVOT",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_05_stock_crash_alexnet.wav",
    audio_start_frame=300
)
# Shot 26: AlexNet 2012 Supercomputing Breakthrough (450 frames)
add_shot(
    shot_id="act2_08_alexnet_breakthrough",
    title="AlexNet 2012 Neural Network Breakthrough",
    shot_type="broll_vo",
    frames=450,
    badge="AI ARCHIVE · ALEXNET (2012) NEURAL REVOLUTION",
    video="broll_blackwell_rack.mp4",
    audio="vo_05_stock_crash_alexnet.wav",
    audio_start_frame=720
)
# Shot 27: Standing Ovation (505 frames)
add_shot(
    shot_id="act2_09_developer_triumph",
    title="The Architect Who Never Folded",
    shot_type="broll_vo",
    frames=505,
    badge="INDUSTRY TRIUMPH · THE ARCHITECT WHO NEVER FOLDED",
    video="broll_crowd_applause.mp4",
    audio="vo_05_stock_crash_alexnet.wav",
    audio_start_frame=1170
)

# =========================================================================
# ACT 3: THE GEOPOLITICAL INTERROGATION (sb_04, sb_05, vo_06, vo_07, vo_08)
# =========================================================================
# Soundbite 04: Emily Chang China Interrogation (4.13s = 124 frames)
sb4 = sb_manifest["sb_04_china"]
add_shot(
    shot_id="act3_01_sb_china_emily",
    title="Emily Chang: They're Not Our Enemies",
    shot_type="video_soundbite",
    frames=sb4["frames"],
    badge="AUTHENTIC RECORDING · PARIS AI SUMMIT",
    is_unmuted=True,
    video="sb_04_china.mp4",
    audio="sb_04_china.wav",
    speaker="Emily Chang",
    subtitle=sb4["text"]
)

# Soundbite 05: Jensen Huang China Prosperity (15.22s = 457 frames)
sb5 = sb_manifest["sb_05_prosperity"]
add_shot(
    shot_id="act3_02_sb_prosperity",
    title="Jensen Huang: We Should Respect That Aspiration",
    shot_type="video_soundbite",
    frames=sb5["frames"],
    badge="AUTHENTIC RECORDING · PARIS AI SUMMIT",
    is_unmuted=True,
    video="sb_05_prosperity.mp4",
    audio="sb_05_prosperity.wav",
    speaker="Jensen Huang",
    subtitle=sb5["text"]
)

# vo_06_china_math: 554 frames total
# Shot 30: Dave2D Translucent Spec Table (115 f) -> Paris Arrival (439 f) = 554 frames
add_shot(
    shot_id="act3_03_china_revenue_math",
    title="The China Revenue Reality Check",
    shot_type="motion_vo",
    frames=554,
    badge="FINANCIAL DOSSIER · CHINA REVENUE: 22% -> 9% (2024)",
    motion_component="Dave2DTranslucentTable",
    motion_frames=115,
    video="broll_paris_arrival.mp4",
    audio="vo_06_china_math.wav",
    audio_start_frame=0
)

# vo_07_rd_flywheel: 950 frames total
# Shot 31: Cleanroom Silicon R&D (450 frames)
add_shot(
    shot_id="act3_04_rd_flywheel",
    title="The $13B Annual R&D Warchest",
    shot_type="broll_vo",
    frames=450,
    badge="R&D DEFENSE · $13B ANNUAL COMPUTE R&D WARCHEST",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_07_rd_flywheel.wav",
    audio_start_frame=0
)
# Shot 32: Blackwell Rack Engineering (500 frames)
add_shot(
    shot_id="act3_05_silicon_supremacy",
    title="Out-Innovating The Export Bans",
    shot_type="broll_vo",
    frames=500,
    badge="SILICON DEFENSE · KEEPING AMERICAN CHIPS 1 STEP AHEAD",
    video="broll_blackwell_rack.mp4",
    audio="vo_07_rd_flywheel.wav",
    audio_start_frame=450
)

# vo_08_smuggling_myth: 730 frames total
# Shot 33: Datacenter Blackwell Racks (400 frames)
add_shot(
    shot_id="act3_06_smuggling_myth",
    title="Debunking The 2-Chip Smuggling Myth",
    shot_type="broll_vo",
    frames=400,
    badge="FORENSIC INVESTIGATION · THE 100,000-GPU CLUSTER REALITY",
    video="broll_blackwell_rack.mp4",
    audio="vo_08_smuggling_myth.wav",
    audio_start_frame=0
)
# Shot 34: TSMC Lithography (330 frames)
add_shot(
    shot_id="act3_07_physics_law",
    title="Why Two Smuggled GPUs Train Zero Frontier Models",
    shot_type="broll_vo",
    frames=330,
    badge="PHYSICAL CONSTRAINTS · 100KW POWER & OPTICAL FABRIC LOCK",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_08_smuggling_myth.wav",
    audio_start_frame=400
)

# =========================================================================
# ACT 4: THE 50 DIRECT REPORTS & ANTI-BUREAUCRACY DOCTRINE (sb_06, vo_09, vo_10)
# =========================================================================
# Soundbite 06: Stanford GSB 50 Direct Reports (18.42s = 553 frames)
sb6 = sb_manifest["sb_06_directreports"]
add_shot(
    shot_id="act4_01_sb_directreports",
    title="Jensen Huang: Why I Have 50 Direct Reports & Zero 1-on-1s",
    shot_type="video_soundbite",
    frames=sb6["frames"],
    badge="AUTHENTIC RECORDING · STANFORD GSB KEYNOTE",
    is_unmuted=True,
    video="sb_06_directreports.mp4",
    audio="sb_06_directreports.wav",
    speaker="Jensen Huang",
    subtitle=sb6["text"]
)

# vo_09_fifty_reports: 1431 frames total
# Shot 36: Nvidia HQ Flat Org (450 frames)
add_shot(
    shot_id="act4_02_flat_org",
    title="Zero Status Hierarchy: The 50 Direct Report Machine",
    shot_type="broll_vo",
    frames=450,
    badge="ORGANIZATIONAL DOCTRINE · ZERO 1-ON-1S / RADICAL TRANSPARENCY",
    video="broll_nvidia_hq.mp4",
    audio="vo_09_fifty_reports.wav",
    audio_start_frame=0
)
# Shot 37: Cleanroom Silicon Execution (500 frames)
add_shot(
    shot_id="act4_03_speed_of_light",
    title="Operating at The Speed of Light",
    shot_type="broll_vo",
    frames=500,
    badge="DECISION VELOCITY · ERADICATING THE MIDDLE-MANAGEMENT VIRUS",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_09_fifty_reports.wav",
    audio_start_frame=450
)
# Shot 38: Blackwell Datacenter Engineering (481 frames)
add_shot(
    shot_id="act4_04_blackwell_synergy",
    title="Direct Engineering Access",
    shot_type="broll_vo",
    frames=481,
    badge="ENGINEERING INTEGRITY · NO FILTERS BETWEEN FOUNDER & SILICON",
    video="broll_blackwell_rack.mp4",
    audio="vo_09_fifty_reports.wav",
    audio_start_frame=950
)

# vo_10_steve_jobs_warning: 600 frames total
# Shot 39: Developer Applause (300 frames)
add_shot(
    shot_id="act4_05_jobs_warning",
    title="Steve Jobs & The John Sculley Disease",
    shot_type="broll_vo",
    frames=300,
    badge="HISTORICAL LESSON · THE APPLE SCULLEY COLLAPSE (1985-1997)",
    video="broll_crowd_applause.mp4",
    audio="vo_10_steve_jobs_warning.wav",
    audio_start_frame=0
)
# Shot 40: Nvidia HQ Architecture (300 frames)
add_shot(
    shot_id="act4_06_founder_dna",
    title="Why MBAs Cannot Run a Physics Machine",
    shot_type="broll_vo",
    frames=300,
    badge="GOVERNANCE VERDICT · A PHYSICIST FOUNDER CANNOT BE OUTSOURCED",
    video="broll_nvidia_hq.mp4",
    audio="vo_10_steve_jobs_warning.wav",
    audio_start_frame=300
)

# =========================================================================
# ACT 5: BLACKWELL, THE SUPERPOWER & FINAL VERDICT (vo_11, sb_08, vo_12)
# =========================================================================
# vo_11_blackwell_engineering: 1568 frames total
# Shot 41: 3D Tactical Dossier (115 f) -> Blackwell Rack (385 f) = 500 frames
add_shot(
    shot_id="act5_01_blackwell_tactile",
    title="Blackwell GB200 NVLink 72 Architecture",
    shot_type="motion_vo",
    frames=500,
    badge="ARCHITECTURAL DOSSIER · 72 GPU UNIFIED NVLINK COPPER BACKPLANE",
    motion_component="TactileDossier3D",
    motion_frames=115,
    video="broll_blackwell_rack.mp4",
    audio="vo_11_blackwell_engineering.wav",
    audio_start_frame=0
)
# Shot 42: TSMC Cleanroom Silicon (500 frames)
add_shot(
    shot_id="act5_02_cleanroom_physics",
    title="TSMC CoWoS-L Advanced Packaging",
    shot_type="broll_vo",
    frames=500,
    badge="LITHOGRAPHY MASTERY · 208 BILLION TRANSISTORS IN 1 PACKAGE",
    video="broll_cleanroom_silicon.mp4",
    audio="vo_11_blackwell_engineering.wav",
    audio_start_frame=500
)
# Shot 43: Nvidia HQ Voyager (568 frames)
add_shot(
    shot_id="act5_03_voyager_future",
    title="The Next Decade of Accelerated Compute",
    shot_type="broll_vo",
    frames=568,
    badge="COMPUTE ROADMAP · RUBIN ARCHITECTURE & PHYSICAL AI",
    video="broll_nvidia_hq.mp4",
    audio="vo_11_blackwell_engineering.wav",
    audio_start_frame=1000
)

# Soundbite 08: Caltech 2024 Commencement Superpower (25.46s = 764 frames)
sb8 = sb_manifest["sb_08_caltech"]
add_shot(
    shot_id="act5_04_sb_caltech",
    title="Jensen Huang: Pain & Suffering is My Superpower",
    shot_type="video_soundbite",
    frames=sb8["frames"],
    badge="AUTHENTIC RECORDING · CALTECH COMMENCEMENT 2024",
    is_unmuted=True,
    video="sb_08_caltech.mp4",
    audio="sb_08_caltech.wav",
    speaker="Jensen Huang",
    subtitle=sb8["text"]
)

# vo_12_final_verdict: 672 frames total
# Shot 45: Developer Ovation (350 frames)
add_shot(
    shot_id="act5_05_verdict_ovation",
    title="The Irreplaceable Founder",
    shot_type="broll_vo",
    frames=350,
    badge="FINAL VERDICT · YOU CANNOT FIRE THE HEARTBEAT",
    video="broll_crowd_applause.mp4",
    audio="vo_12_final_verdict.wav",
    audio_start_frame=0
)
# Shot 46: Nvidia Headquarters Sunset (322 frames)
add_shot(
    shot_id="act5_06_verdict_sunset",
    title="Long Live The Architect",
    shot_type="broll_vo",
    frames=322,
    badge="DREAMS UNTOLD · INVESTIGATIVE VERDICT",
    video="broll_nvidia_hq.mp4",
    audio="vo_12_final_verdict.wav",
    audio_start_frame=350
)

# 47. Channel End Screen (300 frames = 10.0s)
add_shot(
    shot_id="act5_07_channel_endscreen",
    title="Dreams Untold Channel Master End Screen",
    shot_type="video_broll",
    frames=300,
    badge="DREAMS UNTOLD (@DREAMSUNTOLDYT) · SUBSCRIBE",
    video="broll_nvidia_hq.mp4",
)

timeline_data = {
    "total_frames": current_frame,
    "fps": 30,
    "duration_seconds": round(current_frame / 30, 2),
    "items": items
}

output_path = r"c:\Users\dell\Downloads\videogen-studio\src\jensen_hit\timeline_assembly.json"
with open(output_path, "w") as f:
    json.dump(timeline_data, f, indent=2)

print(f"\n==========================================")
print(f"MASTER TIMELINE ASSEMBLY GENERATED!")
print(f"Total Shots: {len(items)}")
print(f"Total Frames: {current_frame} frames ({current_frame/30:.2f}s = {current_frame/1800:.2f} mins)")
print(f"Saved to: {output_path}")
print(f"==========================================")
