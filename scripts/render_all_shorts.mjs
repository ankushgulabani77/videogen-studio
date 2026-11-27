import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const outDir = 'D:/Generated_Videos/Shorts_Vertical';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const tempDir = 'D:/videogen-studio/scratch/shorts_temp';
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

const shorts = [
  {
    id: 'GoogleRobot-ShortsHook-Native9x16',
    name: '01_Google_Robot_Gemini_Physical_AI_Short.mp4',
    title: 'Google Robot vs Tesla Optimus: The Physical AI War',
  },
  {
    id: 'RtxSpark-ShortsHook-Native9x16',
    name: '02_NVIDIA_RTX_Spark_1Petaflop_Laptop_Short.mp4',
    title: 'NVIDIA RTX Spark: 1 Petaflop in One Hand',
  },
  {
    id: 'GtcBerlin-ShortsHook-Native9x16',
    name: '03_NVIDIA_GTC_Berlin_Liquid_Blade_Short.mp4',
    title: 'NVIDIA GTC Berlin: 100% Liquid-Cooled Supercomputer',
  },
];

console.log('====================================================');
console.log('🚀 [Dreams Untold] Rendering 3 YouTube Shorts (9:16)');
console.log('====================================================\n');

for (let i = 0; i < shorts.length; i++) {
  const short = shorts[i];
  console.log(`\n▶ [${i + 1}/${shorts.length}] Rendering: ${short.title}`);
  console.log(`   Composition: ${short.id}`);

  const rawOut = path.join(tempDir, `raw_${short.name}`);
  const finalOut = path.join(outDir, short.name);

  // Step 1: Render pristine frames via Remotion
  console.log('   Step 1: Remotion frame rendering...');
  const remotionCmd = `npx remotion render src/index.ts ${short.id} "${rawOut}" --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 --concurrency=4 --gl=angle`;
  execSync(remotionCmd, { stdio: 'inherit', cwd: 'D:/videogen-studio' });

  // Step 2: Zero-Lag fast-decode transcode per Rule 5
  console.log('   Step 2: Zero-Lag Fast-Decode ffmpeg muxing...');
  const ffmpegCmd = `ffmpeg -y -i "${rawOut}" -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "${finalOut}"`;
  execSync(ffmpegCmd, { stdio: 'inherit' });

  // Clean raw temp file
  if (fs.existsSync(rawOut)) {
    fs.unlinkSync(rawOut);
  }

  console.log(`✅ [${i + 1}/${shorts.length}] Finished: ${finalOut}\n`);
}

console.log('====================================================');
console.log('🎉 ALL 3 SHORTS RENDERED SUCCESSFULLY!');
console.log(`Saved in: ${outDir}`);
console.log('====================================================');
