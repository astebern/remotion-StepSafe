import React from 'react';
import { C, FONT } from '../theme';

/** Kotak kartu neo-brutalist. */
export const Card: React.FC<{ style?: React.CSSProperties; shadow?: number; radius?: number; bg?: string; children?: React.ReactNode }> = ({ style, shadow = 10, radius = 28, bg = C.card, children }) => (
  <div style={{ backgroundColor: bg, border: `5px solid ${C.ink}`, borderRadius: radius, boxShadow: `${shadow}px ${shadow}px 0px 0px ${C.ink}`, fontFamily: FONT, color: C.ink, ...style }}>
    {children}
  </div>
);

/** Pil kecil untuk status dan label. */
export const Chip: React.FC<{ bg?: string; color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ bg = C.amber, color = C.ink, size = 30, style, children }) => (
  <div
    style={{
      display: 'inline-flex', alignItems: 'center', gap: size * 0.35, backgroundColor: bg, color, fontFamily: FONT, fontWeight: 800,
      fontSize: size, padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: 999, border: `${Math.max(3, size * 0.12)}px solid ${C.ink}`, whiteSpace: 'nowrap', ...style,
    }}
  >
    {children}
  </div>
);
