---
name: remotion-video-expert
description: >
  Use this skill whenever the user asks to create, edit, fix, or review
  any Remotion video component (.tsx files). Enforces correct Remotion 4 API
  rules and prevents common bugs like useCurrentFrame misuse, wrong Sequence props,
  and invalid imports.
---

# Remotion 4 Video Expert

## CRITICAL RULES — NEVER BREAK THESE

### Imports
- Import ALL hooks and components from `"remotion"` only:
  ```ts
  import { useCurrentFrame, useVideoConfig, spring, interpolate,
           Sequence, AbsoluteFill, Img, staticFile } from 'remotion';
  ```
- Do NOT import from `"@remotion/react"`, `"@remotion/ui"`, `"react-remotion-kenburns"`, or any other non-standard remotion package unless it is explicitly installed in package.json.

### useCurrentFrame
- `useCurrentFrame()` returns a **number** (the current frame), NOT an object.
  ```ts
  // CORRECT
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  // WRONG — will crash
  const { frame, fps } = useCurrentFrame();
  ```
- Inside a `<Sequence>`, `useCurrentFrame()` **automatically resets to 0** at the start of that sequence. NEVER subtract `index * sceneDuration` from frame inside a scene component.

### Sequence Props
- Use `durationInFrames` NOT `duration`:
  ```tsx
  // CORRECT
  <Sequence from={i * 150} durationInFrames={150} layout="none">

  // WRONG — will silently fail or crash
  <Sequence from={i * 150} duration={150}>
  ```

### spring() Function
- `spring()` is a plain function, NOT a hook:
  ```ts
  const scale = spring({ frame, fps, config: { damping: 12, stiffness: 200 } });
  ```
- Returns a number between 0 and 1 (approximately).

### Components vs Functions
- `AbsoluteFill`, `Sequence`, `Img` are JSX components — use them as JSX, never call them as functions:
  ```tsx
  // CORRECT
  <AbsoluteFill style={{ background: '#000' }}>...</AbsoluteFill>

  // WRONG
  const vignette = AbsoluteFill({ style: {...} });
  ```

### HTML Only (No React Native)
- Use `div`, `span`, `h1`, `p`, `svg`, `button` — NOT `View`, `Text`, `TouchableOpacity`.

### Style Tags
- Use plain `<style>` tag with template literal content:
  ```tsx
  <style>{`@keyframes pulse { ... }`}</style>
  ```
- NEVER use `<style jsx>` or `<style jsx global>` — these require Next.js and will crash in Remotion.

### Scene Component Pattern
- Define reusable scene components **outside** the main export component to avoid hook rules violations:
  ```tsx
  // CORRECT — Scene defined at module level
  const Scene = ({ index }: { index: number }) => { ... };
  export const MyVideo = () => (
    <>
      {scenes.map((_, i) => (
        <Sequence key={i} from={i * 150} durationInFrames={150} layout="none">
          <Scene index={i} />
        </Sequence>
      ))}
    </>
  );

  // WRONG — Scene defined inside export component
  export const MyVideo = () => {
    const Scene = ({ index }) => { ... }; // Hook rules violation!
    return <Scene index={0} />;
  };
  ```

## LAYOUT BEST PRACTICES

### 9:16 YouTube Shorts (1080x1920)
- Always use `position: 'absolute'` for overlay elements.
- Use the 3-zone layout to prevent text overlap:
  - **Zone A (Top 0-120px):** Counter + Brand name bar
  - **Zone B (Full bleed):** Background image with Ken Burns
  - **Zone C (Bottom 0-420px):** Info card with all text

### Text Sizing for 1080px wide canvas
- Title: max `fontSize: 68px`, `lineHeight: 1.05`, `wordBreak: 'break-word'`
- Subtitle: `fontSize: 30-34px`
- Badge: `fontSize: 24-28px`
- Counter: `fontSize: 26-30px`
- Font family: `'"Anton", Impact, sans-serif'` (no Google Fonts import needed)

### Ken Burns Pattern
```ts
const scale = interpolate(frame, [0, 150], [1.0, 1.18], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const panX = interpolate(frame, [0, 150], [-60, 60], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
// Apply to Img style:
// transform: `scale(${scale}) translate(${panX}px, ${panY}px)`
```

## VALIDATION CHECKLIST
Before writing any Remotion file, verify:
- [ ] All imports come from `"remotion"` (or `"react"` for React hooks)
- [ ] `useCurrentFrame()` assigned to a plain `const frame` variable
- [ ] No `frame - index * duration` subtraction inside Sequence children
- [ ] `durationInFrames` used (not `duration`) in all Sequence tags
- [ ] `spring()` called with `{ frame, fps, config: {...} }`
- [ ] No third-party packages imported unless confirmed installed in package.json
- [ ] Scene components defined at module level, not inside other components
- [ ] All text inside a container with bounded width to prevent overflow
