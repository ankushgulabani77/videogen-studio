import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🎬 [Zero-Lag Render] Step 1: Rendering pristine frames via Remotion...');
const rawOut = 'out/googlebook_raw_render.mp4';
const finalOut = 'out/googlebook_vs_mac_pc_v3.mp4';
const downloadsOut = path.join('C:', 'Users', 'dell', 'Downloads', 'googlebook_vs_mac_pc_v3.mp4');

// Step 1: Render via Remotion
execSync(`npx remotion render src/index.ts GooglebookDocumentary ${rawOut} --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 --concurrency=4`, {
  stdio: 'inherit'
});

// Step 2: Zero-Lag Transcode per Rule 5 (Fast-Decode CRF 18 GOP 30 Zero-B-frames)
console.log('⚡ [Zero-Lag Render] Step 2: Fast-Decode Transcoding (-bf 0 -g 30 -tune fastdecode yuv420p bt709 +faststart)...');
const ffmpegCmd = `ffmpeg -y -i ${rawOut} -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart ${finalOut}`;
execSync(ffmpegCmd, { stdio: 'inherit' });

// Copy to Downloads folder
fs.copyFileSync(finalOut, downloadsOut);

// Clean up raw intermediary
if (fs.existsSync(rawOut)) {
  fs.unlinkSync(rawOut);
}

console.log(`\n🎉 [Zero-Lag Render Complete!] Output saved to:`);
console.log(`   1. ${finalOut}`);
console.log(`   2. ${downloadsOut}`);
