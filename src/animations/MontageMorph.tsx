import { View2D, Txt, Rect } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface MontageMorphProps {
  domains: {
    name: string;
    icon: string;
    color: string;
  }[];
  startTime?: number;
  duration?: number;
}

export function MontageMorph({
  domains = [
    { name: 'BRAIN', icon: '🧠', color: '#FFC800' },
    { name: 'NEUROMORPHIC', icon: '🔬', color: '#10B981' },
    { name: 'PHOTONIC', icon: '💡', color: '#8B5CF6' },
    { name: 'ORGANOID', icon: '🦠', color: '#E11D48' },
    { name: 'DRUG DISCOVERY', icon: '💊', color: '#F59E0B' },
  ],
  startTime = 0,
  duration = 6000,
}: MontageMorphProps) {
  const { getCurrentTime } = useScene();
  const domainStates = domains.map(() => ({
    scale: createSignal(0),
    opacity: createSignal(0),
    rotation: createSignal(0),
  }));
  const taglineOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;
  const domainDuration = duration / domains.length;

  if (time >= 0 && time < duration) {
    domains.forEach((_, i) => {
      const domainStart = i * domainDuration;
      if (time >= domainStart && time < domainStart + domainDuration * 0.8) {
        const progress = Math.min(1, (time - domainStart) / (domainDuration * 0.8));
        const eased = 1 - Math.pow(1 - progress, 3);
        domainStates[i].scale(eased);
        domainStates[i].opacity(eased);
      } else if (time >= domainStart + domainDuration * 0.8) {
        domainStates[i].scale(1);
        domainStates[i].opacity(1);
      }
    });

    if (time >= duration * 0.8) {
      const p = Math.min(1, (time - duration * 0.8) / (duration * 0.2));
      taglineOpacity(p);
    }
  }

  return (
    <View2D>
      {domains.map((domain, i) => (
        <View2D
          key={i}
          scale={domainStates[i].scale}
          opacity={domainStates[i].opacity}
          rotation={domainStates[i].rotation}
        >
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

      <View2D opacity={taglineOpacity} y={200}>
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