
act4_clips = [
    'broll_11_rtx_spark_broadcast_studio.mp4',
    'broll_26_apple_macbook_space_black_hero.mp4',
    'bench_04_cinebench_r24_multicore_realtime_render.mp4',
    'laptop_02_macbook_space_black_macro_clean.mp4',
    'broll_12_rtx_spark_gaming_dlss.mp4',
    'bench_cyberpunk_combat_clean_02.mp4',
    'broll_29_apple_macbook_final_cut_8k.mp4',
    'fresh_laptop_asus_rog_milled_logo_05.mp4',
    'fresh_bench_forza_telemetry_02.mp4',
    'silicon_07_snapdragon_x_elite_motherboard_package.mp4',
    'silicon_08_snapdragon_neural_bus_substrate.mp4'
]

act5_clips = [
    'broll_51_surface_ultra_desk_overhead.mp4',
    'broll_28_apple_macbook_liquid_retina_xdr.mp4',
    'broll_38_apple_macbook_keyboard_touchid.mp4',
    'broll_43_msi_prestige_aluminum_hinge_macro.mp4',
    'broll_42_msi_prestige_slim_bezel_webcam.mp4',
    'broll_45_rtx_spark_copilot_assistant_typing.mp4',
    'workflow_08_3d_artist_studio_sculpting.mp4',
    'workflow_04_developer_workspace_dual_monitors.mp4',
    'screen_03_terminal_70b_llm_inference.mp4',
    'fresh_workflow_davinci_imac_studio_05.mp4',
    'fresh_workflow_apple_substance_3d_01.mp4',
    'fresh_bench_forza_telemetry_03.mp4',
    'broll_40_apple_macbook_dual_thunderbolt_ports.mp4'
]

print("=== ACT 4 CLIPS ===")
for c in act4_clips:
    print(" ", c.ljust(55), "real=", catalog[c]["frames"], "f")

print("=== ACT 5 CLIPS ===")
for c in act5_clips:
    print(" ", c.ljust(55), "real=", catalog[c]["frames"], "f")
