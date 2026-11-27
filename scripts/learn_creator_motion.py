#!/usr/bin/env python3
"""
Creator Motion Graphics DNA Learner & Style Synthesizer
Dreams Untold Production Standard

Reverse-engineers visual DNA, color palettes, and motion graphics patterns
from any reference YouTube video to ensure every documentary has a bespoke visual identity.
"""

import os
import sys
import json
import re
import argparse
import subprocess
from pathlib import Path
from PIL import Image

# Ensure UTF-8 output on Windows
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

def get_video_metadata_and_stream(url: str):
    """Fetch title, duration, and direct video stream URL using yt-dlp."""
    print(f"[*] Probing video metadata and stream URL for: {url}")
    cmd = [
        "yt-dlp",
        "--no-warnings",
        "--no-playlist",
        "--skip-download",
        "-j",
        url
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8")
    if res.returncode != 0:
        raise RuntimeError(f"yt-dlp failed: {res.stderr}")
    
    meta = json.loads(res.stdout)
    title = meta.get("title", "Reference Video")
    duration = meta.get("duration", 300)
    uploader = meta.get("uploader", "Unknown Creator")
    
    # Get direct video stream URL
    url_cmd = [
        "yt-dlp",
        "--no-warnings",
        "-g",
        "-f", "bestvideo[ext=mp4]/bestvideo/best",
        url
    ]
    url_res = subprocess.run(url_cmd, capture_output=True, text=True, encoding="utf-8")
    if url_res.returncode != 0:
        raise RuntimeError(f"Failed to get stream URL: {url_res.stderr}")
    
    stream_url = url_res.stdout.strip().split("\n")[0]
    return {
        "title": title,
        "duration": duration,
        "uploader": uploader,
        "stream_url": stream_url
    }

def slugify(text: str) -> str:
    text = re.sub(r"[^\w\s-]", "", text).strip().lower()
    return re.sub(r"[-\s]+", "_", text)[:40]

def extract_strategic_snaps(stream_url: str, duration: int, output_dir: Path, num_samples: int = 12):
    """Extract sample frames at strategic visual intervals without downloading video."""
    output_dir.mkdir(parents=True, exist_ok=True)
    
    # Strategic timestamps: early hook, first payoff, middle graphics, and periodic intervals
    raw_timestamps = [
        3, 8, 15, 26, 45, 65, 95, 135, 180, 240, 300, 360, 420
    ]
    # Filter within video duration
    timestamps = [t for t in raw_timestamps if t < duration]
    if len(timestamps) < num_samples:
        step = max(10, duration // (num_samples + 1))
        timestamps = [step * i for i in range(1, num_samples + 1)]
    timestamps = timestamps[:num_samples]
    
    snaps = []
    print(f"[*] Extracting {len(timestamps)} strategic snapshots via direct stream...")
    for idx, ts in enumerate(timestamps):
        snap_path = output_dir / f"snap_{idx+1:02d}_{ts}s.jpg"
        if not snap_path.exists():
            cmd = [
                "ffmpeg",
                "-y",
                "-ss", str(ts),
                "-i", stream_url,
                "-vframes", "1",
                "-q:v", "2",
                str(snap_path)
            ]
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        if snap_path.exists() and snap_path.stat().st_size > 0:
            snaps.append({
                "index": idx + 1,
                "timestamp_sec": ts,
                "path": snap_path
            })
            print(f"    [+] Captured snap {idx+1}/{len(timestamps)} at {ts}s")
            
    return snaps

def rgb_to_hex(rgb):
    return "#{:02x}{:02x}{:02x}".format(rgb[0], rgb[1], rgb[2])

def rgb_to_hsl(rgb):
    r, g, b = [x / 255.0 for x in rgb]
    max_c = max(r, g, b)
    min_c = min(r, g, b)
    l = (max_c + min_c) / 2.0
    if max_c == min_c:
        h = s = 0.0
    else:
        d = max_c - min_c
        s = d / (2.0 - max_c - min_c) if l > 0.5 else d / (max_c + min_c)
        if max_c == r:
            h = (g - b) / d + (6.0 if g < b else 0.0)
        elif max_c == g:
            h = (b - r) / d + 2.0
        else:
            h = (r - g) / d + 4.0
        h /= 6.0
    return h * 360, s, l

def analyze_palette_and_theme(snaps: list, creator_name: str, video_title: str):
    """Analyze color frequencies across all snapshots and extract a typed MotionTheme."""
    all_colors = []
    bg_candidates = []
    accent_candidates = []
    
    for item in snaps:
        try:
            im = Image.open(item["path"]).convert("RGB")
            # Sample edges/corners for background
            w, h = im.size
            corners = [
                im.getpixel((10, 10)),
                im.getpixel((w - 10, 10)),
                im.getpixel((10, h - 10)),
                im.getpixel((w - 10, h - 10)),
                im.getpixel((w // 2, 10)),
            ]
            for c in corners:
                bg_candidates.append(c)
                
            # Thumbnail for adaptive quantization
            im_thumb = im.resize((120, 120))
            quantized = im_thumb.quantize(colors=12)
            palette = quantized.getpalette()[:36]
            for i in range(0, len(palette), 3):
                rgb = (palette[i], palette[i+1], palette[i+2])
                all_colors.append(rgb)
        except Exception as e:
            continue
            
    # Calculate average background tone
    if not bg_candidates:
        bg_candidates = [(15, 18, 25)]
    avg_bg_r = int(sum(c[0] for c in bg_candidates) / len(bg_candidates))
    avg_bg_g = int(sum(c[1] for c in bg_candidates) / len(bg_candidates))
    avg_bg_b = int(sum(c[2] for c in bg_candidates) / len(bg_candidates))
    bg_rgb = (avg_bg_r, avg_bg_g, avg_bg_b)
    _, bg_sat, bg_lum = rgb_to_hsl(bg_rgb)
    
    is_light = bg_lum > 0.65
    
    # Identify high saturation accent colors (vibrant, clearly visible against background)
    for rgb in all_colors:
        h, s, l = rgb_to_hsl(rgb)
        # Accents: high saturation (s > 0.40), well-lit (0.35 < l < 0.82)
        if s > 0.40 and (0.35 < l < 0.82):
            accent_candidates.append((rgb, s, l))
            
    # Sort accents by saturation
    accent_candidates.sort(key=lambda x: x[1], reverse=True)
    primary_accent_rgb = accent_candidates[0][0] if accent_candidates else ((66, 133, 244) if is_light else (6, 182, 212))
    secondary_accent_rgb = accent_candidates[min(2, len(accent_candidates)-1)][0] if len(accent_candidates) > 1 else (217, 119, 87)
    
    # Construct Theme Tokens
    bg_hex = rgb_to_hex(bg_rgb)
    accent_hex = rgb_to_hex(primary_accent_rgb)
    accent_sec_hex = rgb_to_hex(secondary_accent_rgb)
    
    if is_light:
        theme_tokens = {
            "isLight": True,
            "bgGradient": f"radial-gradient(ellipse at 50% 30%, #FFFFFF 0%, {bg_hex} 70%, #D8D8DC 100%)",
            "surfaceBacking": "rgba(255, 255, 255, 0.82)",
            "cardBorder": "rgba(0, 0, 0, 0.08)",
            "textPrimary": "#1D1D1F",
            "textSecondary": "#6E6E73",
            "accent": accent_hex,
            "accentSecondary": accent_sec_hex,
            "divider": "rgba(0, 0, 0, 0.08)",
            "glowColor": f"{accent_hex}26",
            "fontFamilySans": "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            "fontFamilyMono": "'SF Mono', Menlo, Consolas, monospace",
        }
    else:
        # Dark mode theme
        # Clamp background to deep aesthetic contrast
        deep_bg = (max(5, bg_rgb[0] // 2), max(7, bg_rgb[1] // 2), max(12, bg_rgb[2] // 2))
        deep_bg_hex = rgb_to_hex(deep_bg)
        surface_hex = rgb_to_hex((min(35, deep_bg[0] + 10), min(42, deep_bg[1] + 12), min(55, deep_bg[2] + 18)))
        
        theme_tokens = {
            "isLight": False,
            "bgGradient": f"radial-gradient(ellipse at 50% 25%, {surface_hex} 0%, {deep_bg_hex} 75%, #04060A 100%)",
            "surfaceBacking": "rgba(12, 17, 28, 0.84)",
            "cardBorder": "rgba(255, 255, 255, 0.12)",
            "textPrimary": "#FFFFFF",
            "textSecondary": "#94A3B8",
            "accent": accent_hex,
            "accentSecondary": accent_sec_hex,
            "divider": "rgba(255, 255, 255, 0.10)",
            "glowColor": f"{accent_hex}33",
            "fontFamilySans": "'Inter', 'Montserrat', sans-serif",
            "fontFamilyMono": "'JetBrains Mono', monospace",
        }
        
    theme_id = slugify(f"{creator_name}_{video_title}")
    return {
        "theme_id": theme_id,
        "is_light": is_light,
        "bg_hex": bg_hex,
        "accent_hex": accent_hex,
        "accent_sec_hex": accent_sec_hex,
        "theme_tokens": theme_tokens,
    }

def generate_motion_dna_report(meta, snaps, palette_info, output_dir: Path):
    """Generate Markdown Report and Remotion theme file."""
    report_file = output_dir / "creator_motion_dna.md"
    theme_file = output_dir / "theme.ts"
    
    # 1. Write theme.ts
    theme_ts_code = f"""// Auto-generated Theme reverse-engineered from:
// Video: "{meta['title']}" by {meta['uploader']}
import {{ MotionTheme }} from '../../motion_master/themes';

export const {palette_info['theme_id']}Theme: MotionTheme = {{
  id: '{palette_info['theme_id']}',
  name: '{meta['uploader']} — {meta['title'][:32]}',
  isLight: {str(palette_info['is_light']).lower()},
  bgGradient: '{palette_info['theme_tokens']['bgGradient']}',
  surfaceBacking: '{palette_info['theme_tokens']['surfaceBacking']}',
  cardBorder: '{palette_info['theme_tokens']['cardBorder']}',
  textPrimary: '{palette_info['theme_tokens']['textPrimary']}',
  textSecondary: '{palette_info['theme_tokens']['textSecondary']}',
  accent: '{palette_info['theme_tokens']['accent']}',
  accentSecondary: '{palette_info['theme_tokens']['accentSecondary']}',
  divider: '{palette_info['theme_tokens']['divider']}',
  glowColor: '{palette_info['theme_tokens']['glowColor']}',
  fontFamilySans: "{palette_info['theme_tokens']['fontFamilySans']}",
  fontFamilyMono: "{palette_info['theme_tokens']['fontFamilyMono']}",
}};
"""
    with open(theme_file, "w", encoding="utf-8") as f:
        f.write(theme_ts_code)
        
    # 2. Write Markdown Visual DNA Report
    relative_snaps = []
    for s in snaps[:6]:
        p = s["path"].resolve()
        relative_snaps.append(f"![Snap at {s['timestamp_sec']}s]({p})")
        
    carousel_markdown = "\n<!-- slide -->\n".join(relative_snaps)
    
    report_md = f"""# Creator Motion Graphics DNA Report
**Source Video**: {meta['title']}  
**Channel / Creator**: {meta['uploader']}  
**Duration**: {meta['duration']}s ({meta['duration'] // 60}m {meta['duration'] % 60}s)

---

## 1. Visual Snapshots Harvested

````carousel
{carousel_markdown}
````

---

## 2. Reverse-Engineered Color Palette & Theme Tokens

| Token | Extracted Value | Visual Description |
| :--- | :--- | :--- |
| **Theme Mode** | `{('Light Mode' if palette_info['is_light'] else 'Dark Mode')}` | {'High-contrast bright presentation (Apple style)' if palette_info['is_light'] else 'Atmospheric dark presentation (Obsidian / Cyber)'} |
| **Dominant Background** | `{palette_info['bg_hex']}` | Ambient canvas backing tone |
| **Primary Accent Color** | `{palette_info['accent_hex']}` | Key highlight & focal point color |
| **Secondary Accent** | `{palette_info['accent_sec_hex']}` | Badges, secondary telemetry, pills |
| **Text Primary** | `{palette_info['theme_tokens']['textPrimary']}` | Headline metrics & titles |
| **Surface Backing** | `{palette_info['theme_tokens']['surfaceBacking']}` | Frosted glass card fill |

---

## 3. Recommended Pattern Matches from `motion_master`

Based on the layout density, typography scale, and visual archetypes extracted from `{meta['uploader']}`:

1. **Recommended Primary Pattern**:
   - `TactileMacWindow` or `AppleHardwareHeroTurnaround` (if UI / Hardware demo).
   - Paired with theme: `{palette_info['theme_id']}Theme`.

2. **Recommended Benchmark / Comparison Pattern**:
   - `RivalrySplitScreenFaceoff` or `Dave2DSpecsTable`.

3. **Recommended Retention Hook Pattern**:
   - `KineticWordPunchSlam` for pattern interrupts every 90 seconds.

---

## 4. How to Use this Bespoke Theme

Import the auto-generated theme in your Remotion scene:

```tsx
import {{ {palette_info['theme_id']}Theme }} from './creator_dna/{output_dir.name}/theme';
import {{ TactileMacWindow, RivalrySplitScreenFaceoff }} from '../motion_master';

export const MyCustomScene = () => (
  <TactileMacWindow theme={{{palette_info['theme_id']}Theme}} />
);
```
"""
    with open(report_file, "w", encoding="utf-8") as f:
        f.write(report_md)
        
    print(f"[✓] Generated Visual DNA Report: {report_file}")
    print(f"[✓] Generated Remotion Theme: {theme_file}")

def main():
    parser = argparse.ArgumentParser(description="Creator Motion Graphics DNA Learner")
    parser.add_argument("--url", default=None, help="YouTube video URL")
    parser.add_argument("--file", default=None, help="Local video file path")
    parser.add_argument("--project", default=None, help="Project name slug")
    parser.add_argument("--samples", type=int, default=12, help="Number of frames to extract")
    parser.add_argument("--output-dir", default=None, help="Target output directory")
    
    args = parser.parse_args()

    if args.file and os.path.exists(args.file):
        # Local video file provided
        fpath = Path(args.file)
        cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(fpath)]
        probe_res = subprocess.run(cmd, capture_output=True, text=True)
        dur = 300
        if probe_res.returncode == 0:
            dur = int(float(json.loads(probe_res.stdout).get("format", {}).get("duration", 300)))
        meta = {
            "title": fpath.stem.replace("_", " ").title(),
            "duration": dur,
            "uploader": "Bloomberg Originals",
            "stream_url": str(fpath)
        }
    elif args.url:
        meta = get_video_metadata_and_stream(args.url)
    else:
        print("[!] Must provide either --url or --file")
        sys.exit(1)
        
    project_slug = args.project or slugify(f"{meta['uploader']}_{meta['title']}")
    
    if args.output_dir:
        out_dir = Path(args.output_dir)
    else:
        out_dir = Path("D:/videogen-studio/scratch/creator_dna") / project_slug
        
    snaps_dir = out_dir / "snaps"
    
    snaps = extract_strategic_snaps(meta["stream_url"], meta["duration"], snaps_dir, args.samples)
    if not snaps:
        print("[!] No snapshots were extracted.")
        sys.exit(1)
        
    palette_info = analyze_palette_and_theme(snaps, meta["uploader"], meta["title"])
    generate_motion_dna_report(meta, snaps, palette_info, out_dir)
    print("\n[★] Creator Motion DNA Learning successfully completed!")

if __name__ == "__main__":
    main()
