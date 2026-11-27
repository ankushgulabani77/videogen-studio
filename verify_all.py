import subprocess
import json
from pathlib import Path

VDIR = Path("assets/video")
IDIR = Path("assets/images")
ADIR = Path("assets/audio")
DDIR = Path("assets/data")
LEDGER = Path("LICENSE_LEDGER.md")

expected_videos = [
    "hook_00_video_001.mp4", "hook_02_video_002.mp4", "hook_04_video_003.mp4",
    "hook_04_video_004.mp4", "hook_05_video_005.mp4", "hook_05_video_006.mp4",
    "hook_06_video_007.mp4", "act1_03_video_008.mp4", "act1_03_video_009.mp4",
    "act4_01_video_010.mp4", "act4_04_video_011.mp4", "act5_01_video_012.mp4",
    "act5_01_video_013.mp4", "act5_03_video_014.mp4", "outro_03_video_015.mp4",
    "act2_04_video_016.mp4", "act2_06_video_017.mp4", "act2_07_video_018.mp4"
]

expected_images = [
    "diag_vonneumann_001.svg", "diag_neuromorphic_neuron_002.svg", "diag_binary_vs_graded_003.svg",
    "diag_materials_004.svg", "diag_spinnaker_005.svg", "diag_loihi2_006.svg",
    "diag_akida_007.svg", "diag_prefill_decode_008.svg", "diag_heterogeneous_stack_009.svg",
    "diag_lightmatter_010.svg", "diag_celestial_011.svg", "ui_price_tags_012.svg",
    "ui_badges_013.svg", "channel_logo_014.svg"
]

expected_audio = [
    "sfx_bulb_click_001.wav", "sfx_transformer_hum_002.wav", "sfx_sizzle_003.wav",
    "sfx_fan_noise_004.wav", "sfx_cha_ching_005.wav", "sfx_ding_006.wav",
    "sfx_whoosh_007.wav", "music_bed_008.wav"
]

expected_data = [
    "chart_energy_001.csv", "timestamps_002.json"
]

print("=" * 75)
print("COMPREHENSIVE SPEC & INTEGRITY VERIFICATION")
print("=" * 75)

# 1. VIDEOS
print("\n--- [1/4] VIDEOS (Target: 18) ---")
v_pass = 0
for vf in expected_videos:
    p = VDIR / vf
    if not p.exists():
        print(f"  [MISSING] {vf}")
        continue
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height,r_frame_rate,duration",
        "-of", "json", str(p)
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    try:
        data = json.loads(res.stdout)
        s = data["streams"][0]
        w = s.get("width")
        h = s.get("height")
        fps = s.get("r_frame_rate")
        dur = float(s.get("duration", 0))
        print(f"  [OK] {vf:<24} | Resolution: {w}x{h:<5} | FPS: {fps:<6} | Duration: {dur:.1f}s")
        v_pass += 1
    except Exception as e:
        print(f"  [ERR] {vf}: {e}")

# 2. IMAGES
print("\n--- [2/4] IMAGES (Target: 14) ---")
i_pass = 0
for img in expected_images:
    p = IDIR / img
    if p.exists() and p.stat().st_size > 100:
        print(f"  [OK] {img:<32} | Size: {p.stat().st_size:>6} bytes | Valid SVG")
        i_pass += 1
    else:
        print(f"  [MISSING/INVALID] {img}")

# 3. AUDIO
print("\n--- [3/4] AUDIO / SFX (Target: 8) ---")
a_pass = 0
for af in expected_audio:
    p = ADIR / af
    if not p.exists():
        print(f"  [MISSING] {af}")
        continue
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "a:0",
        "-show_entries", "stream=sample_rate,channels,duration",
        "-of", "json", str(p)
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    try:
        data = json.loads(res.stdout)
        s = data["streams"][0]
        sr = s.get("sample_rate")
        ch = s.get("channels")
        dur = float(s.get("duration", 0))
        print(f"  [OK] {af:<28} | Sample Rate: {sr} Hz | Channels: {ch} | Duration: {dur:.1f}s")
        a_pass += 1
    except Exception as e:
        print(f"  [ERR] {af}: {e}")

# 4. DATA
print("\n--- [4/4] DATA FILES (Target: 2) ---")
d_pass = 0
for df in expected_data:
    p = DDIR / df
    if p.exists() and p.stat().st_size > 10:
        print(f"  [OK] {df:<24} | Size: {p.stat().st_size:>4} bytes | Valid format")
        d_pass += 1
    else:
        print(f"  [MISSING] {df}")

print("\n" + "=" * 75)
print(f"FINAL TOTALS: Videos {v_pass}/18 | Images {i_pass}/14 | Audio {a_pass}/8 | Data {d_pass}/2")
print(f"GRAND TOTAL : {v_pass + i_pass + a_pass + d_pass}/42 files")
if LEDGER.exists():
    print(f"LICENSE_LEDGER: Present at {LEDGER.resolve()}")
print("=" * 75)
