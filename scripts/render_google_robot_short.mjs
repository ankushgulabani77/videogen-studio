import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const outDir = 'D:/Generated_Videos/Shorts_Vertical';
const tempDir = 'D:/videogen-studio/scratch/shorts_temp';

if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

const short = {
  id: 'GoogleRobot-ShortsHook-Native9x16',
  name: '01_Google_Robot_Gemini_Physical_AI_Short.mp4',
  title: 'Google Robot vs Tesla Optimus: The Physical AI War',
};

console.log(`\n▶ [Dreams Untold] Rendering Redesigned Short 1: ${short.title}`);
console.log(`   Composition: ${short.id}`);

const rawOut = path.join(tempDir, `raw_${short.name}`);
const finalOut = path.join(outDir, short.name);

// Step 1: Render pristine frames via Remotion
console.log('   Step 1: Remotion frame rendering...');
const remotionCmd = `npx remotion render src/index.ts ${short.id} "${rawOut}" --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 --concurrency=2 --gl=angle`;
execSync(remotionCmd, { stdio: 'inherit', cwd: 'D:/videogen-studio' });

// Step 2: Zero-Lag fast-decode transcode per Rule 5
console.log('   Step 2: Zero-Lag Fast-Decode ffmpeg muxing...');
const ffmpegCmd = `ffmpeg -y -i "${rawOut}" -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart "${finalOut}"`;
execSync(ffmpegCmd, { stdio: 'inherit' });

// Clean raw temp file
if (fs.existsSync(rawOut)) {
  fs.unlinkSync(rawOut);
}

console.log(`✅ Finished Redesigned Short 1: ${finalOut}\n`);
