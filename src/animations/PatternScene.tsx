import { View2D, Txt, Rect } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface PatternSceneProps {
  startTime?: number;
  duration?: number;
}

export function PatternScene({
  startTime = 0,
  duration = 6000,
}: PatternSceneProps) {
  const { getCurrentTime } = useScene();
  const montageOpacity = createSignal(0);
  const taglineOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.8) {
      const p = time / (duration * 0.8);
      const eased = 1 - Math.pow(1 - p, 3);
      montageOpacity(eased);
    } else {
      montageOpacity(1);
    }

    if (time >= duration * 0.75) {
      const p = Math.min(1, (time - duration * 0.75) / (duration * 0.25));
      taglineOpacity(p);
    }
  }

  const domains = [
    { name: 'BRAIN', icon: '🧠', color: '#FFC800' },
    { name: 'NEUROMORPHIC', icon: '🔬', color: '#10B981' },
    { name: 'PHOTONIC', icon: '💡', color: '#8B5CF6' },
    { name: 'ORGANOID', icon: '🦠', color: '#E11D48' },
    { name: 'DRUG DISCOVERY', icon: '💊', color: '#F59E0B' },
  ];

  return (
    <View2D opacity={montageOpacity}>
      {domains.map((domain, i) => (
        <View2D key={i} x={(i - 2) * 300} y={0}>
          <Rect
            width={280}
            height={280}
            radius={20}
            fill="#0E1620"
            stroke={domain.color}
            strokeWidth={3}
            shadowBlur={24}
            shadowColor={domain.color}
          />
          <Txt text={domain.icon} fontSize={80} x={0} y={-40} anchor="center" />
          <Txt
            text={domain.name}
            fontSize={24}
            fontWeight={700}
            fontFamily="JetBrains Mono"
            fill={domain.color}
            x={0}
            y={50}
            anchor="center"
          />
        </View2D>
      ))}

      <View2D y={200} opacity={taglineOpacity}>
        <Txt
          text="BIOLOGY → ENGINEERING"
          fontSize={32}
          fontWeight={800}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>
    </View2D>
  );
}