import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface PostSiliconSceneProps {
  startTime?: number;
  duration?: number;
}

export function PostSiliconScene({
  startTime = 0,
  duration = 6000,
}: PostSiliconSceneProps) {
  const { getCurrentTime } = useScene();
  const pillarStates = [
    { name: 'NEUROMORPHIC', color: '#10B981', wall: 'VON NEUMANN' },
    { name: 'BIO', color: '#E11D48', wall: 'ENERGY' },
    { name: 'PHOTONIC', color: '#8B5CF6', wall: 'MEMORY WALL' },
  ].map(() => ({
    scale: createSignal(0),
    opacity: createSignal(0),
    wallCrushed: createSignal(0),
  }));
  const taglineOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;
  const pillarDuration = duration / 3;

  if (time >= 0 && time < duration) {
    pillarStates.forEach((state, i) => {
      const pillarStart = i * pillarDuration;
      if (time >= pillarStart && time < pillarStart + pillarDuration * 0.8) {
        const progress = Math.min(1, (time - pillarStart) / (pillarDuration * 0.8));
        const eased = 1 - Math.pow(1 - progress, 3);
        state.scale(eased);
        state.opacity(eased);
      } else if (time >= pillarStart + pillarDuration * 0.8) {
        state.scale(1);
        state.opacity(1);
      }

      if (time >= pillarStart + pillarDuration * 0.6 && time < pillarStart + pillarDuration) {
        const progress = Math.min(1, (time - pillarStart - pillarDuration * 0.6) / (pillarDuration * 0.4));
        state.wallCrushed(progress);
      } else if (time >= pillarStart + pillarDuration) {
        state.wallCrushed(1);
      }
    });

    if (time >= duration * 0.85) {
      const p = Math.min(1, (time - duration * 0.85) / (duration * 0.15));
      taglineOpacity(p);
    }
  }

  return (
    <View2D>
      {pillarStates.map((state, i) => (
        <View2D
          key={i}
          x={(i - 1) * 500}
          scale={state.scale}
          opacity={state.opacity}
        >
          {/* Pillar */}
          <Rect
            width={280}
            height={500}
            radius={16}
            fill="#0E1620"
            stroke={['#10B981', '#E11D48', '#8B5CF6'][i]}
            strokeWidth={4}
            shadowBlur={24}
            shadowColor={['#10B981', '#E11D48', '#8B5CF6'][i]}
          />
          
          <Txt
            text={['NEUROMORPHIC', 'BIO', 'PHOTONIC'][i]}
            fontSize={28}
            fontWeight={800}
            fontFamily="JetBrains Mono"
            fill={['#10B981', '#E11D48', '#8B5CF6'][i]}
            x={0}
            y={-200}
            anchor="center"
          />

          {/* Wall being crushed */}
          <View2D y={100} scale={1 - state.wallCrushed} opacity={1 - state.wallCrushed}>
            <Rect
              width={300}
              height={120}
              radius={8}
              fill="#1E2A3A"
              stroke="#E11D48"
              strokeWidth={3}
            />
            <Txt
              text={['VON NEUMANN', 'ENERGY', 'MEMORY WALL'][i]}
              fontSize={18}
              fontWeight={700}
              fontFamily="JetBrains Mono"
              fill="#E11D48"
              x={0}
              y={0}
              anchor="center"
            />
          </View2D>

          {/* Pillar name at top */}
          <Txt
            text={['NEUROMORPHIC', 'BIO', 'PHOTONIC'][i]}
            fontSize={22}
            fontWeight={800}
            fontFamily="JetBrains Mono"
            fill={['#10B981', '#E11D48', '#8B5CF6'][i]}
            x={0}
            y={-220}
            anchor="center"
          />
        </View2D>
      ))}

      <View2D y={280} opacity={taglineOpacity}>
        <Txt
          text="POST-SILICON COMPUTE STACK"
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