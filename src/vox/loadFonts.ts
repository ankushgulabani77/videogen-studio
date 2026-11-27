import { continueRender, delayRender } from 'remotion';

// Load Google Fonts alternatives to Vox's Balto
export const loadVoxFonts = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const handle = delayRender();
  
  const fonts = [
    // Display font (Balto alternative)
    'https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700;800;900&display=swap',
    // Handwritten annotations
    'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap',
    // Serif for quotes
    'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;1,500&display=swap',
    // Monospace for data
    'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap',
  ];
  
  Promise.all(fonts.map(async (url) => {
    if (document.querySelector(`link[href="${url}"]`)) {
      return;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    document.head.appendChild(link);
  })).then(() => {
    if (document.fonts) {
      document.fonts.ready.then(() => {
        continueRender(handle);
      }).catch(() => {
        continueRender(handle);
      });
    } else {
      continueRender(handle);
    }
  }).catch(() => {
    continueRender(handle);
  });
};
