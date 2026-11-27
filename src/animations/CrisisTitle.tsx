import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface CrisisTitleProps {
  text: string;
  startTime?: number;
  duration?: number;
}

export function CrisisTitle({
  text = 'THE ENERGY WALL',
  startTime = 0,
  duration = 3000,
}: CrisisTitleProps) {
  const { getCurrentTime } = useScene();
  const scale = createSignal(0);
  const opacity = createSignal(0);
  const crackProgress = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.4) {
      const p = time / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      scale(eased);
      opacity(eased);
    } else {
      scale(1);
      opacity(1);
    }

    if (time >= duration * 0.4 && time < duration * 0.8) {
      const p = (time - duration * 0.4) / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      crackProgress(eased);
    } else if (time >= duration * 0.8) {
      crackProgress(1);
    }
  }

  return (
    <View2D opacity={opacity} scale={scale}>
      <Rect
        width={800}
        height={200}
        radius={12}
        fill="#0E1620"
        stroke="#E11D48"
        strokeWidth={4}
        shadowBlur={30}
        shadowColor="#E11D48"
      />
      <Txt
        text={text}
        fontSize={64}
        fontWeight={900}
        fontFamily="JetBrains Mono"
        fill="#E11D48"
        x={0}
        y={0}
        anchor="center"
      />
      {crackProgress() > 0 && (
        <View2D>
          <Line
            x1={-400}
            y1={-100}
            x2={400}
            y2={100}
            stroke="#E11D48"
            strokeWidth={4}
            strokeDasharray="20,10"
            strokeDashoffset={crackProgress() * 2000}
          />
          <Txt
            text="CRISIS"
            fontSize={24}
            fontWeight={700}
            fontFamily="JetBrains Mono"
            fill="#E11D48"
            x={0}
            y={100}
            anchor="center"
          />
        </View2D>
      )}
    </View2D>
  );
}