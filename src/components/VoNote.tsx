import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SHOW_GUIDES } from '../guides';
import { pop } from '../anim';
import { C, FONT } from '../theme';

/** Catatan produksi di bawah layar: siapa bicara dan tentang apa. Hilang saat SHOW_GUIDES = false. */
export const VoNote: React.FC<{ who: string; text: string; delay?: number; bottom?: number }> = ({ who, text, delay = 8, bottom = 34 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!SHOW_GUIDES) return null;
  const p = pop(frame, fps, delay);
  return (
    <div style={{ position: 'absolute', left: '50%', bottom, translate: `-50% ${(1 - p) * 20}px`, opacity: p * 0.95, display: 'flex', alignItems: 'center', gap: 14, backgroundColor: 'rgba(17,17,17,0.86)', border: `2px dashed ${C.amber}`, borderRadius: 999, padding: '8px 22px', fontFamily: FONT, color: C.cream, fontSize: 24, whiteSpace: 'nowrap' }}>
      <span style={{ color: C.amber, fontWeight: 800 }}>VO {who}</span>
      <span style={{ opacity: 0.9 }}>{text}</span>
    </div>
  );
};

/** Label kecil "angka contoh" untuk data yang harus disamakan dengan rekaman asli. */
export const GuideTag: React.FC<{ text: string; style?: React.CSSProperties }> = ({ text, style }) => {
  if (!SHOW_GUIDES) return null;
  return (
    <div style={{ position: 'absolute', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.muted, backgroundColor: 'rgba(255,246,229,0.92)', border: `2px dashed ${C.muted}`, borderRadius: 999, padding: '4px 14px', whiteSpace: 'nowrap', ...style }}>
      {text}
    </div>
  );
};
