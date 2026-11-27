import path from 'path';
import fs from 'fs';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';

async function main() {
  const outDir = path.resolve('scratch/audit_full');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const targets = [
    { frame: 80, desc: 'Act 1: Cold Open Katie Tarasov broadcast' },
    { frame: 185, desc: 'Act 1: Blackout silence & kinetic slam' },
    { frame: 300, desc: 'Act 1: Jensen Huang Computex arena walkout' },
    { frame: 750, desc: 'Act 1: Dr. Lisa Su CES walkout with dynastic connection card' },
    { frame: 1100, desc: 'Act 1: Jensen supercomputer racks with $3.5T badge' },
    { frame: 1400, desc: 'Act 1: NYC Muse billboard' },
    { frame: 1800, desc: 'Act 2: Sam Altman OpenAI DevDay "dots" launch' },
    { frame: 2100, desc: 'Act 2: Meta Muse live phone UI' },
    { frame: 2500, desc: 'Act 2: Mouths vs Hands Infographic' },
    { frame: 2850, desc: 'Act 2: AMD cleanroom & branching logic card' },
    { frame: 3200, desc: 'Act 3: Security nightmare Meta AI lab' },
    { frame: 3600, desc: 'Act 3: Tom\'s Hardware 3D Dossier with highlighter sweep' },
    { frame: 3950, desc: 'Act 3: Smoking gun unmuted CNBC broadcast chyron' },
    { frame: 4400, desc: 'Act 3: Lisa Su EPYC datacenter heritage' },
    { frame: 4900, desc: 'Act 3: Lisa Su holding next-gen processor die' },
    { frame: 5450, desc: 'Act 4: Jensen Computex reveal' },
    { frame: 5800, desc: 'Act 4: Jensen Computex Vera slide with OlympusSpecsCard' },
    { frame: 6800, desc: 'Act 5: AMD Helios compute tray Venice 3D schematic' },
    { frame: 7150, desc: 'Act 5: Lisa Su CES physical Helios rack' },
    { frame: 7500, desc: 'Act 5: Dynastic Split Screen Jensen vs Lisa Su faceoff' },
    { frame: 7800, desc: 'Act 5: Dreams Untold outro & channel emblem' }
  ];

  console.log('Bundling Remotion project...');
  const bundleLocation = await bundle({
    entryPoint: path.resolve('src/index.ts'),
  });

  console.log('Selecting composition NvidiaVsAmdAgentsDocumentary...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'NvidiaVsAmdAgentsDocumentary',
  });

  console.log(`Loaded composition ${composition.id}, duration: ${composition.durationInFrames} frames`);
  const browser = await openBrowser('chrome');

  for (const t of targets) {
    const outFile = path.join(outDir, `f_${t.frame}.jpg`);
    console.log(`Rendering frame ${t.frame} (${t.desc}) -> ${outFile}...`);
    const start = Date.now();
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      frame: t.frame,
      output: outFile,
      imageFormat: 'jpeg',
      puppeteerInstance: browser,
    });
    console.log(`Completed frame ${t.frame} in ${(Date.now() - start) / 1000}s`);
  }

  await browser.close();
  console.log('=== ALL 21 AUDIT STILLS SUCCESSFULLY RENDERED ===');
}

main().catch(err => {
  console.error('Render error:', err);
  process.exit(1);
});
