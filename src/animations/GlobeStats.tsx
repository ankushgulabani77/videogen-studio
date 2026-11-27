import { View2D, Txt, Circle, Rect, Line, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface StatPoint {
  label: string;
  value: string;
  color?: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

interface GlobeStatsProps {
  stats: StatPoint[];
  startTime?: number;
  duration?: number;
  globeImage?: string;
}

export function GlobeStats({
  stats = [
    { label: '3%', value: 'GLOBAL ELECTRICITY', color: '#E11D48', position: 'top' },
    { label: '945 TWh/yr', value: 'BY 2030', color: '#FFC800', position: 'right' },
    { label: '$500B', value: 'INVESTED 2024', color: '#FFC800', position: 'bottom' },
  ],
  startTime = 0,
  duration = 5000,
  globeImage = '/assets/images/globe.svg',
}: GlobeStatsProps) {
  const { getCurrentTime } = useScene();
  const rotation = createSignal(0);
  const statOpacities = stats.map(() => createSignal(0));
  const statScales = stats.map(() => createSignal(0.5));

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    rotation((time / duration) * Math.PI * 2);
    
    const statDelay = duration / stats.length / 2;
    stats.forEach((_, i) => {
      const statStart = i * statDelay;
      if (time >= statStart && time < statStart + 1000) {
        const progress = Math.min(1, (time - statStart) / 1000);
        const eased = 1 - Math.pow(1 - progress, 3);
        statOpacities[i](eased);
        statScales[i](0.5 + 0.5 * eased);
      } else if (time >= statStart + 1000) {
        statOpacities[i](1);
        statScales[i](1);
      }
    });
  }

  const positions: Record<StatPoint['position'], { x: number; y: number }> = {
    top: { x: 0, y: -300 },
    bottom: { x: 0, y: 300 },
    left: { x: -500, y: 0 },
    right: { x: 500, y: 0 },
  };

  return (
    <View2D>
      <Circle
        r={200}
        fill="#0E1620"
        stroke="#1E2A3A"
        strokeWidth={2}
        shadowBlur={40}
        shadowColor="#FFC800"
      />
      
      {globeImage && (
        <Img
          src={globeImage}
          width={360}
          height={360}
          x={0}
          y={0}
          anchor="center"
          rotation={rotation}
          opacity={0.8}
        />
      )}

      {stats.map((stat, i) => {
        const pos = positions[stat.position];
        return (
          <View2D
            key={i}
            x={pos.x}
            y={pos.y}
            opacity={statOpacities[i]}
            scale={statScales[i]}
          >
            <View2D y={-40}>
              <Txt
                text={stat.label}
                fontSize={36}
                fontWeight={800}
                fontFamily="JetBrains Mono"
                fill={stat.color || '#FFC800'}
                x={0}
                y={0}
                anchor="center"
              />
            </View2D>
            <Txt
              text={stat.value}
              fontSize={18}
              fontWeight={500}
              fontFamily="Inter"
              fill="#94A3B8"
              x={0}
              y={40}
              anchor="center"
            />
          </View2D>
        );
      })}
    </View2D>
  );
}