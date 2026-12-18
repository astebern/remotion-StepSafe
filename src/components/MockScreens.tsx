// Layar aplikasi yang belum ada di Figma, digambar ulang mengikuti sistem desain
// StepSafe (header amber, kartu bergaris tinta, font Atkinson). Koordinat 390 x 844.
import React from 'react';
import { C, FONT } from '../theme';

const card: React.CSSProperties = { position: 'absolute', left: 16, right: 16, backgroundColor: C.card, border: `2px solid ${C.ink}`, borderRadius: 16, boxShadow: `4px 4px 0 ${C.ink}`, padding: 14, fontFamily: FONT, color: C.ink };
const btn = (bg: string): React.CSSProperties => ({ position: 'absolute', left: 16, right: 16, height: 52, borderRadius: 14, border: `2px solid ${C.ink}`, boxShadow: `4px 4px 0 ${C.ink}`, backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 18 });

export const StatusBar: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 50, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: FONT, fontWeight: 700, fontSize: 15, color: dark ? C.cream : C.ink }}>9:41</div>
);

export const Header: React.FC<{ title: string; back?: boolean }> = ({ title, back }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 100, backgroundColor: C.amber, borderBottom: `2px solid ${C.ink}` }}>
    <StatusBar />
    <div style={{ position: 'absolute', left: back ? 64 : 24, top: 56, fontFamily: FONT, fontWeight: 800, fontSize: 21 }}>{title}</div>
    {back ? <div style={{ position: 'absolute', left: 24, top: 52, fontFamily: FONT, fontWeight: 800, fontSize: 24 }}>‹</div> : null}
  </div>
);

/** Detail Laporan dengan tombol validasi silang. */
export const DetailLaporan: React.FC<{ confirms: number; verified: boolean }> = ({ confirms, verified }) => (
  <div style={{ position: 'absolute', inset: 0, backgroundColor: C.cream }}>
    <Header title="Detail Laporan" back />
    <div style={{ ...card, top: 116 }}>
      <div style={{ fontSize: 20, fontWeight: 800 }}>Tidak ada ramp</div>
      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 800, border: `2px solid ${C.ink}`, borderRadius: 999, padding: '2px 8px', backgroundColor: C.amberSoft }}>Keparahan 4/5</span>
        <span style={{ fontSize: 12, fontWeight: 800, border: `2px solid ${C.ink}`, borderRadius: 999, padding: '2px 8px', backgroundColor: C.accentSoft }}>Hambatan disabilitas</span>
      </div>
      <div style={{ fontSize: 14, color: C.muted, marginTop: 10, lineHeight: 1.35 }}>Tidak ada ramp di sisi timur gerbang, kerb sekitar 20 cm.</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Dilaporkan Satria · berlaku 7 hari</div>
    </div>
    <div style={{ ...card, top: 300 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.muted }}>Status</div>
      <div style={{ display: 'inline-block', marginTop: 6, fontSize: 14, fontWeight: 800, border: `2px solid ${C.ink}`, borderRadius: 999, padding: '3px 10px', backgroundColor: verified ? C.successSoft : C.amberSoft }}>
        {verified ? '✓ Terverifikasi' : 'Menunggu verifikasi'}
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, marginTop: 12 }}>Konfirmasi {confirms}/2</div>
      <div style={{ marginTop: 6, height: 12, border: `2px solid ${C.ink}`, borderRadius: 6, overflow: 'hidden', backgroundColor: C.surface }}>
        <div style={{ width: `${(confirms / 2) * 100}%`, height: '100%', backgroundColor: verified ? C.success : C.amber }} />
      </div>
    </div>
    <div style={{ ...btn(C.amber), top: 470 }}>✓ Konfirmasi</div>
    <div style={{ ...btn(C.card), top: 540 }}>✕ Tolak</div>
    <div style={{ ...btn(C.card), top: 610 }}>Sudah diperbaiki</div>
  </div>
);

/** Kerangka memuat. */
export const Loading: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, backgroundColor: C.cream }}>
    <Header title="Ringkasan Area" />
    {[120, 300, 470].map((t, i) => (
      <div key={t} style={{ ...card, top: t, height: i === 0 ? 150 : 140 }}>
        <div style={{ width: '55%', height: 16, borderRadius: 8, backgroundColor: C.divider }} />
        <div style={{ width: '85%', height: 12, borderRadius: 6, backgroundColor: C.surface, marginTop: 14 }} />
        <div style={{ width: '70%', height: 12, borderRadius: 6, backgroundColor: C.surface, marginTop: 10 }} />
      </div>
    ))}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: FONT, fontSize: 15, color: C.muted }}>Memuat data area…</div>
  </div>
);

/** Area tanpa laporan terverifikasi. */
export const Empty: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, backgroundColor: C.cream }}>
    <Header title="Ringkasan Area" />
    <div style={{ ...card, top: 130, textAlign: 'center', padding: 24 }}>
      <svg width={56} height={56} viewBox="0 0 56 56"><path d="M28 52 C14 34 9 26 9 18 a19 19 0 1 1 38 0 C47 26 42 34 28 52 Z" fill={C.amberSoft} stroke={C.ink} strokeWidth={3} /><circle cx={28} cy={18} r={7} fill={C.card} stroke={C.ink} strokeWidth={3} /></svg>
      <div style={{ fontSize: 19, fontWeight: 800, marginTop: 6 }}>Data belum cukup</div>
      <div style={{ fontSize: 14, color: C.muted, marginTop: 8, lineHeight: 1.4 }}>Belum ada laporan terverifikasi di radius ini, jadi skor belum ditampilkan agar tidak menyesatkan.</div>
      <div style={{ ...btn(C.amber), position: 'relative', left: 0, right: 0, marginTop: 16 }}>Lapor kondisi trotoar</div>
    </div>
  </div>
);
