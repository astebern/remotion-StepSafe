import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, MONO } from '../theme';

export type TermLine = {
  text: string;
  /** Frame baris mulai tampil. */
  at: number;
  color?: string;
  /** Ketik per huruf (untuk perintah). */
  typed?: boolean;
  bold?: boolean;
};

/** Jendela terminal gelap dengan baris yang muncul atau diketik. */
export const Terminal: React.FC<{ title: string; lines: TermLine[]; width: number; height: number; fontSize?: number; style?: React.CSSProperties; scrollLines?: number }> = ({ title, lines, width, height, fontSize = 28, style, scrollLines = 0 }) => {
  const frame = useCurrentFrame();
  const visible = lines.filter((l) => frame >= l.at);
  const lineH = fontSize * 1.45;
  const maxLines = Math.floor((height - 70) / lineH) - 1;
  const start = Math.max(0, visible.length - maxLines, scrollLines);
  return (
    <div style={{ position: 'absolute', width, height, backgroundColor: '#161616', border: `5px solid ${C.ink}`, borderRadius: 22, boxShadow: `12px 12px 0 ${C.ink}`, overflow: 'hidden', ...style }}>
      <div style={{ height: 54, backgroundColor: '#2A2A2A', display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', borderBottom: `4px solid ${C.ink}` }}>
        {['#E5534B', C.amber, '#57AB5A'].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: c }} />)}
        <div style={{ marginLeft: 16, color: '#C9C2B4', fontFamily: MONO, fontSize: 22 }}>{title}</div>
      </div>
      <div style={{ padding: '18px 28px', fontFamily: MONO, fontSize, lineHeight: `${lineH}px`, color: '#E8E2D4', whiteSpace: 'pre' }}>
        {visible.slice(start).map((l, i) => {
          const n = l.typed ? Math.max(0, Math.floor((frame - l.at) * 1.6)) : l.text.length;
          const shown = l.text.slice(0, n);
          const typing = l.typed && n < l.text.length;
          const last = i === visible.length - start - 1;
          return (
            <div key={`${l.at}-${i}`} style={{ color: l.color ?? '#E8E2D4', fontWeight: l.bold ? 700 : 400 }}>
              {shown}
              {(typing || (last && Math.floor(frame / 15) % 2 === 0)) ? <span style={{ backgroundColor: C.amber, color: C.amber }}>▌</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
