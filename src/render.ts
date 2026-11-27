import { renderVideo } from 'revideo/renderer';
import { project } from './project';

async function main() {
  await renderVideo({
    project,
    outputPath: 'dist/output.mp4',
    codec: 'h264',
    crf: 18,
    preset: 'slow',
    audioCodec: 'aac',
    audioBitrate: '320k',
    onProgress: (progress) => {
      console.log(`Rendering: ${(progress * 100).toFixed(1)}%`);
    },
  });
  console.log('Render complete!');
}

main().catch(console.error);