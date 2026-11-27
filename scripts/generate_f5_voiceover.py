import os
import sys
import json
import shutil
import subprocess
from gradio_client import Client, handle_file

# Available F5-TTS spaces with automatic fallback
SPACES = [
    "mrfakename/E2-F5-TTS",
    "raajmaurya/SWivid-F5-TTS",
    "ThreadAbort/E2-F5-TTS",
    "cocktailpeanut/E2-F5-TTS"
]

VOICE_DIR = r"D:\videogen-studio\scratch\rf_voices"
MANIFEST_PATH = os.path.join(VOICE_DIR, "rf_manifest.json")

def load_voices():
    if not os.path.exists(MANIFEST_PATH):
        raise FileNotFoundError(f"Voice manifest not found at {MANIFEST_PATH}")
    with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
        return {v["id"]: v for v in json.load(f)}

def synthesize_text(text: str, voice_id: str = "mark_nelson_tech", output_path: str = None, hf_token: str = None):
    """
    Synthesize high-retention speech using F5-TTS Flow Diffusion with automatic space fallback.
    """
    voices = load_voices()
    if voice_id not in voices:
        raise ValueError(f"Voice '{voice_id}' not found. Available voices: {list(voices.keys())}")
    
    voice = voices[voice_id]
    ref_audio = voice["wav"]
    ref_text = voice["text"]
    
    print(f"\n[F5-TTS] Synthesizing with Voice: {voice['label']}")
    print(f"[F5-TTS] Reference Audio: {ref_audio}")
    print(f"[F5-TTS] Text ({len(text)} chars): \"{text}\"")
    
    last_error = None
    for space_id in SPACES:
        try:
            print(f"[F5-TTS] Connecting to Space: {space_id}...")
            kwargs = {"token": hf_token} if hf_token else {}
            client = Client(space_id, **kwargs)
            print(f"[F5-TTS] Generating audio on ZeroGPU...")
            result = client.predict(
                ref_audio=handle_file(ref_audio),
                ref_text=ref_text,
                gen_text=text,
                remove_silence=False,
                api_name="/predict"
            )
            print(f"[F5-TTS] Raw audio generated successfully at: {result}")
            
            # Determine destination paths
            if not output_path:
                output_path = os.path.join(r"D:\videogen-studio\scratch\rf_f5_samples", f"{voice_id}_output.mp3")
            
            os.makedirs(os.path.dirname(output_path), exist_ok=True)
            wav_temp = output_path.replace(".mp3", ".wav")
            shutil.copy(result, wav_temp)
            
            # Convert to broadcast 192k MP3 with ffmpeg
            cmd = [
                "ffmpeg", "-y", "-i", wav_temp,
                "-c:a", "libmp3lame", "-b:a", "192k",
                output_path
            ]
            subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            print(f"[F5-TTS] Saved final broadcast MP3 to: {output_path}")
            
            # Probe duration with ffprobe
            probe_cmd = [
                "ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1", output_path
            ]
            dur_res = subprocess.run(probe_cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
            duration = float(dur_res.stdout.strip()) if dur_res.stdout.strip() else 0.0
            print(f"[F5-TTS] Measured Duration: {duration:.2f} seconds")
            
            return {
                "success": True,
                "voice_id": voice_id,
                "output_path": output_path,
                "duration": duration,
                "space_used": space_id
            }
        except Exception as e:
            print(f"[F5-TTS] Warning: Space {space_id} failed with error: {e}")
            last_error = e
            continue
    
    raise RuntimeError(f"All F5-TTS spaces failed. Last error: {last_error}")

if __name__ == "__main__":
    test_text = "NVIDIA just made an announcement that completely blindsided Silicon Valley. This is not an upgrade. It is an entirely new architecture."
    voice = sys.argv[1] if len(sys.argv) > 1 else "mark_nelson_tech"
    res = synthesize_text(test_text, voice_id=voice)
    print("\nResult:", res)
