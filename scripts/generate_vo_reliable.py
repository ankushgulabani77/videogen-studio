import os
import subprocess
import json
import time

audio_out_dir = r"D:\videogen-studio\public\sam_altman\assets\audio\narrator"
os.makedirs(audio_out_dir, exist_ok=True)

sections = [
    {
        "id": "hook_reality",
        "text": (
            "The price of AI just dropped ninety-five percent. "
            "Premium software subscriptions are getting canceled everywhere. "
            "And new models are dropping every single week. "
            "Right now, the entire software industry is in a complete panic."
        )
    },
    {
        "id": "hook_bridge",
        "text": (
            "Traditional software is dying. "
            "And across his most recent admissions, "
            "Sam Altman quietly laid out the eight unwritten rules for what happens next."
        )
    },
    {
        "id": "rule_01_static_ui",
        "text": (
            "Rule number one: Static user interfaces are dead. "
            "Today, you don't need to learn complex software menus anymore. "
            "When intelligence is effectively free, nobody needs a rigid interface. "
            "Why pay monthly fees for a fixed dashboard, when an agent generates the exact screen you need in real time? "
            "The entire concept of an app is shrinking into a prompt. "
            "The software doesn't live on your computer. "
            "It gets generated for three seconds, solves your problem, and disappears."
        )
    },
    {
        "id": "rule_02_thin_wrappers",
        "text": (
            "That brings us to rule two: Never build a thin wrapper. "
            "Right now, companies built on basic wrappers are getting wiped out overnight. "
            "If your product is just a sleek skin over an API, a basic PDF reader, an email rewriter, or a marketing tool, "
            "the base model will absorb your entire business in the next update. "
            "If someone can copy your product with a single sentence in a prompt, you don't have a business. "
            "You have a temporary feature waiting on death row."
        )
    },
    {
        "id": "rule_03_speed_doctrine",
        "text": (
            "Rule three is the speed doctrine: Shipping beats perfection. Every single time. "
            "If you wait until your product is safe, polished, and completely bug-free, "
            "a competitor will ship an ugly beta today, capture millions of users, and leave you behind. "
            "In the AI era, speed is the only real moat. "
            "If you wait until you're ready, you've already lost."
        )
    },
    {
        "id": "rule_04_one_person_unicorn",
        "text": (
            "Rule four sounds impossible: The one-person unicorn. "
            "But look at what's happening right now. "
            "Building massive software no longer requires hundreds of engineers or layers of middle management. "
            "A single technical founder can now deploy an entire fleet of autonomous agents. "
            "One agent writes backend code. Another tests for security vulnerabilities. A third handles customer onboarding. "
            "Massive employee headcount used to be a badge of honor. "
            "Now, it's an anchor."
        )
    },
    {
        "id": "rule_05_manage_agents",
        "text": (
            "That leads directly to rule five: Stop learning software tools. Learn how to manage agents. "
            "Traditional software is passive. It waits for you to click buttons. "
            "But agentic software works while your laptop is closed. It takes goals, writes code, and executes tasks on its own. "
            "Your value is no longer clicking buttons. "
            "Your value is directing the work, verifying the output, and knowing what problem to solve next. "
            "If you follow where this technology is going, hit subscribe below, "
            "because the people who master agent orchestration are the ones who will lead the next decade."
        )
    },
    {
        "id": "rule_06_conviction_bet",
        "text": (
            "That brings us to rule six: The consensus herd always loses. "
            "If you follow the crowd in tech today, your skills get commoditized instantly. "
            "The massive breakthroughs only happen when you take high-conviction bets that everyone else thinks are crazy. "
            "But when you move this fast, the friction is real. "
            "Even inside OpenAI, top scientists walked out to build their own labs. "
            "Why? Because when the stakes are this high, nobody wants to follow someone else's vision."
        )
    },
    {
        "id": "rule_07_energy_bottleneck",
        "text": (
            "Here is rule seven, and it's the biggest reality in tech: "
            "Software is no longer the bottleneck. Electricity is. "
            "Anyone can write code now. Anyone can run open-weight models. "
            "But you cannot download a nuclear power plant. You cannot pirate eight hundred megawatts of power. "
            "This is why tech giants are securing nuclear reactors and pouring billions into commercial fusion. "
            "The ultimate moat in AI isn't code. It's raw physics, silicon wafers, and the power grid."
        )
    },
    {
        "id": "rule_08_ai_scientist",
        "text": (
            "Which brings us to the final rule: The chat box is already obsolete. "
            "Most people still think AI is just typing questions into ChatGPT and getting text back. "
            "That era is ending. "
            "When Sam Altman admitted what made his heart pound, he didn't point to chatbots. "
            "He pointed to Navier-Stokes, solving fluid dynamics equations that baffled human mathematicians. "
            "That is the future. Not an assistant that writes emails. "
            "An autonomous AI Scientist that discovers new laws of physics, invents clean energy materials, and solves real-world science."
        )
    },
    {
        "id": "final_verdict",
        "text": (
            "Traditional software is dying. Thin wrappers are already obsolete. "
            "The people who thrive in this next era won't be the ones writing boilerplate code or selling five-dollar buttons. "
            "They will be the ones who understand that software isn't a tool anymore. "
            "It's an autonomous force. "
            "And if you aren't orchestrating it, it will orchestrate you."
        )
    }
]

VOICE = "en-US-AndrewMultilingualNeural"

manifest = {}

for s in sections:
    sec_id = s["id"]
    text = s["text"]
    txt_path = os.path.join(audio_out_dir, f"{sec_id}.txt")
    raw_mp3 = os.path.join(audio_out_dir, f"{sec_id}_raw.mp3")
    master_mp3 = os.path.join(audio_out_dir, f"{sec_id}_master.mp3")
    wav_file = os.path.join(audio_out_dir, f"{sec_id}.wav")
    
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(text)
    
    if os.path.exists(wav_file) and os.path.getsize(wav_file) > 100000:
        print(f"Skipping already generated: {sec_id}")
    else:
        print(f"Generating: {sec_id}...")
        success = False
        for attempt in range(4):
            try:
                cmd_tts = [
                    "edge-tts",
                    "--voice", VOICE,
                    "-f", txt_path,
                    "--write-media", raw_mp3
                ]
                subprocess.run(cmd_tts, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                if os.path.exists(raw_mp3) and os.path.getsize(raw_mp3) > 1000:
                    success = True
                    break
            except Exception as e:
                print(f"  Attempt {attempt+1} failed ({e}), waiting 2s...")
                time.sleep(2)
        
        if not success:
            raise RuntimeError(f"Could not generate TTS for {sec_id}")
        
        # Master via loudnorm (-14 LUFS) and fades
        cmd_master = [
            "ffmpeg", "-y", "-i", raw_mp3,
            "-af", "afade=t=in:ss=0:d=0.04,afade=t=out:st=1000:d=0.04,loudnorm=I=-14:TP=-1.5:LRA=11",
            "-c:a", "libmp3lame", "-b:a", "192k",
            master_mp3
        ]
        subprocess.run(cmd_master, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        # Export 48kHz WAV
        subprocess.run(["ffmpeg", "-y", "-i", master_mp3, "-ar", "48000", "-ac", "2", wav_file], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        time.sleep(1.2)
    
    # Duration probe
    cmd_probe = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", wav_file]
    dur = float(subprocess.check_output(cmd_probe, text=True).strip())
    frames = int(round(dur * 30))
    print(f"  [OK] {sec_id}: {dur:.2f}s ({frames} frames @ 30fps)")
    
    manifest[sec_id] = {
        "text": text,
        "duration_seconds": round(dur, 3),
        "duration_frames": frames,
        "wav_path": wav_file,
        "mp3_path": master_mp3
    }

manifest_path = os.path.join(audio_out_dir, "manifest.json")
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print(f"\nALL 11 NARRATOR AUDIO TRACKS VERIFIED! Manifest: {manifest_path}")
