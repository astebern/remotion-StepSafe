import React from 'react';
import { Logo, LOGO_SIZE } from './Logo';

/**
 * Logo yang melompat di atas frame Figma A01 (Splash), sama seperti BrandSplash
 * di aplikasi. Koordinat dalam piksel layar asli (390 x 844). Logo statis di
 * frame ditutup kotak navy, lalu logo animasi digambar di posisi yang sama.
 */
export const SplashHop: React.FC<{ hopFrom?: number }> = ({ hopFrom = 0 }) => (
  <>
    <div style={{ position: 'absolute', left: 78, top: 244, width: 234, height: 238, backgroundColor: '#13233A' }} />
    <Logo width={220} hopFrom={hopFrom} style={{ position: 'absolute', left: 85, top: 478 - LOGO_SIZE.height * (220 / LOGO_SIZE.width) }} />
  </>
);
