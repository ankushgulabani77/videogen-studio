import { View2D, Txt, Rect } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface CelestialSceneProps {
  startTime?: number;
  duration?: number;
}

export function CelestialScene({
  startTime = 0,
  duration = 3000,
}: CelestialSceneProps) {
  const { getCurrentTime } = useScene();
  const wallScale = createSignal(0);
  const wallOpacity = createSignal(0);
  const shatterProgress = createSignal(0);
  const labelOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      wallScale(eased);
      wallOpacity(eased);
    } else {
      wallScale(1);
      wallOpacity(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.7) {
      const p = (time - duration * 0.3) / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      shatterProgress(eased);
    } else if (time >= duration * 0.7) {
      shatterProgress(1);
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      labelOpacity(p);
    }
  }

  return (
    <View2D opacity={wallOpacity} scale={wallScale}>
      {/* Memory Wall */}
      <Rect
        width={500}
        height={300}
        radius={8}
        fill="#1E2A3A"
        stroke="#E11D48"
        strokeWidth={3}
        shadowBlur={20}
        shadowColor="#E11D48"
      />
      
      {/* Brick pattern */}
      <View2D>
        {[0, 1, 2, 3, 4].map((row) => (
          <View2D key={row} y={-120 + row * 60}>
            {[0, 1, 2, 3, 4, 5, 6].map((col) => (
              <View2D key={col} x={-210 + col * 70} scale={1 - shatterProgress() * 0.3}>
                <Rect
                  width={60}
                  height={50}
                  radius={4}
                  fill="#E11D48"
                  opacity={0.8}
                  shadowBlur={shatterProgress() * 10}
                  shadowColor="#E11D48"
                />
              </View2D>
            ))}
          </View2D>
        ))}
      </View2D>

      {/* Shatter effect */}
      <View2D opacity={shatterProgress()}>
        {[0, 1, 2, 3, 4].map((row) => (
          <View2D key={row} y={-120 + row * 60}>
            {[0, 1, 2, 3, 4, 5, 6].map((col) => (
              <View2D key={col} x={-210 + col * 70}>
                <Rect
                  width={60}
                  height={50}
                  radius={4}
                  fill="#E11D48"
                  opacity={1 - shatterProgress()}
                  rotation={shatterProgress() * (Math.random() - 0.5) * 0.5}
                />
              </View2D>
            ))}
          </View2D>
        ))}
      </View2D>

      {/* Label */}
      <View2D y={200} opacity={labelOpacity}>
        <Rect width={400} height={60} radius={10} fill="#E11D48" shadowBlur={20} shadowColor="#E11D48" />
        <Txt text="MEMORY WALL: BROKEN" fontSize={24} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
      </View2D>
    </View2D>
  );
}