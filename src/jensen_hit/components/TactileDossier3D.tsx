import React from 'react';
import { TransparentHeadlineHUD, TransparentHeadlineHUDProps } from './TransparentHeadlineHUD';

/**
 * TactileDossier3D (Legacy Alias)
 * Redirected to TransparentHeadlineHUD to guarantee floating transparent glass overlay
 * matching Bloomberg Originals standard (100% background video visibility).
 */
export const TactileDossier3D: React.FC<TransparentHeadlineHUDProps> = (props) => {
  return <TransparentHeadlineHUD {...props} />;
};
