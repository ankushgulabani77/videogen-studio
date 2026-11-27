import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface SpinnakerAnimProps {
  startTime?: number;
  duration?: number;
}

export function SpinnakerAnim({
  startTime = 0,
  duration = 6000,
}: SpinnakerAnimProps) {
  const { getCurrentTime } = useScene();
  const chipScale = createSignal(0);
  const packetProgress = createSignal(0);
  const badgeOpacity = createSignal(0);
  const packetCount = 12;

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      chipScale(eased);
    } else {
      chipScale(1);
    }

    if (time >= duration * 0.3) {
      packetProgress(1); // continuous animation
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      badgeOpacity(p);
    }
  }

  return (
    <View2D scale={chipScale}>
      {/* SpiNNaker die */}
      <Rect
        width={400}
        height={400}
        radius={12}
        fill="#0E1620"
        stroke="#FFC800"
        strokeWidth={3}
        shadowBlur={24}
        shadowColor="#FFC800"
      />
      
      {/* Core grid */}
      <View2D>
        {[0, 1, 2, 3].map((i) => (
          <View2D key={i} x={-150 + (i % 2) * 300} y={-150 + Math.floor(i / 2) * 300}>
            <Rect width={280} height={280} radius={8} fill="#1E2A3A" stroke="#334155" strokeWidth={1} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => (
              <View2D key={j} x={-120 + (j % 4) * 60} y={-120 + Math.floor(j / 4) * 60}>
                <Rect width={50} height={50} radius={4} fill="#0E1620" stroke="#334155" strokeWidth={1} />
                <Circle cx={0} cy={0} r={8} fill="#10B981" opacity={0.5} />
              </View2D>
            ))}
          </View2D>
        )}
      </View2D>

      {/* Packet routing animation */}
      <View2D opacity={packetProgress}>
        {[0, 1, 2, 3, 4].map((i) => (
          <View2D key={i}>
            <Line
              x1={-200 + Math.random() * 400}
              y1={-200 + Math.random() * 400}
              x2={-200 + Math.random() * 400}
              y2={-200 + Math.random() * 400}
              stroke="#FFC800"
              strokeWidth={2}
              strokeDasharray="10,5"
              opacity={0.7}
            />
            <Circle
              cx={-200 + Math.random() * 400}
              cy={-200 + Math.random() * 400}
              r={4}
              fill="#FFC800"
              shadowBlur={8}
              shadowColor="#FFC800"
            />
          </View2D>
        ))}
      </View2D>

      {/* Badge */}
      <View2D y={250} opacity={badgeOpacity}>
        <Rect
          width={300}
          height={60}
          radius={10}
          fill="#10B981"
          shadowBlur={20}
          shadowColor="#10B981"
        />
        <Txt
          text="CORTEX SIMULATED"
          fontSize={24}
          fontWeight={800}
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