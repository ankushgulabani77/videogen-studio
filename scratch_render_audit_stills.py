import subprocess, os

frames_to_test = [
    (1400, "shot09_tactile_dossier_reveal"),
    (1600, "shot09_broll_cutover_nvidia_hq"),
    (3000, "shot13_title_slam"),
    (3200, "shot14_dave2d_translucent_table"),
    (7000, "shot24_stanford_gsb_dishwasher_unmuted"),
    (7450, "shot25_financial_flowchart_hud"),
    (10200, "shot32_jensen_prosperity_unmuted"),
    (12900, "shot38_stanford_direct_reports_unmuted"),
    (17100, "shot47_caltech_superpower_unmuted"),
]

brain_dir = r"C:\Users\dell\.gemini\antigravity\brain\1a90a1ed-5a53-4518-a4d7-9880be6ac525"

for f_num, label in frames_to_test:
    out_png = os.path.join(brain_dir, f"audit_still_frame_{f_num:05d}_{label}.png")
    cmd = [
        "npx.cmd", "remotion", "still",
        "JensenHuangDocumentary",
        out_png,
        f"--frame={f_num}"
    ]
    print(f"Rendering frame {f_num} ({label})...")
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(out_png):
        print(f"  -> Generated: {out_png}")
    else:
        print(f"  -> FAILED: {out_png}")

print("\nAll audit stills rendered!")
