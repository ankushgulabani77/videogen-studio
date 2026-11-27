import React from 'react';
import {
  GooglebookDocumentary_v3,
  TOTAL_FEATURE_FRAMES_V3,
} from './GooglebookDocumentary_v3';

export const DURATION_FRAMES = TOTAL_FEATURE_FRAMES_V3; // 15,421 frames (~8m 34.0s @ 30fps)

export const GooglebookDocumentary: React.FC = () => {
  return <GooglebookDocumentary_v3 />;
};
