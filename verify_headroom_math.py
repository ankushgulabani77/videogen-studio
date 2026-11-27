import subprocess
import os

footage_dir = r"D:\videogen-studio\public\claude_fable_hardware\assets\footage"

# (clip_name, sequence_frames)
seq_map = [
    ("clip_01_a_hub_macro.mp4", 510),
    ("clip_01_b_pcb_line.mp4", 364),
    ("clip_02_a_three_devices.mp4", 446),
    ("clip_02_b_schematic_pipeline.mp4", 646),
    ("clip_03_a_microscope_inspection.mp4", 494),
    ("clip_03_b_voice_hub_powered.mp4", 422),
    ("clip_04_a_kicad_dense_traces.mp4", 493),
    ("clip_04_b_trace_coupling_zoom.mp4", 484),
    ("clip_05_a_trace_reroute_before_after.mp4", 442),
    ("clip_05_b_pcb_via_detail.mp4", 485),
    ("clip_06_a_pcb_stackup_analysis.mp4", 614),
    ("clip_06_b_hub_underside.mp4", 182),
    ("clip_07_a_100pin_macro.mp4", 418),
    ("clip_07_b_dense_autorouter_grid.mp4", 449),
    ("clip_08_a_code_and_hardware.mp4", 360),
    ("clip_08_b_routed_mezzanine.mp4", 355),
    ("clip_09_a_diode_pcb_gym_chart.mp4", 366),
    ("clip_09_b_assembled_hardware_rack.mp4", 453),
    ("clip_10_a_cad_3d_assembly.mp4", 537),
    ("clip_10_b_cad_clearance_zoom.mp4", 655),
    ("clip_11_a_os_boot_and_desktop.mp4", 575),
    ("clip_11_b_os_app_generation.mp4", 565),
    ("clip_12_a_robo_dojo_dual_arms.mp4", 440),
    ("clip_12_b_fermat_lean_math.mp4", 386),
    ("clip_13_a_pricing_interface.mp4", 619),
    ("clip_13_b_swe_leaderboard.mp4", 348),
    ("clip_14_a_fable_intro_brand.mp4", 642),
    ("clip_14_b_mythos_viral_capsid.mp4", 355),
    ("clip_15_a_hub_cinematic_turnaround.mp4", 620),
    ("clip_15_b_devices_desk_hero.mp4", 268),
]

all_passed = True
print("=== MATHEMATICAL HEADROOM VERIFICATION (RULE 7) ===")
print(f"{'Clip Name':<42} | {'Seq Frames':<10} | {'Clip Frames':<11} | {'Headroom':<9} | {'Status'}")
print("-" * 85)

for fname, needed_frames in seq_map:
    fpath = os.path.join(footage_dir, fname)
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-count_packets",
        "-show_entries", "stream=nb_read_packets",
        "-of", "csv=p=0", fpath
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, text=True)
    actual_frames = int(res.stdout.strip()) if res.stdout.strip() else 0
    headroom = actual_frames - needed_frames
    status = "PASS [ZERO FREEZE]" if headroom >= 0 else "FAIL [FREEZE HAZARD]"
    if headroom < 0:
        all_passed = False
    print(f"{fname:<42} | {needed_frames:<10} | {actual_frames:<11} | +{headroom:<8} | {status}")

print("-" * 85)
print(f"Overall Result: {'100% MATHEMATICAL HEADROOM COMPLIANT' if all_passed else 'FAILED'}")
