import React from 'react';

interface MetricChip {
  icon: string;
  label: string;
  color?: string;
}

interface FeatureTelemetryPillBarProps {
  chips: MetricChip[];
  accentColor?: string;
}

export const FeatureTelemetryPillBar: React.FC<FeatureTelemetryPillBarProps> = ({
  chips,
  accentColor = '#059669',
}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        width: 980,
      }}
    >
      {chips.map((chip, idx) => (
        <div
          key={idx}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: 100,
            padding: '10px 22px',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)',
          }}
        >
          <span style={{ fontSize: 20 }}>{chip.icon}</span>
          <span
            style={{
              color: chip.color || '#0F172A',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.04em',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {chip.label}
          </span>
        </div>
      ))}
    </div>
  );
};
