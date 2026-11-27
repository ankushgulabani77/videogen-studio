---
name: ankush
description: Master human documentary act production engine for Dreams Untold (@Dreamsuntoldyt). Enforces the Ankushskills + Ankushskillmg + Bloomberg Originals standard. Use when the user types /ankush or asks to produce an act for a new or ongoing documentary with a reference video link and act number.
---

# /ankush — Master Human Documentary Production Engine
**Channel Standard**: Dreams Untold (`@Dreamsuntoldyt`)  
**Methodology**: Ankushskills + Ankushskillmg + Bloomberg Originals Pattern  
**Core Doctrine**: High-retention, broadcast-grade investigative documentaries built from authentic research, verified soundbites, and 100% face-free cinematic B-roll under narration.

---

## 1. HOW TO INVOKE `/ankush`

Whenever the user invokes `/ankush`, parse the arguments into one of two workflows:

### Scenario A: Starting a NEW Documentary Project
**User Input**:
```
/ankush act 1 <REFERENCE_YOUTUBE_URL>
```
*Example*: `/ankush act 1 https://www.youtube.com/watch?v=k1zS_523uoc`

**Agent Execution**:
1. Identify the documentary subject from the URL and initialize project assets in `public/<project>/` and `scratch/<project>/`.
2. Extract the reference video transcript and subtitle cues via `yt-dlp`.
3. Map out the full multi-act documentary arc (Acts 1 through 6) based on the reference video's investigative structure, modernizing all metrics and facts to today's date.
4. Execute the 7-Step Pipeline for **Act 1 ONLY** in Editorial Development Mode.

---

### Scenario B: Continuing a RUNNING Documentary Project
**User Input**:
```
/ankush act [X]
```
*Example*: `/ankush act 3`

**Agent Execution**:
1. Identify the active project and verify all previously completed acts (Acts 1 to [X-1]).
2. Load `scratch/used_assets_master.txt` to guarantee 0% asset duplication.
3. Scan the corresponding chapter of the reference documentary.
4. Execute the 7-Step Pipeline for **Act [X] ONLY**.

---

## 2. THE 14 NON-NEGOTIABLE LAWS ("HALL OF MISTAKES")

Every act must strictly comply with these 14 laws:

1. **Zero Clip & Soundbite Repetition**:
   - Every single subshot MUST have a 100% unique visual asset.
   - Zero clip reuse within the act, and zero overlap with any previous act.
   - Zero duplicate interview quotes across the entire master video.
   - **STRICT BAN ON TEASER TRAILERS**: Never re-slice the official 90-second teaser trailer across multiple acts. Harvest fresh, authentic 4K gameplay from top creators and developer making-of archives.

2. **Original Vector SVG Logos & High-Res Portraits Only**:
   - Never procedurally approximate, draw, or generate mock logos.
   - Download the official vector SVG (Wikimedia Commons / verified brand kit). Dock cleanly in `EntitySpotlight`.

3. **Lower-Third TV Ticker Collision Clearance**:
   - Broadcast news footage (CNBC, Bloomberg, ABC7) comes with burned-in lower-third tickers.
   - MANDATE: Scale up footage by 10%–15% (`crop=1280:500:0:0` on 720p) to push burned-in TV graphics completely out of frame before placing Dreams Untold typography.

4. **Face-Free Under Narrator VO & YouTuber Ban**:
   - Visuals under narrator VO must be **100% FACE-FREE** (pure gameplay, developer tools, telemetry, architecture charts, cityscapes).
   - STRICT BAN on external YouTubers, influencers, bedroom podcasters, or people speaking into microphones in gaming chairs.
   - NEVER show a human face mouthing words silently under narrator VO.

5. **Syllable 1 Lock, Full Sentence Completion & Breath Decay**:
   - Audio and video for unmuted soundbites MUST originate from the exact same master timecode.
   - Start cleanly on Syllable 1.
   - The speaker MUST complete their full grammatical thought (ending cleanly on a period, verified with Whisper word-level timestamps). Never cut off on a comma or dangling clause.
   - Mandatory **18–24 frame (0.6s–0.8s) natural acoustic breath decay** AFTER the speaker finishes before narrator VO resumes.
   - Transcode video to All-Intra CRF 18 fastdecode 1080p, audio normalized to -14.0 LUFS 48kHz stereo WAV.

6. **Visual-to-Badge Consistency**:
   - Corner badges and labels must 100% match the on-screen physical hardware or subject.

7. **Chronological Data & Milestone Integrity**:
   - Financial valuations, funding rounds, and milestone metrics must follow strict chronological progression across the script.

8. **Phonetic TTS Script Mastering**:
   - Write difficult acronyms, proper names, or portmanteau words phonetically in the TTS text input (`Sass-pocalypse`, `Ah-mo-day`, `Preh-see-tah Park`).
   - Voiceover normalized to -14.0 LUFS (`en-US-AndrewMultilingualNeural`, `rate="+3%"`).

9. **Permanent Watermark Anchor**:
   - Dreams Untold channel watermark locked to the top-right corner, covering any burned-in third-party watermark. Never collide with titles or badges.

10. **Ban on Artificial Shake & Abstract Gradients**:
    - Zero simulated camera wobble. Zero generic pastel/Canva gradients. Real physical footage only, with subtle Ken Burns drift (`scale: 1.0` ➔ `1.04`).

11. **Direct-on-Footage Typography (`ankushskillmg`)**:
    - ZERO floating UI boxes, ZERO red wireframe containers.
    - Pure white `#FFFFFF` typography with dual-tier drop shadow (`textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 4px 20px rgba(0,0,0,0.85)'`).
    - Maximum ONE `#EF4444` red punch word per title.

12. **Frozen Still Image Hold Ban (>1.5s Hold Ban)**:
    - Still documents, filings, and press headlines have a STRICT MAXIMUM LIFESPAN of 45–50 frames (1.5s–1.67s). Must immediately cut to rapid-motion 1080p B-roll.

13. **Mathematical Headroom Rule (Zero Freezes)**:
    - Available packets $X \ge$ Timeline duration $Y$ ($Y \le X$).
    - Positive headroom of +60f to +90f minimum on all video files.

14. **Strict Rule 10 Render Gate**:
    - NEVER trigger full video renders (`npx remotion render`) without explicit user instruction: *"proceed to render"*.
    - Only render QA still frames (`npx remotion still`) for frame-by-frame visual audit.

---

## 3. THE 7-STEP HUMAN ACT PRODUCTION PIPELINE

1. **Step 1: Reference Forensic Scan**: Parse the reference video chapter, map the core conflict and data points, and update all metrics through today's frontier date.
2. **Step 2: Primary-Source Asset Harvesting**: Extract authentic unmuted soundbites from master footage; harvest 100% unique 4K gameplay and developer making footage (banning trailer re-use).
3. **Step 3: Zero-Repetition Audit**: Cross-reference against `scratch/used_assets_master.txt` and visually inspect sample frames (`read_file`).
4. **Step 4: Soundbite Mastering**: Verify Syllable 1 lock, complete sentences with Whisper timestamps, 18–24f breath decay, and crop TV banners.
5. **Step 5: Scriptwriting & TTS**: Narration locked to physical assets ("what we say is on screen at that exact frame"), 5–8 word spoken beats, phonetic spelling, -14.0 LUFS. **Present script to user for approval**.
6. **Step 6: Remotion Assembly & Headroom Verification**: Build cleanly in `src/<project>/actX_data.ts` using `<OffthreadVideo>` ONLY, positive headroom, and dynamic audio ducking.
7. **Step 7: QA Still Audits & Render Gate**: Render key transition frames (`npx remotion still`), visually inspect via `read_file`, compile audit artifact, and **await explicit user command before triggering any video render**.
