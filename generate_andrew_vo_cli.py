import os
import json
import time
import subprocess

SCRATCH_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\andrew_audio"
PUBLIC_AUDIO_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\audio"
PUBLIC_AUDIO_C = r"public\claude_fable_hardware\assets\audio"

os.makedirs(SCRATCH_DIR, exist_ok=True)
os.makedirs(PUBLIC_AUDIO_D, exist_ok=True)
os.makedirs(PUBLIC_AUDIO_C, exist_ok=True)

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "+3%"

SCENES = [
    {
        "id": "scene_01",
        "title": "Act 1 / Scene 1.1: The Price Inversion",
        "text": "Every time a new frontier model drops, we all brace for the invoice. OpenAI charges premium enterprise rates. Google locks models behind cloud tiers. So when Anthropic rolled out Claude Fable 5.2, everyone expected another price hike. Instead, they did the exact opposite. Eight dollars. Eight dollars per million tokens. That is twenty percent cheaper than OpenAI's flagship. And eighty percent cheaper on cached memory. Now normally, when a model gets this cheap, you assume it is a lightweight toy. A trimmed-down model to save server costs. Until you see what Diode Computers just pulled off their fabrication line."
    },
    {
        "id": "scene_02",
        "title": "Act 1 / Scene 1.2: The Three Physical Devices",
        "text": "This is an actual physical electronic device. Four layers of copper. Dual microphones, USB-C, Ethernet. And zero humans designed it. Someone typed a single paragraph into Claude. And the model did the rest. It read the component datasheets. It drew the schematics. It routed thousands of copper traces. It modeled the 3D-printed enclosure. And it wrote the bare-metal firmware. They actually built three different devices. A voice hub, a conference speakerphone, and a little virtual pet. All from short text prompts."
    },
    {
        "id": "scene_03",
        "title": "Act 1 / Scene 1.3: The Zero-Rework Miracle",
        "text": "If you have ever dealt with circuit manufacturing, you know what usually happens on revision one. You get trace shorts. Backwards diodes. Dead voltage rails. Engineers have to sit there with a soldering iron, cutting traces with an X-Acto knife and adding blue patch wires. Diode took Claude's raw files straight to the factory floor. And all three boards powered on instantly. Zero electrical fixes. Zero patch wires. So how did an eight-dollar model pull this off?"
    },
    {
        "id": "scene_04",
        "title": "Act 2 / Scene 2.1: Step 1 // The Daily Pain",
        "text": "Here is why electrical engineers were skeptical. In software, if your code has a bug, you see an error in the terminal. You tweak a line and press run. In hardware, a mistake means thousands of dollars down the drain and weeks waiting for new boards from China. Take digital microphones, for instance. They are insanely sensitive. If you run an audio trace too close to a high-speed clock, capacitive coupling bleeds high-frequency noise right into your signal. Your clean audio turns into a harsh buzzing mess."
    },
    {
        "id": "scene_05",
        "title": "Act 2 / Scene 2.2: Step 2 & 3 // 1-Line Command & Live Proof",
        "text": "So Anthropic tested Fable's physical reasoning. They asked it to review the microphone paths, and the model caught the exact flaw. This was not just a chatbot giving advice. It generated the actual revised CAD files. On the left, you can see where the trace was dangerously close. On the right, Claude completely rerouted the path. It pulled the audio signal away, carved out a dedicated ground return, and dropped isolation vias to shield against interference."
    },
    {
        "id": "scene_06",
        "title": "Act 2 / Scene 2.3: Step 4 // The Concrete Takeaway",
        "text": "Think about what just happened. The model was not guessing words. It was calculating electromagnetic physics. It understood how high-frequency current behaves in copper, where magnetic fields expand, and how to manage a four-layer stack-up so the prototype passed real audio testing on the bench. That is impressive. But what happened next was even crazier, because the design tools themselves broke."
    },
    {
        "id": "scene_07",
        "title": "Act 3 / Scene 3.1: The 100-Pin Escape Problem",
        "text": "On the bottom of this voice hub, there is a tiny 100-pin connector. Imagine trying to run 100 separate copper lines out of a space smaller than a postage stamp without a single wire touching another. Standard auto-routing software completely choked. The algorithms got trapped in corners. They kept throwing errors. Usually, this is where a human engineer sighs, grabs a cup of coffee, and spends three days hand-routing every single pin."
    },
    {
        "id": "scene_08",
        "title": "Act 3 / Scene 3.2: Writing Its Own Pathfinder",
        "text": "Claude hit that exact wall, and it did not throw an error or ask for help. It stopped. It opened up Python, and it wrote its own custom router from scratch. In about thirty minutes, it built a custom A-star grid-search pathfinding algorithm. It executed the script locally, calculated clean escape routes for all 100 pins, and finished the board layout on its own."
    },
    {
        "id": "scene_09",
        "title": "Act 3 / Scene 3.3: Diode's PCB Gym Benchmark",
        "text": "Diode tested this across their internal hardware benchmark. Fable scored 69 percent. That is a wild number for a general-purpose AI. Think about what this means for the future of software. When an AI hits a wall in an existing program, it does not wait for an update. It writes a new tool right then and there to get past it. And it did not stop at the circuit board. It had to figure out how to put it in a box."
    },
    {
        "id": "scene_10",
        "title": "Act 4 / Scene 4.1: The 25-Degree Assembly Trick",
        "text": "This is where most AI hardware attempts fall apart. On a computer screen, a board can easily fit inside an enclosure. Dimensions match. Everything looks great. Then the parts arrive at the factory, and someone tries to put it together. If you slide the speakerphone board straight in, the USB-C port catches on the plastic rim and snaps clean off. Claude caught that physical constraint. It designed the internal guide rails at a 25-degree angle. That way an assembly worker can slide the board in diagonally, clear the lip, and drop it flat into the screw mounts. That is real physical spatial reasoning."
    },
    {
        "id": "scene_11",
        "title": "Act 4 / Scene 4.2: The 8-Day AI Operating System",
        "text": "And while Claude was building hardware with Diode, Anthropic set another team on software. They let 1,000 Fable agents work for eight days, and they built an entire operating system: kernel, device drivers, file storage, and the desktop environment. And it has Claude wired directly into the core. You right-click any file and click Talk to Claude. Here, someone asked to analyze sales spreadsheets. Claude launched two agents in the background, and within seconds it coded a brand-new CSV viewer with live charts. An app that literally did not exist three seconds earlier."
    },
    {
        "id": "scene_12",
        "title": "Act 4 / Scene 4.3: Physical Robotics & Pure Math",
        "text": "They ran it on robotics too. On Robo Dojo, Fable scored 65 percent. Opus 5.5 got 39. GPT-6 Astra got 30. It controls dual robot arms with millimeter precision. And in pure mathematics, 1,000 Fable agents formalized Fermat's Last Theorem in Lean in under thirty hours. Which brings us back to the most important question: Why is this model so cheap?"
    },
    {
        "id": "scene_13",
        "title": "Act 5 / Scene 5.1: The Token Math Breakdown",
        "text": "Here is the math. Usually when an AI model gets smarter, the price doubles. Fable 5.1 was ten dollars input and fifty dollars output. Fable 5.2 dropped twenty percent: eight dollars in, forty dollars out. Cached reads are twenty cents per million. That is eighty percent cheaper than OpenAI. And there is a Fast Mode that runs two and a half times faster. It is double the price of Opus 5.5. But on technical engineering tasks, Opus is not even in the same league."
    },
    {
        "id": "scene_14",
        "title": "Act 5 / Scene 5.2: Fable vs Mythos (The Safety Gate)",
        "text": "There is one catch you need to know about. Anthropic actually released two versions of this model: Fable 5.2 and Mythos 5.2. Under the hood, they are the exact same brain. Fable has built-in cybersecurity and biological safeguards. Anyone can use it on AWS, Google Cloud, or Claude Code. Mythos has those restrictions stripped away. It is locked behind Anthropic's verified research program. Only vetted biological and cyber laboratories can touch it."
    },
    {
        "id": "scene_15",
        "title": "Act 5 / Scene 5.3: The Final Verdict & Outro",
        "text": "For the last year, everyone has been asking if AI is hitting a plateau. If models are running out of data. This eight-dollar model just designed a circuit board, invented its own routing algorithm, solved mechanical assembly, and shipped working hardware on day one. The line between software code and physical reality just completely disappeared. If you found this breakdown valuable, hit subscribe for more deep tech analysis. Thanks for watching, and I will catch you in the next one."
    }
]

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

def generate_scene(s):
    scene_id = s["id"]
    text = s["text"]
    txt_path = os.path.join(SCRATCH_DIR, f"{scene_id}_input.txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(text)

    raw_mp3 = os.path.join(SCRATCH_DIR, f"{scene_id}_andrew.mp3")
    final_wav_d = os.path.join(PUBLIC_AUDIO_D, f"{scene_id}.wav")
    final_wav_c = os.path.join(PUBLIC_AUDIO_C, f"{scene_id}.wav")

    # If already generated in this batch and valid, reuse
    if os.path.exists(final_wav_d) and os.path.getsize(final_wav_d) > 2000000:
        # Check modification time: if modified within last 15 minutes, keep it
        mtime = os.path.getmtime(final_wav_d)
        if time.time() - mtime < 1200:
            dur_cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", final_wav_d]
            dur = float(subprocess.check_output(dur_cmd).strip())
            frames_30 = int(round(dur * 30))
            print(f"[REUSED] {scene_id}: {dur:.2f}s ({frames_30} frames)")
            return {
                "scene_id": scene_id,
                "title": s["title"],
                "audio_file": f"{scene_id}.wav",
                "duration_sec": dur,
                "frames_30fps": frames_30,
                "text": text
            }

    print(f"[*] Generating {scene_id} ({VOICE})...")
    cmd_tts = [
        "edge-tts",
        "--file", txt_path,
        "--write-media", raw_mp3,
        "--voice", VOICE,
        f"--rate={RATE}"
    ]

    success = False
    for attempt in range(1, 6):
        try:
            subprocess.run(cmd_tts, check=True)
            if os.path.exists(raw_mp3) and os.path.getsize(raw_mp3) > 1000:
                success = True
                break
        except Exception as e:
            print(f"    [Retry {attempt}/5] Error generating {scene_id}: {e}. Retrying in {3 * attempt}s...")
            time.sleep(3 * attempt)

    if not success:
        raise RuntimeError(f"Failed to generate TTS for {scene_id} after 5 attempts.")

    # Master with loudnorm to -14.0 LUFS, 48kHz Stereo PCM WAV
    cmd_norm = [
        "ffmpeg", "-y", "-i", raw_mp3,
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
        "-ar", "48000", "-ac", "2",
        final_wav_d
    ]
    subprocess.run(cmd_norm, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    time.sleep(0.1)
    safe_copy(final_wav_d, final_wav_c)

    dur_cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", final_wav_d]
    dur = float(subprocess.check_output(dur_cmd).strip())
    frames_30 = int(round(dur * 30))
    print(f"[OK] {scene_id}: {dur:.2f}s ({frames_30} frames)")
    return {
        "scene_id": scene_id,
        "title": s["title"],
        "audio_file": f"{scene_id}.wav",
        "duration_sec": dur,
        "frames_30fps": frames_30,
        "text": text
    }

def main():
    print("=== SYNTHESIZING ALL 15 SCENES WITH en-US-AndrewMultilingualNeural VIA CLI ===")
    manifest = []
    for s in SCENES:
        res = generate_scene(s)
        manifest.append(res)
        time.sleep(0.2)

    manifest_path_d = os.path.join(PUBLIC_AUDIO_D, "audio_manifest.json")
    with open(manifest_path_d, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    safe_copy(manifest_path_d, os.path.join(PUBLIC_AUDIO_C, "audio_manifest.json"))
    print("=== ANDREW VOICE GENERATION & -14 LUFS MASTERING COMPLETE ===")

if __name__ == "__main__":
    main()
