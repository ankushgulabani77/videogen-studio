import json
import os

with open(r"D:\videogen-studio\scratch\claude_fable_hardware\second_by_second_audio_sync.json", "r", encoding="utf-8") as f:
    audio_sync = json.load(f)

# Master Scene & Visual Layer Schedule
# Based on ClaudeFableMaster.tsx
timeline = [
    {
        "scene_id": "scene_01",
        "title": "Act 1 / Scene 1.1: The Price Inversion",
        "start": 0,
        "duration": 1234,
        "end": 1234,
        "sub_sequences": [
            {"from": 0, "dur": 510, "visual": "clip_01_a_hub_macro.mp4 (Macro push into working voice hub on desk)", "badge": "PRICE ANOMALY REPORT // 2026", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 510, "dur": 360, "visual": "Dave2DPricingMatrix.tsx (Frosted Glass Spec Table: $8.00 in, $40.00 out, $0.20 cache read, -20% cut)", "badge": "PRICE DISRUPTION REPORT · 2026", "component": "Dave2DPricingMatrix (full screen motion graphic)"},
            {"from": 870, "dur": 364, "visual": "clip_01_b_pcb_line.mp4 (SMT pick-and-place fabrication line laying diodes on green PCB)", "badge": "FABRICATION EVIDENCE // DIODE COMPUTERS", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_02",
        "title": "Act 1 / Scene 1.2: The Three Physical Devices",
        "start": 1234,
        "duration": 1092,
        "end": 2326,
        "sub_sequences": [
            {"from": 0, "dur": 446, "visual": "clip_02_a_three_devices.mp4 (Three manufactured devices: Voice Hub, Speakerphone, Virtual Pet)", "badge": "REPRODUCIBLE HARDWARE // 3 PROTOTYPES", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 446, "dur": 646, "visual": "clip_02_b_schematic_pipeline.mp4 (Datasheet to schematic to KiCad copper trace auto-generation)", "badge": "AUTONOMOUS HARDWARE PIPELINE", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_03",
        "title": "Act 1 / Scene 1.3: The Zero-Rework Miracle",
        "start": 2326,
        "duration": 916,
        "end": 3242,
        "sub_sequences": [
            {"from": 0, "dur": 494, "visual": "clip_03_a_microscope_inspection.mp4 (Microscope inspection of PCB copper, soldering iron rework comparison)", "badge": "REVISION 1 MANUFACTURING REALITY", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 494, "dur": 422, "visual": "clip_03_b_voice_hub_powered.mp4 (Voice Hub powered on via USB-C, status LEDs light up, zero patch wires)", "badge": "REV 1 · ZERO JUMPERS · ZERO REWORK", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_04",
        "title": "Act 2 / Scene 2.1: Step 1 // The Daily Pain (Hardware Engineering)",
        "start": 3242,
        "duration": 977,
        "end": 4219,
        "sub_sequences": [
            {"from": 0, "dur": 493, "visual": "clip_04_a_kicad_dense_traces.mp4 (KiCad 8 dense multi-layer PCB layout with crossing nets)", "badge": "STEP 1 // THE DAILY PAIN", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 493, "dur": 484, "visual": "clip_04_b_trace_coupling_zoom.mp4 (Microscopic trace coupling zoom: digital clock trace running alongside analog mic line)", "badge": "CAPACITIVE COUPLING HAZARD", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_05",
        "title": "Act 2 / Scene 2.2: Step 2 // 1-Line Command & Step 3 // Live Proof",
        "start": 4219,
        "duration": 927,
        "end": 5146,
        "sub_sequences": [
            {"from": 0, "dur": 442, "visual": "clip_05_a_trace_reroute_before_after.mp4 (Claude CLI terminal prompt: review microphone paths against EMI)", "badge": "STEP 2 // THE 1-LINE COMMAND", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 442, "dur": 485, "visual": "clip_05_b_pcb_via_detail.mp4 (Live side-by-side: original vs rerouted copper trace, dedicated ground return, isolation vias)", "badge": "STEP 3 // LIVE PROOF", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_06",
        "title": "Act 2 / Scene 2.3: Step 4 // The Concrete Takeaway",
        "start": 5146,
        "duration": 796,
        "end": 5942,
        "sub_sequences": [
            {"from": 0, "dur": 614, "visual": "clip_06_a_pcb_stackup_analysis.mp4 (4-layer PCB copper stackup diagram showing electromagnetic field return paths)", "badge": "STEP 4 // THE CONCRETE TAKEAWAY", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 614, "dur": 182, "visual": "clip_06_b_hub_underside.mp4 (Underside of voice hub showing 100-pin mezzanine connector and transition)", "badge": "EDA TOOL BREAKDOWN", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_07",
        "title": "Act 3 / Scene 3.1: The 100-Pin Escape Problem",
        "start": 5942,
        "duration": 867,
        "end": 6809,
        "sub_sequences": [
            {"from": 0, "dur": 418, "visual": "clip_07_a_100pin_macro.mp4 (Extreme macro of 100-pin microscopic mezzanine connector)", "badge": "HIGH-DENSITY MEZZANINE", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 418, "dur": 449, "visual": "clip_07_b_dense_autorouter_grid.mp4 (Commercial EDA autorouter choked, grid collision errors popping up)", "badge": "AUTOROUTER BOTTLENECK: ESCAPE PATH BLOCKED", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_08",
        "title": "Act 3 / Scene 3.2: Writing Its Own Pathfinder",
        "start": 6809,
        "duration": 715,
        "end": 7524,
        "sub_sequences": [
            {"from": 0, "dur": 360, "visual": "clip_08_a_code_and_hardware.mp4 (Python script generation: A* grid search algorithm running in terminal)", "badge": "AUTONOMOUS TOOL GENERATION", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 360, "dur": 355, "visual": "clip_08_b_routed_mezzanine.mp4 (Clean 100-pin escape traces spreading cleanly on 4 layers)", "badge": "100-PIN ESCAPE ROUTE SOLVED", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_09",
        "title": "Act 3 / Scene 3.3: Diode's PCB Gym Benchmark",
        "start": 7524,
        "duration": 819,
        "end": 8343,
        "sub_sequences": [
            {"from": 0, "dur": 366, "visual": "DiodePcbGymLeaderboard.tsx (PCB Gym Benchmark Bar Chart: Fable 5.2 at 69.0% vs rivals)", "badge": "DIODE PCB GYM BENCHMARK", "component": "DiodePcbGymLeaderboard overlay on clip_09_a"},
            {"from": 366, "dur": 453, "visual": "clip_09_b_assembled_hardware_rack.mp4 (Rack of assembled test hardware boards and mechanical enclosures)", "badge": "PHYSICAL ENCLOSURE CONSTRAINTS", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_10",
        "title": "Act 4 / Scene 4.1: The 25-Degree Assembly Trick",
        "start": 8343,
        "duration": 1192,
        "end": 9535,
        "sub_sequences": [
            {"from": 0, "dur": 537, "visual": "clip_10_a_cad_3d_assembly.mp4 (3D CAD mechanical assembly cutaway showing PCB inside 3D printed shell)", "badge": "3D CAD MECHANICAL SIMULATION", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 537, "dur": 655, "visual": "clip_10_b_cad_clearance_zoom.mp4 (25-degree diagonal slide clearance animation clearing the USB-C lip)", "badge": "25.0° MECHANICAL ASSEMBLY ANGLE", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_11",
        "title": "Act 4 / Scene 4.2: The 8-Day AI Operating System",
        "start": 9535,
        "duration": 1140,
        "end": 10675,
        "sub_sequences": [
            {"from": 0, "dur": 575, "visual": "clip_11_a_os_boot_and_desktop.mp4 (Laptop boot sequence into custom AI OS desktop with terminal)", "badge": "8-DAY AI OPERATING SYSTEM", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 575, "dur": 565, "visual": "clip_11_b_os_app_generation.mp4 (Right-click Talk to Claude on CSV, on-the-fly chart application synthesized)", "badge": "LIVE APP GENERATION", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_12",
        "title": "Act 4 / Scene 4.3: Physical Robotics & Pure Math",
        "start": 10675,
        "duration": 826,
        "end": 11501,
        "sub_sequences": [
            {"from": 0, "dur": 440, "visual": "clip_12_a_robo_dojo_dual_arms.mp4 (Dual robotic arms executing millimeter peg insertion in Robo Dojo benchmark)", "badge": "ROBO DOJO BENCHMARK", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 440, "dur": 386, "visual": "clip_12_b_fermat_lean_math.mp4 (Lean 4 code editor showing formalized mathematical proof steps)", "badge": "FERMAT'S LAST THEOREM IN LEAN 4", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_13",
        "title": "Act 5 / Scene 5.1: The Token Math Breakdown (Cost Focus)",
        "start": 11501,
        "duration": 967,
        "end": 12468,
        "sub_sequences": [
            {"from": 0, "dur": 619, "visual": "Dave2DPricingMatrix.tsx (Deep Dive Pricing Table: Fable 5.2 $8/$40 vs Fable 5.1 $10/$50, Cached 20c)", "badge": "THE API ECONOMICS DISRUPTION", "component": "Dave2DPricingMatrix overlay on clip_13_a"},
            {"from": 619, "dur": 348, "visual": "clip_13_b_swe_leaderboard.mp4 (SWE-bench coding benchmark and Fast Mode 2.5x latency toggle)", "badge": "FAST MODE (2.5X VELOCITY)", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_14",
        "title": "Act 5 / Scene 5.2: Fable vs Mythos (The Safety Gate)",
        "start": 12468,
        "duration": 997,
        "end": 13465,
        "sub_sequences": [
            {"from": 0, "dur": 642, "visual": "FableVsMythosDossier.tsx (Split-Screen Comparison: Fable Public AWS/GCP vs Mythos Gated Lab Tier)", "badge": "DUAL-MODEL ARCHITECTURE DOSSIER", "component": "FableVsMythosDossier overlay on clip_14_a"},
            {"from": 642, "dur": 355, "visual": "clip_14_b_mythos_viral_capsid.mp4 (3D viral capsid protein folding visualization under laboratory analysis)", "badge": "MYTHOS 5.2 VIRAL CAPSID SOLVER", "component": "FootageLayer (drift 1.03->1.0)"}
        ]
    },
    {
        "scene_id": "scene_15",
        "title": "Act 5 / Scene 5.3: The Final Verdict & Outro",
        "start": 13465,
        "duration": 888,
        "end": 14353,
        "sub_sequences": [
            {"from": 0, "dur": 620, "visual": "clip_15_a_hub_cinematic_turnaround.mp4 (360 studio turnaround of the finished physical voice hub hardware)", "badge": "THE HARDWARE INVERSION VERDICT", "component": "FootageLayer (drift 1.0->1.035)"},
            {"from": 620, "dur": 268, "visual": "clip_15_b_devices_desk_hero.mp4 (Hero shot of all three devices on desk + BroadcastEndScreen animated CTA)", "badge": "DREAMS UNTOLD // INVESTIGATIVE TECH", "component": "BroadcastEndScreen overlay on clip_15_b"}
        ]
    }
]

# Build second-by-second table
total_seconds = int(14353 / 30) # 478 seconds
audit_rows = []

for s in range(total_seconds):
    frame = s * 30
    
    # 1. Find scene
    active_scene = None
    for sc in timeline:
        if sc["start"] <= frame < sc["end"]:
            active_scene = sc
            break
    if not active_scene:
        active_scene = timeline[-1]
        
    rel_frame = frame - active_scene["start"]
    
    # 2. Find visual sub-sequence
    active_sub = None
    for sub in active_scene["sub_sequences"]:
        if sub["from"] <= rel_frame < (sub["from"] + sub["dur"]):
            active_sub = sub
            break
    if not active_sub:
        active_sub = active_scene["sub_sequences"][-1]
        
    # 3. Find spoken audio transcript at second s
    spoken_text = ""
    for sc_audio in audio_sync:
        if sc_audio["scene_id"] == active_scene["scene_id"]:
            for seg in sc_audio["segments"]:
                if seg["global_start_s"] <= s <= seg["global_end_s"]:
                    spoken_text = seg["text"]
                    break
            if not spoken_text:
                # check nearest
                for seg in sc_audio["segments"]:
                    if abs(seg["global_start_s"] - s) <= 1.0 or abs(seg["global_end_s"] - s) <= 1.0:
                        spoken_text = seg["text"]
                        break
            break
            
    # Check sync & flags
    is_cost_focused = ("price" in spoken_text.lower() or "dollar" in spoken_text.lower() or "$8" in spoken_text or "cheaper" in spoken_text or "cost" in spoken_text.lower() or "fable 5.1 was $10" in spoken_text.lower() or "cashed reads are 20 cents" in spoken_text.lower() or "Dave2DPricingMatrix" in active_sub["visual"])
    
    is_pattern = "STEP" in active_sub["badge"]
    
    audit_rows.append({
        "second": s,
        "timestamp": f"{s // 60:02d}:{s % 60:02d}",
        "frame": frame,
        "scene": active_scene["title"],
        "spoken": spoken_text if spoken_text else "[Transition / Beat pause]",
        "visual": active_sub["visual"],
        "badge": active_sub["badge"],
        "component": active_sub["component"],
        "is_cost_focused": is_cost_focused,
        "is_pattern": is_pattern
    })

print(f"Generated second-by-second map: {len(audit_rows)} seconds audited.")

# Save JSON
out_path = r"D:\videogen-studio\scratch\claude_fable_hardware\full_second_by_second_audit.json"
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(audit_rows, f, indent=2)

print("Saved to", out_path)
