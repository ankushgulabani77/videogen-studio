import os
import shutil

PUBLIC_C = r"public"
PUBLIC_D = r"D:\videogen-studio\public"
SCRATCH_D = r"D:\videogen-studio\scratch"

# Folders to delete completely to free up space
HEAVY_PROJECTS = [
    "claude_fable_hardware",
    "macbook_pro_m5",
    "googlebook_vs_mac_pc",
    "genie4",
    "starship_orbit_override",
    "claude_7_features",
    "claude_academy_sample",
    "claude_code",
    "claude_collab_long",
    "claude_collab_short",
    "claude_duet",
    "claude_editorial_style",
    "claude_mcp_short",
    "create_your_own_ai_agent_0_to_5",
    "gpt_image_26",
    "grok_bot_limits_vs_meta_muse",
    "neta_art",
    "rtx5070_vs_4090_short",
    "ai_tools_zero_saas",
    "awesome_free_llms"
]

print("=== STARTING COMPLETE STUDIO CLEANUP ===")
freed_bytes = 0

def remove_dir(path):
    global freed_bytes
    if os.path.exists(path):
        for root, dirs, files in os.walk(path):
            for f in files:
                fp = os.path.join(root, f)
                try:
                    freed_bytes += os.path.getsize(fp)
                except Exception:
                    pass
        print(f"[*] Removing {path}...")
        try:
            shutil.rmtree(path, ignore_errors=True)
        except Exception as e:
            print(f"    [Error] {e}")

# 1. Clean heavy project folders from C: public
for p in HEAVY_PROJECTS:
    remove_dir(os.path.join(PUBLIC_C, p))

# 2. Clean heavy project folders from D: public
for p in HEAVY_PROJECTS:
    remove_dir(os.path.join(PUBLIC_D, p))

# 3. Clean D: scratch completely
if os.path.exists(SCRATCH_D):
    remove_dir(SCRATCH_D)
os.makedirs(SCRATCH_D, exist_ok=True)

# 4. Clean root test files
root_exts = [".mp3", ".wav", ".jpg", ".png"]
for f in os.listdir("."):
    if any(f.endswith(ext) for ext in root_exts) and ("test" in f or "sample" in f or "thumb" in f or "audit" in f):
        try:
            fp = os.path.join(".", f)
            freed_bytes += os.path.getsize(fp)
            os.remove(fp)
            print(f"[*] Removed root temp file: {f}")
        except Exception:
            pass

freed_gb = freed_bytes / (1024 * 1024 * 1024)
print(f"\n[SUCCESS] Cleaned up PC! Total space freed: {freed_gb:.2f} GB")
