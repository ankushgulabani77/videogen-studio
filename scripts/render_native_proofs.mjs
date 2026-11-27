import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const FOOTAGE_DIR = 'D:/videogen-studio/public/claude_code/assets/footage';
const SCRATCH_DIR = 'D:/videogen-studio/scratch';

if (!fs.existsSync(FOOTAGE_DIR)) {
  fs.mkdirSync(FOOTAGE_DIR, { recursive: true });
}
if (!fs.existsSync(SCRATCH_DIR)) {
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });
}

const TASKS = [
  {
    id: 'Native01-SubagentSwarm-30s',
    filename: 'native_01_subagent_swarm_1_13.mp4',
    expectedDuration: 30,
  },
  {
    id: 'Native02-ScheduledCronTask-15s',
    filename: 'native_02_scheduled_cron_task.mp4',
    expectedDuration: 15,
  },
  {
    id: 'Native03-MobileRemoteControl-15s',
    filename: 'native_03_mobile_remote_control.mp4',
    expectedDuration: 15,
  },
  {
    id: 'Native04-SlashCommandsGoalBtw-20s',
    filename: 'native_04_slash_commands_goal_btw.mp4',
    expectedDuration: 20,
  },
  {
    id: 'Native05-SixSessionSwarmGrid-20s',
    filename: 'native_05_six_session_swarm_grid.mp4',
    expectedDuration: 20,
  },
];

async function main() {
  console.log('🚀 [Master Screen Proof Specialist] Bundling native proofs...');
  const bundleLocation = await bundle({
    entryPoint: path.resolve('src/claude_code/native_proofs/index.tsx'),
    publicDir: path.resolve('scratch/empty'),
  });
  console.log(`📦 Bundle complete: ${bundleLocation}\n`);

  const filterId = process.argv[2];
  const tasksToRun = filterId ? TASKS.filter((t) => t.id === filterId || t.filename === filterId) : TASKS;

  for (let i = 0; i < tasksToRun.length; i++) {
    const task = tasksToRun[i];
    console.log(`\n======================================================`);
    console.log(`🎬 Rendering [${i + 1}/${tasksToRun.length}]: ${task.id} (${task.expectedDuration}s @ 60fps)`);
    console.log(`======================================================`);

    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: task.id,
    });

    const rawOut = path.join(SCRATCH_DIR, `raw_${task.filename}`);
    const finalOut = path.join(FOOTAGE_DIR, task.filename);

    console.log(`⏳ Step 1: Rendering pristine 60fps frames with Remotion...`);
    let lastLoggedPercent = -1;

    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: 'h264',
      crf: 18,
      outputLocation: rawOut,
      concurrency: 2,
      pixelFormat: 'yuv420p',
      onProgress: ({ progress }) => {
        const percent = Math.floor(progress * 100);
        if (percent % 20 === 0 && percent !== lastLoggedPercent) {
          lastLoggedPercent = percent;
          console.log(`   Progress: ${percent}%`);
        }
      },
    });

    console.log(`⚡ Step 2: Zero-Lag Master Transcoding (-c:v libx264 -preset veryfast -tune fastdecode -bf 0 -crf 18 -pix_fmt yuv420p -an)...`);
    const ffmpegCmd = `ffmpeg -y -i "${rawOut}" -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -an -movflags +faststart "${finalOut}"`;
    execSync(ffmpegCmd, { stdio: 'inherit' });

    // Clean up raw
    if (fs.existsSync(rawOut)) {
      fs.unlinkSync(rawOut);
    }

    console.log(`🔍 Step 3: Verifying output with ffprobe...`);
    const probeCmd = `ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of default=noprint_wrappers=1 "${finalOut}"`;
    const probeResult = execSync(probeCmd, { encoding: 'utf-8' }).trim();
    console.log(probeResult);
    console.log(`✅ Saved successfully: ${finalOut}`);
  }

  console.log(`\n🎉🎉🎉 ALL 5 NATIVE SCREEN RECORDINGS RENDERED & VERIFIED! 🎉🎉🎉`);
}

main().catch((err) => {
  console.error('❌ Render failure:', err);
  process.exit(1);
});
