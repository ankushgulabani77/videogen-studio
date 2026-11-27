import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface MaterialCardProps {
  title: string;
  subtitle?: string;
  animationType: 'sige' | 'taox' | 'magneto';
  badge?: string;
  startTime?: number;
  duration?: number;
}

export function MaterialCard({
  title,
  subtitle,
  animationType = 'sige',
  badge,
  startTime = 0,
  duration = 5000,
}: MaterialCardProps) {
  const { getCurrentTime } = useScene();
  const cardScale = createSignal(0);
  const cardOpacity = createSignal(0);
  const titleOpacity = createSignal(0);
  const badgeScale = createSignal(0);
  const animProgress = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    const progress = time / duration;
    
    if (progress < 0.2) {
      const p = progress / 0.2;
      const eased = 1 - Math.pow(1 - p, 3);
      cardScale(eased);
      cardOpacity(eased);
    } else {
      cardScale(1);
      cardOpacity(1);
    }

    if (progress >= 0.2 && progress < 0.5) {
      const p = (progress - 0.2) / 0.3;
      const eased = 1 - Math.pow(1 - p, 3);
      titleOpacity(eased);
    } else if (progress >= 0.5) {
      titleOpacity(1);
    }

    if (progress >= 0.5 && progress < 0.8) {
      const p = (progress - 0.5) / 0.3;
      const eased = 1 - Math.pow(1 - p, 3);
      animProgress(eased);
    } else if (progress >= 0.8) {
      animProgress(1);
    }

    if (badge && progress >= 0.7 && progress < 0.9) {
      const p = (progress - 0.7) / 0.2;
      const eased = 1 - Math.pow(1 - p, 3);
      // badgeScale would be here if we had a signal for it
    }
  }

  const colors = {
    sige: { primary: '#10B981', secondary: '#059669' },
    taox: { primary: '#F59E0B', secondary: '#D97706' },
    magneto: { primary: '#8B5CF6', secondary: '#7C3AED' },
  };

  const c = colors[animationType];

  return (
    <View2D opacity={cardOpacity} scale={cardScale}>
      <Rect
        width={500}
        height={320}
        radius={16}
        fill="#0E1620"
        stroke={c.primary}
        strokeWidth={2}
        shadowBlur={20}
        shadowColor={c.primary}
      />
      
      <View2D x={0} y={-100} opacity={titleOpacity}>
        <Txt
          text={title}
          fontSize={28}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill={c.primary}
          x={0}
          y={0}
          anchor="center"
        />
        {subtitle && (
          <Txt
            text={subtitle}
            fontSize={16}
            fontWeight={400}
            fontFamily="Inter"
            fill="#94A3B8"
            x={0}
            y={40}
            anchor="center"
          />
        )}
      </View2D>

      <View2D y={60} opacity={animProgress}>
        {animationType === 'sige' && (
          <View2D>
            {/* SiGe heterostructure visualization */}
            <Rect x={-180} y={-40} width={120} height={80} radius={4} fill={c.primary} opacity={0.3} />
            <Rect x={-180} y={-10} width={120} height={80} radius={4} fill={c.secondary} opacity={0.5} />
            <Rect x={-180} y={20} width={120} height={80} radius={4} fill={c.primary} opacity={0.3} />
            <Line
              x1={-60}
              y1={-80}
              x2={-60}
              y2={100}
              stroke={c.primary}
              strokeWidth={3}
              strokeDasharray="10,5"
            />
            <Txt text="ION CHANNEL" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill={c.primary} x={-60} y={120} anchor="center" />
            <Txt text="NO LEAKAGE" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill="#E11D48" x={-60} y={140} anchor="center" />
          </View2D>
        )}

        {animationType === 'taox' && (
          <View2D>
            {/* TaOx memristor filament */}
            <Rect x={-180} y={-40} width={120} height={80} radius={4} fill="#1E2A3A" stroke={c.primary} strokeWidth={2} />
            <Line
              x1={-120}
              y1={0}
              x2={-120}
              y2={0}
              stroke={c.primary}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <Circle cx={-120} cy={0} r={4} fill={c.primary} />
            <Txt text="TaOx FILAMENT" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill={c.primary} x={-60} y={-60} anchor="center" />
            <Txt text="10,000 CYCLES" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill="#E11D48" x={-60} y={100} anchor="center" />
          </View2D>
        )}

        {animationType === 'magneto' && (
          <View2D>
            {/* Magneto-ionic control */}
            <Circle cx={-120} cy={0} r={60} fill="none" stroke={c.primary} strokeWidth={2} strokeDasharray="20,10" />
            <Circle cx={-120} cy={0} r={60} fill="none" stroke={c.secondary} strokeWidth={2} strokeDasharray="20,10" />
            <Circle cx={-120} cy={0} r={8} fill={c.primary} />
            <Line
              x1={-120}
              y1={-60}
              x2={-120}
              x2={-120}
              y2={60}
              stroke={c.secondary}
              strokeWidth={2}
              strokeDasharray="10,10"
            />
            <Txt text="MAGNETIC GATE" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill={c.primary} x={-120} y={-90} anchor="center" />
            <Txt text="PLASTICITY KNOB" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill="#E11D48" x={-120} y={90} anchor="center" />
          </View2D>
        )}
      </View2D>

      {badge && (
        <View2D y={200} scale={animProgress}>
          <Rect
            width={200}
            height={50}
            radius={8}
            fill="#E11D48"
            shadowBlur={12}
            shadowColor="#E11D48"
          />
          <Txt
            text={badge}
            fontSize={16}
            fontWeight={700}
            fontFamily="JetBrains Mono"
            fill="#FFFFFF"
            x={0}
            y={0}
            anchor="center"
          />
        </View2D>
      )}
    </View2D>
  );
}