import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const filesToDelete = [
  'fix.cjs', 'fix2.cjs', 'fix3.cjs', 'fix4.cjs',
  'temp.cjs', 'temp.js', 'check_errors.js',
  'download_pexels.cjs', 'download_screenshots.cjs',
  'download_videos.ps1'
];

for (const file of filesToDelete) {
  if (fs.existsSync(file)) {
    fs.unlinkSync(file);
    console.log(`Deleted ${file}`);
  }
}

if (fs.existsSync('compositions')) {
  fs.rmSync('compositions', { recursive: true, force: true });
  console.log('Deleted compositions directory');
}

// Generate VO
const voText = `Somewhere in a lab right now, a piece of a human brain is trapped inside Doom. It has no eyes. No body. No way out. This is not AI. This is not a chip pretending to think. This is 200,000 living human neurons, grown from a stranger's blood or skin, wired into a silicon chip, and taught to shoot demons. It took them one week. And this wasn't a secret government project. It came out of a hackathon... at Stanford.`;
const voPath = path.join('assets', 'VO_Part1.mp3');

console.log('Generating VO...');
// Using python edge-tts CLI which we confirmed is installed
try {
  execSync(`edge-tts --voice en-US-ChristopherNeural --text "${voText}" --write-media "${voPath}"`);
  console.log('VO Generated at', voPath);
} catch (e) {
  console.error('Failed to generate VO:', e.message);
}
