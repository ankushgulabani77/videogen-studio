import { tween, easeInOutCubic, createSignal } from 'revideo/core';

export function createCounter(start: number, end: number, duration: number, decimals = 0) {
  const value = createSignal(start);
  tween(value, end, { duration, ease: easeInOutCubic });
  return {
    value,
    formatted: () => value().toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
  };
}

export function createScaleReveal(text: string, alertText: string, duration: number) {
  const scale = createSignal(0);
  const showAlert = createSignal(false);
  
  tween(scale, 1, { duration: duration * 0.6, ease: easeInOutCubic });
  setTimeout(() => {
    showAlert(true);
  }, duration * 0.6 * 1000);
  
  return { scale, showAlert };
}

export function createGlobeRotation(duration: number) {
  const rotation = createSignal(0);
  tween(rotation, Math.PI * 2, { duration, ease: (t) => t }); // linear
  return { rotation };
}

export function createPulse(scale: number = 1.1, duration: number = 1000) {
  const scaleSignal = createSignal(1);
  const loop = () => {
    tween(scaleSignal, scale, { duration: duration / 2, ease: easeInOutCubic });
    setTimeout(() => {
      tween(scaleSignal, 1, { duration: duration / 2, ease: easeInOutCubic });
      setTimeout(loop, duration);
    }, duration / 2);
  };
  loop();
  return { scale: scaleSignal };
}

export function createTypewriter(text: string, duration: number) {
  const progress = createSignal(0);
  tween(progress, text.length, { duration, ease: (t) => t });
  return {
    progress,
    displayed: () => text.slice(0, Math.floor(progress())),
  };
}

export function createMorph(from: string, to: string, duration: number) {
  const progress = createSignal(0);
  tween(progress, 1, { duration, ease: easeInOutCubic });
  return { progress };
}

export function createStamp(duration: number) {
  const scale = createSignal(0);
  const rotation = createSignal(-0.2);
  tween(scale, 1, { duration: duration * 0.3, ease: (t) => 1 - Math.pow(1 - t, 3) }); // easeOutCubic
  tween(rotation, 0, { duration: duration * 0.3, ease: easeInOutCubic });
  return { scale, rotation };
}

export function createSlideIn(direction: 'left' | 'right' | 'up' | 'down', duration: number) {
  const offset = createSignal(direction === 'left' ? -1920 : direction === 'right' ? 1920 : direction === 'up' ? -1080 : 1080);
  tween(offset, 0, { duration, ease: easeInOutCubic });
  return { offset };
}

export function createFadeIn(duration: number) {
  const opacity = createSignal(0);
  tween(opacity, 1, { duration, ease: easeInOutCubic });
  return { opacity };
}

export function createCounterWithSuffix(start: number, end: number, duration: number, suffix: string) {
  const { value, formatted } = createCounter(start, end, duration);
  return {
    value,
    display: () => formatted() + suffix,
  };
}

export function createSplitReveal(duration: number) {
  const leftProgress = createSignal(0);
  const rightProgress = createSignal(0);
  
  tween(leftProgress, 1, { duration: duration * 0.5, ease: easeInOutCubic });
  setTimeout(() => {
    tween(rightProgress, 1, { duration: duration * 0.5, ease: easeInOutCubic });
  }, duration * 0.5 * 1000);
  
  return { leftProgress, rightProgress };
}

export function createMorphingCounter(values: { value: number; label: string }[], durationPerValue: number) {
  const currentIndex = createSignal(0);
  const currentValue = createSignal(values[0].value);
  const currentLabel = createSignal(values[0].label);
  
  let elapsed = 0;
  values.forEach((v, i) => {
    if (i === 0) return;
    elapsed += durationPerValue;
    setTimeout(() => {
      currentIndex(i);
      tween(currentValue, v.value, { duration: 500, ease: easeInOutCubic });
      currentLabel(v.label);
    }, elapsed * 1000);
  });
  
  return { currentIndex, currentValue, currentLabel };
}