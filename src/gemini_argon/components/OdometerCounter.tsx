import React from 'react';
import { Roll, RollProps } from '../../shared/motion';

export interface OdometerCounterProps extends RollProps {
  label?: string;
  sublabel?: string;
  style?: React.CSSProperties;
}

/**
 * OdometerCounter
 * Master mechanical odometer digit strip using Cinetic physics engine.
 * Fixed tabular width prevents any layout reflow or jumping on mobile screens.
 */
export const OdometerCounter: React.FC<OdometerCounterProps> = ({
  from,
  to,
  start = 0,
  dur = 45,
  prefix = '',
  suffix = '',
  group = ',',
  fontSize = 56,
  fontFamily = 'Inter, -apple-system, sans-serif',
  fontWeight = 800,
  color = '#FFFFFF',
  label,
  sublabel,
  style,
  ...rest
}) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          color,
          fontSize,
          fontWeight,
          fontFamily,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)',
        }}
      >
        <Roll
          from={from}
          to={to}
          start={start}
          dur={dur}
          prefix={prefix}
          suffix={suffix}
          group={group}
          fontSize={fontSize}
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          color={color}
          {...rest}
        />
      </div>

      {label && (
        <div
          style={{
            fontSize: Math.max(22, Math.round(fontSize * 0.4)),
            fontWeight: 700,
            color: '#E2E8F0',
            marginTop: 4,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            fontFamily,
          }}
        >
          {label}
        </div>
      )}

      {sublabel && (
        <div
          style={{
            fontSize: Math.max(16, Math.round(fontSize * 0.3)),
            fontWeight: 500,
            color: '#94A3B8',
            marginTop: 2,
            fontFamily,
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
};
