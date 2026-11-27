import { View2D, Txt, Rect, Circle, Line, Video, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface UIFlowProps {
  steps: {
    icon: string;
    label: string;
    position: { x: number; y: number };
    color?: string;
  }[];
  startTime?: number;
  duration?: number;
}

export function UIFlow({
  steps = [
    { icon: '🖱️', label: 'CLICK TARGET', position: { x: -400, y: -200 }, color: '#FFC800' },
    { icon: '📍', label: 'SWITZERLAND MAP', position: { x: -200, y: -200 }, color: '#10B981' },
    { icon: '⚡', label: 'ELECTRODE STIMULATES', position: { x: 0, y: -200 }, color: '#E11D48' },
    { icon: '📊', label: 'SPIKE RASTER', position: { x: 200, y: -200 }, color: '#8B5CF6' },
    { icon: '🦋', label: 'BUTTERFLY MOVES', position: { x: 400, y: -200 }, color: '#10B981' },
  ],
  startTime = 0,
  duration = 8000,
}: UIFlowProps) {
  const { getCurrentTime } = useScene();
  const stepOpacities = steps.map(() => createSignal(0));
  const stepScales = steps.map(() => createSignal(0.5));
  const lineProgresses = steps.slice(0, -1).map(() => createSignal(0));

  const time = getCurrentTime() - startTime;
  const stepDuration = duration / steps.length;

  if (time >= 0 && time < duration) {
    steps.forEach((_, i) => {
      const stepStart = i * stepDuration;
      if (time >= stepStart && time < stepStart + stepDuration * 0.8) {
        const progress = Math.min(1, (time - stepStart) / (stepDuration * 0.8));
        const eased = 1 - Math.pow(1 - progress, 3);
        stepOpacities[i](eased);
        stepScales[i](0.5 + 0.5 * eased);
      } else if (time >= stepStart + stepDuration * 0.8) {
        stepOpacities[i](1);
        stepScales[i](1);
      }

      // Line animation between steps
      if (i < steps.length - 1) {
        const lineStart = stepStart + stepDuration * 0.5;
        if (time >= lineStart && time < lineStart + stepDuration * 0.5) {
          const progress = Math.min(1, (time - lineStart) / (stepDuration * 0.5));
          lineProgresses[i](progress);
        } else if (time >= lineStart + stepDuration * 0.5) {
          lineProgresses[i](1);
        }
      }
    });
  }

  return (
    <View2D>
      {steps.map((step, i) => (
        <View2D
          key={i}
          x={step.position.x}
          y={step.position.y}
          opacity={stepOpacities[i]}
          scale={stepScales[i]}
        >
          <View2D y={-60}>
            <Rect
              width={160}
              height={100}
              radius={12}
              fill="#0E1620"
              stroke={step.color || '#FFC800'}
              strokeWidth={2}
              shadowBlur={12}
              shadowColor={step.color || '#FFC800'}
            />
            <Txt
              text={step.icon}
              fontSize={32}
              x={0}
              y={-10}
              anchor="center"
            />
            <Txt
              text={step.label}
              fontSize={12}
              fontWeight={600}
              fontFamily="JetBrains Mono"
              fill={step.color || '#FFC800'}
              x={0}
              y={30}
              anchor="center"
            />
          </View2D>
        </View2D>
      ))}

      {steps.slice(0, -1).map((step, i) => (
        <View2D key={`line-${i}`}>
          <Line
            x1={step.position.x + 80}
            y1={step.position.y + 40}
            x2={steps[i + 1].position.x - 80}
            y2={steps[i + 1].position.y + 40}
            stroke={step.color || '#FFC800'}
            strokeWidth={3}
            strokeDasharray="10,5"
            opacity={lineProgresses[i]}
            strokeDashoffset={lineProgresses[i] * 1000}
          />
        </View2D>
      ))}
    </View2D>
  );
}