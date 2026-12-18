import React from 'react';
import { C, MONO } from '../theme';

const KW = /\b(const|let|await|async|export|function|return|if|else|new|throw|import|from|try|catch|interface|type)\b/g;

const tokenize = (line: string): { t: string; c: string }[] => {
  const out: { t: string; c: string }[] = [];
  const re = /(\/\/.*$)|('[^']*'|"[^"]*"|`[^`]*`)|(\b\d[\d_]*\b)|(\b(?:const|let|await|async|export|function|return|if|else|new|throw|import|from|try|catch|interface|type)\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ t: line.slice(last, m.index), c: '#E8E2D4' });
    const color = m[1] ? '#8F8A80' : m[2] ? '#9FD9A8' : m[3] ? '#F7C46C' : '#F5A30F';
    out.push({ t: m[0], c: color });
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push({ t: line.slice(last), c: '#E8E2D4' });
  void KW;
  return out;
};

/** Panel kode dengan pewarnaan sederhana dan baris yang disorot. */
export const CodePanel: React.FC<{ file: string; code: string; width: number; height: number; highlight?: [number, number]; highlightOpacity?: number; fontSize?: number; reveal?: number; style?: React.CSSProperties }> = ({ file, code, width, height, highlight, highlightOpacity = 1, fontSize = 26, reveal = 1, style }) => {
  const lines = code.split('\n');
  const shownCount = Math.ceil(lines.length * reveal);
  const lh = fontSize * 1.5;
  return (
    <div style={{ position: 'absolute', width, height, backgroundColor: '#161616', border: `5px solid ${C.ink}`, borderRadius: 22, boxShadow: `12px 12px 0 ${C.ink}`, overflow: 'hidden', ...style }}>
      <div style={{ height: 54, backgroundColor: '#2A2A2A', display: 'flex', alignItems: 'center', padding: '0 24px', borderBottom: `4px solid ${C.ink}`, fontFamily: MONO, fontSize: 22, color: '#C9C2B4' }}>{file}</div>
      <div style={{ position: 'relative', padding: '16px 0', fontFamily: MONO, fontSize, lineHeight: `${lh}px`, whiteSpace: 'pre' }}>
        {highlight ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 16 + (highlight[0] - 1) * lh, height: (highlight[1] - highlight[0] + 1) * lh, backgroundColor: 'rgba(245,163,15,0.16)', borderLeft: `8px solid ${C.amber}`, opacity: highlightOpacity }} />
        ) : null}
        {lines.slice(0, shownCount).map((ln, i) => (
          <div key={i} style={{ position: 'relative', display: 'flex' }}>
            <span style={{ width: 70, textAlign: 'right', paddingRight: 22, color: '#5E5A52' }}>{i + 1}</span>
            <span>{tokenize(ln).map((tk, j) => <span key={j} style={{ color: tk.c }}>{tk.t}</span>)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
