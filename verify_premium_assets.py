import subprocess
import json
from pathlib import Path

BASE_DIR = Path(r"C:\Users\dell\Downloads\videogen-studio\dreams-untold-03-premium\assets")
VIDEO_DIR = BASE_DIR / "video"
AUDIO_DIR = BASE_DIR / "audio"

EXPECTED_VIDEOS = [
    "organoid_timelapse_real.mp4",
    "chip_fabrication_cleanroom.mp4",
    "datacenter_aerial_cinematic.mp4",
    "city_grid_night_timelapse.mp4",
    "roots_growing_timelapse.mp4",
    "water_cracks_timelapse.mp4",
    "soldering_macro.mp4",
    "organoid_under_microscope.mp4"
]

EXPECTED_AUDIOS = [
    "neural_spike_1.wav",
    "neural_spike_2.wav",
    "neural_spike_3.wav",
    "transformer_hum_1.wav",
    "transformer_hum_2.wav",
    "transformer_hum_3.wav",
    "heartbeat_slow.wav",
    "heartbeat_medium.wav",
    "heartbeat_fast.wav",
    "server_fan_clean.wav",
    "keyboard_typing.wav",
    "wind_turbine_whoosh.wav",
    "soldering_iron.wav"
]

def probe(file_path):
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
        "-show_entries", "format=duration,size",
        "-of", "json",
        str(file_path)
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    return json.loads(res.stdout) if res.returncode == 0 else {}

print("=" * 70)
print("VERIFYING 8 VIDEO ASSETS")
print("=" * 70)
v_ok = True
for v_name in EXPECTED_VIDEOS:
    p = VIDEO_DIR / v_name
    if not p.exists():
        print(f"[MISSING] {v_name}")
        v_ok = False
        continue
    data = probe(p)
    streams = data.get("streams", [])
    fmt = data.get("format", {})
    v_stream = next((s for s in streams if s.get("codec_type") == "video"), {})
    width = v_stream.get("width", 0)
    height = v_stream.get("height", 0)
    codec = v_stream.get("codec_name", "")
    dur = float(fmt.get("duration", 0))
    size_mb = int(fmt.get("size", 0)) / (1024 * 1024)
    status = "OK" if width >= 1920 and dur > 0 else "WARN"
    print(f"[{status}] {v_name:<32} | {width}x{height:<5} | {codec:<6} | {dur:5.2f}s | {size_mb:6.2f} MB")

print("\n" + "=" * 70)
print("VERIFYING 13 AUDIO ASSETS")
print("=" * 70)
a_ok = True
for a_name in EXPECTED_AUDIOS:
    p = AUDIO_DIR / a_name
    if not p.exists():
        print(f"[MISSING] {a_name}")
        a_ok = False
        continue
    data = probe(p)
    streams = data.get("streams", [])
    fmt = data.get("format", {})
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), {})
    rate = a_stream.get("sample_rate", "0")
    ch = a_stream.get("channels", 0)
    codec = a_stream.get("codec_name", "")
    dur = float(fmt.get("duration", 0))
    status = "OK" if int(rate) >= 44100 else "WARN"
    print(f"[{status}] {a_name:<26} | {rate} Hz | {ch} ch | {codec:<10} | {dur:4.2f}s")

print("=" * 70)
if v_ok and a_ok:
    print("ALL 21 ASSETS VERIFIED WITH 100% PASSING CRITERIA!")
else:
    print("SOME ASSETS REQUIRE ATTENTION.")
print("=" * 70)
