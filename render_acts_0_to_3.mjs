import path from 'path';
import fs from 'fs';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';

async function main() {
  const outDir = 'C:\\Users\\dell\\.gemini\\antigravity\\brain\\6aef141b-5833-46cb-8bfe-446f5a5c8da4\\scratch\\snapshots';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const targets = [
    { frame: 80, name: 'frame_00080.jpg', desc: 'Cold Open Setup / Lower Third & Source Credit' },
    { frame: 450, name: 'frame_00450.jpg', desc: 'Larry Fink unmuted speech + Kinetic Subtitles' },
    { frame: 600, name: 'frame_00600.jpg', desc: 'Ben Bartee Viral Tweet Card' },
    { frame: 1100, name: 'frame_01100.jpg', desc: 'AP Photo BlackRock HQ Flags' },
    { frame: 2000, name: 'frame_02000.jpg', desc: 'BlackRock HQ Signage / Brand Intro' },
    { frame: 2200, name: 'frame_02200.jpg', desc: 'NYSE Exterior + Stat Counter' },
    { frame: 2500, name: 'frame_02500.jpg', desc: 'Lehman Collapse Card' },
    { frame: 2950, name: 'frame_02950.jpg', desc: 'Barclays / iShares Acquisition Card' },
    { frame: 4100, name: 'frame_04100.jpg', desc: 'GAIIP $100B Partnership Diagram' },
    { frame: 4850, name: 'frame_04850.jpg', desc: 'Energy Grid Card' },
    { frame: 5700, name: 'frame_05700.jpg', desc: 'BlackRock Q2 Record Earnings Card' },
    { frame: 6300, name: 'frame_06300.jpg', desc: 'BLK Stock Ticker Card' },
    { frame: 6850, name: 'frame_06850.jpg', desc: 'Jensen Huang + Hyperscaler Debt Chart' },
  ];

  console.log('Bundling Remotion project...');
  const bundleLocation = await bundle({
    entryPoint: path.resolve('src/index.ts'),
  });

  console.log('Selecting composition BlackRockAI...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'BlackRockAI',
  });

  console.log(`Loaded composition ${composition.id}, duration: ${composition.durationInFrames}`);
  const browser = await openBrowser('chrome');

  for (const t of targets) {
    const outFile = path.join(outDir, t.name);
    console.log(`[QA Snapshot] Rendering frame ${t.frame}: ${t.desc} -> ${t.name}`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      frame: t.frame,
      output: outFile,
      imageFormat: 'jpeg',
      puppeteerInstance: browser,
    });
    console.log(`Saved ${outFile}`);
  }

  await browser.close();
  console.log('=== ALL 13 STILLS SUCCESSFULLY RENDERED ===');
}

main().catch(err => {
  console.error('Error in render script:', err);
  process.exit(1);
});
