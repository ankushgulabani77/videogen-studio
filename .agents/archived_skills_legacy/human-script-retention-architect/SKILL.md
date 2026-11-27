---
name: human-script-retention-architect
description: >
  Master system for crafting high-retention, human-sounding YouTube tech and AI scripts that prevent mid-video drop-off and skipping. Enforces word-by-word forensic fact verification (zero historical anachronisms or AI hallucinations), the Human Spoken Connection Standard (5-8 word spoken beats, mandatory contractions, the Mirror Protocol, coffee-shop conversational cadence), and George Blackman's Open Loop retention architecture.
---

# Human Script Retention Architect
### *The Science of 70%+ Audience Retention, Zero Hallucinations, and Genuine Human Connection*

---

## 0. THE CORE PROBLEM: WHY TECH VIDEOS GET CLICKS BUT GET SKIPPED

Viewers click on high-CTR thumbnails and intriguing titles, but YouTube analytics show catastrophic drop-offs and jagged "skipping valleys" across the timeline. 

There are four mathematical causes for this:
1. **The "Decades Ago" Hallucination (Fatal Inaccuracy Mistake)**:
   - When an AI-written script casually claims *"decades ago we used AI"* or confuses software history (e.g. Fortran from 1957) with modern generative AI (transformers from 2017), tech-savvy viewers instantly lose trust, feel insulted, post mocking comments, and click away.
2. **The "Textbook Lecture" Tone (The Academic Drone)**:
   - Writing the script like a university paper or corporate whitepaper (*"To understand why this is revolutionary, one must examine the legacy paradigm..."*). Viewers subconsciously detect this as robotic and click the 10-second skip button repeatedly.
3. **The "Invisible Ghost" Problem (Zero Human Empathy)**:
   - Talking *about* corporations (what Google or NVIDIA did) in abstract third person, without ever holding up a mirror to the viewer's personal frustrations, lost weekends, or daily workflow.
4. **Predictable Linear Structure (Zero Curiosity Loops)**:
   - Explaining a concept, finishing it completely, and having a dead silence or boring summary. The viewer feels they got the point and skips forward 60 seconds or exits the video.

---

## 1. PILLAR 1: THE FORENSIC FACT VERIFICATION PROTOCOL (THE ANTI-EMBARRASSMENT LAW)

Before a single word of voiceover is recorded or synthesized, EVERY script must undergo a line-by-line verification against primary official engineering sources:

### The 5 Fact-Checking Laws:
1. **The Generative AI vs Legacy Software Timeline Distinction**:
   - **Never conflate software antiquity with AI capability**:
     * Fortran, C, and Unix codebases date back 40–50+ years.
     * Chromium/WebKit layout origins date back ~20 years.
     * Machine learning / Neural networks had academic research in the 1980s–1990s.
     * **Generative Large Language Models & Autonomous Agents DO NOT date back decades**. They began with the Transformer architecture (2017) and consumer deployment (2022+).
   - If a script mentions *"decades"*, *"40 years"*, or *"ancient"*, it MUST explicitly identify **the human-written software language** (e.g. *"forty-year-old Fortran code"*) and NEVER imply AI was operating back then.
2. **Primary Keynote Alignment**:
   - Every claim must map directly to what the engineers demonstrated on stage or in published papers.
   - If quoting or following an unmuted soundbite, the voiceover immediately after MUST bridge and contextualize what the engineer just said, rather than abruptly jumping to an unrelated topic.
3. **Benchmark Spec Discipline**:
   - Token limits, context windows, benchmark scores, and prices must be exact:
     * Claude 3.5 Sonnet: 8,192 max output tokens (not "unlimited").
     * GPT-4o: 16,384 max output tokens.
     * Gemini 4 Argon: 1,000,000 output decode tokens.
     * Context Caching: 95% discount ($0.10 / 1M cached tokens vs $2.00 / 1M standard input).
4. **Automated Fact & Keyword Scan**:
   - Run `python scripts/verify_script_facts.py` to flag any temporal keywords (`decade`, `fifty years`, `history`, `century`, `ago`) and verify their context.
5. **The Unmuted Speaker Rule**:
   - If an official engineer is speaking on camera (unmuted), let their authentic words carry the technical authority. Do not over-explain or contradict their statement.

---

## 2. PILLAR 2: THE HUMAN SPOKEN CONNECTION STANDARD (ANTI-TEXTBOOK CADENCE)

Human speech is not written English read aloud. It has rhythm, breath, hesitation, and direct interpersonal empathy.

### Law 1: The 5-to-8 Word Spoken Beat
Spoken thoughts occur in short, rhythmic clusters (average 5 to 8 words per beat). Long compound sentences with multiple clauses cause cognitive fatigue:
* ❌ **Textbook (Banned)**: *"Due to the physical limitations of mechanical downforce, traditional automotive engineering has been constrained by a friction coefficient of 1.3G on standard tarmac surfaces."*
* ✅ **Human Spoken Beats (Mandatory)**: *"Here's the problem. (3 words) Normal tires hit a physical wall. (6 words) Once you pull one point three Gs, (8 words) rubber simply shreds. (3 words) So no matter how much horsepower you have... (8 words) you can't launch any faster. (5 words) Unless you cheat physics." (4 words)*

### Law 2: Mandatory Spoken Contractions
In natural human conversation, people almost never speak without contractions. Uncontracted phrases sound like a robotic text-to-speech engine:
* Always write: `it's`, `they've`, `doesn't`, `can't`, `here's`, `you're`, `we've`, `won't`.
* Ban: `it is`, `they have`, `does not`, `cannot`, `here is` (unless used once for deliberate dramatic emphasis).

### Law 3: The "Mirror" Protocol (Translating Specs into Relatable Human Pain)
Within the first 15 seconds of opening any technical chapter, translate the engineering milestone into a visceral human frustration:
* *Instead of*: *"Argon refactored 6 million lines of C++ layout code in Chromium..."*
* *Say (The Mirror)*: *"Have you ever opened an old project you haven't touched in six months, and you're literally terrified of changing a single line of code? Because you know that one tiny edit will break three other features you forgot existed? Now imagine that exact nightmare, but multiplied across forty million lines of code. That's Chromium..."*

### Law 4: Grounded Human Reactions & Vulnerability
Include authentic creator reactions, skepticism, and humor:
* *"Which is honestly a little terrifying the first time you see it happen."*
* *"It's clunky. It's slow. But it actually worked."*
* *"Now let's be completely honest for a second."*
* *"Think about that for a second."*

### Law 5: The Coffee Shop / Read Aloud Test
Read every line aloud standing up. If you would not say that exact sentence to a smart friend across a desk or at a coffee shop, **delete it immediately**.

---

## 3. PILLAR 3: THE ANTI-SKIPPING RETENTION ENGINE (DEFEATING MID-VIDEO SAG)

Viewers press the 10-second skip button or exit when they feel the narrative has stalled, or when they feel they already know what is coming next.

### Law 1: The 45-Second Open Loop Chain (Zeigarnik Effect)
Never close a curiosity loop without planting the seed for the next one:
```
[Hook] ──> Open Loop #1 ──> [Mini-Payoff #1] ──> Open Loop #2 ──> [Payoff #2] ...
                ▲                                     │
                └────────── Never Dead Silence ───────┘
```
* **The Golden Rule**: Before revealing the solution to Problem A, tease the high-stakes complication of Problem B (*"We'll see how they solved the cooling paradox in two minutes, but first, watch what happens when you cut the internet connection..."*).

### Law 2: Misconception-First Architecture (Derek Muller / Veritasium)
Start every chapter by addressing what 90% of viewers mistakenly assume:
1. **The Common Assumption**: *"You probably assume the reason AI agents fail at coding is because they aren't smart enough."*
2. **The Anomaly (Proof)**: *"Except benchmarks show they solve 90% of LeetCode hard problems. So why do they choke on real software?"*
3. **The Epiphany (The Payoff)**: *"It isn't an intelligence bottleneck. It's an output decode ceiling. Claude and GPT literally run out of memory mid-sentence because they hit an 8,000-token wall."*

### Law 3: Sensory Pattern Interrupts Every 12–15 Seconds
To prevent visual and auditory skipping, synchronize the script with Remotion visual dynamics:
1. **Audio Silence Drop (Vacuum Shock)**: Abruptly drop background music to 0.0 for 1.2 seconds right before a shocking revelation.
2. **Scale Snap (Camera Push)**: Instant camera punch from 1.0x to 1.35x on the punchline word.
3. **Pure Matte Dark Card**: Cut from live footage to a solid `#080C14` screen with a single massive 72px number or word for 1.5 seconds.
4. **Mechanical Sound Foley**: Accompany metric reveals with crisp mechanical switch clicks or low 40Hz sub-bass hits.

### Law 4: The Polarizing Outro Call-To-Debate (Community Flywheel)
Never end a video with a weak, passive *"Thanks for watching, please subscribe."* Viewers swipe away in the last 20 seconds.
* **The Rule**: End with a provocative, unresolved ethical or technical debate that compels viewers to click into the comment section to argue:
  > *"So here's the real question for you: If an AI model can now write 20 verified production pull requests in a single afternoon... are junior developer jobs about to disappear, or are we just about to build software 10 times faster? Drop your take in the comments below—I'm reading and replying to everyone today. And hit subscribe so you don't miss our next deep dive."*

---


---

## 3.1 THE HIGH-RETENTION VIDEO BLUEPRINT (STUDIO MINUTE-BY-MINUTE FRAMEWORK — MANDATORY)

This structural, minute-by-minute blueprint is tailored directly to tech news and deep-dive breakdowns on Dreams Untold. Every script, voiceover track, and visual edit MUST strictly follow these 5 phases and 4 scripting laws:

### Phase 1: The First 15 Seconds (The Value Lock)
- **Primary Goal**: Prove the thumbnail and title immediately.
- **What to do**:
  * Open *in media res*: show the coolest visual, benchmark, or prompt output in second one.
  * State the stakes directly: *"Google just proved that 3D game engines might not need code anymore. Here is the demo."*
- **What to eliminate**:
  * NO channel greetings (*"Welcome back to Dreams Untold"*).
  * NO rhetorical warmups (*"Have you ever wondered..."*).
  * NO early subscribe requests.

### Phase 2: 0:15 to 0:45 (The Open Loop)
- **Primary Goal**: Give viewers a reason to stay past the 1-minute cliff.
- **What to do**:
  * Deliver the first quick answer/payoff so they feel rewarded.
  * Plant a question or tension point that will only be answered later: *"The visual speed is impressive, but when you look at the memory latency data hidden on page 14 of the paper, there's a catch nobody is talking about."*

### Phase 3: The Body (Pacing & Pattern Interrupts)
- **Primary Goal**: Stop the slow middle-minute drift.
- **The 90-Second Rule**: The human brain gets fatigued by the same visual rhythm. Every 60 to 90 seconds, alter either the audio or visual layer:
  * Switch from full-screen B-roll/demo to on-screen highlighting of text, side-by-side comparison charts, or a full cut to a new section.
  * Change tone: transition from explanation to critique (*"Now let's see where this completely fails"*).
- **Signposting (Narrative Orientation)**: Tell the viewer exactly where they are in the story:
  * *Banned (Brochure)*: *"Next, let's talk about pricing."*
  * *Mandatory (Tension Signpost)*: *"That covers the speed. But here's why indie developers can't actually afford it yet."*

### Phase 4: Minute 3 to 4 (The Natural Action Prompt)
- **Primary Goal**: Ask for engagement without causing an audience drop-off.
- **What to do**:
  * Only ask after delivering a distinct piece of valuable information or a major "aha!" moment.
  * Tie it directly to the topic: *"If you follow real-time generative models, subscribe so you don't miss our breakdown when benchmarks release next week."*

### Phase 5: The Ending (No "Wind Down")
- **Primary Goal**: Keep viewers watching right up until the final seconds.
- **What to eliminate**:
  * Avoid conclusion verbal cues: *"In conclusion..."*, *"To wrap things up..."*, *"So overall..."*. Viewers immediately click away when they hear these.
- **What to do**:
  * Deliver the final verdict or biggest takeaway rapidly, deliver your final sentence, and point them directly into the next relevant video.

---

### The 4 Key Retention Rules to Script By:
1. **Information Density over Length**: Don't stretch a 5-minute topic to hit 10 or 12 minutes. As seen on *New MacBook Pro OLED Touchscreen: The $2,899 Problem…* (44% retention), tight, focused videos keep audiences significantly longer than extended speculative commentary.
2. **Context Follows Proof, Never Precedes It**: Show the result first, then explain how it works. Viewers will gladly sit through technical architecture diagrams after they have seen the jaw-dropping output.
3. **Contrast-Driven Scripting**: Structure your technical points around friction:
   * Expectation vs. Reality
   * The Marketing Claim vs. The Actual Benchmark
   * What Google Said vs. What the Code Shows
   Conflict and comparison hold attention far better than pure feature lists.
4. **Visual Synchronization**: If the voiceover mentions "latency dropped by 40ms", that exact number or graph must appear on screen the moment the word is spoken. Any lag between audio and video causes viewers to lose focus.


---

## 3.2 THE GROWTH, PACKAGING & DURATION DECISION DOCTRINE (YOUTUBE PARTNER PROGRAM PATH)

### 1. Monetization Reality: Watch Hours Come From Total Minutes Watched
- **Current Channel Benchmarks**: 45 / 1,000 Subscribers, 225 / 4,000 Public Watch Hours.
- **The Core Mathematical Law**: Watch hours are generated by **total minutes watched**, not upload duration alone. A concise 6-minute video with a 50–60% completion rate generates far more watch time, audience satisfaction, and algorithmic recommendation push than a 12-minute video where viewers leave at minute two.
- **Two-Pronged Channel Strategy**:
  1. *Mix Both Lengths*: Use short, punchy 4–7 minute videos on trending news to capture new viewers and convert them into subscribers. Use 10–15 minute comprehensive guides or multi-model comparisons to rack up massive watch hours from engaged viewers.
  2. *End-Screen Bridges*: When a 5-minute video finishes, direct viewers straight into your 12-minute deep dive on the related topic. Chaining two high-retention videos together compounds watch time without forcing unnecessary filler into a single upload.

### 2. How to Decide Duration: Under 10 Minutes vs. Over 10 Minutes (The Topic Test)
| Format | When to Choose | Topic Examples | Retention Goal |
| :--- | :--- | :--- | :--- |
| **Short / Direct (4–7 mins)** | Breaking news, single-feature updates, fast hardware hands-on, specs breakdowns. | *New MacBook Pro OLED Display*, *Midjourney v7 Minor Feature Update*, *New AI Price Drop*. | High completion rate (40–50%+), fast consumption, direct answers. |
| **Long-Form (10–15+ mins)** | Multi-step comparisons, complete workflows/tutorials, deep architecture breakdowns, comprehensive reviews. | *Comparing 5 Frontier AI Models on Coding*, *Building an App from Scratch with AI*, *The Complete Timeline/Future of Generative Video*. | Deep engagement, multiple chapter payoffs, sustained discussion. |

- **The Topic Test**:
  * Ask: *"Can this question be fully answered in 4 to 5 minutes?"* If yes, keep it lean and short.
  * If a topic naturally requires demonstrating 3–4 distinct tests, workflows, or comparisons, it has enough substance to sustain 10+ minutes.

### 3. How to Sustain Viewer Retention Above 10 Minutes (When 10+ Mins Is Justified)
When a topic genuinely warrants a 10+ minute deep dive, enforce these three structural mechanics:
1. **Modular Chapter Structure (Mini-Stories)**: Treat a 12-minute video as three 4-minute acts rather than one long monologue:
   * **Act 1 (0:00–4:00): The Problem & Live Test**: Show the main feature in action immediately, revealing where it shines.
   * **Act 2 (4:00–8:00): Stress Testing & Edge Cases**: Push the tool or tech to its limits. Test edge cases where it breaks, hallucinates, or behaves unexpectedly.
   * **Act 3 (8:00–12:00): Real-World Implications & Verdict**: Compare cost, compute requirements, ecosystem impact, and who should actually use or avoid it.
2. **The "Next Question" Transition (Bridging Chapters)**:
   * Never close a topic completely before starting the next one. Use open-ended tension transitions:
   * *Banned*: *"So that's how the coding capability works. Now let's talk about the latency."*
   * *Mandatory*: *"The code generated without bugs, but when running it under heavy load, the latency caused a major issue that changes everything."*
3. **Shift Content Type Every 2 Minutes**:
   * Alternate visual and analytical formats to eliminate auditory/visual fatigue:
   * *Live Demo Footage → Dave2D Comparison Table → Visual Screen Recording → Code/Architecture Walkthrough → Real-World Stress Test.*

### 4. The 5 Proven Scaling Laws for Dreams Untold
1. **Package Before You Produce (Thumbnail & Title First)**:
   * Never write line 1 of a script before drafting **3 title options and thumbnail concepts**.
   * If you cannot construct a title and image that creates immediate tension, curiosity, or value, the topic is NOT ready to produce.
   * *Fulfill Fast*: The thumbnail creates the question; the first 10 seconds must confirm they are in the exact right place to get the answer.
2. **Packaging Contrast Over Generic Updates (The Tension Frame)**:
   * Never title videos like software patch notes (*"New Update 2.1 Released"* or *"Google Updates Genie"*).
   * Frame updates around stakes, conflict, who wins, and what breaks:
     - *Banned*: *"Google Updates Genie World Engine"*
     - *Winning Frame*: *"Google Just Rendered Traditional Game Engines Obsolete"*
3. **Kill Channel Intros & Filler (0-Second Rule & Edit by Subtraction)**:
   * Zero logo animations, zero *"Welcome back to the channel"*, zero warmups.
   * *Edit by Subtraction*: In every script review, challenge every single sentence: *"If I remove this clip or line, does the viewer lose necessary context?"* If not, CUT IT.
4. **Build a Consistent Format Identity & Signature Segments**:
   * Build recognizable recurring segments:
     - **"The Stress Test"** (Pushing the AI/hardware to its breaking point)
     - **"The Hidden Catch"** (Exposing memory latency, API cost gotchas, or thermals)
     - **"Real-World Cost"** (Token economics, ROI, subscription fees)
   * Maintain consistent thumbnail typography, color palette, and high-contrast focal points so content stands out instantly in browse feeds.
5. **Double Down on Outliers (The 3,700+ View GPT-6.1 Terra Formula)**:
   * Analyze our top performers (*GPT-6.1 Terra* reached 3,773 views because of the high-stakes *"10x Cheaper"* economic hook and timely release).
   * Build the editorial calendar around variations of what has already proven to attract audience demand.


## 4. PRE-RECORDING SCRIPT AUDIT CHECKLIST

Before generating voiceover or producing scenes, verify that the script scores 10/10:

- [ ] **1. Historical Zero-Hallucination Verified**: No casual "decades ago AI" or inaccurate timeline claims. Any old software language (Fortran, C) is explicitly identified.
- [ ] **2. 0:00 Authority Hook Anchor**: Opens within the first 5–10 seconds with an unmuted primary-source soundbite from the key figure (e.g. Sam Altman on stage) to shatter AI skepticism and establish authentic journalistic trust immediately.
- [ ] **3. 13-Second Hook Proof**: The opening 15 seconds contains immediate visual proof, zero corporate backstory, and zero competitor comparisons.
- [ ] **4. Spoken Beat Audit**: All sentences are broken into 5–8 word spoken clusters with natural pauses.
- [ ] **5. Contraction Integrity**: 100% contracted (`it's`, `they've`, `doesn't`, `can't`, `here's`, `we've`).
- [ ] **6. The Mirror Protocol Active**: Technical breakthroughs are translated into personal viewer time saved or headaches avoided within 15 seconds of every act.
- [ ] **7. Open Loop Retention Locks**: At least 3 forward-pointing curiosity hooks exist across the timeline (at 1:30, 4:00, and 7:00).
- [ ] **8. Technical Specs Verified**: Max output tokens, API pricing, benchmark numbers, and percentages match official documentation.
- [ ] **9. Sensory Pattern Interrupts Mapped**: Script has explicit cues for music drops, scale snaps, and spec HUD reveals every 12–15 seconds.
- [ ] **10. Zero Talking Heads Under VO**: Talking heads appear ONLY when their own voice is unmuted as official soundbites. Under host VO, visuals must be 100% pure technical proof.
- [ ] **11. Coffee-Shop Test Passed**: The script has been read aloud standing up; zero clumsy textbook phrasing survived.
- [ ] **12. Outro Debate Locked**: Video concludes on a polarizing discussion prompt that drives comment velocity.
