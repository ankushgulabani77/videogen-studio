// src/compositions/lib/easing.ts
import { Easing } from "remotion";

// Apple Standard: cubic-bezier(0.4, 0.0, 0.2, 1)
export const appleStandard = Easing.bezier(0.4, 0.0, 0.2, 1);
export const appleEaseOut = Easing.bezier(0.0, 0.0, 0.2, 1);
export const appleEaseIn = Easing.bezier(0.4, 0.0, 1, 1);
export const appleSharp = Easing.bezier(0.4, 0.0, 0.6, 1);
export const appleSpring = { stiffness: 400, damping: 25 };

// Stagger helper — returns delay offset in frames
export const stagger = (index: number, baseDelayFrames = 5) => index * baseDelayFrames;
