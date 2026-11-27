import json

with open('D:/videogen-studio/scratch/rtx_spark/safe_footage_catalog.json', 'r', encoding='utf-8') as f:
    catalog = json.load(f)

# ACT 1: Target = 2375 frames
# 15 cuts
act1_cuts = [
    ("broll_14_surface_ultra_chassis_profile.mp4", 170, "S01a: Surface Ultra dark unibody profile"),
    ("broll_16_surface_ultra_woven_hinge.mp4", 170, "S01b: Surface Ultra woven hinge macro"),
    ("broll_19_surface_ultra_360_rotation.mp4", 150, "S02a: Surface Ultra sleek 360-degree rotation"),
    ("broll_34_surface_ultra_display_tilt_easel.mp4", 160, "S02b: Surface Ultra display tilting into easel"),
    ("broll_53_surface_ultra_cnc_milling_macro.mp4", 160, "S03: Surface Ultra precision CNC milling unibody"),
    ("broll_13_rtx_spark_thermal_exhaust.mp4", 150, "S04a: Heavy gaming laptop screaming fan exhaust"),
    ("fresh_laptop_asus_rog_keyboard_03.mp4", 150, "S04b: ASUS ROG CNC milled chassis and cooling vents"),
    ("jensen_computex_laptop_holding_02.mp4", 150, "S05: Jensen holding RTX Spark laptop on stage"),
    ("broll_01_blackwell_die_macro.mp4", 150, "S06a: Blackwell TSMC 3nm die macro"),
    ("nvidia_spark_motherboard_package_03.mp4", 150, "S06b: Blackwell motherboard integration"),
    ("jensen_computex_laptop_thin_profile_06.mp4", 150, "S06c: Jensen holding thin 14mm laptop profile"),
    ("broll_15_surface_ultra_display_poweron.mp4", 185, "S07a: Surface Ultra 120Hz display powering on"),
    ("broll_22_msi_prestige_chassis_lid.mp4", 180, "S07b: MSI Prestige 16 magnesium-aluminum alloy lid"),
    ("broll_41_msi_prestige_tent_mode_presentation.mp4", 160, "S08a: MSI Prestige 180 tent mode presentation"),
    ("jensen_computex_stage_wide_01.mp4", 140, "S08b: Jensen on wide Computex stage"),
]

# ACT 2: Target = 2518 frames
# 16 cuts
act2_cuts = [
    ("broll_07_rtx_spark_chassis_explosion.mp4", 150, "S01: AI laptop chassis explosion layers"),
    ("broll_03_blackwell_dual_die_packaging.mp4", 150, "S02: Blackwell dual-die packaging"),
    ("broll_04_blackwell_tensor_core_fp4.mp4", 170, "S03: Blackwell 128GB unified memory packaging"),
    ("broll_06_blackwell_motherboard_integration.mp4", 160, "S04a: Blackwell dual-die SoC on motherboard"),
    ("broll_08_rtx_spark_die_pulse.mp4", 160, "S04b: Blackwell die pulse illumination"),
    ("broll_02_blackwell_transistor_interconnect.mp4", 160, "S05: High-speed NVLink interconnect"),
    ("broll_09_rtx_spark_ai_workflow.mp4", 160, "S06a: RTX Spark AI workflow overview"),
    ("ui_02_terminal_llama3_70b_nvidia_smi.mp4", 140, "S06b: Windows Terminal Llama 3 70B with nvidia-smi 128GB"),
    ("workflow_01_vscode_deepseek_r1_local.mp4", 200, "S07a: VS Code DeepSeek R1 70B offline token streaming"),
    ("workflow_03_pytorch_cuda_training_loop.mp4", 200, "S07b: PyTorch CUDA training loop on ARM"),
    ("ui_09_unreal_engine_5_nanite_lumen.mp4", 140, "S08a: Unreal Engine 5 Nanite and Lumen lighting"),
    ("ui_04_blender_cycles_viewport_render.mp4", 140, "S08b: Blender Cycles GPU compute OptiX viewport"),
    ("bench_01_cyberpunk_2077_pathtracing_telemetry.mp4", 188, "S08c: Cyberpunk 2077 Ray Tracing Overdrive telemetry"),
    ("broll_24_msi_prestige_oled_panel.mp4", 170, "S09: MSI Prestige 16 16:10 OLED display overhead"),
    ("broll_35_surface_ultra_stylus_drawing.mp4", 160, "S10: Surface Slim Pen 2 haptic drawing on touchscreen"),
    ("broll_25_msi_prestige_keyboard_copilot.mp4", 130, "S11: MSI Prestige keyboard deck silent productivity"),
]

# ACT 3: Target = 2263 frames
# 14 cuts
act3_cuts = [
    ("broll_05_blackwell_vapor_chamber_cooling.mp4", 160, "S01: Vapor chamber cooling system macro"),
    ("broll_36_surface_ultra_quad_studio_mics.mp4", 160, "S02: Surface Ultra studio chassis edge"),
    ("broll_18_surface_ultra_ports_magsafe.mp4", 150, "S03: Surface Ultra side power port"),
    ("broll_17_surface_ultra_haptic_trackpad.mp4", 150, "S04a: Surface Ultra haptic trackpad and DC power"),
    ("fresh_bench_forza_telemetry_01.mp4", 180, "S04b: Real GPU gaming benchmark telemetry under battery load"),
    ("broll_44_rtx_spark_neural_rendering_demo.mp4", 180, "S05a: RTX Spark neural rendering on battery"),
    ("fresh_bench_baldurs_gate_01.mp4", 220, "S05b: Baldur's Gate 3 demanding benchmark on battery (-26% throttle)"),
    ("clean_surface_dual_fans.mp4", 160, "S06: Surface Ultra dual vapor-chamber blower fans (48dB acoustics)"),
    ("broll_20_surface_ultra_vapor_chamber_internals.mp4", 170, "S07: Surface Ultra copper vapor chamber internals (47C heat)"),
    ("silicon_11_nvidia_gpu_thermal_cfd_simulation.mp4", 170, "S08a: NVIDIA CFD airflow thermal simulation"),
    ("laptop_14_surface_ultra_gaming_controller.mp4", 160, "S08b: Hands holding controller on Surface Ultra (Anti-cheat)"),
    ("broll_21_surface_ultra_speakers_acoustics.mp4", 160, "S09: Surface Ultra speakers and acoustic vents"),
    ("workflow_11_premiere_pro_4k_timeline_editing.mp4", 130, "S10a: Real Premiere Pro 4K timeline editing (Export lag)"),
    ("workflow_premiere_playback_scrub_02.mp4", 113, "S10b: Video editor scrub in Premiere Pro (Render waits)"),
]

# ACT 4: Target = 1887 frames
# Split 1: 360f, Split 2: 360f -> 720f total splits
# Remaining: 1887 - 720 = 1167 frames across 7 cuts
act4_cuts = [
    ("broll_11_rtx_spark_broadcast_studio.mp4", 180, "S01: Broadcast studio review desk setup"),
    ("broll_26_apple_macbook_space_black_hero.mp4", 160, "S02: MacBook Pro Space Black hero reveal"),
    ("broll_12_rtx_spark_gaming_dlss.mp4", 200, "S05: RTX Spark DLSS & Real-Time Ray Tracing"),
    ("fresh_laptop_asus_rog_milled_logo_05.mp4", 170, "S07a: ASUS ROG CNC milled slash logo"),
    ("fresh_bench_forza_telemetry_02.mp4", 180, "S07b: Traditional gaming laptop 133 FPS telemetry"),
    ("silicon_07_snapdragon_x_elite_motherboard_package.mp4", 130, "S08a: Snapdragon X Elite silicon package"),
    ("silicon_08_snapdragon_neural_bus_substrate.mp4", 147, "S08b: Snapdragon neural bus substrate"),
]
act4_split1_dur = 360
act4_split2_dur = 360

# ACT 5: Target = 1934 frames
# 13 cuts
act5_cuts = [
    ("broll_51_surface_ultra_desk_overhead.mp4", 160, "S01: Surface Ultra overhead desk setup"),
    ("broll_28_apple_macbook_liquid_retina_xdr.mp4", 160, "S02: MacBook Pro Liquid Retina XDR screen"),
    ("broll_38_apple_macbook_keyboard_touchid.mp4", 160, "S03: MacBook Pro Magic Keyboard (+$1,600 RAM tax)"),
    ("broll_43_msi_prestige_aluminum_hinge_macro.mp4", 160, "S04a: MSI Prestige aluminum hinge macro (128GB standard)"),
    ("broll_42_msi_prestige_slim_bezel_webcam.mp4", 160, "S04b: MSI Prestige slim bezel ($3,400 base vs $4,600 Apple)"),
    ("broll_45_rtx_spark_copilot_assistant_typing.mp4", 120, "S05: RTX Spark Copilot assistant ($1,200 difference)"),
    ("workflow_08_3d_artist_studio_sculpting.mp4", 110, "S06: 3D Artist studio desk (Verdict intro)"),
    ("workflow_04_developer_workspace_dual_monitors.mp4", 200, "S07: Developer workstation (Profile 1: AI researchers)"),
    ("screen_03_terminal_70b_llm_inference.mp4", 200, "S08: Terminal running 70B LLM offline"),
    ("fresh_workflow_davinci_imac_studio_05.mp4", 140, "S09a: DaVinci Resolve iMac studio (Profile 2: Video editors)"),
    ("fresh_workflow_apple_substance_3d_01.mp4", 140, "S09b: Apple Substance 3D materials viewport (20h battery)"),
    ("fresh_bench_forza_telemetry_03.mp4", 170, "S10: Forza Horizon 5 finish line telemetry (Profile 3: Gamers)"),
    ("broll_40_apple_macbook_dual_thunderbolt_ports.mp4", 114, "S11: MacBook Pro Thunderbolt ports (Subscribe CTA)"),
]

def verify_act(name, cuts, target):
    tot = sum(c[1] for c in cuts)
    print(f"\n{name}: Total={tot}f (Target={target}f)")
    assert tot == target, f"Target mismatch: {tot} != {target}"
    for fn, dur, desc in cuts:
        rf = catalog[fn]["frames"]
        assert dur <= rf, f"OVERRUN in {fn}: req={dur} > real={rf}"
        print(f"  [OK] {fn:52} req={dur:3}f <= real={rf:3}f | {desc}")

verify_act("Act 1", act1_cuts, 2375)
verify_act("Act 2", act2_cuts, 2518)
verify_act("Act 3", act3_cuts, 2263)
verify_act("Act 4 (Cuts only)", act4_cuts, 1887 - (act4_split1_dur + act4_split2_dur))
verify_act("Act 5", act5_cuts, 1934)

# Verify Split screens
rf1_l = catalog["bench_04_cinebench_r24_multicore_realtime_render.mp4"]["frames"]
rf1_r = catalog["laptop_02_macbook_space_black_macro_clean.mp4"]["frames"]
rf2_l = catalog["bench_cyberpunk_combat_clean_02.mp4"]["frames"]
rf2_r = catalog["broll_29_apple_macbook_final_cut_8k.mp4"]["frames"]

assert act4_split1_dur <= rf1_l and act4_split1_dur <= rf1_r
assert act4_split2_dur <= rf2_l and act4_split2_dur <= rf2_r
print(f"\nAct 4 Split 1: {act4_split1_dur}f <= {rf1_l}f, {rf1_r}f [OK]")
print(f"Act 4 Split 2: {act4_split2_dur}f <= {rf2_l}f, {rf2_r}f [OK]")

print("\nALL 5 ACTS MATHEMATICALLY VERIFIED FOR ZERO OVERRUNS & ZERO FREEZES!")
