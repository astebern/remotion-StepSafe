import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Video } from '@remotion/media';
import { FOOTAGE, footageSrc } from '../footage';
import { C, FONT, MONO } from '../theme';

export type ShootKind = 'footage' | 'talking' | 'screen' | 'terminal';

const KIND_LABEL: Record<ShootKind, string> = {
  footage: 'FOOTAGE LAPANGAN',
  talking: 'TALKING HEAD',
  screen: 'REKAMAN LAYAR',
  terminal: 'REKAMAN TERMINAL',
};

type Props = {
  /** Kunci di src/footage.ts. */
  id: string;
  kind: ShootKind;
  title: string;
  /** Apa yang direkam, satu sampai dua kalimat. */
  shot?: string;
  /** Poin bicara untuk talking head, atau catatan teknis. */
  notes?: string[];
  width: number;
  height: number;
  /** Sketsa penempatan objek, digambar di koordinat piksel kotak ini. */
  sketch?: (w: number, h: number) => React.ReactNode;
  /** Sembunyikan panel info, untuk placeholder kecil yang ditimpa grafis lain. */
  compact?: boolean;
  muted?: boolean;
  /** Letak panel info: bawah (default) atau atas, misalnya bila bawah tertutup lower third. */
  infoPos?: 'top' | 'bottom';
  style?: React.CSSProperties;
};

/**
 * Layar pengganti untuk bahan yang belum direkam. Begitu `file` di footage.ts
 * diisi, komponen ini otomatis memutar klip aslinya di kotak yang sama.
 */
export const ShootPlaceholder: React.FC<Props> = ({
  id, kind, title, shot, notes, width, height, sketch, compact, muted, infoPos = 'bottom', style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entry = FOOTAGE[id];
  if (entry?.file) {
    return (
      <div style={{ position: 'absolute', width, height, overflow: 'hidden', ...style }}>
        <Video
          src={staticFile(footageSrc(entry.file))}
          trimBefore={Math.round((entry.trimBefore ?? 0) * fps)}
          playbackRate={entry.playbackRate ?? 1}
          volume={muted ? 0 : (entry.volume ?? 1)}
          objectFit="cover"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    );
  }

  const k = Math.min(width / 1920, height / 1080) * 1.0;
  const s = Math.max(k, 0.6);
  const small = compact || width < 760;
  const secs = (frame / fps).toFixed(1).padStart(4, '0');

  return (
    <div
      style={{
        position: 'absolute',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: C.ph,
        backgroundImage:
          'repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 18px, transparent 18px, transparent 36px)',
        fontFamily: FONT,
        ...style,
      }}
    >
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {[1, 2].map((i) => (
          <React.Fragment key={i}>
            <line x1={(width * i) / 3} y1={0} x2={(width * i) / 3} y2={height} stroke="rgba(255,255,255,0.12)" strokeWidth={2} strokeDasharray="10 12" />
            <line x1={0} y1={(height * i) / 3} x2={width} y2={(height * i) / 3} stroke="rgba(255,255,255,0.12)" strokeWidth={2} strokeDasharray="10 12" />
          </React.Fragment>
        ))}
        <rect x={width * 0.05} y={height * 0.05} width={width * 0.9} height={height * 0.9} fill="none" stroke="rgba(245,163,15,0.35)" strokeWidth={2} strokeDasharray="4 10" />
        {sketch ? sketch(width, height) : null}
      </svg>
      <AbsoluteFill style={{ padding: 34 * s, pointerEvents: 'none' }}>
        <div style={{ display: 'flex', gap: 12 * s, alignItems: 'center' }}>
          <div style={{ backgroundColor: C.amber, color: C.ink, fontWeight: 800, fontSize: 24 * s, padding: `${6 * s}px ${16 * s}px`, borderRadius: 999, border: `${3 * s}px solid ${C.ink}` }}>
            BELUM DIREKAM
          </div>
          {compact ? null : (
            <div style={{ color: C.cream, fontWeight: 700, fontSize: 24 * s, letterSpacing: 2 * s, opacity: 0.85 }}>
              {KIND_LABEL[kind]}
            </div>
          )}
          <div style={{ marginLeft: 'auto', color: 'rgba(255,246,229,0.6)', fontFamily: MONO, fontSize: 22 * s }}>
            ● REC {secs}s
          </div>
        </div>
        <div style={{ flex: infoPos === 'top' ? 0 : 1, height: infoPos === 'top' ? 18 * s : undefined }} />
        <div
          style={{
            alignSelf: 'flex-start',
            maxWidth: small ? '100%' : Math.min(width * 0.62, 1100),
            backgroundColor: 'rgba(17,17,17,0.82)',
            border: `${2 * s}px solid rgba(245,163,15,0.6)`,
            borderRadius: 18 * s,
            padding: `${18 * s}px ${24 * s}px`,
            color: C.cream,
          }}
        >
          <div style={{ fontWeight: 800, fontSize: (small ? 30 : 38) * s, lineHeight: 1.15 }}>{title}</div>
          {!small && shot ? (
            <div style={{ fontSize: 26 * s, lineHeight: 1.35, marginTop: 8 * s, opacity: 0.92 }}>{shot}</div>
          ) : null}
          {!small && notes && notes.length > 0 ? (
            <div style={{ marginTop: 10 * s }}>
              {notes.map((n) => (
                <div key={n} style={{ fontSize: 24 * s, lineHeight: 1.35, opacity: 0.85 }}>• {n}</div>
              ))}
            </div>
          ) : null}
          <div style={{ fontFamily: MONO, fontSize: (small ? 18 : 20) * s, marginTop: 10 * s, color: C.amber }}>
            public/footage → footage.ts: &apos;{id}&apos;
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
