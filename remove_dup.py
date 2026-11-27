with open('src/Root.tsx', 'r', encoding='utf-8') as f:
    text = f.read()

dup = """      {/* ========================================================
          21. CLAUDE FABLE 5.2: THE $8 HARDWARE REVOLUTION (16:9)
          How an $8 AI Model Routed a 4-Layer PCB and Built Working Hardware
          (7m 57s / 14,353 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeFable-HardwareMaster-16x9"
        component={ClaudeFableMaster}
        durationInFrames={CLAUDE_FABLE_MASTER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
"""

if dup in text:
    text = text.replace(dup, '')
    with open('src/Root.tsx', 'w', encoding='utf-8') as f:
        f.write(text)
    print("SUCCESS: Removed duplicate from bottom of Root.tsx!")
else:
    print("Target dup not found")
