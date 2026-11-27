import os
import sys
import json
import subprocess
import glob

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

AUDIO_DIR = 'D:/videogen-studio/public/claude_code/assets/audio'
FOOTAGE_DIR = 'D:/videogen-studio/public/claude_code/assets/footage'
MANIFEST_PATH = 'src/claude_code_deep_dive/manifest.json'

os.makedirs(AUDIO_DIR, exist_ok=True)

# 25 Dedicated Shots - Every shot has a 100% UNIQUE video clip
SHOTS_SPEC = [
    # ACT 1: THE TERMINAL SHIFT & CLOSED LOOP
    {
        "id": "shot_01",
        "chapter": 1,
        "chapter_title": "The Terminal Shift",
        "pattern_step": "THE DAILY PAIN",
        "video_file": "claude_code/assets/footage/clip_01_hero_terminal_startup.mp4",
        "spoken_text": "Most people are still using Claude the hard way. Opening a browser tab, typing prompts, and copy-pasting snippets back into their editor. Anthropic just killed that entire routine.",
        "chyron_title": "ACT 1 · THE TERMINAL SHIFT",
        "chyron_subtitle": "STOP COPY-PASTING INTO CHATBOTS",
        "is_unmuted": False
    },
    {
        "id": "shot_02",
        "chapter": 1,
        "chapter_title": "The Terminal Shift",
        "pattern_step": "THE 1-LINE COMMAND",
        "video_file": "claude_code/assets/footage/clip_02_claude_reads_codebase.mp4",
        "spoken_text": "Now, you type `claude` in your terminal. It doesn't ask you to explain your project. It instantly indexes your entire codebase.",
        "chyron_title": "ACT 1 · THE TERMINAL SHIFT",
        "chyron_subtitle": "COMMAND: `claude` IN PROJECT ROOT",
        "is_unmuted": False
    },
    {
        "id": "shot_03",
        "chapter": 1,
        "chapter_title": "The Closed Execution Loop",
        "pattern_step": "AUTONOMOUS EDITING",
        "video_file": "claude_code/assets/footage/clip_05_autonomous_code_editing.mp4",
        "spoken_text": "When you ask for a feature, Claude doesn't just suggest lines of code. It opens the files and writes the edits directly.",
        "chyron_title": "ACT 1 · THE CLOSED EXECUTION LOOP",
        "chyron_subtitle": "DIRECT FILE MODIFICATION",
        "is_unmuted": False
    },
    {
        "id": "shot_04",
        "chapter": 1,
        "chapter_title": "The Closed Execution Loop",
        "pattern_step": "LIVE TEST EXECUTION",
        "video_file": "claude_code/assets/footage/clip_07_running_tests_and_bash.mp4",
        "spoken_text": "Then it runs your test suite in bash. If a unit test fails, it sees the exact error output.",
        "chyron_title": "ACT 1 · THE CLOSED EXECUTION LOOP",
        "chyron_subtitle": "COMPILER & TEST VERIFICATION",
        "is_unmuted": False
    },
    {
        "id": "shot_05",
        "chapter": 1,
        "chapter_title": "The Closed Execution Loop",
        "pattern_step": "SELF-HEALING LOOP",
        "video_file": "claude_code/assets/footage/clip_08_auto_fixing_build_errors.mp4",
        "spoken_text": "It rewrites the code, runs the test again, and keeps looping until your build is completely green.",
        "chyron_title": "ACT 1 · THE CLOSED EXECUTION LOOP",
        "chyron_subtitle": "RESULT: 100% SELF-HEALING BUILDS",
        "is_unmuted": False
    },
    {
        "id": "shot_06",
        "chapter": 1,
        "chapter_title": "The Closed Execution Loop",
        "pattern_step": "THE KEYNOTE VERDICT",
        "video_file": "claude_code/assets/footage/soundbite_01_dario_close_the_loop.mp4",
        "audio_file": "claude_code/assets/audio/soundbite_01_dario_close_the_loop.wav",
        "spoken_text": "Closing the loop... where the model can take an action, see the result, and iterate until the task is complete.",
        "chyron_title": "ACT 1 · THE CLOSED EXECUTION LOOP",
        "chyron_subtitle": "Dario Amodei (CEO, Anthropic)",
        "is_unmuted": True,
        "speaker": "Dario Amodei (CEO, Anthropic)"
    },

    # ACT 2: PARALLEL 5-AGENT SWARMS (THE 1:13 PROOF)
    {
        "id": "shot_07",
        "chapter": 2,
        "chapter_title": "Parallel 5-Agent Swarms",
        "pattern_step": "THE CONTEXT BOTTLENECK",
        "video_file": "claude_code/assets/footage/clip_03_autonomous_file_search_thinking.mp4",
        "spoken_text": "Normally, an AI agent works in a single line. One question, one search, one answer. That takes forever on complex research.",
        "chyron_title": "ACT 2 · PARALLEL SUB-AGENT SWARMS",
        "chyron_subtitle": "THE SINGLE-THREAD BOTTLENECK",
        "is_unmuted": False
    },
    {
        "id": "shot_08",
        "chapter": 2,
        "chapter_title": "Parallel 5-Agent Swarms",
        "pattern_step": "THE 1:13 PROOF IN ACTION",
        "video_file": "claude_code/assets/footage/native_01_subagent_swarm_1_13.mp4",
        "spoken_text": "Here's the breakthrough from minute 1:13. You type: `claude research crypto, run 5 parallel subagents`. Look at what happens on screen. Claude spawns five separate child agents simultaneously. Worker one tracks liquidity. Worker two verifies layer-one networks. Worker three pulls ETF inflows. Five threads in parallel, with zero context pollution.",
        "chyron_title": "ACT 2 · PARALLEL SUB-AGENT SWARMS",
        "chyron_subtitle": "THE 1:13 PROOF: 5 CONCURRENT WORKERS",
        "is_unmuted": False
    },
    {
        "id": "shot_09",
        "chapter": 2,
        "chapter_title": "Parallel 5-Agent Swarms",
        "pattern_step": "THE SPEED MULTIPLIER",
        "video_file": "claude_code/assets/footage/native_05_six_session_swarm_grid.mp4",
        "spoken_text": "Instead of waiting twenty minutes for a report, the swarm synthesizes everything in sixty seconds. That is a 5x speed multiplier.",
        "chyron_title": "ACT 2 · PARALLEL SUB-AGENT SWARMS",
        "chyron_subtitle": "RESULT: 5X SPEEDUP · ZERO CONTEXT SPILL",
        "is_unmuted": False
    },

    # ACT 3: EXECUTABLE SKILLS ARCHITECTURE (`SKILL.md`)
    {
        "id": "shot_10",
        "chapter": 3,
        "chapter_title": "Executable Skills (`SKILL.md`)",
        "pattern_step": "THE PROMPT FATIGUE",
        "video_file": "claude_code/assets/footage/clip_13_skill_md_definition_and_rules.mp4",
        "spoken_text": "Every team has custom rules and internal scripts. Retyping them into prompts every morning is painful. Claude Code solves this with executable skills.",
        "chyron_title": "ACT 3 · EXECUTABLE SKILLS",
        "chyron_subtitle": "SOLVING SYSTEM PROMPT FATIGUE",
        "is_unmuted": False
    },
    {
        "id": "shot_11",
        "chapter": 3,
        "chapter_title": "Executable Skills (`SKILL.md`)",
        "pattern_step": "THE 1-FILE ARCHITECTURE",
        "video_file": "claude_code/assets/footage/clip_14_skill_folders_personal_vs_project.mp4",
        "spoken_text": "You drop a simple markdown file into your `.claude` folder. No complex APIs. Just plain instructions and bash commands.",
        "chyron_title": "ACT 3 · EXECUTABLE SKILLS",
        "chyron_subtitle": "ARCHITECTURE: `~/.claude/skills/`",
        "is_unmuted": False
    },
    {
        "id": "shot_12",
        "chapter": 3,
        "chapter_title": "Executable Skills (`SKILL.md`)",
        "pattern_step": "ON-DEMAND EXECUTION",
        "video_file": "claude_code/assets/footage/clip_04_permission_prompt_accept.mp4",
        "spoken_text": "Whenever Claude detects a matching task, it pulls that skill into memory automatically, runs the approved scripts, and delivers the result.",
        "chyron_title": "ACT 3 · EXECUTABLE SKILLS",
        "chyron_subtitle": "RESULT: ZERO PROMPT SETUP",
        "is_unmuted": False
    },

    # ACT 4: COMPUTER USE & DESKTOP AUTONOMY
    {
        "id": "shot_13",
        "chapter": 4,
        "chapter_title": "Computer Use & Desktop Autonomy",
        "pattern_step": "THE DESKTOP GAP",
        "video_file": "claude_code/assets/footage/clip_10_computer_use_spreadsheet_scan.mp4",
        "spoken_text": "Real work doesn't stop inside a code terminal. You have spreadsheets, internal tools, and web dashboards.",
        "chyron_title": "ACT 4 · COMPUTER USE & AUTONOMY",
        "chyron_subtitle": "BEYOND THE TERMINAL WINDOW",
        "is_unmuted": False
    },
    {
        "id": "shot_14",
        "chapter": 4,
        "chapter_title": "Computer Use & Desktop Autonomy",
        "pattern_step": "VISUAL CURSOR NAVIGATION",
        "video_file": "claude_code/assets/footage/clip_11_computer_use_crm_swap_and_scroll.mp4",
        "spoken_text": "With Anthropic's Computer Use, Claude takes screenshots of your display, locates form fields, and moves the cursor visually.",
        "chyron_title": "ACT 4 · COMPUTER USE & AUTONOMY",
        "chyron_subtitle": "DIRECT DESKTOP CONTROL",
        "is_unmuted": False
    },
    {
        "id": "shot_15",
        "chapter": 4,
        "chapter_title": "Computer Use & Desktop Autonomy",
        "pattern_step": "END-TO-END AUTOMATION",
        "video_file": "claude_code/assets/footage/clip_12_computer_use_form_fill_submit.mp4",
        "spoken_text": "It extracts data from a spreadsheet, tabs into your enterprise portal, and submits the records without human intervention.",
        "chyron_title": "ACT 4 · COMPUTER USE & AUTONOMY",
        "chyron_subtitle": "RESULT: 100% HANDS-FREE DATA ENTRY",
        "is_unmuted": False
    },
    {
        "id": "shot_16",
        "chapter": 4,
        "chapter_title": "Computer Use & Desktop Autonomy",
        "pattern_step": "LIVE VISUAL VERIFICATION",
        "video_file": "claude_code/assets/footage/clip_06_live_browser_preview_chat.mp4",
        "spoken_text": "You get a real-time visual preview of everything it touches, keeping you in full control.",
        "chyron_title": "ACT 4 · COMPUTER USE & AUTONOMY",
        "chyron_subtitle": "REAL-TIME AUDIT TRAIL",
        "is_unmuted": False
    },

    # ACT 5: BACKGROUND TASKS & MOBILE REMOTE
    {
        "id": "shot_17",
        "chapter": 5,
        "chapter_title": "Background Tasks & Mobile Remote",
        "pattern_step": "SCHEDULED CRON AGENTS",
        "video_file": "claude_code/assets/footage/native_02_scheduled_cron_task.mp4",
        "spoken_text": "You don't even have to be sitting at your computer. Claude Code can run on scheduled cron timers. Every morning at eight A-M, it audits your repo.",
        "chyron_title": "ACT 5 · BACKGROUND TASKS & MOBILE",
        "chyron_subtitle": "SCHEDULED CRON AUTOMATIONS",
        "is_unmuted": False
    },
    {
        "id": "shot_18",
        "chapter": 5,
        "chapter_title": "Background Tasks & Mobile Remote",
        "pattern_step": "THE /GOAL LOOP",
        "video_file": "claude_code/assets/footage/native_04_slash_commands_goal_btw.mp4",
        "spoken_text": "With the `/goal` command, it enters an autonomous loop that keeps working until your objective is achieved. While it's running, `/btw` lets you ask side questions.",
        "chyron_title": "ACT 5 · BACKGROUND TASKS & MOBILE",
        "chyron_subtitle": "NON-BLOCKING SUB-CHAT (`/btw`)",
        "is_unmuted": False
    },
    {
        "id": "shot_19",
        "chapter": 5,
        "chapter_title": "Background Tasks & Mobile Remote",
        "pattern_step": "MOBILE WORKSTATION BRIDGE",
        "video_file": "claude_code/assets/footage/native_03_mobile_remote_control.mp4",
        "spoken_text": "And when you step away from your desk, type `/remote-control`. It mirrors your workstation session directly to your phone. You can review builds from your commute.",
        "chyron_title": "ACT 5 · BACKGROUND TASKS & MOBILE",
        "chyron_subtitle": "COMMAND: `/remote-control`",
        "is_unmuted": False
    },

    # ACT 6: MODEL CONTEXT PROTOCOL & GENERATIVE DASHBOARDS
    {
        "id": "shot_20",
        "chapter": 6,
        "chapter_title": "MCP & Universal Connectors",
        "pattern_step": "UNIVERSAL DATA BUS",
        "video_file": "claude_code/assets/footage/clip_23_mcp_architecture_diagram.mp4",
        "spoken_text": "Under the hood, all of this connects through M-C-P: the Model Context Protocol. An open standard that links Claude to Postgres, GitHub, and Slack.",
        "chyron_title": "ACT 6 · MCP & UNIVERSAL CONNECTORS",
        "chyron_subtitle": "MODEL CONTEXT PROTOCOL (MCP)",
        "is_unmuted": False
    },
    {
        "id": "shot_21",
        "chapter": 6,
        "chapter_title": "Live Interactive Dashboards",
        "pattern_step": "ON-BRAND GENERATIVE UI",
        "video_file": "claude_code/assets/footage/clip_15_claude_design_generative_deck.mp4",
        "spoken_text": "And instead of plain text, Claude renders live interactive dashboards and design decks on the fly.",
        "chyron_title": "ACT 6 · LIVE GENERATIVE DASHBOARDS",
        "chyron_subtitle": "STREAMING REACT & HTML ARTIFACTS",
        "is_unmuted": False
    },
    {
        "id": "shot_22",
        "chapter": 6,
        "chapter_title": "Live Interactive Dashboards",
        "pattern_step": "DUAL-PANE WORKSPACE",
        "video_file": "claude_code/assets/footage/clip_20_dashboards_dual_pane_split.mp4",
        "spoken_text": "You see the raw code on the left, and the live functioning UI preview on the right.",
        "chyron_title": "ACT 6 · LIVE GENERATIVE DASHBOARDS",
        "chyron_subtitle": "RESULT: CODE & LIVE PREVIEW IN SYNC",
        "is_unmuted": False
    },

    # ACT 7: THE VERDICT & THE FUTURE OF ENGINEERING
    {
        "id": "shot_23",
        "chapter": 7,
        "chapter_title": "The Engineering Verdict",
        "pattern_step": "HYBRID EXTENDED THINKING",
        "video_file": "claude_code/assets/footage/clip_16_claude_37_reasoning_slider.mp4",
        "spoken_text": "Powered by Claude 3.7's hybrid extended thinking, you can scale reasoning from instant replies up to thousands of deep logic tokens.",
        "chyron_title": "ACT 7 · THE ENGINEERING VERDICT",
        "chyron_subtitle": "CLAUDE 3.7 SONNET REASONING ENGINE",
        "is_unmuted": False
    },
    {
        "id": "shot_24",
        "chapter": 7,
        "chapter_title": "The Engineering Verdict",
        "pattern_step": "50% AUTOMATION BENCHMARK",
        "video_file": "claude_code/assets/footage/soundbite_02_dario_3_to_50_percent.mp4",
        "audio_file": "claude_code/assets/audio/soundbite_02_dario_3_to_50_percent.wav",
        "spoken_text": "We're going from 3% to 50% of software tasks automated in the next few years.",
        "chyron_title": "ACT 7 · THE ENGINEERING VERDICT",
        "chyron_subtitle": "Dario Amodei (CEO, Anthropic)",
        "is_unmuted": True,
        "speaker": "Dario Amodei (CEO, Anthropic)"
    },
    {
        "id": "shot_25",
        "chapter": 7,
        "chapter_title": "The Engineering Verdict",
        "pattern_step": "FINAL TAKEAWAY",
        "video_file": "claude_code/assets/footage/clip_09_git_commit_and_push.mp4",
        "spoken_text": "The takeaway is simple. Stop copying code into chatbots. The real AI revolution isn't chat. It's autonomous execution.",
        "chyron_title": "ACT 7 · THE ENGINEERING VERDICT",
        "chyron_subtitle": "THE TAKEAWAY: AUTONOMOUS EXECUTION",
        "is_unmuted": False
    }
]

def get_duration(file_path):
    cmd = ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', file_path]
    res = subprocess.check_output(cmd).decode().strip()
    return float(res)

print(f"🎙️ Starting V2 Simplified Voiceover Generation for {len(SHOTS_SPEC)} unique shots...")

final_segments = []
current_frame = 0

for i, shot in enumerate(SHOTS_SPEC):
    shot_id = shot['id']
    is_unmuted = shot.get('is_unmuted', False)
    
    # Audio setup
    if is_unmuted:
        audio_rel_path = shot['audio_file']
        audio_full_path = os.path.join('public', audio_rel_path)
    else:
        audio_filename = f"{shot_id}_vo.wav"
        audio_rel_path = f"claude_code/assets/audio/{audio_filename}"
        audio_full_path = os.path.join('public', audio_rel_path)
        raw_mp3 = os.path.join(AUDIO_DIR, f"temp_{shot_id}.mp3")
        
        print(f"[{i+1}/{len(SHOTS_SPEC)}] Synthesizing VO: {shot_id}...")
        text = shot['spoken_text']
        tts_cmd = f'edge-tts --voice en-US-AndrewMultilingualNeural --rate="+3%" --text "{text}" --write-media "{raw_mp3}"'
        subprocess.run(tts_cmd, shell=True, check=True)
        
        # Loudness normalize strictly to -14 LUFS 48kHz WAV
        norm_cmd = f'ffmpeg -y -i "{raw_mp3}" -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 1 "{audio_full_path}"'
        subprocess.run(norm_cmd, shell=True, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        if os.path.exists(raw_mp3):
            os.remove(raw_mp3)

    # Get exact audio duration
    audio_dur_sec = get_duration(audio_full_path)
    
    # Get video clip available duration
    video_full_path = os.path.join('public', shot['video_file'])
    video_dur_sec = get_duration(video_full_path)
    video_max_frames = int(video_dur_sec * 30)
    
    # Calculate shot duration (audio + 12 frames breathing room, clamped to video available frames)
    shot_frames = int(audio_dur_sec * 30) + (0 if is_unmuted else 12)
    if shot_frames > video_max_frames:
        print(f"⚠️ Clamping {shot_id} from {shot_frames} to available video {video_max_frames} frames")
        shot_frames = video_max_frames

    start_frame = current_frame
    end_frame = current_frame + shot_frames
    current_frame = end_frame
    
    final_segments.append({
        "id": shot_id,
        "type": "keynote" if is_unmuted else "voiceover",
        "chapter": shot["chapter"],
        "chapter_title": shot["chapter_title"],
        "pattern_step": shot["pattern_step"],
        "audio_file": audio_rel_path,
        "video_file": shot["video_file"],
        "video_start_offset_frames": 0,
        "mute_video": not is_unmuted,
        "is_unmuted_primary": is_unmuted,
        "speaker": shot.get("speaker", "Dreams Untold Narrator (AndrewMultilingualNeural)"),
        "spoken_text": shot["spoken_text"],
        "duration_sec": round(shot_frames / 30.0, 3),
        "duration_frames": shot_frames,
        "start_frame": start_frame,
        "end_frame": end_frame,
        "chyron_title": shot["chyron_title"],
        "chyron_subtitle": shot["chyron_subtitle"]
    })

total_duration_sec = round(current_frame / 30.0, 2)
m, s = divmod(int(total_duration_sec), 60)
formatted_dur = f"{m:02d}:{s:02d}"

manifest_data = {
    "title": "Claude Code: The Autonomous Engineering Revolution",
    "project": "claude_code",
    "fps": 30,
    "width": 1920,
    "height": 1080,
    "total_duration_sec": total_duration_sec,
    "total_duration_frames": current_frame,
    "total_duration_formatted": formatted_dur,
    "segments": final_segments
}

with open(MANIFEST_PATH, 'w', encoding='utf-8') as f:
    json.dump(manifest_data, f, indent=2)

print("\n========================================================")
print(f"🎉 V2 MASTER MANIFEST GENERATED SUCCESSFULLY!")
print(f"Total Shots:    {len(final_segments)} (EVERY SHOT 100% UNIQUE CLIP!)")
print(f"Total Frames:   {current_frame} frames")
print(f"Total Duration: {formatted_dur} ({total_duration_sec}s)")
print("========================================================")
