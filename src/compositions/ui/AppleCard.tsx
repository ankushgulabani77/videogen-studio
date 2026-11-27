// src/compositions/ui/AppleCard.tsx
// Frosted glass container — Apple-style glassmorphism panel
import React from "react";
import { colors } from "../lib/colors";

interface AppleCardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const AppleCard: React.FC<AppleCardProps> = ({ children, style = {} }) => (
  <div
    style={{
      background: colors.glass.medium,
      backdropFilter: "blur(40px) saturate(180%)",
      WebkitBackdropFilter: "blur(40px) saturate(180%)",
      border: `1px solid ${colors.glass.border}`,
      borderRadius: 24,
      padding: 32,
      boxShadow:
        "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)",
      ...style,
    }}
  >
    {children}
  </div>
);
