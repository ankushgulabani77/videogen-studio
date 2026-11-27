import { View2D, Txt, Rect, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface SustainableIntelligenceSceneProps {
  startTime?: number;
  duration?: number;
}

export function SustainableIntelligenceScene({
  startTime = 0,
  duration = 6000,
}: SustainableIntelligenceSceneProps) {
  const { getCurrentTime } = useScene();
  const logoStates = [
    { name: 'FinalSpark', icon: '🧠', color: '#E11D48' },
    { name: 'Cortical Labs', icon: '🎮', color: '#10B981' },
    { name: 'Intel', icon: '🔵', color: '#0071C5' },
    { name: 'Lightmatter', icon: '💡', color: '#8B5CF6' },
    { name: 'Isomorphic', icon: '🧬', color: '#F59E0B' },
  ].map(() => ({
    scale: createSignal(0),
    opacity: createSignal(0),
    rotation: createSignal(0),
  }));
  const taglineScale = createSignal(0);
  const taglineOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;
  const logoDuration = duration / 5;

  if (time >= 0 && time < duration) {
    [
      { name: 'FinalSpark', icon: '🧠', color: '#E11D48' },
      { name: 'Cortical Labs', icon: '🎮', color: '#10B981' },
      { name: 'Intel', icon: '🔵', color: '#0071C5' },
      { name: 'Lightmatter', icon: '💡', color: '#8B5CF6' },
      { name: 'Isomorphic', icon: '🧬', color: '#F59E0B' },
    ].forEach((_, i) => {
      const logoStart = i * logoDuration;
      if (time >= logoStart && time < logoStart + logoDuration * 0.8) {
        const progress = Math.min(1, (time - logoStart) / (logoDuration * 0.8));
        const eased = 1 - Math.pow(1 - progress, 3);
        logoStates[i].scale(eased);
        logoStates[i].opacity(eased);
      } else if (time >= logoStart + logoDuration * 0.8) {
        logoStates[i].scale(1);
        logoStates[i].opacity(1);
      }
    });

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      taglineScale(eased);
      taglineOpacity(eased);
    }
  }

  const logos = [
    { name: 'FinalSpark', icon: '🧠', color: '#E11D48' },
    { name: 'Cortical Labs', icon: '🎮', color: '#10B981' },
    { name: 'Intel', icon: '🔵', color: '#0071C5' },
    { name: 'Lightmatter', icon: '💡', color: '#8B5CF6' },
    { name: 'Isomorphic', icon: '🧬', color: '#F59E0B' },
  ];

  return (
    <View2D>
      <View2D y={-100}>
        {logos.map((logo, i) => (
          <View2D
            key={i}
            x={(i - 2) * 180}
            scale={logoStates[i].scale}
            opacity={logoStates[i].opacity}
            rotation={logoStates[i].rotation}
          >
            <Rect
              width={140}
              height={140}
              radius={16}
              fill="#0E1620"
              stroke={logo.color}
              strokeWidth={2}
              shadowBlur={16}
              shadowColor={logo.color}
            />
            <Txt text={logo.icon} fontSize={50} x={0} y={-10} anchor="center" />
            <Txt
              text={logo.name}
              fontSize={12}
              fontWeight={600}
              fontFamily="JetBrains Mono"
              fill={logo.color}
              x={0}
              y={50}
              anchor="center"
            />
          </View2D>
        ))}

        <View2D opacity={taglineOpacity} scale={taglineScale} y={80}>
          <Rect
            width={500}
            height={80}
            radius={12}
            fill="#0E1620"
            stroke="#FFC800"
            strokeWidth={2}
            shadowBlur={20}
            shadowColor="#FFC800"
          />
          <Txt
            text="SUSTAINABLE INTELLIGENCE"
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
    </View2D>
  );
}