// Layar aplikasi dari Figma StepSafe-UI-Mobile, halaman "APK 1.1.0" (versi final).
// public/figma/<ID>.png      frame utuh 390 x 844 hasil ekspor Figma
// public/figma/<ID>-isi.png  isi layar panjang (bagian yang tergulir), dirender dari kode frame Content
// public/figma/<ID>-kaki.png tab bar dan tombol + (transparan di luar keduanya)
// public/figma/<ID>-dialog.png dialog Android dengan bayangannya
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C } from '../theme';

export const SW = 390;
export const SH = 844;
/** Tinggi header oranye. */
export const HEAD = 80;
/** Batas atas tab bar pada layar yang punya tab bar. */
export const TAB = 772;

export const figSrc = (name: string) => staticFile(`figma/${name}.png`);
export const FULL: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: SW, height: SH };

/** Tinggi isi layar panjang, dalam piksel layar asli. */
export const ISI_H: Record<string, number> = {
  C01: 1232, D01: 1527, D01pre: 1527, F01: 1138, F03: 1022, F04: 1022, H01: 1494, H02: 1449, I01: 993, I04: 993,
};
const WITH_TAB = new Set(['C01', 'D01', 'I01', 'I04']);

/** Tinggi area isi yang terlihat. */
export const viewH = (id: string) => (WITH_TAB.has(id) ? TAB : SH) - HEAD;
/** Batas gulir terjauh. */
export const maxScroll = (id: string, isi = id) => ISI_H[isi] - viewH(id);
/** Titik di isi (koordinat isi) menjadi titik di layar. */
export const onScreen = (contentY: number, scroll: number) => HEAD + contentY - scroll;

/** Satu frame Figma utuh. */
export const Frame: React.FC<{ id: string; style?: React.CSSProperties }> = ({ id, style }) => (
  <Img src={figSrc(id)} style={{ ...FULL, ...style }} />
);

/**
 * Layar dengan isi yang bisa digulir. Header (dan tab bar bila ada) tetap di tempat.
 * `children` digambar di koordinat isi sehingga ikut tergulir.
 */
export const Scroll: React.FC<{ id: string; isi?: string; scroll: number; children?: React.ReactNode }> = ({ id, isi = id, scroll, children }) => {
  const tab = WITH_TAB.has(id);
  const h = ISI_H[isi];
  return (
    <div style={{ ...FULL, overflow: 'hidden', backgroundColor: C.cream }}>
      <div style={{ position: 'absolute', left: 0, top: HEAD, width: SW, height: viewH(id), overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -scroll, width: SW, height: h }}>
          <Img src={figSrc(`${isi}-isi`)} style={{ position: 'absolute', left: 0, top: 0, width: SW, height: h }} />
          {children}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, width: SW, height: HEAD, overflow: 'hidden' }}>
        <Img src={figSrc(id)} style={FULL} />
      </div>
      {tab ? <Img src={figSrc(`${id}-kaki`)} style={{ position: 'absolute', left: 0, top: 740, width: SW, height: 104 }} /> : null}
    </div>
  );
};

/** Potongan dari isi layar lain di posisi yang sama, misalnya chip yang berubah terpilih. Dipakai di dalam `Scroll`. */
export const Patch: React.FC<{ isi: string; rect: [number, number, number, number]; p: number }> = ({ isi, rect: [x, y, w, h], p }) => {
  if (p <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', opacity: Math.min(1, p * 1.5), scale: String(0.94 + 0.06 * p) }}>
      <Img src={figSrc(`${isi}-isi`)} style={{ position: 'absolute', left: -x, top: -y, width: SW, height: ISI_H[isi] }} />
    </div>
  );
};

const DIALOG: Record<string, { top: number; h: number }> = { D02: { top: 286.5, h: 271 }, F02: { top: 272, h: 300 } };

/** Dialog Android dari frame Figma `id`, dengan scrim hitam 32 persen. */
export const Dialog: React.FC<{ id: 'D02' | 'F02'; p: number }> = ({ id, p }) => {
  if (p <= 0) return null;
  const d = DIALOG[id];
  return (
    <>
      <div style={{ ...FULL, backgroundColor: `rgba(0,0,0,${0.32 * p})` }} />
      <Img src={figSrc(`${id}-dialog`)} style={{ position: 'absolute', left: 15, top: d.top - 16, width: 360, height: d.h + 48, opacity: p, scale: String(0.9 + 0.1 * p) }} />
    </>
  );
};

/** Layar baru masuk dari kanan (navigasi ke halaman detail). Layar lama bergeser sedikit dan meredup. */
export const Push: React.FC<{ p: number; from: React.ReactNode; to: React.ReactNode }> = ({ p, from, to }) => (
  <>
    {p < 1 ? <div style={{ ...FULL, translate: `${-p * 110}px 0px` }}>{from}<div style={{ ...FULL, backgroundColor: `rgba(0,0,0,${0.18 * p})` }} /></div> : null}
    {p > 0 ? <div style={{ ...FULL, translate: `${(1 - p) * SW}px 0px`, boxShadow: '-8px 0 24px rgba(0,0,0,0.18)' }}>{to}</div> : null}
  </>
);

/** Pergantian layar dengan crossfade (perpindahan tab atau perubahan isi). */
export const Fade: React.FC<{ p: number; from: React.ReactNode; to: React.ReactNode }> = ({ p, from, to }) => (
  <>
    {p < 1 ? <div style={FULL}>{from}</div> : null}
    {p > 0 ? <div style={{ ...FULL, opacity: p }}>{to}</div> : null}
  </>
);
