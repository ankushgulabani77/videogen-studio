import os
import subprocess
import time
import json
import shutil

def safe_copy(src, dst, max_retries=5):
    for i in range(max_retries):
        try:
            with open(src, 'rb') as f_in:
                data = f_in.read()
            with open(dst, 'wb') as f_out:
                f_out.write(data)
            return True
        except Exception:
            time.sleep(0.3)
    return False

OUT_AUDIO_DIR = r"D:\videogen-studio\public\claude_fable_hardware\assets\audio"
OUT_AUDIO_C = r"public\claude_fable_hardware\assets\audio"
SCRATCH_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware"

os.makedirs(OUT_AUDIO_DIR, exist_ok=True)
os.makedirs(OUT_AUDIO_C, exist_ok=True)

SRC_MATHIAS = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\05_ai_mathias_deep_pcb_cad_teardown.mp4"
SRC_RABBANY = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\04_learn_rabbany_os_and_hardware.mp4"

SOUNDBITES = [
    {
        "id": "sb_01_three_devices_proof",
        "src": SRC_MATHIAS,
        "start": "00:00:00.0",
        "dur": 13.5,
        "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
        "title": "PHYSICAL PROTOTYPE ACQUISITION",
        "badge": "AUTHENTIC RECORDING · UNMUTED SPEECH",
        "text": "Here are three devices with custom circuit boards, a USB speaker phone, a voice assistant hub, and a little virtual pet. The circuit designs, enclosures, and firmware came from Claude Fable 5.2."
    },
    {
        "id": "sb_02_zero_rework_yield",
        "src": SRC_MATHIAS,
        "start": "00:01:34.6",
        "dur": 10.1,
        "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
        "title": "FIRST-PASS REVISION 1 YIELD",
        "badge": "AUTHENTIC RECORDING · UNMUTED SPEECH",
        "text": "Diode's engineers fabricated and assembled the boards and ran the tests. The interesting result is that the digital pieces agreed closely enough to turn into a working object."
    },
    {
        "id": "sb_03_mic_trace_coupling",
        "src": SRC_MATHIAS,
        "start": "00:01:44.7",
        "dur": 16.4,
        "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
        "title": "CAPACITIVE COUPLING REVISION",
        "badge": "AUTHENTIC RECORDING · UNMUTED SPEECH",
        "text": "Look at the routing around the microphone. A digital microphone can be sensitive to neighboring circuits. Anthropic and Diode show a before and after where Fable moved traces in response to a concern about coupling. You can follow the paths in the figure as they separate."
    },
    {
        "id": "sb_04_25deg_assembly_cutaway",
        "src": SRC_MATHIAS,
        "start": "00:02:18.7",
        "dur": 14.5,
        "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
        "title": "25° SPATIAL INSERTION ANGLE",
        "badge": "AUTHENTIC RECORDING · UNMUTED SPEECH",
        "text": "Now zoom in on the speakerphone enclosure. In the cutaway, the board goes in at an angle of about 25 degrees. That matters because a board can fit inside a case on paper and still be impossible to insert once the USB connector and the retaining features are in the way."
    },
    {
        "id": "sb_05_pcb_gym_69_benchmark",
        "src": SRC_MATHIAS,
        "start": "00:03:27.6",
        "dur": 8.9,
        "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
        "title": "DIODE PCB GYM 69% VERIFICATION",
        "badge": "AUTHENTIC RECORDING · UNMUTED SPEECH",
        "text": "On Diode's internal PCB gym, Anthropic reports 69% for Fable 5.2 compared with 25% for the original Fable 5. That's the board layout task."
    },
    {
        "id": "sb_06_rabbany_price_cut",
        "src": SRC_RABBANY,
        "start": "00:03:15.0",
        "dur": 15.0,
        "speaker": "RABBANY // SYSTEMS ANALYST",
        "title": "FRONTIER API COST DISRUPTION",
        "badge": "AUTHENTIC RECORDING · UNMUTED SPEECH",
        "text": "So what does it cost? Through the API, it's $8 for a million input tokens and $40 for a million output tokens. And that's actually a price cut because Fable 5.1 was $10 and $50..."
    }
]

print("=== CUTTING AUTHENTIC UNMUTED SOUNDBITES ===")
soundbite_manifest = []

for sb in SOUNDBITES:
    raw_wav = os.path.join(SCRATCH_DIR, f"{sb['id']}_raw.wav")
    final_mp3 = os.path.join(OUT_AUDIO_DIR, f"{sb['id']}.mp3")
    final_c = os.path.join(OUT_AUDIO_C, f"{sb['id']}.mp3")
    
    # 1. Cut raw audio
    cut_cmd = [
        "ffmpeg", "-y",
        "-ss", sb["start"],
        "-i", sb["src"],
        "-t", str(sb["dur"]),
        "-vn",
        "-ar", "48000",
        "-ac", "2",
        raw_wav
    ]
    subprocess.run(cut_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    time.sleep(0.1)
    
    # 2. Normalize to -14 LUFS
    norm_cmd = [
        "ffmpeg", "-y",
        "-i", raw_wav,
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
        "-ar", "48000",
        "-b:a", "192k",
        final_mp3
    ]
    subprocess.run(norm_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    time.sleep(0.1)
    
    # Copy to project root public
    safe_copy(final_mp3, final_c)
    
    # Probe duration
    dur_cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", final_mp3]
    actual_dur = float(subprocess.check_output(dur_cmd).strip())
    frames_30 = int(round(actual_dur * 30))
    
    manifest_item = {
        "id": sb["id"],
        "audio_file": f"{sb['id']}.mp3",
        "speaker": sb["speaker"],
        "title": sb["title"],
        "badge": sb["badge"],
        "text": sb["text"],
        "duration_sec": actual_dur,
        "frames_30fps": frames_30
    }
    soundbite_manifest.append(manifest_item)
    print(f"[OK] {sb['id']}: {actual_dur:.2f}s ({frames_30} frames) - Speaker: {sb['speaker']}")

manifest_path = os.path.join(SCRATCH_DIR, "soundbite_manifest.json")
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(soundbite_manifest, f, indent=2)

# Copy manifest to public
safe_copy(manifest_path, os.path.join(OUT_AUDIO_DIR, "soundbite_manifest.json"))
safe_copy(manifest_path, os.path.join(OUT_AUDIO_C, "soundbite_manifest.json"))

print(f"=== ALL {len(soundbite_manifest)} SOUNDBITES CUT & VERIFIED ===")
