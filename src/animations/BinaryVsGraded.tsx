import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface BinaryVsGradedProps {
  startTime?: number;
  duration?: number;
}

export function BinaryVsGraded({
  startTime = 0,
  duration = 5000,
}: BinaryVsGradedProps) {
  const { getCurrentTime } = useScene();
  const switchProgress = createSignal(0);
  const dimmerProgress = createSignal(0);
  const ionBarProgress = createSignal(0);
  const labelOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      switchProgress(eased);
    } else {
      switchProgress(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.3) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      // dimmerProgress would be here
    } else if (time >= duration * 0.6) {
      // dimmerProgress = 1
    }

    if (time >= duration * 0.5) {
      const p = Math.min(1, (time - duration * 0.5) / (duration * 0.5));
      const eased = 1 - Math.pow(1 - p, 3);
      // ionBarProgress would be here
    }

    if (time >= duration * 0.7) {
      // labelOpacity would be here
    }
  }

  return (
    <View2D>
      {/* Binary Switch */}
      <View2D x={-400} y={0}>
        <Txt text="BINARY" fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#E11D48" x={0} y={-180} anchor="center" />
        <Rect
          x={-80}
          y={-60}
          width={160}
          height={120}
          radius={8}
          fill="#1E2A3A"
          stroke="#E11D48"
          strokeWidth={2}
        />
        <View2D x={0} y={0} scale={switchProgress() > 0.5 ? 1 : 0.5}>
          <Rect x={-30} y={-30} width={60} height={60} radius={4} fill="#E11D48" />
          <Txt text="0" fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
        </View2D>
        <View2D x={0} y={0} scale={switchProgress() > 0.5 ? 1 : 0.5}>
          <Rect x={-30} y={-30} width={60} height={60} radius={4} fill="#10B981" />
          <Txt text="1" fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
        </View2D>
        <Txt text="0 OR 1" fontSize={16} fontWeight={600} fontFamily="JetBrains Mono" fill="#E11D48" x={0} y={100} anchor="center" />
      </View2D>

      {/* Graded Dimmer */}
      <View2D x={400} y={0}>
        <Txt text="GRADED SPIKES" fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#10B981" x={0} y={-180} anchor="center" />
        <Rect x={-100} y={-60} width={200} height={120} radius={8} fill="#1E2A3A" stroke="#10B981" strokeWidth={2} />
        <View2D x={0} y={0}>
          <Rect
            x={-80}
            y={-40}
            width={160}
            height={80}
            radius={4}
            fill="#10B981"
            opacity={0.3}
          />
          <Rect
            x={-80}
            y={-40}
            width={160}
            height={80}
            radius={4}
            fill="none"
            stroke="#10B981"
            strokeWidth={2}
          />
          {/* Ion gradient bar */}
          <Rect
            x={-80}
            y={40}
            width={160}
            height={20}
            radius={4}
            fill="transparent"
            stroke="#10B981"
            strokeWidth={2}
          />
          <Rect
            x={-80}
            y={40}
            width={160}
            height={20}
            radius={4}
            fill="linear-gradient(90deg, #E11D48, #F59E0B, #10B981)"
          />
        </View2D>
        <Txt text="ION COUNT = SIGNAL STRENGTH" fontSize={14} fontWeight={600} fontFamily="JetBrains Mono" fill="#10B981" x={0} y={100} anchor="center" />
      </View2D>

      <View2D y={200} opacity={1}>
        <Rect width={400} height={60} radius={10} fill="#0E1620" stroke="#10B981" strokeWidth={2} />
        <Txt
          text="MORE THAN YES/NO — A SPECTRUM PER SYNAPSE"
          fontSize={22}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#10B981"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>
    </View2D>
  );
}