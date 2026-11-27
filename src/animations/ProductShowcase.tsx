import { View2D, Txt, Rect, Img, Video } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface ProductShowcaseProps {
  dieImage?: string;
  productImage?: string;
  badge?: string;
  badgeColor?: string;
  ctaText?: string;
  ctaUrl?: string;
  title: string;
  subtitle?: string;
  startTime?: number;
  duration?: number;
}

export function ProductShowcase({
  dieImage,
  productImage,
  badge,
  badgeColor = '#10B981',
  ctaText,
  ctaUrl,
  title,
  subtitle,
  startTime = 0,
  duration = 6000,
}: ProductShowcaseProps) {
  const { getCurrentTime } = useScene();
  const dieScale = createSignal(0);
  const dieOpacity = createSignal(0);
  const productScale = createSignal(0);
  const productOpacity = createSignal(0);
  const badgeScale = createSignal(0);
  const badgeOpacity = createSignal(0);
  const ctaScale = createSignal(0);
  const ctaOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      dieScale(eased);
      dieOpacity(eased);
    } else {
      dieScale(1);
      dieOpacity(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = (time - duration * 0.3) / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      productScale(eased);
      productOpacity(eased);
    } else if (time >= duration * 0.6) {
      productScale(1);
      productOpacity(1);
    }

    if (badge && time >= duration * 0.6 && time < duration * 0.8) {
      const p = (time - duration * 0.6) / (duration * 0.2);
      const eased = 1 - Math.pow(1 - p, 3);
      badgeScale(eased);
      badgeOpacity(eased);
    } else if (time >= duration * 0.8) {
      badgeScale(1);
      badgeOpacity(1);
    }

    if (ctaText && time >= duration * 0.8) {
      const p = Math.min(1, (time - duration * 0.8) / (duration * 0.2));
      const eased = 1 - Math.pow(1 - p, 3);
      ctaScale(eased);
      ctaOpacity(eased);
    }
  }

  return (
    <View2D>
      {/* Die */}
      <View2D x={-400} y={0} scale={dieScale} opacity={dieOpacity}>
        {dieImage ? (
          <Img src={dieImage} width={300} height={300} x={0} y={0} anchor="center" />
        ) : (
          <View2D>
            <Rect width={300} height={300} radius={12} fill="#0E1620" stroke="#FFC800" strokeWidth={2} />
            <Txt text="DIE PHOTO" fontSize={18} fontWeight={600} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
          </View2D>
        )}
        <Txt text="DIE" fontSize={14} fontWeight={600} fontFamily="JetBrains Mono" fill="#94A3B8" x={0} y={170} anchor="center" />
      </View2D>

      {/* Product */}
      <View2D x={400} y={0} scale={productScale} opacity={productOpacity}>
        {productImage ? (
          <Img src={productImage} width={300} height={300} x={0} y={0} anchor="center" />
        ) : (
          <View2D>
            <Rect width={300} height={300} radius={12} fill="#0E1620" stroke="#10B981" strokeWidth={2} />
            <Txt text="PRODUCT" fontSize={18} fontWeight={600} fontFamily="JetBrains Mono" fill="#10B981" x={0} y={0} anchor="center" />
          </View2D>
        )}
        <Txt text="PRODUCT" fontSize={14} fontWeight={600} fontFamily="JetBrains Mono" fill="#94A3B8" x={0} y={170} anchor="center" />
      </View2D>

      {/* Title */}
      <View2D y={-250} opacity={dieOpacity}>
        <Txt
          text={title}
          fontSize={28}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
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

      {/* Badge */}
      {badge && (
        <View2D y={200} scale={badgeScale} opacity={badgeOpacity}>
          <Rect
            width={250}
            height={50}
            radius={8}
            fill={badgeColor}
            shadowBlur={12}
            shadowColor={badgeColor}
          />
          <Txt
            text={badge}
            fontSize={18}
            fontWeight={700}
            fontFamily="JetBrains Mono"
            fill="#FFFFFF"
            x={0}
            y={0}
            anchor="center"
          />
        </View2D>
      )}

      {/* CTA */}
      {ctaText && (
        <View2D y={280} scale={ctaScale} opacity={ctaOpacity}>
          <Rect
            width={200}
            height={50}
            radius={8}
            fill="#FFC800"
            shadowBlur={16}
            shadowColor="#FFC800"
          />
          <Txt
            text={ctaText}
            fontSize={18}
            fontWeight={700}
            fontFamily="JetBrains Mono"
            fill="#080C14"
            x={0}
            y={0}
            anchor="center"
          />
        </View2D>
      )}
    </View2D>
  );
}