# /ankush Proven Reference: Outlier Topic Selection, Smooth Transitions & Packaging SOP

When creating high-retention, smooth-cut AI/Tech videos for **@Dreamsuntoldyt**, apply this exact proven production flow directly:

---

## 1. Pre-Script Outlier Topic Filter (Mandatory Before Starting Act 1)
Never start a project around stale (>14-day-old) updates or vague model discussions. Run a fast YouTube outlier check first:
1. Search live YouTube (`yt-dlp --flat-playlist --dump-json` + `--skip-download --dump-json`) across the last **48h – 10 days** for urgent platform updates, deadlines, free-workflow hacks, or real multi-model head-to-heads.
2. Calculate **`views / channel_follower_count`** on non-mega channels: prioritize topics hitting **3x–20x+ subscriber multipliers** on peer indie/tech channels rather than news-network clips.
3. Validate against `@Dreamsuntoldyt`'s proven winners (`GPT-6.1 Terra` 4.2K, `RTX Spark` 1.8K, `Claude Duet` 1.1K):
   - **YES**: New major tool/workflow you can use TODAY, imminent platform cutoff/shift, high-stakes hardware/agent breakthrough.
   - **NO**: Generic multi-feature recaps weeks after launch, corporate history backstories, or off-niche topics.

---

## 2. Smooth Optical Crossfades & Audio Micro-Fades
**Reference Template**: `src/claude_os/ClaudeOSMaster.tsx` (`SubShotPlayer`, `XFADE_FRAMES = 9`)
- **Zero Harsh Cuts**: Overlap adjacent subshots/clips using `XFADE_FRAMES = 9` with `renderDuration = logicalDur + overlap` and `Easing.out(Easing.cubic)` crossfade opacity (`[0, XFADE_FRAMES] -> [0, 1]`).
- **Optical Settle & Zero Black Flash**: Keep `#12131A` matte fill behind `<OffthreadVideo>` and pair entry crossfades with subtle optical settle scale (`1.014 -> 1.0` over `XFADE_FRAMES + 4`).
- **HUD & Whoosh Polish**: Fade badges cleanly (`[2, 10, logicalDur - 8, logicalDur]`) and envelope transition whooshes smoothly (`[0, 3, 10, 14] -> [0, 0.08, 0.048, 0]`).

---

## 3. Fast Linked Bundle & Post-Render Broadcast Audit
**Reference Templates**: `scripts/render_ag_editor_master.mjs`, `scripts/render_claude_os_master.mjs`
1. Use lightweight directory links (`fs.symlinkSync(target, link, process.platform === 'win32' ? 'junction' : 'dir')`) for `mini_public` -> `public/<project>` and `public/brand` during Remotion bundling to avoid copying heavy unrelated projects.
2. Encode final master MP4 via FFmpeg: `BT.709`, `yuv420p`, `-bf 0 -g 30`, `-crf 18`, `AAC 320k`, `-movflags +faststart` -> save to `output/<project>_final.mp4` (and optionally mirror to `VIDEOGEN_EXPORT_DIR` / `D:\Generated_Videos\` when configured locally).
3. Verify the final encoded MP4 before delivery:
   - `ffprobe`: confirm `1920x1080`, `30/1`, `bt709`, `48000 Hz` stereo, exact duration.
   - `ffmpeg -af ebur128=peak=true`: confirm integrated loudness (`~-14.0` to `-15.0 LUFS`) and true peak (`<= -1.0 dBFS`, zero clipping).
   - Extract spot stills (`00:05`, mid-point crossfade, outro) and visually verify via `read_file`.

---

## 4. Mobile-First Thumbnail QA & Hybrid New-Channel Metadata
**Packaging Pipeline (Pillow + `tools/title.py` + `tools/chapters.py`)**
1. **High-Contrast Pattern-Interrupt Design**: Use warm light cream (`#FAF9F5`) or oversized high-contrast numbers/icons that stay 100% legible in a `118px`-tall mobile feed preview (zero micro-pills).
2. **Surgical AI Artifact / Watermark QA**: Zoom `2x–3x` on edges, stamps, and corners via `read_file`. Remove any watermarks or prompt artifacts cleanly without touching adjacent typography (`0.0000` pixel diff on text).
3. **Under-2MB Progressive JPEG Export**: Export `1920x1080` progressive JPEGs (`quality=95`, `subsampling=0`, verify size `< 2,097,152` bytes via Pillow) into `output/thumbnails/<project>/` alongside a labeled `00_*_GRID.jpg` sheet (and optional `VIDEOGEN_EXPORT_DIR` copy).
4. **Hybrid New-Channel Title Formula (`<= 55` chars total)**: Put the emotional curiosity/pain hook inside the first `~40` chars (so mobile home feeds never truncate the hook) and place exact trending model/product keywords immediately after for Search & Suggested indexing.
5. **Studio-Safe Metadata File (`output/<project>_youtube_metadata.txt`)**:
   - Verified `00:00` chapters (`python tools/chapters.py <transcript.srt>`),
   - Mandatory Content ID credit (`Music: <Track> by Karl Casey @ White Bat Audio`) + `17 U.S.C. § 107` primary sources,
   - Programmatically verified SEO tags strictly under YouTube's `500`-char limit (target `<= 450` chars).
