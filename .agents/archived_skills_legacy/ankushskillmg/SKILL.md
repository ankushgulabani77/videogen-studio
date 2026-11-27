---
name: ankushskillmg
description: The Human Documentary Motion Graphics Standard for Dreams Untold and world-class YouTube documentaries. Strictly bans floating UI boxes, nested cards, and dashboard widgets. Enforces direct-on-footage typography, the 5 human visual patterns (Direct Punch Words, Clean Corner Attribution, Authentic Social/Document Focus with Sentence Highlighters, Journalistic Newspaper Mastheads, and Minimalist Hardware Cutout Charts), and locks word-to-word screen synchronization.
---

# ANKUSHSKILLMG — THE HUMAN DOCUMENTARY MOTION GRAPHICS STANDARD
### Master Motion Design & Visual Engineering System for Dreams Untold
**Channel Standard**: [Dreams Untold (@Dreamsuntoldyt)](https://www.youtube.com/@Dreamsuntoldyt)  
**Benchmarks**: The Wall Street Journal (WSJ) Video, Vox, Johnny Harris, Bloomberg Originals, Dave2D, MKBHD  
**Core Purpose**: Eliminate the "AI-Made" look caused by floating boxes, rounded cards, and tech HUD clutter. Deliver human, editorial broadcast motion graphics that maximize retention.

---

## 1. THE ANTI-AI LAW: WHY FLOATING BOXES KILL RETENTION

Amateur and AI-generated videos suffer from the **"Box Inside Box" Trap**:
1. **Floating Card Boxes**: Wrapping every text headline in a dark rounded rectangle with borders (`border: 1px solid rgba(...)`, `background: rgba(14, 18, 26, 0.9)`).
2. **Nested Warning Boxes**: Putting a red-bordered box inside a modal card inside the video.
3. **Persistent Tech HUDs**: Leaving a heavy, dark "Timeline Tracker" box in the corner for minutes, blocking footage and forcing viewers to read tiny monospace text.
4. **Pill Badges**: Wrapping every single label (`PRIMARY SOURCE`, `UNMUTED SPEECH`) in a glowing rounded pill.

### The Viewer Reaction:
> *"As soon as viewers see floating boxes and nested dashboard cards, their brains register it as an automated AI slide or corporate PowerPoint. They immediately know there was zero human effort, get bored, and skip the video."*

### THE ZERO-BOX & MINIMALIST TEXT LAW:
- **NEVER wrap text in floating rounded `<div>` cards over video.**
- **NEVER put borders, pill backgrounds, or dark container boxes around titles or lower thirds.**
- **NEVER stack multi-line, multi-color text (e.g. cyan tag + white title + orange subtitle + white paragraph + boxed badge). It looks like amateur AI slop.**
- **Maximum 1 to 2 lines on screen (3 to 6 words maximum).** No one pauses the video to read. If human eyes cannot absorb it in 1.0–1.5 seconds while watching the footage, DELETE IT.
- **Single-Color Monochromatic Typography**: All text strictly in crisp pure white (`#FFFFFF`). If very important, ONLY that single critical punch word can be in red (`#EF4444`).
- **100% Literal Eye-to-Ear Brand Synchronization**: When any company, lab, or model is spoken (OpenAI, ChatGPT, Google, Meta, Microsoft, Amazon, TSMC, Sega), its official vector SVG logo + brand name MUST appear on screen at that exact frame.
- **The 3 Walls Clear Spotlight Law**: When introducing or breaking down the 3 walls, each wall must appear sequentially (Wall 1, then Wall 2, then Wall 3) with a single, clear, bold punch phrase, never lumped together in one dashboard card.
- **Typography MUST sit DIRECTLY on the video footage**, using high-contrast color, weight, and natural cinematic drop shadows (`text-shadow: 0 2px 12px rgba(0,0,0,0.85)`).
- **The ONLY exception for a container**: Authentic real-world physical objects — an authentic social media post (tweet embed), an SEC 10-K document sheet, or a physical newspaper front page, while softly dimming the video background.

---

## 2. THE 5 HUMAN DOCUMENTARY MOTION PATTERNS

Every motion graphic in Dreams Untold MUST follow one of these 5 human patterns distilled from top documentary channels:

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ PATTERN 1: DIRECT-ON-FOOTAGE PUNCH WORDS (WSJ / Vox Standard)                │
│ Big, bold, single-concept words overlaid directly on cinematic B-roll.       │
│ ZERO BOXES. High-retention visual sync.                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ PATTERN 2: CLEAN CORNER ATTRIBUTION (Broadcast Lower-Third)                  │
│ Speaker names, roles, and archive locations directly in the corner.          │
│ Two lines of pure typography. Zero pill containers, zero neon dots.          │
├──────────────────────────────────────────────────────────────────────────────┤
│ PATTERN 3: AUTHENTIC DOCUMENT / TWEET FOCUS WITH SENTENCE HIGHLIGHTER         │
│ Clean 1:1 replica of the tweet or document. Background video softly dimmed.  │
│ A realistic hand-drawn highlighter animates across the EXACT spoken line.   │
├──────────────────────────────────────────────────────────────────────────────┤
│ PATTERN 4: JOURNALISTIC NEWSPAPER MASTHEAD & HEADLINES                       │
│ Official masthead (WSJ / NYT / Nikkei) with horizontal divider rule.         │
│ Giant bold editorial serif headline directly over darkened footage.          │
├──────────────────────────────────────────────────────────────────────────────┤
│ PATTERN 5: MINIMALIST HARDWARE CUTOUT FACEOFF CHARTS                         │
│ Clean, spacious comparison with real product PNG cutouts.                    │
│ Minimalist numerical axis, flat matte bars, and clear source citation.       │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

### PATTERN 1: DIRECT-ON-FOOTAGE PUNCH WORDS (THE `ENGAGEMENT` LAW)
*Reference: WSJ Documentary — Single bold word over authentic office footage.*

When the narrator speaks a pivotal word, superpower, or metric:
- Display that single word or short phrase directly over the video.
- **Font**: Ultra-bold sans-serif (`Inter`, `Helvetica Neue`, system-ui), uppercase.
- **Size**: **80px – 130px**.
- **Color**: Pure white (`#FFFFFF`) or high-contrast brand accent.
- **Drop Shadow**: `text-shadow: 0 4px 20px rgba(0, 0, 0, 0.9), 0 2px 6px rgba(0, 0, 0, 0.7)`.
- **Motion**: Subtle scale-up (`1.0` ➔ `1.03`) with a clean 6-frame fade-in and fade-out.
- **Lifespan**: **1.5s – 2.5s** strictly. Never linger.

```tsx
// Pattern 1: Pure Direct-On-Footage Punch Word (With Single Red Punch Word Exception)
export const MinimalistDirectPunch: React.FC<{
  prefixText?: string;
  punchWord: string;
  suffixText?: string;
  subtext?: string;
  durationInFrames?: number;
}> = ({ prefixText, punchWord, suffixText, subtext, durationInFrames = 60 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 8, durationInFrames - 10, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const scale = interpolate(frame, [0, durationInFrames], [0.98, 1.03], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'baseline',
          justifyContent: 'center',
          gap: 16,
          color: '#FFFFFF',
          fontSize: 88,
          fontWeight: 900,
          letterSpacing: '-0.02em',
          textTransform: 'uppercase',
          fontFamily: "'Inter', -apple-system, sans-serif",
          textShadow: '0 4px 24px rgba(0, 0, 0, 0.95), 0 2px 8px rgba(0, 0, 0, 0.9)',
          textAlign: 'center',
        }}
      >
        {prefixText && <span>{prefixText}</span>}
        <span style={{ color: '#EF4444' }}>{punchWord}</span>
        {suffixText && <span>{suffixText}</span>}
      </div>

      {subtext && (
        <div
          style={{
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginTop: 14,
            fontFamily: "'Inter', -apple-system, sans-serif",
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.95)',
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};
```

---

### PATTERN 1B: OFFICIAL BRAND VECTOR SPOTLIGHT (100% EYE-TO-EAR SYNC)
*Reference: Dreams Untold — Official OpenAI, ChatGPT, Google, Microsoft, Meta logos.*

Whenever any frontier company, lab, or model is spoken in the voiceover:
1. **Never show bare generic text**: Always render the official vector SVG logo alongside the name.
2. **Instant Sync**: Appears on the exact frame the name is voiced.
3. **Pure Typography**: Monochromatic crisp white (`#FFFFFF`) with optional single red accent.
4. **Zero Card Container**: Floats directly on the authentic cinematic footage with natural shadow.

```tsx
// Pattern 1B: Official Brand Vector Spotlight
export const BrandSpotlight: React.FC<{
  LogoComponent: React.ComponentType<{ size?: number }>;
  brandName: string;
  subtitle?: string;
  logoSize?: number;
  durationInFrames?: number;
}> = ({
  LogoComponent,
  brandName,
  subtitle,
  logoSize = 80,
  durationInFrames = 60,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 8, durationInFrames - 8, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const scale = interpolate(frame, [0, durationInFrames], [0.98, 1.02], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 24,
          filter: 'drop-shadow(0 4px 20px rgba(0, 0, 0, 0.9))',
        }}
      >
        <LogoComponent size={logoSize} />
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 76,
            fontWeight: 900,
            letterSpacing: '-0.02em',
            fontFamily: "'Inter', -apple-system, sans-serif",
            textTransform: 'uppercase',
            textShadow: '0 4px 24px rgba(0, 0, 0, 0.95)',
          }}
        >
          {brandName}
        </span>
      </div>

      {subtitle && (
        <div
          style={{
            color: 'rgba(255, 255, 255, 0.88)',
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginTop: 14,
            fontFamily: "'Inter', -apple-system, sans-serif",
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.95)',
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
```

---

### PATTERN 1C: THE SEQUENTIAL SPOTLIGHT (REPLACING DASHBOARD BOXES)
*Reference: Dreams Untold — Wall 1 ➔ Wall 2 ➔ Wall 3.*

When breaking down multi-part concepts (e.g. 3 Walls, 4 Pillars, 3 Cracks):
- **BANNED**: Placing 3 cards side-by-side in a dashboard box (`WallCrackBreakdown`).
- **MANDATORY**: Each concept gets its own sequential, full-screen spotlight timed to voiceover cues:
  * Beat 1: `WALL 1: SOFTWARE` (Over datacenter rack footage)
  * Beat 2: `WALL 2: THE SYSTEM` (Over NVLink copper spine footage)
  * Beat 3: `WALL 3: SPEED & SUPPLY` (Over TSMC EUV wafer footage)

---

### PATTERN 2: CLEAN CORNER ATTRIBUTION (THE WSJ BYLINE STANDARD)
*Reference: WSJ Documentary — `ROLFE WINKLER / WSJ REPORTER`.*

When introducing a person, primary-source soundbite, or footage location:
- Sits directly in the corner (top-left, lower-left, or top-right).
- **NO PILL BOX. NO BACKGROUND RECTANGLE. NO BORDER. NO GREEN STATUS DOT.**
- **Line 1 (Name / Location)**: Bold, crisp white (`#FFFFFF`), `30px – 38px`, uppercase, `fontWeight: 800`.
- **Line 2 (Role / Source)**: Secondary white (`rgba(255, 255, 255, 0.78)`), `18px – 22px`, uppercase, `letterSpacing: 0.08em`.
- **Drop Shadow**: Natural broadcast drop shadow (`text-shadow: 0 2px 10px rgba(0,0,0,0.85)`).
- **Lifespan**: Appears for **3.5s – 4.5s**, then fades out.

```tsx
// Pattern 2: Clean Corner Attribution (Zero Box)
export const CleanCornerAttribution: React.FC<{
  primary: string;
  secondary: string;
  position?: 'top-left' | 'bottom-left' | 'top-right';
}> = ({ primary, secondary, position = 'bottom-left' }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, 90, 105], [0, 1, 1, 0]);
  const translateY = interpolate(frame, [0, 12], [8, 0], { extrapolateRight: 'clamp' });

  const posStyle: React.CSSProperties =
    position === 'bottom-left'
      ? { bottom: 60, left: 70 }
      : position === 'top-left'
      ? { top: 60, left: 70 }
      : { top: 60, right: 70, textAlign: 'right' };

  return (
    <div
      style={{
        position: 'absolute',
        ...posStyle,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        style={{
          color: '#FFFFFF',
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: '-0.01em',
          textTransform: 'uppercase',
          fontFamily: "'Inter', -apple-system, sans-serif",
          textShadow: '0 2px 12px rgba(0, 0, 0, 0.9), 0 1px 3px rgba(0, 0, 0, 0.8)',
          lineHeight: 1.15,
        }}
      >
        {primary}
      </div>
      <div
        style={{
          color: 'rgba(255, 255, 255, 0.75)',
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginTop: 4,
          fontFamily: "'Inter', -apple-system, sans-serif",
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
        }}
      >
        {secondary}
      </div>
    </div>
  );
};
```

---

### PATTERN 3: AUTHENTIC DOCUMENT / TWEET FOCUS WITH SENTENCE HIGHLIGHTER
*Reference: WSJ / MKBHD — Tim Cook Mac Pro tweet with blue marker highlighter.*

When quoting a key statement, executive tweet, or contract clause:
1. **Background Dim**: Video underneath is softly dimmed to `40% opacity` with a subtle blur (`backdropFilter: blur(6px)`).
2. **Authentic Primary Card**: 1:1 authentic replica of the platform (clean white card with authentic profile avatar, handle, verified badge, and clean typography).
3. **The Highlighter Stroke (The Retention Lock)**:
   - A hand-drawn marker highlighter bar animates across the **exact sentence being read by voiceover**.
   - Color: Semi-transparent cyan (`rgba(56, 189, 248, 0.45)`), warm amber (`rgba(251, 191, 36, 0.45)`), or neon yellow.
   - Rest of the text is unhighlighted, creating an irresistible visual magnet.

---

### PATTERN 4: JOURNALISTIC NEWSPAPER MASTHEAD & HEADLINES
*Reference: WSJ Documentary — Tariff Front-Page Scoop.*

When proving an industry event, policy shift, or breaking news:
- **Background Video**: Darkened to `35% – 45%` opacity.
- **Top**: Official masthead in authentic publication typography (`THE WALL STREET JOURNAL.`, `THE NEW YORK TIMES`, `BLOOMBERG NEWS`).
- **Hairline Rule**: Crisp 1px horizontal line across the frame (`border-bottom: 1px solid rgba(255, 255, 255, 0.35)`).
- **Headline**: Massive, bold editorial serif typography (`52px – 68px`, Georgia, Cheltenham, Times New Roman):
  * Example: *"Trump Exempts Tech Companies That Invest in U.S. From 100% Chip Tariffs"*
- **Byline & Date**: Clean sans-serif line below in `rgba(255, 255, 255, 0.7)`.
- **ZERO CARD CONTAINER**: The headline lives directly in the cinema space, looking like an authentic documentary title card.

```tsx
// Pattern 4: Journalistic Newspaper Scoop
export const JournalisticNewspaperHeadline: React.FC<{
  publication: string;
  headline: string;
  byline: string;
  date: string;
}> = ({ publication, headline, byline, date }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 120, 135], [0, 1, 1, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(10, 12, 16, 0.65)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 120px',
        opacity,
        zIndex: 35,
      }}
    >
      {/* Masthead */}
      <div
        style={{
          color: '#FFFFFF',
          fontSize: 28,
          fontWeight: 900,
          fontFamily: "'Playfair Display', Georgia, serif",
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          paddingBottom: 10,
          borderBottom: '1px solid rgba(255, 255, 255, 0.4)',
          marginBottom: 24,
        }}
      >
        {publication}
      </div>

      {/* Main Newspaper Headline */}
      <div
        style={{
          color: '#FFFFFF',
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          fontFamily: "Georgia, 'Times New Roman', serif",
          maxWidth: 1300,
          marginBottom: 24,
          textShadow: '0 2px 16px rgba(0, 0, 0, 0.8)',
        }}
      >
        {headline}
      </div>

      {/* Byline & Date */}
      <div
        style={{
          color: 'rgba(255, 255, 255, 0.72)',
          fontSize: 18,
          fontWeight: 600,
          fontFamily: "'Inter', -apple-system, sans-serif",
          letterSpacing: '0.02em',
        }}
      >
        By {byline} · {date}
      </div>
    </div>
  );
};
```

---

### PATTERN 5: MINIMALIST HARDWARE CUTOUT FACEOFF CHARTS
*Reference: WSJ / Dave2D — Apple Units Sold in 2024 (Mac Mini vs iPhone).*

When comparing market share, unit sales, or performance:
- **Clean Spacious Background**: Soft matte dark backing (`#0D1117` or softened dimmed video).
- **Bold Header**: **`APPLE UNITS SOLD IN 2024`** or **`NVIDIA VS ENTIRE GERMAN STOCK MARKET`**.
- **Real Product PNG Cutouts**: Real transparent cutout image of the product (e.g. Mac Studio photo vs iPhone lineup photo, or NVIDIA GPU vs rival chip) placed directly next to the axis.
- **Minimalist Axis**: Crisp numerical ticks (`0`, `50M`, `100M`, `150M`, `200M`, `250M`) with thin 1px vertical hairline divider guidelines.
- **Solid Flat Matte Bars**: Single solid color (cyan, warm gold, or emerald). Zero gradient clutter.
- **Source Citation**: Clean, subtle uppercase citation at the bottom.

---

## 3. THE "PURGE UNWANTED SMALL TEXT" MANDATE

Top documentary creators never put micro-text on screen:
1. **Banned**: `TTNFI TNF TRACKFR • 11-YR LOG`, `ACT 02 · ARCHITECTURE`, `STATUS: VERIFIED`, `LAT: 37.3881N`, and fake status coordinates.
2. **Mobile Readability Rule**: Over 70% of YouTube documentary views happen on smartphones. If a viewer cannot read a piece of text at arm's length on a 6-inch phone screen, **DELETE IT**.
3. **Minimum Font Sizes**:
   - Primary punch titles / speaker names: **32px – 48px** minimum.
   - Giant punch words (Pattern 1): **80px – 130px**.
   - Byline / secondary labels: **18px – 24px** minimum.
   - Absolute minimum font size anywhere: **16px**. Anything smaller is strictly banned.

---

## 4. THE LITERAL "WORD-TO-WORD" SCREEN SYNC LAW

Every visual reveal must trigger at the exact millisecond the word is spoken:
- If narrator says **"Seventy-five percent margins"** ➔ Punch **`75% GROSS MARGIN`** in bold typography.
- If narrator says **"Five thousand cables"** ➔ Punch **`5,184 COPPER CABLES`**.
- If narrator says **"Shoichiro Irimajiri"** ➔ Corner attribution **`SHOICHIRO IRIMAJIRI / EXEC VP · SEGA OF JAPAN`**.
- If narrator says **"Virtua Fighter"** ➔ Show arcade 3D gameplay, not random silicon wafers.

---

## 5. REVENUE & RETENTION CHECKLIST (RUN BEFORE EVERY TURN)

- [ ] **Zero Floating Boxes**: Are there any rounded cards, modal boxes, or pill badges floating over video? (If yes, strip them!).
- [ ] **Direct-On-Footage Typography**: Does the text sit directly on the video with natural drop shadows?
- [ ] **Single Red Punch Rule**: Is text monochromatic white `#FFFFFF`, with at most ONE single punch word in `#EF4444`?
- [ ] **Purged Multi-Line Slop**: Is text limited strictly to 1–2 lines (3–6 words max)? Are all category tags and paragraph cards removed?
- [ ] **100% Brand Vector Sync**: When a tech company or model is voiced (OpenAI, ChatGPT, Google, Meta, Microsoft, Amazon), does its official SVG vector logo appear?
- [ ] **Sequential Multi-Concept Spotlights**: Are multi-part concepts (e.g. Wall 1, Wall 2, Wall 3) revealed one by one instead of a 3-box dashboard?
- [ ] **Zero Duplicate Clips**: Has the video been verified to have 0 repeated b-roll clips across the entire documentary?
- [ ] **Purged Small Text**: Is every font $\ge 24\text{px}$? Are fake HUD status logs deleted?
- [ ] **Sentence Highlighter**: Do quote/tweet cards have a clear marker highlight on the exact spoken sentence?
- [ ] **Authentic Hardware Cutouts**: Do comparison charts feature real product cutouts instead of generic colored boxes?
- [ ] **100% Mobile Legible**: Is the layout clean, spacious, and uncluttered on mobile screens?
