import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

async function main() {
  const compId = 'AgEditorMaster';
  const stageDir = path.resolve('output');
  const exportDir =
    process.env.VIDEOGEN_EXPORT_DIR ||
    (process.platform === 'win32' && fs.existsSync('D:\\Generated_Videos')
      ? 'D:\\Generated_Videos'
      : null);
  fs.mkdirSync(stageDir, { recursive: true });
  if (exportDir) {
    fs.mkdirSync(exportDir, { recursive: true });
  }

  const rawOut = path.join(stageDir, 'ag_editor_raw.mp4');
  const stageOut = path.join(stageDir, 'ag_editor_final.mp4');
  const finalOut = exportDir
    ? path.join(exportDir, 'AgEditor_Free_Video_Editor_Master.mp4')
    : null;

  // Lightweight mini_public via directory junctions/symlinks (avoids scanning full public/ media tree)
  const miniPub = path.resolve('scratch/ag_editor/mini_public');
  fs.mkdirSync(miniPub, { recursive: true });
  for (const sub of ['ag_editor', 'brand']) {
    const linkPath = path.join(miniPub, sub);
    const targetPath = path.resolve('public', sub);
    if (!fs.existsSync(linkPath) && fs.existsSync(targetPath)) {
      fs.symlinkSync(
        targetPath,
        linkPath,
        process.platform === 'win32' ? 'junction' : 'dir'
      );
    }
  }

  console.log('================================================================');
  console.log('VIDEO STUDIO: AgEditorMaster Smooth Render Engine');
  console.log(`Stage MP4:   ${stageOut}`);
  if (finalOut) {
    console.log(`Export Copy: ${finalOut}`);
  }
  console.log('================================================================');

  const t0 = Date.now();
  const serveUrl = await bundle({
    entryPoint: path.resolve('src/index.ts'),
    publicDir: miniPub,
  });
  console.log(`Bundle ready in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

  const composition = await selectComposition({ serveUrl, id: compId });
  const totalFrames = composition.durationInFrames;
  console.log(
    `Loaded ${compId}: ${composition.width}x${composition.height} @ ${composition.fps}fps (${totalFrames}f = ${(totalFrames / 30).toFixed(2)}s)`
  );

  const tRender = Date.now();
  let lastPct = -1;
  await renderMedia({
    composition,
    serveUrl,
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
      if (pct % 5 === 0 && pct !== lastPct) {
        lastPct = pct;
        const elapsed = (Date.now() - tRender) / 1000;
        const fps = elapsed > 0 ? (renderedFrames / elapsed).toFixed(1) : '0';
        const etaMin = progress > 0 ? (((elapsed / progress) - elapsed) / 60).toFixed(1) : '?';
        console.log(
          `[Render] ${pct}% (${renderedFrames}/${totalFrames}f, encoded=${encodedFrames}) | ${fps} fps | ETA ${etaMin}m`
        );
      }
    },
  });

  console.log(`Raw render completed in ${((Date.now() - tRender) / 60000).toFixed(1)}m`);
  console.log('Applying Fast-Decode BT.709 + AAC 320k + -movflags +faststart...');
  execSync(
    `ffmpeg -y -i "${rawOut}" -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -ar 48000 -movflags +faststart "${stageOut}"`,
    { stdio: 'inherit' }
  );

  if (fs.existsSync(rawOut)) {
    fs.unlinkSync(rawOut);
  }
  if (finalOut) {
    fs.copyFileSync(stageOut, finalOut);
  }

  const info = execSync(
    `ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of json "${stageOut}"`
  ).toString();
  console.log('FFPROBE FINAL OUTPUT:', info);
  console.log(`SUCCESS: Saved ${stageOut}${finalOut ? ` and ${finalOut}` : ''}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
