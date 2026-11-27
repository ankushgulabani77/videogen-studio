import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

async function main() {
  const compId = 'ClaudeCode-Master-DeepDive';
  const outDir = 'D:\\Generated_Videos';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const rawOut = path.join(outDir, 'claude_code_raw.mp4');
  const finalOut = path.join(outDir, 'claude_code_autonomous_engineering_master.mp4');

  const bundleOutDir = path.resolve('D:/videogen-studio/scratch/claude_code/bundle');
  if (fs.existsSync(bundleOutDir)) {
    fs.rmSync(bundleOutDir, { recursive: true, force: true });
  }
  fs.mkdirSync(bundleOutDir, { recursive: true });

  console.log('================================================================');
  console.log('🎬 DREAMS UNTOLD: MASTERPIECE DOCUMENTARY RENDER ENGINE');
  console.log(`Composition: ${compId}`);
  console.log(`Target:      ${finalOut}`);
  console.log(`Bundle Dir:  ${bundleOutDir}`);
  console.log('================================================================\n');

  console.log('📦 [Phase 1/4] Bundling Remotion with mini_public into D: drive scratch...');
  const bundleStart = Date.now();
  const bundleLocation = await bundle({
    entryPoint: path.resolve('src/index.ts'),
    publicDir: path.resolve('scratch/claude_code/mini_public'),
    outDir: bundleOutDir,
  });
  console.log(`✅ Bundling completed in ${((Date.now() - bundleStart) / 1000).toFixed(1)}s: ${bundleLocation}\n`);

  console.log(`🔍 [Phase 2/4] Selecting composition ${compId}...`);
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compId,
  });

  const totalFrames = composition.durationInFrames;
  const fps = composition.fps;
  const durationSec = (totalFrames / fps).toFixed(1);
  const durationMin = (totalFrames / (fps * 60)).toFixed(2);
  console.log(`✅ Composition loaded: ${composition.width}x${composition.height} @ ${fps}fps`);
  console.log(`   Duration: ${totalFrames} frames (${durationSec}s / ~${durationMin} mins)\n`);

  console.log(`🚀 [Phase 3/4] Rendering video frames via Chromium (concurrency: 2)...`);
  const renderStart = Date.now();
  let lastReported = -1;

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: rawOut,
    imageFormat: 'jpeg',
    jpegQuality: 95,
    crf: 18,
    pixelFormat: 'yuv420p',
    concurrency: 2,
    overwrite: true,
    onProgress: ({ renderedFrames, encodedFrames, progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct % 2 === 0 && pct !== lastReported) {
        lastReported = pct;
        const elapsedSec = (Date.now() - renderStart) / 1000;
        const currentFps = elapsedSec > 0 ? (renderedFrames / elapsedSec).toFixed(1) : '0';
        const etaSec = progress > 0 ? Math.round((elapsedSec / progress) - elapsedSec) : 0;
        const etaMin = (etaSec / 60).toFixed(1);
        console.log(`[Render Progress] ${pct}% | Rendered: ${renderedFrames}/${totalFrames} | Encoded: ${encodedFrames} | Speed: ${currentFps} fps | Elapsed: ${(elapsedSec/60).toFixed(1)}m | ETA: ${etaMin}m`);
      }
    },
  });

  const rawRenderTime = ((Date.now() - renderStart) / 1000).toFixed(1);
  console.log(`\n✅ Raw frame rendering completed in ${rawRenderTime}s (${(rawRenderTime / 60).toFixed(1)}m)\n`);

  console.log(`⚡ [Phase 4/4] Applying Fast-Decode Zero-Lag Transcode (Rule 7 & 8)...`);
  console.log(`   Settings: libx264 veryfast, fastdecode, -bf 0, -g 30, CRF 18, BT.709, AAC 320k, +faststart`);
  const transcodeStart = Date.now();
  const ffmpegCmd = `ffmpeg -y -i "${rawOut}" -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -ar 48000 -movflags +faststart "${finalOut}"`;
  execSync(ffmpegCmd, { stdio: 'inherit' });
  console.log(`✅ Fast-decode transcode completed in ${((Date.now() - transcodeStart) / 1000).toFixed(1)}s\n`);

  // Clean up raw intermediary
  if (fs.existsSync(rawOut)) {
    fs.unlinkSync(rawOut);
    console.log(`🧹 Cleaned up temporary raw file ${rawOut}`);
  }

  // Probe output
  console.log(`\n📊 Verifying Final Rendered Video: ${finalOut}`);
  const probeOutput = execSync(`ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration,codec_name -of json "${finalOut}"`).toString();
  console.log(probeOutput);

  const stat = fs.statSync(finalOut);
  console.log(`📁 File Size: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`\n🎉 MASTERPIECE PRODUCTION COMPLETE! Video ready for review and upload.`);
}

main().catch(err => {
  console.error('\n❌ Production render failed:', err);
  process.exit(1);
});
