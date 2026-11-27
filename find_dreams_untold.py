import os, glob

for root, dirs, files in os.walk("."):
    if "node_modules" in root or ".git" in root: continue
    for f in files:
        if any(f.endswith(ext) for ext in [".ts", ".tsx", ".json", ".md", ".png", ".jpg", ".svg"]):
            p = os.path.join(root, f)
            try:
                txt = open(p, encoding="utf-8", errors="ignore").read()
                if "dreams untold" in txt.lower() or "dreamsuntold" in txt.lower():
                    print(f"FOUND in text: {p}")
            except:
                pass
            if "logo" in f.lower() or "dreams" in f.lower() or "subscribe" in f.lower():
                print(f"FOUND file by name: {p}")
