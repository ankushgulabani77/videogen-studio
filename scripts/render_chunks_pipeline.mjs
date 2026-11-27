import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';

const chunks = [
  { name: 'chunk1', frames: '0-4139' },
  { name: 'chunk2', frames: '4140-8746' },
  { name: 'chunk3', frames: '8747-13333' },
  { name: 'chunk4', frames: '13334-15786' }
];

const outDir = path.resolve('out');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('=== CHUNKED ZERO-LAG RENDER PIPELINE (4 CHUNKS) ===');

const chunkFiles = [];

for (let i = 0; i < chunks.length; i++) {
  const c = chunks[i];
  const chunkFile = path.resolve(`out/${c.name}.mp4`);
  chunkFiles.push(chunkFile);

  if (fs.existsSync(chunkFile) && fs.statSync(chunkFile).size > 1024 * 1024) {
    console.log(`\n>>> [${i + 1}/4] ${c.name} already exists (${(fs.statSync(chunkFile).size / (1024 * 1024)).toFixed(1)} MB), skipping render.`);
    continue;
  }

  console.log(`\n>>> [${i + 1}/4] Rendering ${c.name} (frames ${c.frames})...`);
  const renderCmd = `npx remotion render src/index.ts GooglebookDocumentary "${chunkFile}" --frames=${c.frames} --image-format=jpeg --jpeg-quality=95 --concurrency=1`;
  
  execSync(renderCmd, { stdio: 'inherit' });
  console.log(`>>> [${i + 1}/4] ${c.name} finished successfully.`);
}

console.log('\n=== STEP 5: CONCATENATING CHUNKS ===');
const concatListPath = path.resolve('out/concat_list.txt');
const listContent = chunkFiles.map(f => `file '${f.replace(/\\/g, '/')}'`).join('\n');
fs.writeFileSync(concatListPath, listContent, 'utf-8');

const joinedRaw = path.resolve('out/googlebook_joined_raw.mp4');
const concatCmd = `ffmpeg -y -f concat -safe 0 -i "${concatListPath}" -c copy "${joinedRaw}"`;
execSync(concatCmd, { stdio: 'inherit' });
console.log('Chunks concatenated successfully.');

console.log('\n=== STEP 6: APPLYING MASTER ZERO-LAG CRF 18 TRANSCODE ===');
const finalStudioOut = path.resolve('out/googlebook_vs_mac_pc_v3.mp4');
const userDownloadsOut = 'C:\\Users\\dell\\Downloads\\googlebook_vs_mac_pc_v3.mp4';

const transcodeCmd = `ffmpeg -y -i "${joinedRaw}" -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -r 30 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "${finalStudioOut}"`;
execSync(transcodeCmd, { stdio: 'inherit' });

// Copy to user downloads
fs.copyFileSync(finalStudioOut, userDownloadsOut);
console.log(`\n=== ALL DONE! Copied to ${userDownloadsOut} ===`);

// Clean up intermediate chunks
for (const f of chunkFiles) {
  if (fs.existsSync(f)) fs.unlinkSync(f);
}
if (fs.existsSync(joinedRaw)) fs.unlinkSync(joinedRaw);
if (fs.existsSync(concatListPath)) fs.unlinkSync(concatListPath);

const stat = fs.statSync(userDownloadsOut);
console.log(`Final file size: ${(stat.size / (1024 * 1024)).toFixed(1)} MB`);
