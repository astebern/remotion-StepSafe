import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C } from '../theme';

/** Latar krem dengan grid titik halus, atau navy untuk scene gelap. */
export const Backdrop: React.FC<{ tone?: 'cream' | 'navy' | 'ink'; children?: React.ReactNode }> = ({ tone = 'cream', children }) => {
  const bg = tone === 'cream' ? C.cream : tone === 'navy' ? C.navy : C.ink;
  const dot = tone === 'cream' ? 'rgba(17,17,17,0.10)' : 'rgba(255,246,229,0.08)';
  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        backgroundImage: `radial-gradient(${dot} 2.2px, transparent 2.6px)`,
        backgroundSize: '44px 44px',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
