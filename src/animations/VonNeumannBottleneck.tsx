import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface VonNeumannBottleneckProps {
  startTime?: number;
  duration?: number;
}

export function VonNeumannBottleneck({
  startTime = 0,
  duration = 5000,
}: VonNeumannBottleneckProps) {
  const { getCurrentTime } = useScene();
  const busProgress = createSignal(0);
  const badgeOpacity = createSignal(0);
  const cpuScale = createSignal(0);
  const ramScale = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      cpuScale(eased);
    } else {
      cpuScale(1);
    }

    if (time >= duration * 0.2 && time < duration * 0.5) {
      const p = Math.min(1, (time - duration * 0.2) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      ramScale(eased);
    } else if (time >= duration * 0.5) {
      ramScale(1);
    }

    if (time >= duration * 0.4) {
      const p = Math.min(1, (time - duration * 0.4) / (duration * 0.6));
      const eased = 1 - Math.pow(1 - p, 3);
      busProgress(eased);
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      badgeOpacity(p);
    }
  }

  return (
    <View2D>
      {/* CPU */}
      <View2D x={-500} y={0} scale={cpuScale}>
        <Rect width={200} height={200} radius={12} fill="#1E2A3A" stroke="#FFC800" strokeWidth={2} />
        <Txt text="CPU" fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
      </View2D>

      {/* RAM */}
      <View2D x={500} y={0} scale={ramScale}>
        <Rect width={200} height={200} radius={12} fill="#1E2A3A" stroke="#10B981" strokeWidth={2} />
        <Txt text="RAM" fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#10B981" x={0} y={0} anchor="center" />
      </View2D>

      {/* Bus - data shuttling */}
      <View2D opacity={busProgress}>
        <Line
          x1={-400}
          y1={0}
          x2={-400 + 800 * busProgress()}
          y2={0}
          stroke="#E11D48"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <Circle cx={-400 + 800 * busProgress()} cy={0} r={8} fill="#E11D48" shadowBlur={12} shadowColor="#E11D48" />
        
        {/* Data packets */}
        {[0, 1, 2].map((i) => (
          <Circle
            key={i}
            cx={-400 + 800 * busProgress() + (i - 1) * 30}
            cy={0}
            r={6}
            fill="#FFC800"
            opacity={busProgress() > 0.3 ? 1 : 0}
          />
        ))}
      </View2D>

      {/* Badge */}
      <View2D y={200} opacity={badgeOpacity}>
        <Rect
          width={350}
          height={60}
          radius={10}
          fill="#E11D48"
          shadowBlur={20}
          shadowColor="#E11D48"
        />
        <Txt
          text="90% ENERGY = DATA TRANSIT"
          fontSize={24}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#FFFFFF"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>
    </View2D>
  );
}