import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface GrowthTimelapseProps {
  startTime?: number;
  duration?: number;
}

export function GrowthTimelapse({
  startTime = 0,
  duration = 6000,
}: GrowthTimelapseProps) {
  const { getCurrentTime } = useScene();
  const axonProgress = createSignal(0);
  const dendriteProgress = createSignal(0);
  const labelOpacity = createSignal(0);
  const timeText = createSignal('');

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.4) {
      const p = time / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      axonProgress(eased);
    } else {
      axonProgress(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.3) / (duration * 0.4));
      const eased = 1 - Math.pow(1 - p, 3);
      // dendriteProgress would be here
    } else if (time >= duration * 0.7) {
      dendriteProgress(1);
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      labelOpacity(eased);
    }

    // Update time text
    const totalDays = Math.floor((time / duration) * 30);
    timeText(`DAY ${totalDays}`);
  }

  return (
    <View2D>
      <View2D y={-100}>
        <Txt text="NEURAL GROWTH TIMELAPSE" fontSize={18} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={-180} anchor="center" />
        <Txt text={timeText()} fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={-150} anchor="center" />
      </View2D>

      <View2D y={0}>
        {/* Axon growth - left to right */}
        <View2D opacity={axonProgress}>
          <Txt text="AXON EXTENSION →" fontSize={14} fontWeight={600} fontFamily="JetBrains Mono" fill="#10B981" x={-300} y={-80} anchor="center" />
          <Line
            x1={-300}
            y1={0}
            x2={-300 + 600 * axonProgress()}
            y2={0}
            stroke="#10B981"
            strokeWidth={3}
            strokeLinecap="round"
          />
          {axonProgress() > 0.2 && (
            <View2D x={-300 + 600 * axonProgress()} y={0}>
              <Circle cx={0} cy={0} r={6} fill="#10B981" shadowBlur={12} shadowColor="#10B981" />
              <Circle cx={-10} cy={-15} r={3} fill="#10B981" opacity={0.7} />
              <Circle cx={15} cy={10} r={2} fill="#10B981" opacity={0.5} />
              <Circle cx={20} cy={-10} r={2} fill="#10B981" opacity={0.5} />
            </View2D>
          )}
        </View2D>
      </View2D>

      <View2D y={100} opacity={dendriteProgress}>
        <Txt text="DENDRITIC ARBORIZATION" fontSize={14} fontWeight={600} fontFamily="JetBrains Mono" fill="#8B5CF6" x={0} y={-80} anchor="center" />
        <View2D>
          {[0, 1, 2, 3].map((i) => (
            <View2D key={i} x={-150 + i * 100} y={0} scale={dendriteProgress()}>
              <Line x1={0} y1={0} x2={0} y2={-60} stroke="#8B5CF6" strokeWidth={2} strokeLinecap="round" />
              <Line x1={0} y1={-20} x2={-20} y2={-40} stroke="#8B5CF6" strokeWidth={1.5} strokeLinecap="round" />
              <Line x1={0} y1={-20} x2={20} y2={-40} stroke="#8B5CF6" strokeWidth={1.5} strokeLinecap="round" />
              <Line x1={0} y1={-40} x2={-15} y2={-60} stroke="#8B5CF6" strokeWidth={1} strokeLinecap="round" />
              <Line x1={0} y1={-40} x2={15} y2={-60} stroke="#8B5CF6" strokeWidth={1} strokeLinecap="round" />
              <Circle cx={0} cy={-60} r={3} fill="#8B5CF6" opacity={0.7} />
            </View2D>
          ))}
        </View2D>
      </View2D>

      <View2D y={250} opacity={labelOpacity}>
        <Rect width={350} height={60} radius={10} fill="#E11D48" shadowBlur={20} shadowColor="#E11D48" />
        <Txt text="REWIRED TO SURVIVE" fontSize={24} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
      </View2D>
    </View2D>
  );
}