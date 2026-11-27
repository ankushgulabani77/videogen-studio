import { View2D, Txt, Rect, Circle } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface RandomnessCompareProps {
  deterministicPath: { x: number; y: number }[];
  organicPath: { x: number; y: number }[];
  startTime?: number;
  duration?: number;
}

export function RandomnessCompare({
  deterministicPath = [
    { x: -300, y: 0 },
    { x: -200, y: -100 },
    { x: -100, y: 100 },
    { x: 0, y: -50 },
    { x: 100, y: 50 },
    { x: 200, y: -100 },
    { x: 300, y: 0 },
  ],
  organicPath = [
    { x: -300, y: 0 },
    { x: -220, y: -150 },
    { x: -130, y: 80 },
    { x: -50, y: -120 },
    { x: 30, y: 150 },
    { x: 110, y: -80 },
    { x: 200, y: 60 },
    { x: 300, y: -40 },
  ],
  startTime = 0,
  duration = 5000,
}: RandomnessCompareProps) {
  const { getCurrentTime } = useScene();
  const leftProgress = createSignal(0);
  const rightProgress = createSignal(0);
  const leftOpacity = createSignal(0);
  const rightOpacity = createSignal(0);
  const stampScale = createSignal(0);
  const stampOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.4) {
      const p = time / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      leftProgress(eased);
      leftOpacity(eased);
    } else {
      leftProgress(1);
      leftOpacity(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.3) / (duration * 0.4));
      const eased = 1 - Math.pow(1 - p, 3);
      rightProgress(eased);
      rightOpacity(eased);
    } else if (time >= duration * 0.7) {
      rightProgress(1);
      rightOpacity(1);
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      stampScale(eased);
      stampOpacity(eased);
    }
  }

  const drawPath = (path: { x: number; y: number }[], progress: number, color: string) => {
    const visiblePoints = Math.max(2, Math.floor(path.length * progress));
    if (visiblePoints < 2) return null;

    return (
      <View2D>
        {path.slice(0, visiblePoints - 1).map((point, i) => (
          <Line
            key={i}
            x1={point.x}
            y1={point.y}
            x2={path[i + 1].x}
            y2={path[i + 1].y}
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        <Circle
          cx={path[visiblePoints - 1].x}
          cy={path[visiblePoints - 1].y}
          r={8}
          fill={color}
          shadowBlur={12}
          shadowColor={color}
        />
      </View2D>
    );
  };

  return (
    <View2D>
      <View2D x={-400} y={0} opacity={leftOpacity}>
        <Txt text="DETERMINISTIC" fontSize={18} fontWeight={700} fontFamily="JetBrains Mono" fill="#10B981" x={0} y={-180} anchor="center" />
        {drawPath(deterministicPath, leftProgress, '#10B981')}
      </View2D>

      <View2D x={400} y={0} opacity={rightOpacity}>
        <Txt text="ORGANIC (ORGANOID)" fontSize={18} fontWeight={700} fontFamily="JetBrains Mono" fill="#E11D48" x={0} y={-180} anchor="center" />
        {drawPath(organicPath, rightProgress, '#E11D48')}
      </View2D>

      <View2D opacity={stampOpacity} scale={stampScale} y={200}>
        <Rect width={280} height={70} radius={12} fill="#E11D48" shadowBlur={20} shadowColor="#E11D48" />
        <Txt text="TRUE RANDOMNESS" fontSize={24} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
      </View2D>
    </View2D>
  );
}