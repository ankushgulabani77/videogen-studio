import os
import subprocess
import json
import whisper

output_dir = r"D:\videogen-studio\public\claude_collab_short\audio"
os.makedirs(output_dir, exist_ok=True)

raw_vo_path = os.path.join(output_dir, "raw_vo.mp3")
master_vo_path = os.path.join(output_dir, "master_vo.mp3")
wav_path = os.path.join(output_dir, "master_vo.wav")
timing_json_path = os.path.join(output_dir, "timing.json")

script_text = (
    "Google Docs and Notion just got put on notice. Claude now has real-time multiplayer. "
    "Instead of single-player chats, your whole team can now jump into live documents, slide decks, and dashboards together with visible live cursors. "
    "And Anthropic solved the biggest enterprise issue with five distinct roles: viewers, commenters, editors, and a new Contributor role that lets people check off tasks without breaking the underlying code. "
    "The killer feature is inline execution. If someone highlights a task and asks to change how overdue items are calculated, they just check Send to Claude in the comment bubble. "
    "Claude reads the thread and rewrites the code live, keeping all existing data and checkmarks completely intact. "
    "Because it's backed by persistent cloud storage, checkmarks and inputs stay saved even when you close the tab. "
    "You can even toggle Slack and Google Drive connectors so Claude drafts trackers from your actual meeting notes. "
    "And if you look at the model picker at the bottom of the screen, Anthropic just leaked what's running it: Opus 5.5. "
    "Follow Dreams Untold for the full breakdown."
)

text_path = os.path.join(output_dir, "script.txt")
with open(text_path, "w", encoding="utf-8") as f:
    f.write(script_text)

print("Calling edge-tts CLI for Claude Collab Short...")
cmd_tts = [
    "edge-tts",
    "--voice", "en-US-AndrewMultilingualNeural",
    "--rate=-2%",
    "--pitch=-1Hz",
    "-f", text_path,
    "--write-media", raw_vo_path
]
subprocess.run(cmd_tts, check=True)
print("edge-tts finished! Size:", os.path.getsize(raw_vo_path))

print("Mastering audio via FFmpeg loudnorm (-14 LUFS)...")
cmd_norm = [
    "ffmpeg", "-y", "-i", raw_vo_path,
    "-af", "afade=t=in:ss=0:d=0.04,afade=t=out:st=100:d=0.04,loudnorm=I=-14:TP=-1.5:LRA=11",
    "-c:a", "libmp3lame", "-b:a", "192k",
    master_vo_path
]
subprocess.run(cmd_norm, check=True)

# Export wav for Whisper
subprocess.run(["ffmpeg", "-y", "-i", master_vo_path, "-ar", "16000", "-ac", "1", wav_path], check=True)

# Probe duration
cmd_probe = [
    "ffprobe", "-v", "error", "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1", master_vo_path
]
dur = float(subprocess.check_output(cmd_probe, text=True).strip())
total_frames = int(round(dur * 30))
print(f"Master VO Duration: {dur:.2f}s ({total_frames} frames @ 30fps)")

# Whisper word-level timing
print("Extracting Whisper word-level timestamps...")
model = whisper.load_model("base")
result = model.transcribe(wav_path, word_timestamps=True)

timing_data = {
    "duration_sec": dur,
    "total_frames": total_frames,
    "segments": result["segments"]
}

with open(timing_json_path, "w", encoding="utf-8") as f:
    json.dump(timing_data, f, indent=2, ensure_ascii=False)
    
print(f"Timing saved to {timing_json_path}")
for seg in result["segments"]:
    print(f"[{seg['start']:.2f}s -> {seg['end']:.2f}s] {seg['text']}")
