import React from "react";
import { continueRender, delayRender } from "remotion";

let isFontsLoaded = false;

export const useStarshipFonts = () => {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const [handle] = React.useState(() => {
    if (isFontsLoaded) return null;
    return delayRender("Loading Google Fonts for Starship");
  });

  React.useEffect(() => {
    if (!handle) return;

    const linkId = "starship-aerospace-fonts";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800;900&family=JetBrains+Mono:wght@600;700;800&family=Space+Grotesk:wght@700;800&display=swap";
      document.head.appendChild(link);
    }

    if (document.fonts) {
      document.fonts.ready
        .then(() => {
          isFontsLoaded = true;
          continueRender(handle);
        })
        .catch(() => {
          isFontsLoaded = true;
          continueRender(handle);
        });
    } else {
      isFontsLoaded = true;
      continueRender(handle);
    }
  }, [handle]);
};

export const FONT_SANS = "'Space Grotesk', 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";
export const FONT_BODY = "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";
export const FONT_MONO = "'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace";
