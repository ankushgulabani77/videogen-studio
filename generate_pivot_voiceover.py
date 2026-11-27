import os
import time
import json
import asyncio
import subprocess
import edge_tts

SCRATCH_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\andrew_pivot_audio"
PUBLIC_AUDIO_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\audio"
PUBLIC_AUDIO_C = r"public\claude_fable_hardware\assets\audio"

os.makedirs(SCRATCH_DIR, exist_ok=True)
os.makedirs(PUBLIC_AUDIO_D, exist_ok=True)
os.makedirs(PUBLIC_AUDIO_C, exist_ok=True)

VOICES = ["en-US-AndrewMultilingualNeural", "en-US-AndrewNeural"]
RATE = "+3%"

SCENES = [
    {
        "id": "scene_01",
        "title": "Act 1.1: The Price Inversion & The 69-Cent Math",
        "text": "If you opened Anthropic's pricing page, your eyes probably glazed over. Eight dollars per million tokens. What does that even mean? Here is what it actually means. If you ask Claude to take a messy spreadsheet, write a full-stack dashboard app in React, test the code, and spin it up live on your machine, that entire process uses about sixty thousand tokens. In total? It costs you sixty-nine cents. Not sixty-nine dollars. Sixty-nine cents. For comparison, the exact same task on OpenAI's GPT-4.5 costs over five dollars and fifty cents. That is an eighty-nine percent price collapse. But the price only matters if you know what this thing can actually do. And what people are building right now makes standard AI look like a toy."
    },
    {
        "id": "scene_02",
        "title": "Act 2.1: Giving Claude Hands via MCP",
        "text": "Let's start with creative work. Most people think Claude is just a text bot. You ask it a question, and it writes a paragraph. But when you plug in the Model Context Protocol, like connecting Higgsfield AI, Claude turns into a full-blown creative director. Look at what's happening here. You don't leave the chat. You give it the Higgsfield MCP connector, and suddenly Claude has direct access to over thirty different media models."
    },
    {
        "id": "scene_03",
        "title": "Act 2.2: The One-Person Video Production Agency",
        "text": "You tell Claude: Build me a complete video ad campaign for this product, and keep the main character's face identical across every shot. Claude doesn't just write the script. It reaches into Higgsfield, picks the exact right video model like Kling or Seedance, controls the camera angles, and renders the finished video clips right in your thread. The Claude token cost for coordinating that whole campaign? About twenty-eight cents. You've basically got a production studio in a terminal."
    },
    {
        "id": "scene_04",
        "title": "Act 3.1: Dragging Raw Data into Claude Code",
        "text": "Now let's talk about software. Everyone's seen AI write a Python function. That's old news. What Fable does is autonomous execution. In this test, an engineer dragged a raw CSV file with ten thousand rows of financial data into Claude Code. One sentence: Build me an interactive app to explore this. Claude didn't say Here is some sample code. It created the project files, installed the dependencies, and started compiling."
    },
    {
        "id": "scene_05",
        "title": "Act 3.2: Self-Debugging and Instant Hot Reload",
        "text": "Halfway through, it caught two TypeScript errors in real time. Instead of crashing or asking for help, it analyzed the stack trace, fixed the imports itself, and booted a live preview on localhost three thousand. Start to finish? Forty-two seconds. Total cost to the user? Forty-five cents."
    },
    {
        "id": "scene_06",
        "title": "Act 4.1: The Diode Teardown & Autodesk Fusion 3D",
        "text": "This is where things get genuinely wild. Up until now, AI has been trapped inside screens. Anthropic teamed up with Diode Computers to see if Fable could design real, physical electronics. Not a toy simulation. A real voice-assistant hub with a microphone array, Ethernet, USB-C, and a custom plastic case. Claude picked every single component from supplier catalogs, routed all four layers of copper traces, and modeled the 3D enclosure in Fusion 360."
    },
    {
        "id": "scene_07",
        "title": "Act 4.2: The 25-Degree Spatial Insertion Angle",
        "text": "Look at this cutaway inside the case. The board has to go in at an angle of twenty-five degrees. That matters because a board can fit inside a case on paper, and still be physically impossible to assemble in a factory once the USB connector is in the way. Fable calculated the spatial clearances and angled the guide rails automatically."
    },
    {
        "id": "scene_08",
        "title": "Act 4.3: Working on Revision 1 with Zero Patch Wires",
        "text": "Diode sent those files straight to manufacturing. And when the physical boards came back from the factory, they powered on and worked on Revision One. Zero cut traces. Zero blue patch wires. The total token cost to design that entire physical device? Less than three dollars."
    },
    {
        "id": "scene_09",
        "title": "Act 5.1: The $20 Subscription vs The API",
        "text": "So here is the bottom-line question: How should you actually pay for this? You've got two choices: The twenty-dollar-a-month Claude Pro subscription, or the pay-as-you-go API. If you just want to ask questions and brainstorm in a browser, stick to the twenty-dollar plan. It's simple and predictable. But if you want to use Claude Code in your terminal, connect tools like Higgsfield, or automate real workflows, the API is actually cheaper for most people."
    },
    {
        "id": "scene_10",
        "title": "Act 5.2: The Monthly Bill & Final Verdict",
        "text": "Because remember: unless you're processing millions of lines of code every single day, building ten complete apps and running custom creative workflows will barely cost you eight to ten dollars a month. And you never hit an hourly message cap. That's the real shift. AI isn't just getting smarter. It finally became cheap enough to run in the real world."
    }
]

async def synth_scene_with_retry(text, out_mp3, max_attempts=4):
    for v in VOICES:
        for attempt in range(1, max_attempts + 1):
            try:
                comm = edge_tts.Communicate(text, v, rate=RATE)
                await comm.save(out_mp3)
                if os.path.exists(out_mp3) and os.path.getsize(out_mp3) > 1024:
                    return True
            except Exception as e:
                print(f"    [Retry {attempt} with {v}] {e}", flush=True)
                await asyncio.sleep(1.5)
    raise RuntimeError(f"Failed to synthesize text with all voices.")

def normalize_to_minus_14_lufs(raw_mp3, out_wav):
    cmd = [
        "ffmpeg", "-y",
        "-i", raw_mp3,
        "-af", "loudnorm=I=-14.0:TP=-1.5:LRA=7.0",
        "-ar", "48000",
        "-ac", "2",
        "-c:a", "pcm_s16le",
        out_wav
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

def get_duration(audio_path):
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        audio_path
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out)

def safe_copy(src, dst):
    with open(src, 'rb') as f_in:
        data = f_in.read()
    with open(dst, 'wb') as f_out:
        f_out.write(data)

async def main():
    print("=== SYNTHESIZING ANDREW VOICEOVER (-14.0 LUFS) ===", flush=True)
    manifest = []

    for sc in SCENES:
        sid = sc["id"]
        raw_file = os.path.join(SCRATCH_DIR, f"{sid}_raw.mp3")
        norm_d = os.path.join(PUBLIC_AUDIO_D, f"{sid}.wav")
        norm_c = os.path.join(PUBLIC_AUDIO_C, f"{sid}.wav")

        print(f"[*] Processing {sid}: {sc['title']}...", flush=True)
        # Check if already synthesized
        if not (os.path.exists(raw_file) and os.path.getsize(raw_file) > 5000):
            await synth_scene_with_retry(sc["text"], raw_file)
            await asyncio.sleep(0.8)
        else:
            print(f"    [Reusing raw MP3 for {sid}]", flush=True)

        # Normalize to -14.0 LUFS
        normalize_to_minus_14_lufs(raw_file, norm_d)
        safe_copy(norm_d, norm_c)

        dur = get_duration(norm_d)
        frames = int(round(dur * 30.0))
        print(f"[OK] {sid}: {dur:.2f}s ({frames} frames @ 30fps)", flush=True)

        manifest.append({
            "scene_id": sid,
            "title": sc["title"],
            "audio_file": f"{sid}.wav",
            "duration_sec": dur,
            "frames_30fps": frames,
            "text": sc["text"]
        })

    manifest_path_d = os.path.join(PUBLIC_AUDIO_D, "audio_manifest.json")
    manifest_path_c = os.path.join(PUBLIC_AUDIO_C, "audio_manifest.json")
    with open(manifest_path_d, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    safe_copy(manifest_path_d, manifest_path_c)

    total_dur = sum(it["duration_sec"] for it in manifest)
    print(f"\n=== ALL 10 SCENES READY! Total VO: {total_dur:.1f}s ({total_dur/60:.2f} mins) ===", flush=True)

if __name__ == "__main__":
    asyncio.run(main())
