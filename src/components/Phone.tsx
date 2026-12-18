import React from 'react';
import { Img, staticFile, useVideoConfig } from 'remotion';
import { Video } from '@remotion/media';
import { FOOTAGE, footageSrc } from '../footage';
import { SHOW_GUIDES } from '../guides';
import { C, FONT } from '../theme';

const NATIVE_W = 390;
const NATIVE_H = 844;

type Props = {
  /** Nama berkas di public/screens (layar Figma sebagai pengganti sementara). */
  screen: string;
  /** Kunci rekaman layar APK di footage.ts. Bila sudah diisi, video menggantikan layar Figma. */
  recId?: string;
  /** Tinggi layar di video, dalam piksel. */
  height: number;
  /** Geser isi layar ke atas (satuan piksel layar asli 390 x 844), untuk layar panjang. */
  scroll?: number;
  /** Lapisan di atas layar, digambar dalam koordinat layar asli (lebar 390). */
  children?: React.ReactNode;
  showTag?: boolean;
  style?: React.CSSProperties;
};

/** Bingkai HP gaya neo-brutalist berisi layar aplikasi. */
export const Phone: React.FC<Props> = ({ screen, recId, height, scroll = 0, children, showTag = true, style }) => {
  const { fps } = useVideoConfig();
  const k = height / NATIVE_H;
  const width = NATIVE_W * k;
  const bezel = 14 * k * 1.6;
  const rec = recId ? FOOTAGE[recId] : undefined;
  const recorded = Boolean(rec?.file);
  return (
    <div style={{ position: 'relative', width: width + bezel * 2, height: height + bezel * 2, ...style }}>
      <div
        style={{
          position: 'absolute', inset: 0, borderRadius: 58 * k * 1.3, backgroundColor: C.ink,
          border: `${Math.max(4, 6 * k)}px solid ${C.ink}`, boxShadow: `${16 * k}px ${16 * k}px 0px 0px rgba(17,17,17,0.9)`,
        }}
      />
      <div style={{ position: 'absolute', left: bezel, top: bezel, width, height, borderRadius: 40 * k * 1.2, overflow: 'hidden', backgroundColor: C.cream }}>
        {recorded ? (
          <Video src={staticFile(footageSrc(rec!.file!))} trimBefore={Math.round((rec!.trimBefore ?? 0) * fps)} muted objectFit="cover" style={{ width, height }} />
        ) : screen ? (
          <Img src={staticFile(`screens/${screen}`)} style={{ position: 'absolute', left: 0, top: -scroll * k, width, height: 'auto' }} />
        ) : null}
        <div style={{ position: 'absolute', left: 0, top: 0, width: NATIVE_W, height: NATIVE_H, scale: String(k), transformOrigin: '0 0' }}>{children}</div>
      </div>
      <div style={{ position: 'absolute', left: '50%', top: bezel + 10 * k, width: 110 * k, height: 32 * k, marginLeft: -55 * k, borderRadius: 999, backgroundColor: C.ink }} />
      {showTag && !recorded && SHOW_GUIDES ? (
        <div
          style={{
            position: 'absolute', right: -26, top: 54 * k, rotate: '6deg', whiteSpace: 'nowrap', textAlign: 'center',
            fontFamily: FONT, fontWeight: 800, fontSize: 18, lineHeight: 1.2, color: C.ink,
            backgroundColor: C.amberSoft, border: `3px dashed ${C.ink}`, borderRadius: 12, padding: '4px 10px',
          }}
        >
          LAYAR FIGMA
          <div style={{ fontWeight: 600, fontSize: 14 }}>ganti: {recId ?? 'rekaman APK'}</div>
        </div>
      ) : null}
    </div>
  );
};

/** Riak ketukan jari, dalam koordinat layar asli. */
export const Tap: React.FC<{ x: number; y: number; progress: number }> = ({ x, y, progress }) => {
  if (progress <= 0 || progress >= 1) return null;
  const r = 14 + progress * 30;
  return (
    <div
      style={{
        position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%',
        backgroundColor: `rgba(245,163,15,${0.45 * (1 - progress)})`, border: `3px solid rgba(17,17,17,${1 - progress})`,
      }}
    />
  );
};

/** Kotak sorot di atas layar, dalam koordinat layar asli. */
export const Highlight: React.FC<{ x: number; y: number; w: number; h: number; progress: number; radius?: number }> = ({ x, y, w, h, progress, radius = 14 }) => (
  <div
    style={{
      position: 'absolute', left: x - 6, top: y - 6, width: w + 12, height: h + 12, borderRadius: radius,
      border: `5px solid ${C.amber}`, boxShadow: '0 0 0 4px rgba(17,17,17,0.85)', opacity: progress, scale: String(0.94 + 0.06 * progress),
    }}
  />
);

/** Ubah titik di layar asli (390 x 844) menjadi koordinat video, untuk HP di (x, y) dengan tinggi layar `height`. */
export const phonePt = (x: number, y: number, height: number, nx: number, ny: number, scroll = 0): [number, number] => {
  const k = height / NATIVE_H;
  const bezel = 14 * k * 1.6;
  return [x + bezel + nx * k, y + bezel + (ny - scroll) * k];
};
