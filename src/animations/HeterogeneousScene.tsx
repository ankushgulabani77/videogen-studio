import { View2D, Txt, Rect, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface HeterogeneousSceneProps {
  startTime?: number;
  duration?: number;
}

export function HeterogeneousScene({
  startTime = 0,
  duration = 6000,
}: HeterogeneousSceneProps) {
  const { getCurrentTime } = useScene();
  const layerStates = [
    { name: 'CPU', label: 'CONTROL', color: '#FFFFFF' },
    { name: 'GPU', label: 'PREFILL', color: '#FFC800' },
    { name: 'NEUROMORPHIC/FPGA', label: 'DECODE', color: '#10B981' },
    { name: 'PHOTONIC', label: 'INTERCONNECT', color: '#8B5CF6' },
    { name: 'BIO', label: 'EDGE', color: '#E11D48' },
  ].map(() => ({
    scale: createSignal(0),
    opacity: createSignal(0),
    packetProgress: createSignal(0),
  }));
  const taglineOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;
  const layerDuration = duration / 5;

  if (time >= 0 && time < duration) {
    layerStates.forEach((state, i) => {
      const layerStart = i * layerDuration;
      if (time >= layerStart && time < layerStart + layerDuration * 0.8) {
        const progress = Math.min(1, (time - layerStart) / (layerDuration * 0.8));
        const eased = 1 - Math.pow(1 - progress, 3);
        state.scale(eased);
        state.opacity(eased);
      } else if (time >= layerStart + layerDuration * 0.8) {
        state.scale(1);
        state.opacity(1);
      }

      if (time >= layerStart + layerDuration * 0.6) {
        const p = Math.min(1, (time - layerStart - layerDuration * 0.6) / (layerDuration * 0.4));
        state.packetProgress(p);
      }
    });

    if (time >= duration * 0.8) {
      const p = Math.min(1, (time - duration * 0.8) / (duration * 0.2));
      taglineOpacity(p);
    }
  }

  return (
    <View2D>
      {[
        { name: 'CPU', label: 'CONTROL', color: '#FFFFFF' },
        { name: 'GPU', label: 'PREFILL', color: '#FFC800' },
        { name: 'NEUROMORPHIC/FPGA', label: 'DECODE', color: '#10B981' },
        { name: 'PHOTONIC', label: 'INTERCONNECT', color: '#8B5CF6' },
        { name: 'BIO', label: 'EDGE', color: '#E11D48' },
      ].map((layer, i) => (
        <View2D
          key={i}
          y={(i - 2) * 160}
          scale={layerStates[i].scale}
          opacity={layerStates[i].opacity}
        >
          <Rect
            width={500}
            height={120}
            radius={12}
            fill="#0E1620"
            stroke={layer.color}
            strokeWidth={3}
            shadowBlur={20}
            shadowColor={layer.color}
          />
          <Txt text={layer.name} fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill={layer.color} x={-220} y={0} anchor="center" />
          <Txt text={layer.label} fontSize={16} fontWeight={600} fontFamily="JetBrains Mono" fill="#94A3B8" x={220} y={0} anchor="center" />
          
          {/* Data packets flowing */}
          <View2D>
            <Line
              x1={-250}
              y1={0}
              x2={-250 + 500 * layer.packetProgress}
              y2={0}
              stroke={layer.color}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <Circle cx={-250 + 500 * layer.packetProgress} cy={0} r={8} fill={layer.color} shadowBlur={12} shadowColor={layer.color} />
          </View2D>
        </View2D>
      ))}

      <View2D y={280} opacity={taglineOpacity}>
        <Txt
          text="HETEROGENEOUS STACK — EVERY LAYER DOES WHAT IT DOES BEST"
          fontSize={24}
          fontWeight={700}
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