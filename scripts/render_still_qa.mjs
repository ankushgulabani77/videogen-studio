import path from 'path';
import fs from 'fs';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';

const OUT_DIR = 'D:/videogen-studio/scratch/claude_code/qa_stills_v2';
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function main() {
  console.log('📦 Bundling Remotion project with mini_public...');
  const bundleLocation = await bundle({
    entryPoint: path.resolve('src/index.ts'),
    publicDir: path.resolve('scratch/claude_code/mini_public'),
  });
  console.log('✅ Bundle complete:', bundleLocation);

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'ClaudeCode-Master-DeepDive',
  });

  const framesToRender = [
    { frame: 60, name: 'v2_still_01_terminal_shift.jpg' },
    { frame: 1200, name: 'v2_still_06_dario_close_loop.jpg' },
    { frame: 2200, name: 'v2_still_08_swarm_1_13_proof.jpg' },
    { frame: 3200, name: 'v2_still_11_executable_skills.jpg' },
    { frame: 4800, name: 'v2_still_17_scheduled_cron.jpg' },
    { frame: 6800, name: 'v2_still_24_dario_50_percent.jpg' },
  ];

  for (const item of framesToRender) {
    const outPath = path.join(OUT_DIR, item.name);
    console.log(`📸 Rendering frame ${item.frame} -> ${item.name}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      frame: item.frame,
      output: outPath,
      imageFormat: 'jpeg',
    });
    console.log(`   Saved: ${outPath}`);
  }

  console.log('\n🎉 ALL V2 QA STILLS SUCCESSFULLY RENDERED!');
}

main().catch(console.error);
