import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface NeuronFusionProps {
  startTime?: number;
  duration?: number;
}

export function NeuronFusion({
  startTime = 0,
  duration = 5000,
}: NeuronFusionProps) {
  const { getCurrentTime } = useScene();
  const neuronScale = createSignal(0);
  const spikeProgress = createSignal(0);
  const labelOpacity = createSignal(0);
  const synapseOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      neuronScale(eased);
    } else {
      neuronScale(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.3) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      spikeProgress(eased);
    } else if (time >= duration * 0.6) {
      spikeProgress(1);
    }

    if (time >= duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.6) / (duration * 0.4));
      const eased = 1 - Math.pow(1 - p, 3);
      labelOpacity(eased);
      synapseOpacity(eased);
    }
  }

  return (
    <View2D scale={neuronScale}>
      {/* Neuron soma */}
      <Circle cx={0} cy={0} r={60} fill="#1E2A3A" stroke="#FFC800" strokeWidth={3} shadowBlur={20} shadowColor="#FFC800" />
      
      {/* Nucleus */}
      <Circle cx={0} cy={0} r={20} fill="#FFC800" opacity={0.3} />
      
      {/* Spike traveling down axon */}
      <View2D opacity={spikeProgress}>
        <Line
          x1={0}
          y1={60}
          x2={0}
          y2={60 + 200 * spikeProgress()}
          stroke="#FFC800"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <Circle
          cx={0}
          cy={60 + 200 * spikeProgress()}
          r={10}
          fill="#FFC800"
          shadowBlur={20}
          shadowColor="#FFC800"
        />
      </View2D>

      {/* Synapse */}
      <View2D y={260} opacity={synapseOpacity}>
        <Circle cx={-40} cy={0} r={15} fill="#1E2A3A" stroke="#10B981" strokeWidth={2} />
        <Circle cx={40} cy={0} r={15} fill="#1E2A3A" stroke="#E11D48" strokeWidth={2} />
        <Line
          x1={-40}
          y1={0}
          x2={40}
          y2={0}
          stroke="#FFC800"
          strokeWidth={3}
          strokeDasharray="10,5"
        />
        <Txt
          text="SPIKE = COMPUTE + MEMORY UPDATE"
          fontSize={16}
          fontWeight={600}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={50}
          anchor="center"
        />
      </View2D>

      {/* Label */}
      <View2D y={350} opacity={labelOpacity}>
        <Rect
          width={400}
          height={60}
          radius={10}
          fill="#0E1620"
          stroke="#FFC800"
          strokeWidth={2}
        />
        <Txt
          text="MEMORY = COMPUTE"
          fontSize={28}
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