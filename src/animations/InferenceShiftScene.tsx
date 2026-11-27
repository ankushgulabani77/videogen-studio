import { View2D, Txt, Rect, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface InferenceShiftSceneProps {
  startTime?: number;
  duration?: number;
}

export function InferenceShiftScene({
  startTime = 0,
  duration = 6000,
}: InferenceShiftSceneProps) {
  const { getCurrentTime } = useScene();
  const prefillScale = createSignal(0);
  const decodeScale = createSignal(0);
  const arrowProgress = createSignal(0);
  const badgeOpacities = { prefill: createSignal(0), decode: createSignal(0) };

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.4) {
      const p = time / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      prefillScale(eased);
    } else {
      prefillScale(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.3) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      decodeScale(eased);
    } else if (time >= duration * 0.6) {
      decodeScale(1);
    }

    if (time >= duration * 0.5) {
      const p = Math.min(1, (time - duration * 0.5) / (duration * 0.5));
      arrowProgress(p);
    }

    if (time >= duration * 0.6) {
      badgeOpacities.prefill(1);
      badgeOpacities.decode(1);
    }
  }

  return (
    <View2D>
      {/* PREFILL side */}
      <View2D x={-500} y={0} scale={prefillScale}>
        <Rect width={350} height={400} radius={16} fill="#0E1620" stroke="#FFC800" strokeWidth={3} />
        <Txt text="PREFILL" fontSize={28} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={-180} anchor="center" />
        <Txt text="COMPUTE-BOUND" fontSize={18} fontWeight={600} fontFamily="JetBrains Mono" fill="#94A3B8" x={0} y={-150} anchor="center" />
        
        <View2D y={-80}>
          <Rect width={200} height={200} radius={12} fill="#1E2A3A" stroke="#FFC800" strokeWidth={2} />
          <Txt text="GPU" fontSize={32} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
        </View2D>

        <View2D y={150} opacity={badgeOpacities.prefill}>
          <Rect width={250} height={50} radius={8} fill="#FFC800" />
          <Txt text="GPU OWNS THIS" fontSize={18} fontWeight={700} fontFamily="JetBrains Mono" fill="#080C14" x={0} y={0} anchor="center" />
        </View2D>
      </View2D>

      {/* Arrow */}
      <View2D x={-100} y={0} scale={arrowProgress}>
        <Line x1={0} y1={-150} x2={0} y2={150} stroke="#FFC800" strokeWidth={4} strokeDasharray="20,10" />
        <Txt text="PREFILL → DECODE" fontSize={16} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
      </View2D>

      {/* DECODE side */}
      <View2D x={500} y={0} scale={decodeScale}>
        <Rect width={350} height={400} radius={16} fill="#0E1620" stroke="#10B981" strokeWidth={3} />
        <Txt text="DECODE" fontSize={28} fontWeight={800} fontFamily="JetBrains Mono" fill="#10B981" x={0} y={-180} anchor="center" />
        <Txt text="STORAGE-BOUND" fontSize={18} fontWeight={600} fontFamily="JetBrains Mono" fill="#94A3B8" x={0} y={-150} anchor="center" />
        
        <View2D y={-80}>
          <View2D x={-100}>
            <Rect width={150} height={150} radius={12} fill="#1E2A3A" stroke="#10B981" strokeWidth={2} />
            <Txt text="NEUROMORPHIC" fontSize={14} fontWeight={600} fontFamily="JetBrains Mono" fill="#10B981" x={0} y={0} anchor="center" />
          </View2D>
          <View2D x={100}>
            <Rect width={150} height={150} radius={12} fill="#1E2A3A" stroke="#8B5CF6" strokeWidth={2} />
            <Txt text="FPGA" fontSize={24} fontWeight={800} fontFamily="JetBrains Mono" fill="#8B5CF6" x={0} y={0} anchor="center" />
          </View2D>
        </View2D>

        <View2D y={150} opacity={badgeOpacities.decode}>
          <Rect width={250} height={50} radius={8} fill="#10B981" />
          <Txt text="NPU/FPGA OWNS THIS" fontSize={18} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
        </View2D>
      </View2D>
    </View2D>
  );
}