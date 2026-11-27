import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface CounterAnimProps {
  start?: number;
  end: number;
  duration: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  fontSize?: number;
  color?: string;
  startTime?: number;
}

export function CounterAnim({
  start = 0,
  end,
  duration = 2000,
  suffix = '',
  prefix = '',
  decimals = 0,
  fontSize = 64,
  color = '#FFC800',
  startTime = 0,
}: CounterAnimProps) {
  const { getCurrentTime } = useScene();
  const value = createSignal(start);
  const displayValue = createSignal(start);

  const time = getCurrentTime() - startTime;
  
  if (time >= 0 && time < duration) {
    const progress = time / duration;
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = start + (end - start) * eased;
    value(current);
    displayValue(Math.floor(current));
  } else if (time >= duration) {
    value(end);
    displayValue(end);
  }

  const formatted = displayValue().toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return (
    <View2D>
      <Txt
        text={`${prefix}${formatted}${suffix}`}
        fontSize={fontSize}
        fontWeight={700}
        fontFamily="JetBrains Mono"
        fill={color}
        x={0}
        y={0}
        anchor="center"
      />
    </View2D>
  );
}