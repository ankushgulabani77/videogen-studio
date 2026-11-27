// antigravity/humanize-manifest.js
// Run once: node antigravity/humanize-manifest.js
// Injects the anti-AI-art style mandate into every task in manifest.json.
// Safe to run multiple times — detects already-humanized tasks and skips them.

import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const MANIFEST_PATH = path.join(__dirname, 'manifest.json');

const STYLE_ANCHOR = `

STYLE MANDATE (critical — do not ignore):
Render this as an EDITORIAL DOCUMENTARY GRAPHIC, not a digital UI or "AI art" illustration.
Reference: National Geographic infographics, BBC World Service broadcast graphics, 1970s Life Magazine science spreads, Kodak Portra 400 film grain.

Rules:
- NO glossy neon gradients. NO glowing neon teal/purple. NO generic sci-fi dashboard look.
- Use a restrained palette: aged paper cream (#ece5d1), ink black (#141318), muted gold (#c8a24d), dusty crimson (#b5453a), desaturated teal (#4f948f).
- Typography must look like a serif editorial masthead (Playfair Display / Times) or a broadcast monospace (IBM Plex Mono), never a rounded sans-serif app font.
- Include visible film grain, slight paper texture, or subtle photographic imperfection.
- Flat vector icons are acceptable only if they look hand-drafted/technical (like a 1960s NASA blueprint), not modern flat-UI icons.
- Lighting: warm practical light with cool shadow fill, like a real photographed set — not uniform digital lighting.
- Absolutely avoid: purple/pink gradients, glassmorphism, glowing rounded UI cards, generic Midjourney sci-fi aesthetics.`.trimEnd();

function humanizeTask(task) {
  if (!task.prompt) return task;
  if (task.prompt.includes('STYLE MANDATE')) {
    return task; // already humanized — skip
  }
  return { ...task, prompt: task.prompt + STYLE_ANCHOR };
}

function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error('❌  manifest.json not found at:', MANIFEST_PATH);
    process.exit(1);
  }

  const raw      = fs.readFileSync(MANIFEST_PATH, 'utf-8');
  const manifest = JSON.parse(raw);

  const before = (manifest.tasks || []).filter(t => t.prompt && t.prompt.includes('STYLE MANDATE')).length;

  manifest.tasks = (manifest.tasks || []).map(humanizeTask);

  // Override global style block to match editorial design language
  manifest.style = {
    ...(manifest.style || {}),
    palette: {
      paper:   '#ece5d1',
      ink:     '#141318',
      gold:    '#c8a24d',
      crimson: '#b5453a',
      teal:    '#4f948f',
    },
    mood:       'editorial documentary, National Geographic / BBC broadcast graphic, film grain, aged paper, NOT digital UI, NOT neon AI-art',
    typography: 'Playfair Display (serif headers) + IBM Plex Mono (numbers/data)',
    background: 'dark ink background with visible paper grain, warm/cool photographic lighting',
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf-8');

  const after  = manifest.tasks.filter(t => t.prompt && t.prompt.includes('STYLE MANDATE')).length;
  const patched = after - before;
  console.log(`✅  Humanized ${patched} tasks (${before} were already done).`);
  console.log(`    Total tasks in manifest: ${manifest.tasks.length}`);
  console.log(`    All tasks now include editorial/documentary style mandate.`);
}

main();
