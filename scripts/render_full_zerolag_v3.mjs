import { execSync, spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

const rawOut = path.resolve('out/googlebook_render_raw.mp4');
const finalStudioOut = path.resolve('out/googlebook_vs_mac_pc_v3.mp4');
const userDownloadsOut = 'C:\\Users\\dell\\Downloads\\googlebook_vs_mac_pc_v3.mp4';

console.log('=== STEP 1: RENDERING WITH OFFTHREADVIDEO VIA REMOTION ===');
if (fs.existsSync(rawOut)) {
  fs.unlinkSync(rawOut);
}

const renderArgs = [
  'remotion', 'render',
  'src/index.ts',
  'GooglebookDocumentary',
  rawOut,
  '--image-format=jpeg',
  '--jpeg-quality=95',
  '--concurrency=2',
  '--offthreadvideo-cache-size-in-bytes=4294967296'
];

const renderProcess = spawn('npx', renderArgs, {
  shell: true,
  stdio: 'inherit'
});

renderProcess.on('close', (code) => {
  if (code !== 0) {
    console.error(`Remotion render failed with exit code ${code}`);
    process.exit(code);
  }

  console.log('\n=== STEP 2: ZERO-LAG CRF 18 GOP 30 FFMPEG TRANSCODE ===');
  const ffmpegCmd = `ffmpeg -i "${rawOut}" -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -r 30 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -y "${finalStudioOut}"`;

  try {
    execSync(ffmpegCmd, { stdio: 'inherit' });
    console.log('\nFFmpeg transcode completed successfully.');

    // Copy to User Downloads
    fs.copyFileSync(finalStudioOut, userDownloadsOut);
    console.log(`Copied to ${userDownloadsOut}`);

    // Clean up raw temp file
    if (fs.existsSync(rawOut)) {
      fs.unlinkSync(rawOut);
      console.log('Cleaned up temp raw render file.');
    }

    const stat = fs.statSync(userDownloadsOut);
    console.log(`\nSUCCESS: Final video size: ${(stat.size / (1024 * 1024)).toFixed(1)} MB`);
  } catch (err) {
    console.error('FFmpeg transcode failed:', err);
    process.exit(1);
  }
});
