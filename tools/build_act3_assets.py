import subprocess
import os
import json
import time

MASTER_BLOOMBERG = r"C:\Users\dell\.gemini\antigravity\brain\55d9e62b-7237-4c29-beb0-81e0b51d4f83\scratch\gta6_bloomberg_master.mp4.webm"
TRAILER_4K = r"scratch/gta6/rockstar_gta6_trailer1.mp4.webm"

os.makedirs("scratch/gta6", exist_ok=True)
os.makedirs("public/gta6/assets/audio", exist_ok=True)
os.makedirs("public/gta6/assets/footage", exist_ok=True)

# ==============================================================================
# 1. GENERATE ACT 3 VOICEOVER TRACKS
# ==============================================================================
VO_SCENES = [
    {
        "id": "vo_act3_scene1_cost_crisis",
        "text": "The games industry has come down from the artificial highs of the pandemic and zero interest rates. In their wake sits a brutal economic hangover. While Microsoft completed its sixty nine billion dollar acquisition of Activision Blizzard, development costs for high fidelity blockbusters quietly quadrupled. But production output collapsed. Across the industry, more than thirty thousand developers were laid off in just three years as studios realized that mediocre releases are no longer survivable."
    },
    {
        "id": "vo_act3_scene2_nuclear_wager",
        "text": "Crushing production budgets have cleaved the entire entertainment sector in two. One path is retreat, developing smaller, lower risk titles with tighter scope. The other is the nuclear wager, staking the entire balance sheet of a corporation on a single household superpower. Grand Theft Auto Six is the ultimate manifestation of that wager. A cultural singularity so immense that it draws in millions who have not touched a game console in over a decade."
    },
    {
        "id": "vo_act3_scene3_attention_blackhole",
        "text": "That cultural pull creates an unprecedented economic blast radius. The console software market represents nearly thirty percent of all video game spending. While Sony and Microsoft pray GTA Six drives hardware upgrades, rival publishers are paralyzed by fear. There are only twenty four hours in a day, and competing titles risk having their launches completely starved of attention. Across the board, major publishers are fleeing the calendar, pulling releases months forward or delaying them deep into twenty twenty seven."
    },
    {
        "id": "vo_act3_scene4_infinite_cash_engine",
        "text": "Treating Grand Theft Auto Six as a traditional launch misses the entire architecture of Rockstar's empire. The game that arrives in twenty twenty six is merely the entry ticket. The real long term economic titan arrives a year later with multiplayer. For thirteen consecutive years, GTA Online generated half a billion dollars in pure profit annually like clockwork. That is why Take Two could afford twelve years of uncompromising development."
    },
    {
        "id": "vo_act3_scene5_final_verdict",
        "text": "Grand Theft Auto Six is more than entertainment. It is a two billion dollar stress test on modern creative capitalism. If it succeeds, Rockstar proves that uncompromising artistic obsession still commands the world's attention. If it stumbles, it exposes the structural limits of an industry running out of runway. The curtain rises on Leonida. And the world is watching."
    }
]

def generate_voiceover(scene_id, text):
    raw_mp3 = f"scratch/gta6/{scene_id}_raw.mp3"
    norm_wav = f"public/gta6/assets/audio/{scene_id}.wav"
    
    # Check if already generated and valid
    if os.path.exists(norm_wav) and os.path.getsize(norm_wav) > 100000:
        res = subprocess.run([
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", norm_wav
        ], capture_output=True, text=True)
        dur = float(res.stdout.strip())
        frames = int(round(dur * 30))
        print(f"  [Cached] {scene_id}: {dur:.2f}s ({frames} frames)")
        return dur, frames

    # Try Andrew first, fallback to Christopher if timeout
    generated = False
    for voice in ["en-US-AndrewMultilingualNeural", "en-US-ChristopherNeural"]:
        try:
            print(f"  Generating {scene_id} with {voice}...")
            subprocess.run([
                "edge-tts", "--text", text,
                "--voice", voice, "--rate", "+3%",
                "--write-media", raw_mp3
            ], timeout=15, check=True, capture_output=True)
            if os.path.exists(raw_mp3) and os.path.getsize(raw_mp3) > 1000:
                generated = True
                break
        except Exception as e:
            print(f"    Voice {voice} failed/timed out, attempting next...")
            time.sleep(1)
            
    if not generated:
        raise RuntimeError(f"Failed to generate TTS for {scene_id}")

    # Normalize to broadcast standard -14 LUFS 48kHz stereo WAV
    subprocess.run([
        "ffmpeg", "-i", raw_mp3,
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
        "-ar", "48000", "-ac", "2",
        norm_wav, "-y"
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

    res = subprocess.run([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", norm_wav
    ], capture_output=True, text=True)
    dur = float(res.stdout.strip())
    frames = int(round(dur * 30))
    print(f"  {scene_id}: {dur:.2f}s ({frames} frames @ 30fps)")
    return dur, frames

vo_durations = {}
print("=== 1. GENERATING ACT 3 VOICEOVER TRACKS ===")
for sc in VO_SCENES:
    dur, frames = generate_voiceover(sc["id"], sc["text"])
    vo_durations[sc["id"]] = {"dur": dur, "frames": frames}

# ==============================================================================
# 2. EXTRACT UNMUTED PRIMARY SOUNDBITES WITH HEADROOM & CLEAN CROP
# ==============================================================================
print("\n=== 2. EXTRACTING ACT 3 UNMUTED SOUNDBITES ===")
BLOOMBERG_CROP = "crop=960:540:160:70,scale=1920:1080:flags=lanczos"

SOUNDBITES = [
    {
        "id": "sb6_schreier_lapsed",
        "ss": 509.0,
        "dur": 10.25,
        "video_out": "public/gta6/assets/footage/sb6_schreier_lapsed.mp4",
        "audio_out": "public/gta6/assets/audio/sb6_schreier_lapsed.wav"
    },
    {
        "id": "sb7_analyst_calendar",
        "ss": 562.8,
        "dur": 8.0,
        "video_out": "public/gta6/assets/footage/sb7_analyst_calendar.mp4",
        "audio_out": "public/gta6/assets/audio/sb7_analyst_calendar.wav"
    },
    {
        "id": "sb8_schreier_gta7",
        "ss": 651.2,
        "dur": 11.0,
        "video_out": "public/gta6/assets/footage/sb8_schreier_gta7.mp4",
        "audio_out": "public/gta6/assets/audio/sb8_schreier_gta7.wav"
    }
]

sb_durations = {}
for sb in SOUNDBITES:
    # 1. Transcode fastdecode 1080p video with -r 30
    cmd_v = [
        "ffmpeg", "-ss", str(sb["ss"]), "-i", MASTER_BLOOMBERG,
        "-t", str(sb["dur"]),
        "-vf", BLOOMBERG_CROP,
        "-r", "30",
        "-c:v", "libx264", "-preset", "veryfast", "-tune", "fastdecode",
        "-bf", "0", "-g", "30", "-crf", "18", "-pix_fmt", "yuv420p",
        "-an", "-y", sb["video_out"]
    ]
    subprocess.run(cmd_v, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    
    # 2. Extract and normalize audio strictly to -14 LUFS 48kHz stereo WAV
    cmd_a = [
        "ffmpeg", "-ss", str(sb["ss"]), "-i", MASTER_BLOOMBERG,
        "-t", str(sb["dur"]),
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
        "-ar", "48000", "-ac", "2",
        sb["audio_out"], "-y"
    ]
    subprocess.run(cmd_a, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    
    res = subprocess.run([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=nb_frames,duration",
        "-of", "default=noprint_wrappers=1", sb["video_out"]
    ], capture_output=True, text=True)
    sb_durations[sb["id"]] = res.stdout.strip()
    print(f"  {sb['id']}: {res.stdout.strip()}")

# ==============================================================================
# 3. TRANSCODE 11 UNIQUE 1080P B-ROLL CLIPS WITH -r 30 (ZERO DUPLICATES)
# ==============================================================================
print("\n=== 3. TRANSCODING 11 UNIQUE ACT 3 B-ROLL CLIPS ===")
BROLLS = [
    # 4K Trailer Unique Slices
    {
        "id": "act3_broll_01_store_robbery",
        "src": TRAILER_4K, "ss": 85.0, "dur": 4.5,
        "crop": "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2"
    },
    {
        "id": "act3_broll_02_night_highway_aerial",
        "src": TRAILER_4K, "ss": 32.0, "dur": 5.0,
        "crop": "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2"
    },
    {
        "id": "act3_broll_03_beach_crowd_aerial",
        "src": TRAILER_4K, "ss": 18.0, "dur": 5.0,
        "crop": "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2"
    },
    {
        "id": "act3_broll_04_cheetah_patrol",
        "src": TRAILER_4K, "ss": 44.0, "dur": 4.5,
        "crop": "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2"
    },
    {
        "id": "act3_broll_05_mud_marsh_atv",
        "src": TRAILER_4K, "ss": 56.0, "dur": 4.5,
        "crop": "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2"
    },
    {
        "id": "act3_broll_11_vice_pink_sunset_logo",
        "src": TRAILER_4K, "ss": 87.5, "dur": 3.5,
        "crop": "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2"
    },
    # Bloomberg Authentic Charts & Telemetry (100% Face-Free)
    {
        "id": "act3_broll_06_microsoft_activision",
        "src": MASTER_BLOOMBERG, "ss": 403.0, "dur": 5.0,
        "crop": BLOOMBERG_CROP
    },
    {
        "id": "act3_broll_07_dev_cost_climb",
        "src": MASTER_BLOOMBERG, "ss": 464.0, "dur": 5.5,
        "crop": BLOOMBERG_CROP
    },
    {
        "id": "act3_broll_08_take_two_shares",
        "src": MASTER_BLOOMBERG, "ss": 379.0, "dur": 5.5,
        "crop": BLOOMBERG_CROP
    },
    {
        "id": "act3_broll_09_life_is_strange_indie",
        "src": MASTER_BLOOMBERG, "ss": 488.0, "dur": 5.0,
        "crop": BLOOMBERG_CROP
    },
    {
        "id": "act3_broll_10_console_ecosystem",
        "src": MASTER_BLOOMBERG, "ss": 525.0, "dur": 5.5,
        "crop": BLOOMBERG_CROP
    }
]

for br in BROLLS:
    out_mp4 = f"public/gta6/assets/footage/{br['id']}.mp4"
    cmd = [
        "ffmpeg", "-ss", str(br["ss"]), "-i", br["src"],
        "-t", str(br["dur"]),
        "-vf", br["crop"],
        "-r", "30",
        "-c:v", "libx264", "-preset", "veryfast", "-tune", "fastdecode",
        "-bf", "0", "-g", "30", "-crf", "18", "-pix_fmt", "yuv420p",
        "-an", "-y", out_mp4
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    res = subprocess.run([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=nb_frames",
        "-of", "default=noprint_wrappers=1:nokey=1", out_mp4
    ], capture_output=True, text=True)
    print(f"  {br['id']}: {res.stdout.strip()} frames")

with open("scratch/gta6/act3_durations.json", "w") as f:
    json.dump({"vo": vo_durations, "sb": sb_durations}, f, indent=2)

print("\n=== ALL ACT 3 ASSETS CREATED SUCCESSFULLY! ===")
