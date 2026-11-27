const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const assetsFontsDir = path.join(projectRoot, 'assets', 'fonts');
const scratchDir = path.join(projectRoot, 'scratch', 'nvidia_thumbs');
const outDir = path.join(projectRoot, 'scratch', 'fb_overlays');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Load fonts as base64
const antonBase64 = fs.readFileSync(path.join(assetsFontsDir, 'Anton-Regular.ttf')).toString('base64');
const spaceMonoBase64 = fs.readFileSync(path.join(assetsFontsDir, 'SpaceMono-Bold.ttf')).toString('base64');

// Load Vector Logos
const nvidiaLogoSvg = fs.readFileSync(path.join(scratchDir, 'nvidia_logo_perfect.svg'), 'utf-8');
const amdLogoSvg = fs.readFileSync(path.join(scratchDir, 'amd_logo_perfect.svg'), 'utf-8');

// Authentic Meta Logo SVG
const metaLogoSvg = `
<svg viewBox="0 0 100 68" width="54" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M49.9 39.4C44.7 30.5 39.8 24 33.3 24C24.8 24 18 31.6 18 41.5C18 51.5 24.8 59 33.3 59C40.6 59 45.8 51.7 49.9 44.5C54.1 51.7 59.3 59 66.6 59C75.1 59 81.9 51.5 81.9 41.5C81.9 31.6 75.1 24 66.6 24C60.1 24 55.2 30.5 49.9 39.4ZM33.3 51.5C28.4 51.5 24.5 47 24.5 41.5C24.5 36 28.4 31.5 33.3 31.5C38.2 31.5 42.1 36.6 45.6 42.5C42.3 47.9 38.2 51.5 33.3 51.5ZM66.6 51.5C61.7 51.5 57.6 47.9 54.3 42.5C57.8 36.6 61.7 31.5 66.6 31.5C71.5 31.5 75.4 36 75.4 41.5C75.4 47 71.5 51.5 66.6 51.5Z" fill="#0081FB"/>
</svg>
`;

// Authentic OpenAI Logo SVG
const openaiLogoSvg = `
<svg viewBox="0 0 100 100" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M88.5 41.5C87.4 36.5 84.7 32 80.8 28.7C76.9 25.4 72 23.5 66.9 23.3V29.5C70.3 29.7 73.6 31 76.2 33.2C78.8 35.4 80.6 38.4 81.3 41.7L88.5 41.5Z" fill="#10A37F"/>
  <path d="M49.9 8.2C45.2 8.3 40.7 9.8 36.9 12.5C33.1 15.2 30.3 19 28.8 23.4L34.6 25.6C35.7 22.5 37.7 19.8 40.4 17.9C43.1 16 46.3 15 49.6 15L49.9 8.2Z" fill="#10A37F"/>
  <path d="M12.2 38.2C11.3 43.1 12 48.2 14.2 52.7C16.4 57.2 20 60.8 24.5 63.1L27.6 57.5C24.4 55.9 21.9 53.3 20.3 50.1C18.7 46.9 18.2 43.3 18.9 39.8L12.2 38.2Z" fill="#10A37F"/>
  <path d="M50 91.8C54.8 91.7 59.3 90.2 63.1 87.5C66.9 84.8 69.7 81 71.2 76.6L65.4 74.4C64.3 77.5 62.3 80.2 59.6 82.1C56.9 84 53.7 85 50.4 85L50 91.8Z" fill="#10A37F"/>
  <path d="M87.8 61.8C88.7 56.9 88 51.8 85.8 47.3C83.6 42.8 80 39.2 75.5 36.9L72.4 42.5C75.6 44.1 78.1 46.7 79.7 49.9C81.3 53.1 81.8 56.7 81.1 60.2L87.8 61.8Z" fill="#10A37F"/>
  <circle cx="50" cy="50" r="14" fill="#FFFFFF"/>
</svg>
`;

// Radiation Core Trefoil SVG
const radiationLogoSvg = `
<svg viewBox="0 0 100 100" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="10" fill="#FF9500"/>
  <path d="M50 35C45.9 35 42.1 36.6 39.3 39.3L27.3 27.3C33.1 21.5 41.1 18 50 18C58.9 18 66.9 21.5 72.7 27.3L60.7 39.3C57.9 36.6 54.1 35 50 35Z" fill="#FF9500"/>
  <path d="M37 57.5C34.9 53.9 34.9 49.5 37 45.9L25 33.9C19.2 39.7 15.7 47.7 15.7 56.6C15.7 65.5 19.2 73.5 25 79.3L37 67.3C35 63.7 35 59.3 37 57.5Z" fill="#FF9500"/>
  <path d="M63 57.5C65.1 53.9 65.1 49.5 63 45.9L75 33.9C80.8 39.7 84.3 47.7 84.3 56.6C84.3 65.5 80.8 73.5 75 79.3L63 67.3C65 63.7 65 59.3 63 57.5Z" fill="#FF9500"/>
</svg>
`;

// Industrial Robot Chevron SVG
const robotLogoSvg = `
<svg viewBox="0 0 100 100" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <polygon points="50,15 85,35 85,75 50,95 15,75 15,35" stroke="#FF5500" stroke-width="6" fill="rgba(255,85,0,0.15)"/>
  <circle cx="50" cy="55" r="15" fill="#FFCC00"/>
  <line x1="50" y1="20" x2="50" y2="40" stroke="#FF5500" stroke-width="5"/>
  <line x1="25" y1="70" x2="40" y2="60" stroke="#FF5500" stroke-width="5"/>
  <line x1="75" y1="70" x2="60" y2="60" stroke="#FF5500" stroke-width="5"/>
</svg>
`;

// High Voltage Lightning Bolt SVG
const electricityLogoSvg = `
<svg viewBox="0 0 100 100" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <polygon points="56,10 24,54 50,54 44,90 76,46 50,46" fill="#F59E0B" stroke="#EF4444" stroke-width="3"/>
</svg>
`;

// Bioluminescent Neural DNA SVG
const bioLogoSvg = `
<svg viewBox="0 0 100 100" width="44" height="44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="38" stroke="#10B981" stroke-width="3" stroke-dasharray="6 4" fill="rgba(16,185,129,0.1)"/>
  <circle cx="50" cy="30" r="7" fill="#06B6D4"/>
  <circle cx="35" cy="65" r="7" fill="#10B981"/>
  <circle cx="65" cy="65" r="7" fill="#10B981"/>
  <line x1="50" y1="30" x2="35" y2="65" stroke="#06B6D4" stroke-width="4"/>
  <line x1="50" y1="30" x2="65" y2="65" stroke="#06B6D4" stroke-width="4"/>
  <line x1="35" y1="65" x2="65" y2="65" stroke="#10B981" stroke-width="4"/>
  <circle cx="50" cy="52" r="5" fill="#FFFFFF"/>
</svg>
`;

// Declassified Stamp SVG
const declassifiedLogoSvg = `
<svg viewBox="0 0 120 60" width="70" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="5" y="5" width="110" height="50" rx="8" stroke="#E11D48" stroke-width="4" stroke-dasharray="8 4"/>
  <text x="60" y="36" fill="#E11D48" font-family="'Anton', sans-serif" font-size="20" letter-spacing="3" text-anchor="middle">DECLASSIFIED</text>
</svg>
`;

// 8 Bespoke Themes
const THEMES = {
  // 1. NVIDIA VS AMD
  nvidia_vs_amd: {
    id: 'nvidia_vs_amd',
    inputFile: 'nvidia_vs_amd_agents_master.mp4',
    ss: 0, dur: 55,
    pill: 'SILICON DYNASTY · CLASSIFIED DOSSIER',
    pillColor: '#76B900',
    line1: 'THE $3.5 TRILLION',
    line2: 'COUSIN WAR.',
    accentColor: '#76B900',
    subHook: 'WHY AMD IS SECRETLY AMBUSHING NVIDIA',
    evidence: 'COMPUTEX 2026 ARCHIVAL RECORD · UNMUTED EVIDENCE',
    brandAccent: '#ED1C24',
    bgGradients: `
      radial-gradient(circle at 20% 30%, rgba(118, 185, 0, 0.28) 0%, transparent 60%),
      radial-gradient(circle at 80% 30%, rgba(237, 28, 36, 0.28) 0%, transparent 60%),
      linear-gradient(180deg, #070B12 0%, #030508 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #76B900 0%, #FFFFFF 50%, #ED1C24 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:20px; margin-bottom:12px;">
        <div style="width:170px; height:38px; display:flex; align-items:center; filter:drop-shadow(0 2px 8px rgba(118,185,0,0.5));">${nvidiaLogoSvg}</div>
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); color:#fff; font-family:'Anton'; font-size:18px; padding:3px 12px; border-radius:12px; letter-spacing:1px;">VS</div>
        <div style="width:150px; height:34px; display:flex; align-items:center; filter:drop-shadow(0 2px 8px rgba(237,28,36,0.5));">${amdLogoSvg}</div>
      </div>
    `
  },

  // 2. BILL GATES NUCLEAR AI
  gates_nuclear: {
    id: 'gates_nuclear',
    inputFile: 'gates_nuclear_ai_documentary.mp4',
    ss: 22.3, dur: 52,
    pill: 'ENERGY CRISIS · CLASSIFIED INQUIRY',
    pillColor: '#FF9500',
    line1: "BILL GATES' SECRET PLAN",
    line2: 'TO RESTART NUCLEAR.',
    accentColor: '#FF9500',
    subHook: 'WHY AI DATA CENTERS NEED ATOMIC POWER',
    evidence: 'TERRAPOWER SMR KEMMERER RECORD · UNMUTED GATES',
    brandAccent: '#00F0FF',
    bgGradients: `
      radial-gradient(circle at 25% 25%, rgba(255, 149, 0, 0.32) 0%, transparent 60%),
      radial-gradient(circle at 75% 25%, rgba(0, 240, 255, 0.25) 0%, transparent 60%),
      linear-gradient(180deg, #060D1A 0%, #03060C 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #FF9500 0%, #00F0FF 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:16px; margin-bottom:12px;">
        <div style="filter:drop-shadow(0 0 10px rgba(255,149,0,0.6));">${radiationLogoSvg}</div>
        <div style="font-family:'SpaceMono'; font-size:16px; color:#00F0FF; letter-spacing:3px; font-weight:700;">TERRAPOWER · SMR REACTOR</div>
      </div>
    `
  },

  // 3. META MUSE & MARK ZUCKERBERG
  meta_muse: {
    id: 'meta_muse',
    inputFile: 'meta_muse_investigation.mp4',
    ss: 0, dur: 55,
    pill: 'PRIVACY INVESTIGATION · META INTERNAL',
    pillColor: '#0081FB',
    line1: 'HOW MARK ZUCKERBERG',
    line2: 'KILLS THE SOCIAL FEED.',
    accentColor: '#0081FB',
    subHook: 'PROJECT MUSE: AUTONOMOUS AI AGENTS ON YOUR PHONE',
    evidence: 'BLOOMBERG TV SET ARCHIVE · UNMUTED ZUCKERBERG',
    brandAccent: '#A855F7',
    bgGradients: `
      radial-gradient(circle at 30% 25%, rgba(0, 129, 251, 0.35) 0%, transparent 60%),
      radial-gradient(circle at 70% 25%, rgba(168, 85, 247, 0.28) 0%, transparent 60%),
      linear-gradient(180deg, #080A12 0%, #040509 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #0081FB 0%, #A855F7 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:16px; margin-bottom:12px;">
        <div style="filter:drop-shadow(0 0 10px rgba(0,129,251,0.6));">${metaLogoSvg}</div>
        <div style="font-family:'SpaceMono'; font-size:18px; color:#FFFFFF; letter-spacing:4px; font-weight:700;">PROJECT MUSE</div>
      </div>
    `
  },

  // 4. THE PHYSICAL AI WAR (ROBOTICS)
  robotics_war: {
    id: 'robotics_war',
    inputFile: 'The_Physical_AI_War_Dreams_Untold.mp4',
    ss: 0, dur: 58,
    pill: 'AUTONOMOUS HARDWARE · FACTORY CONFRONTATION',
    pillColor: '#FF5500',
    line1: 'THE HUMANOID ROBOT WAR',
    line2: 'IS ALREADY HERE.',
    accentColor: '#FF5500',
    subHook: '168-HOUR MACHINES ARE PERMANENTLY REPLACING HUMANS',
    evidence: 'BMW SPARTANBURG DEPLOYMENT · DEMIS HASSABIS RECORD',
    brandAccent: '#FFCC00',
    bgGradients: `
      radial-gradient(circle at 30% 25%, rgba(255, 85, 0, 0.35) 0%, transparent 60%),
      radial-gradient(circle at 70% 25%, rgba(255, 204, 0, 0.25) 0%, transparent 60%),
      linear-gradient(180deg, #121316 0%, #09090B 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #FF5500 0%, #FFCC00 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:16px; margin-bottom:12px;">
        <div style="filter:drop-shadow(0 0 10px rgba(255,85,0,0.6));">${robotLogoSvg}</div>
        <div style="font-family:'SpaceMono'; font-size:16px; color:#FFCC00; letter-spacing:3px; font-weight:700;">FIGURE 02 vs TESLA OPTIMUS</div>
      </div>
    `
  },

  // 5. THE $100B AI TAX (ELECTRICITY & POWER BILLS)
  ai_tax: {
    id: 'ai_tax',
    inputFile: 'AiTax_v2.mp4',
    ss: 0, dur: 56,
    pill: 'PUBLIC UTILITY SCANDAL · CONSUMER IMPACT',
    pillColor: '#EF4444',
    line1: 'THE HIDDEN $100B TAX',
    line2: 'ON YOUR ELECTRIC BILL.',
    accentColor: '#EF4444',
    subHook: 'WHO ACTUALLY PAYS FOR $760B IN AI DATA CENTERS?',
    evidence: 'GOLDMAN SACHS & UTILITY RATE COMMISSION AUDIT',
    brandAccent: '#F59E0B',
    bgGradients: `
      radial-gradient(circle at 30% 25%, rgba(239, 68, 68, 0.35) 0%, transparent 60%),
      radial-gradient(circle at 70% 25%, rgba(245, 158, 11, 0.28) 0%, transparent 60%),
      linear-gradient(180deg, #0B1120 0%, #040812 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #EF4444 0%, #F59E0B 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:16px; margin-bottom:12px;">
        <div style="filter:drop-shadow(0 0 10px rgba(239,68,68,0.6));">${electricityLogoSvg}</div>
        <div style="font-family:'SpaceMono'; font-size:16px; color:#F59E0B; letter-spacing:3px; font-weight:700;">GRID SURCHARGE · 2026 AUDIT</div>
      </div>
    `
  },

  // 6. OPENAI DOTS & DEVDAY 2026
  openai_dots: {
    id: 'openai_dots',
    inputFile: 'openai_dots_documentary_2026.mp4',
    ss: 0, dur: 55,
    pill: 'SAN FRANCISCO DISCLOSURE · DEVDAY 2026',
    pillColor: '#10A37F',
    line1: 'THE DEATH OF PHONE APPS',
    line2: "SAM ALTMAN'S NEXT MOVE.",
    accentColor: '#10A37F',
    subHook: 'PROJECT DOTS: 80MS BROWSER AGENT AUTOMATION',
    evidence: 'SAN FRANCISCO DEVDAY 2026 LIVE DEMONSTRATION',
    brandAccent: '#FFFFFF',
    bgGradients: `
      radial-gradient(circle at 50% 25%, rgba(16, 163, 127, 0.38) 0%, transparent 65%),
      linear-gradient(180deg, #080C0B 0%, #020404 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #10A37F 0%, #FFFFFF 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:16px; margin-bottom:12px;">
        <div style="filter:drop-shadow(0 0 10px rgba(16,163,127,0.7));">${openaiLogoSvg}</div>
        <div style="font-family:'SpaceMono'; font-size:18px; color:#FFFFFF; letter-spacing:4px; font-weight:700;">OPENAI · PROJECT DOTS</div>
      </div>
    `
  },

  // 7. THE LIVING COMPUTER (BIOCOMPUTING)
  living_computer: {
    id: 'living_computer',
    inputFile: 'living_computer_documentary_MASTER.mp4',
    ss: 0, dur: 55,
    pill: 'SYNTHETIC BIOLOGY · LAB INVESTIGATION',
    pillColor: '#10B981',
    line1: 'SCIENTISTS BUILT COMPUTERS',
    line2: 'OUT OF LIVING CELLS.',
    accentColor: '#10B981',
    subHook: 'CORTICAL LABS: BIOLOGICAL AI HAS AWOKEN',
    evidence: 'DISHBRAIN 800,000 NEURON SILICON CULTURE STUDY',
    brandAccent: '#06B6D4',
    bgGradients: `
      radial-gradient(circle at 30% 25%, rgba(16, 185, 129, 0.35) 0%, transparent 60%),
      radial-gradient(circle at 70% 25%, rgba(6, 182, 212, 0.30) 0%, transparent 60%),
      linear-gradient(180deg, #030F1A 0%, #01060B 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #10B981 0%, #06B6D4 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:16px; margin-bottom:12px;">
        <div style="filter:drop-shadow(0 0 10px rgba(16,185,129,0.6));">${bioLogoSvg}</div>
        <div style="font-family:'SpaceMono'; font-size:16px; color:#06B6D4; letter-spacing:3px; font-weight:700;">CORTICAL LABS · ORGANOID AI</div>
      </div>
    `
  },

  // 8. THE AI APOCALYPSE LIE (BUBBLE & FEARMONGERING)
  apocalypse_lie: {
    id: 'apocalypse_lie',
    inputFile: 'the_ai_apocalypse_lie.mp4',
    ss: 0, dur: 52,
    pill: 'ECONOMIC REALITY CHECK · DEBUNKING THE HYPE',
    pillColor: '#E11D48',
    line1: 'THE $1 TRILLION SCARE TACTIC',
    line2: 'WHO PROFITS FROM DOOMSDAY?',
    accentColor: '#E11D48',
    subHook: 'WHY TECH GIANTS ARE LOBBYING FOR REGULATORY MOATS',
    evidence: 'US SENATE JUDICIARY COMMITTEE TESTIMONY RECORD',
    brandAccent: '#CBD5E1',
    bgGradients: `
      radial-gradient(circle at 50% 25%, rgba(225, 29, 72, 0.35) 0%, transparent 65%),
      linear-gradient(180deg, #0B0C10 0%, #040507 100%)
    `,
    dividerGradient: 'linear-gradient(90deg, #E11D48 0%, #CBD5E1 100%)',
    renderLogos: () => `
      <div style="display:flex; align-items:center; justify-content:center; gap:16px; margin-bottom:12px;">
        <div style="filter:drop-shadow(0 0 10px rgba(225,29,72,0.6));">${declassifiedLogoSvg}</div>
        <div style="font-family:'SpaceMono'; font-size:16px; color:#CBD5E1; letter-spacing:3px; font-weight:700;">US SENATE · ANTITRUST INQUIRY</div>
      </div>
    `
  }
};

function generateReelsHtml(theme) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @font-face { font-family: 'Anton'; src: url('data:font/truetype;charset=utf-8;base64,${antonBase64}'); }
  @font-face { font-family: 'SpaceMono'; src: url('data:font/truetype;charset=utf-8;base64,${spaceMonoBase64}'); font-weight: 700; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1080px; height: 1920px; overflow: hidden;
    background: transparent;
    font-family: 'Anton', sans-serif;
    position: relative;
  }

  /* TOP DOCK (0 to 656) */
  .top-dock {
    position: absolute; top: 0; left: 0; width: 1080px; height: 656px;
    background: ${theme.bgGradients};
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 20px 40px;
    border-bottom: 2px solid transparent;
    border-image: ${theme.dividerGradient} 1;
    box-shadow: 0 10px 40px rgba(0,0,0,0.8);
  }

  /* Subtle background grid */
  .tech-grid {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    background-image: 
      linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  .pill-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(10, 16, 26, 0.88);
    border: 1px solid ${theme.pillColor};
    box-shadow: 0 0 16px ${theme.pillColor}45;
    padding: 7px 22px; border-radius: 999px;
    font-family: 'SpaceMono', monospace; font-size: 15px; color: ${theme.pillColor};
    letter-spacing: 2px; text-transform: uppercase;
    margin-bottom: 14px; z-index: 2;
  }

  .live-dot {
    width: 8px; height: 8px; border-radius: 50%; background: #FF2A4D;
    box-shadow: 0 0 8px #FF2A4D;
  }

  .logos-container { z-index: 2; }

  .headline {
    text-align: center; line-height: 0.96; z-index: 2; margin-top: 4px;
  }
  .line1 {
    font-size: 70px; color: #FFFFFF; letter-spacing: 1px;
    text-shadow: 0 4px 20px rgba(0,0,0,0.9);
  }
  .line2 {
    font-size: 74px; color: ${theme.accentColor}; letter-spacing: 2px;
    text-shadow: 0 0 30px ${theme.accentColor}80, 0 4px 20px rgba(0,0,0,0.9);
  }

  .sub-hook {
    font-family: 'SpaceMono', monospace; font-size: 17px; color: #CBD5E1;
    letter-spacing: 2px; margin-top: 14px; text-transform: uppercase; z-index: 2;
    background: rgba(0,0,0,0.45); padding: 6px 20px; border-radius: 6px;
    border: 1px solid rgba(255,255,255,0.08);
  }

  /* BOTTOM DOCK (1264 to 1920) */
  .bottom-dock {
    position: absolute; top: 1264px; left: 0; width: 1080px; height: 656px;
    background: ${theme.bgGradients};
    border-top: 2px solid transparent;
    border-image: ${theme.dividerGradient} 1;
    display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
    padding-top: 45px;
    box-shadow: 0 -10px 40px rgba(0,0,0,0.8);
  }

  .evidence-badge {
    display: flex; align-items: center; gap: 10px;
    background: rgba(15, 23, 42, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 10px 24px; border-radius: 12px;
    font-family: 'SpaceMono', monospace; font-size: 14px; color: #E2E8F0;
    letter-spacing: 1.5px; z-index: 2; margin-bottom: 22px;
  }

  .brand-group {
    display: flex; align-items: center; gap: 12px; z-index: 2; margin-bottom: 22px;
  }
  .brand-title {
    font-family: 'Anton'; font-size: 28px; color: #FFFFFF; letter-spacing: 3px;
  }
  .brand-dot { color: ${theme.pillColor}; font-size: 20px; }
  .brand-tag {
    font-family: 'SpaceMono', monospace; font-size: 14px; color: #94A3B8; letter-spacing: 2px;
  }

  .cta-pill {
    background: linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.12));
    border: 1px solid rgba(255,255,255,0.22);
    padding: 12px 32px; border-radius: 999px;
    font-family: 'SpaceMono', monospace; font-size: 15px; color: #F8FAFC;
    letter-spacing: 2px; text-transform: uppercase; z-index: 2;
  }
</style>
</head>
<body>
  <!-- Top Dock -->
  <div class="top-dock">
    <div class="tech-grid"></div>
    <div class="pill-badge">
      <div class="live-dot"></div>
      <div>${theme.pill}</div>
    </div>
    <div class="logos-container">
      ${theme.renderLogos()}
    </div>
    <div class="headline">
      <div class="line1">${theme.line1}</div>
      <div class="line2">${theme.line2}</div>
    </div>
    <div class="sub-hook">${theme.subHook}</div>
  </div>

  <!-- Bottom Dock -->
  <div class="bottom-dock">
    <div class="tech-grid"></div>
    <div class="evidence-badge">
      <span>${theme.evidence}</span>
    </div>
    <div class="brand-group">
      <span class="brand-title">DREAMS UNTOLD</span>
      <span class="brand-dot">•</span>
      <span class="brand-tag">INVESTIGATIVE SPECIAL</span>
    </div>
    <div class="cta-pill">SWIPE & FOLLOW FOR FULL INVESTIGATION</div>
  </div>
</body>
</html>`;
}

function generateFeed4x5Html(theme) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @font-face { font-family: 'Anton'; src: url('data:font/truetype;charset=utf-8;base64,${antonBase64}'); }
  @font-face { font-family: 'SpaceMono'; src: url('data:font/truetype;charset=utf-8;base64,${spaceMonoBase64}'); font-weight: 700; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1080px; height: 1350px; overflow: hidden;
    background: transparent;
    font-family: 'Anton', sans-serif;
    position: relative;
  }

  /* TOP DOCK (0 to 371) */
  .top-dock {
    position: absolute; top: 0; left: 0; width: 1080px; height: 371px;
    background: ${theme.bgGradients};
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    border-bottom: 2px solid transparent;
    border-image: ${theme.dividerGradient} 1;
    box-shadow: 0 10px 40px rgba(0,0,0,0.8);
    padding: 10px 30px;
  }

  .tech-grid {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    background-image: 
      linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 40px 40px; pointer-events: none;
  }

  .pill-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(10, 16, 26, 0.88);
    border: 1px solid ${theme.pillColor};
    box-shadow: 0 0 14px ${theme.pillColor}40;
    padding: 5px 18px; border-radius: 999px;
    font-family: 'SpaceMono', monospace; font-size: 13px; color: ${theme.pillColor};
    letter-spacing: 2px; text-transform: uppercase;
    margin-bottom: 8px; z-index: 2;
  }

  .live-dot {
    width: 7px; height: 7px; border-radius: 50%; background: #FF2A4D;
    box-shadow: 0 0 6px #FF2A4D;
  }

  .headline {
    text-align: center; line-height: 0.95; z-index: 2;
  }
  .line1 {
    font-size: 58px; color: #FFFFFF; letter-spacing: 1px;
    text-shadow: 0 4px 15px rgba(0,0,0,0.9);
  }
  .line2 {
    font-size: 64px; color: ${theme.accentColor}; letter-spacing: 2px;
    text-shadow: 0 0 25px ${theme.accentColor}80, 0 4px 15px rgba(0,0,0,0.9);
  }

  /* BOTTOM DOCK (979 to 1350) */
  .bottom-dock {
    position: absolute; top: 979px; left: 0; width: 1080px; height: 371px;
    background: ${theme.bgGradients};
    border-top: 2px solid transparent;
    border-image: ${theme.dividerGradient} 1;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    box-shadow: 0 -10px 40px rgba(0,0,0,0.8);
    padding: 10px 30px;
  }

  .evidence-badge {
    display: flex; align-items: center; gap: 10px;
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid rgba(255, 255, 255, 0.15);
    padding: 8px 20px; border-radius: 10px;
    font-family: 'SpaceMono', monospace; font-size: 13px; color: #E2E8F0;
    letter-spacing: 1.5px; z-index: 2; margin-bottom: 14px;
  }

  .brand-group {
    display: flex; align-items: center; gap: 12px; z-index: 2; margin-bottom: 14px;
  }
  .brand-title {
    font-family: 'Anton'; font-size: 26px; color: #FFFFFF; letter-spacing: 3px;
  }
  .brand-dot { color: ${theme.pillColor}; font-size: 18px; }
  .brand-tag {
    font-family: 'SpaceMono', monospace; font-size: 13px; color: #94A3B8; letter-spacing: 2px;
  }

  .cta-pill {
    background: linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.12));
    border: 1px solid rgba(255,255,255,0.22);
    padding: 10px 28px; border-radius: 999px;
    font-family: 'SpaceMono', monospace; font-size: 13px; color: #F8FAFC;
    letter-spacing: 2px; text-transform: uppercase; z-index: 2;
  }
</style>
</head>
<body>
  <!-- Top Dock -->
  <div class="top-dock">
    <div class="tech-grid"></div>
    <div class="pill-badge">
      <div class="live-dot"></div>
      <div>${theme.pill}</div>
    </div>
    <div style="z-index:2; margin-bottom:6px;">
      ${theme.renderLogos()}
    </div>
    <div class="headline">
      <div class="line1">${theme.line1}</div>
      <div class="line2">${theme.line2}</div>
    </div>
  </div>

  <!-- Bottom Dock -->
  <div class="bottom-dock">
    <div class="tech-grid"></div>
    <div class="evidence-badge">
      <span>${theme.evidence}</span>
    </div>
    <div class="brand-group">
      <span class="brand-title">DREAMS UNTOLD</span>
      <span class="brand-dot">•</span>
      <span class="brand-tag">INVESTIGATIVE SPECIAL</span>
    </div>
    <div class="cta-pill">SHARE & FOLLOW FOR FULL INVESTIGATIVE SERIES</div>
  </div>
</body>
</html>`;
}

async function run() {
  console.log('[*] Launching Puppeteer browser for all 8 Facebook Themes...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
  });

  const page = await browser.newPage();

  for (const [key, theme] of Object.entries(THEMES)) {
    console.log(`[*] Generating overlays for: ${key}...`);

    // 1. 9:16 Reels Overlay
    await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
    const reelsHtml = generateReelsHtml(theme);
    const reelsHtmlFile = path.join(outDir, `${key}_reels_temp.html`);
    fs.writeFileSync(reelsHtmlFile, reelsHtml);
    await page.goto('file:///' + reelsHtmlFile.replace(/\\/g, '/'), { waitUntil: 'load' });
    const reelsOut = path.join(outDir, `${key}_reels_overlay.png`);
    await page.screenshot({ path: reelsOut, omitBackground: true });
    console.log(`  [+] 9:16 Saved: ${reelsOut}`);

    // 2. 4:5 Feed Overlay
    await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 1 });
    const feedHtml = generateFeed4x5Html(theme);
    const feedHtmlFile = path.join(outDir, `${key}_feed_temp.html`);
    fs.writeFileSync(feedHtmlFile, feedHtml);
    await page.goto('file:///' + feedHtmlFile.replace(/\\/g, '/'), { waitUntil: 'load' });
    const feedOut = path.join(outDir, `${key}_feed_overlay.png`);
    await page.screenshot({ path: feedOut, omitBackground: true });
    console.log(`  [+] 4:5 Saved: ${feedOut}`);
  }

  await browser.close();
  console.log('\n[SUCCESS] All 16 Facebook overlays (8 Reels + 8 Feed) generated successfully!');
}

run().catch(err => {
  console.error('Error rendering overlays:', err);
  process.exit(1);
});
