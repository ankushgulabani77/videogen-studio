/*
OpenRouter client wrapper placed in src/engine to integrate with the project's existing structure.
Sees environment variables set by scripts/set-openrouter-key.ps1 and enforces a local cap.
*/

const fs = require('fs');
const path = require('path');
const https = require('https');

const LOCAL_DIR = path.join(process.cwd(), '.local');
const USAGE_PATH = path.join(LOCAL_DIR, 'ai_usage.json');

function ensureLocalDir() {
  if (!fs.existsSync(LOCAL_DIR)) fs.mkdirSync(LOCAL_DIR, { recursive: true });
}

function readUsage() {
  ensureLocalDir();
  if (!fs.existsSync(USAGE_PATH)) return { used: 0 };
  try { return JSON.parse(fs.readFileSync(USAGE_PATH, 'utf8')); } catch (e) { return { used: 0 }; }
}

function writeUsage(obj) {
  ensureLocalDir();
  fs.writeFileSync(USAGE_PATH, JSON.stringify(obj, null, 2), 'utf8');
}

function getEnv() {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const maxUnits = process.env.OPENROUTER_MAX_UNITS ? Number(process.env.OPENROUTER_MAX_UNITS) : null;
  const maxPercent = process.env.OPENROUTER_MAX_PERCENT ? Number(process.env.OPENROUTER_MAX_PERCENT) : null;
  return { apiKey, maxUnits, maxPercent };
}

async function callOpenRouter({ apiPath = '/v1/chat/completions', body = {}, estimated_units = 1, provider = 'https://api.openrouter.ai' } = {}) {
  const { apiKey, maxUnits, maxPercent } = getEnv();
  if (!apiKey) throw new Error('OPENROUTER_API_KEY not set in environment. Run scripts\\set-openrouter-key.ps1 locally.');

  const usage = readUsage();

  if (maxUnits !== null) {
    if ((usage.used || 0) + estimated_units > maxUnits) {
      throw new Error(`Local usage cap reached: used=${usage.used || 0}, attempted=${estimated_units}, cap=${maxUnits}`);
    }
  }

  if (maxPercent !== null && usage.total_estimated) {
    const percentUsed = ((usage.used || 0) / usage.total_estimated) * 100;
    if (percentUsed >= maxPercent) {
      throw new Error(`Local percent cap reached: ${percentUsed.toFixed(1)}% >= ${maxPercent}%`);
    }
  }

  const payload = JSON.stringify(body);
  const url = new URL(provider + apiPath);
  const opts = {
    method: 'POST',
    hostname: url.hostname,
    path: url.pathname + (url.search || ''),
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
      Authorization: `Bearer ${apiKey}`,
    },
  };

  const respBody = await new Promise((resolve, reject) => {
    const req = https.request(opts, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });

  if (respBody && respBody.status && respBody.status < 400) {
    usage.used = (usage.used || 0) + estimated_units;
    writeUsage(usage);
  }

  return respBody;
}

module.exports = { callOpenRouter, readUsage, writeUsage };
