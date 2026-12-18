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

/** Detail Laporan. Mode `owner`: dilihat pelapor (tanpa tombol). Mode `validator`: tombol validasi tampil. Mode `done`: validator sudah memilih. */
export const DetailLaporan: React.FC<{ confirms: number; verified: boolean; mode?: 'owner' | 'validator' | 'done'; banner?: string; pressed?: boolean }> = ({ confirms, verified, mode = 'validator', banner, pressed }) => (
  <div style={{ position: 'absolute', inset: 0, backgroundColor: C.cream }}>
    <Header title="Detail Laporan" back />
    {banner ? (
      <div style={{ position: 'absolute', left: 16, right: 16, top: 112, display: 'flex', gap: 8, alignItems: 'center', backgroundColor: C.successSoft, border: `2px solid ${C.ink}`, borderRadius: 12, padding: '10px 12px', fontFamily: FONT, fontSize: 13, lineHeight: 1.4, color: C.ink }}>
        <span style={{ fontWeight: 800, fontSize: 16 }}>✓</span>{banner}
      </div>
    ) : null}
    <div style={{ ...card, top: banner ? 196 : 116 }}>
      <div style={{ fontSize: 20, fontWeight: 800 }}>Tidak ada ramp</div>
      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 800, border: `2px solid ${C.ink}`, borderRadius: 999, padding: '2px 8px', backgroundColor: C.amberSoft }}>Keparahan 4 (Berat)</span>
        <span style={{ fontSize: 12, fontWeight: 800, border: `2px solid ${C.ink}`, borderRadius: 999, padding: '2px 8px', backgroundColor: C.accentSoft }}>Hambatan disabilitas</span>
      </div>
      <div style={{ fontSize: 14, color: C.muted, marginTop: 10, lineHeight: 1.35 }}>Tidak ada ramp di sisi timur gerbang, kerb sekitar 20 cm.</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Dilaporkan Satria · berlaku 7 hari</div>
    </div>
    <div style={{ ...card, top: banner ? 380 : 300 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.muted }}>Status</div>
      <div style={{ display: 'inline-block', marginTop: 6, fontSize: 14, fontWeight: 800, border: `2px solid ${C.ink}`, borderRadius: 999, padding: '3px 10px', backgroundColor: verified ? C.successSoft : C.amberSoft }}>
        {verified ? '✓ Terverifikasi' : 'Menunggu verifikasi'}
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, marginTop: 12 }}>Masih terjadi {confirms}/2</div>
      <div style={{ marginTop: 6, height: 12, border: `2px solid ${C.ink}`, borderRadius: 6, overflow: 'hidden', backgroundColor: C.surface }}>
        <div style={{ width: `${(confirms / 2) * 100}%`, height: '100%', backgroundColor: verified ? C.success : C.amber }} />
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 8, lineHeight: 1.35 }}>{verified ? 'Dihitung dalam skor area.' : 'Belum dihitung dalam skor area.'}</div>
    </div>
    {mode === 'validator' ? (
      <>
        <div style={{ ...btn(C.amber), top: 486, translate: pressed ? '3px 3px' : undefined, boxShadow: pressed ? 'none' : `4px 4px 0 ${C.ink}` }}>✓ Masih terjadi</div>
        <div style={{ ...btn(C.card), top: 554 }}>✕ Tidak sesuai</div>
        <div style={{ ...btn(C.card), top: 622 }}>Sudah teratasi</div>
      </>
    ) : (
      <div style={{ ...card, top: banner ? 560 : 486, backgroundColor: C.surface, boxShadow: 'none', fontSize: 13, color: C.muted, lineHeight: 1.4 }}>
        {mode === 'owner' ? 'Ini laporanmu. Pelapor tidak dapat memvalidasi laporannya sendiri.' : 'Kamu sudah memvalidasi laporan ini. Satu akun hanya bisa memvalidasi satu kali.'}
      </div>
    )}
  </div>
);

/** Banner sekali tampil di layar Masuk setelah token ditolak (401). */
export const SessionBanner: React.FC<{ p: number }> = ({ p }) => (
  <div style={{ position: 'absolute', left: 20, right: 20, top: 118, opacity: p, translate: `0px ${(1 - p) * -20}px`, display: 'flex', gap: 8, alignItems: 'flex-start', backgroundColor: C.amberSoft, border: `2px solid ${C.ink}`, borderRadius: 12, boxShadow: `3px 3px 0 ${C.ink}`, padding: '10px 12px', fontFamily: FONT, fontSize: 13, lineHeight: 1.4, color: C.ink }}>
    <span style={{ fontWeight: 800, fontSize: 15 }}>!</span>
    <span>Sesi kamu berakhir. Silakan masuk lagi. Draf laporan yang belum terkirim tetap tersimpan.</span>
  </div>
);

const chip = (active: boolean, success = false): React.CSSProperties => ({
  display: 'inline-flex', alignItems: 'center', minHeight: 32, padding: '0 11px', borderRadius: 999, border: `2px solid ${C.ink}`, fontFamily: FONT, fontWeight: 700, fontSize: 12.5,
  backgroundColor: active ? (success ? C.success : C.amber) : success ? C.successSoft : C.card, color: active && success ? C.card : C.ink,
  boxShadow: active ? `2px 2px 0 ${C.ink}` : 'none', whiteSpace: 'nowrap',
});

export const CATEGORY_LABELS = ['Permukaan rusak', 'Jalur terhalang', 'Tidak ada ramp', 'Tidak ada jalur pemandu', 'Penerangan kurang', 'Tergenang air'];
const SEVERITY = ['1 Sangat ringan', '2 Ringan', '3 Sedang', '4 Berat', '5 Sangat berat'];

/** Lanjutan form Laporkan Kondisi di bawah lipatan layar Figma: kartu 2 dan 3 (tinggi 640). */
export const LaporLanjutan: React.FC<{ category: number | null; severity: number | null; barrier: boolean; error?: boolean }> = ({ category, severity, barrier, error }) => (
  <div style={{ position: 'relative', width: 390, height: 640, fontFamily: FONT, color: C.ink }}>
    <div style={{ ...card, position: 'absolute', top: 0, padding: '14px 16px' }}>
      <div style={{ fontSize: 16, fontWeight: 800 }}>2. Kondisi trotoar</div>
      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 10 }}>Kategori</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
        {CATEGORY_LABELS.map((c, i) => <span key={c} style={chip(category === i)}>{c}</span>)}
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Tidak ada masalah?</div>
      <div style={{ marginTop: 4 }}><span style={chip(false, true)}>Kondisi baik</span></div>
      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 12 }}>Tingkat keparahan</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
        {SEVERITY.map((c, i) => <span key={c} style={chip(severity === i + 1)}>{c}</span>)}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Hambatan disabilitas</div>
          <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.35 }}>Menyulitkan pengguna kursi roda, tunanetra, atau disabilitas lain. Penalti skor 1,5 kali.</div>
        </div>
        <div style={{ width: 44, height: 26, borderRadius: 13, border: `2px solid ${C.ink}`, backgroundColor: barrier ? C.amber : C.divider, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 2, left: barrier ? 20 : 2, width: 18, height: 18, borderRadius: 9, backgroundColor: C.ink }} />
        </div>
      </div>
    </div>
    <div style={{ ...card, position: 'absolute', top: 440, padding: '14px 16px' }}>
      <div style={{ fontSize: 16, fontWeight: 800 }}>3. Catatan (opsional)</div>
      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 10 }}>Deskripsi</div>
      <div style={{ marginTop: 6, border: `2px solid ${error ? C.danger : C.ink}`, borderRadius: 12, padding: '8px 10px', fontSize: 13, lineHeight: 1.35, backgroundColor: error ? C.dangerSoft : C.card, height: 54, overflow: 'hidden' }}>
        Tidak ada ramp di sisi timur gerbang, kerb sekitar 20 cm. Pengguna kursi roda harus memutar lewat jalan raya{error ? ' karena ' + 'trotoar di sisi barat juga tertutup pedagang. '.repeat(6) : '.'}
      </div>
      <div style={{ fontSize: 12, marginTop: 6, color: error ? C.danger : C.muted, fontWeight: error ? 700 : 400 }}>{error ? 'Deskripsi maksimal 500 karakter.' : '96/500'}</div>
    </div>
  </div>
);

/** Dialog konfirmasi sistem sebelum laporan dikirim. */
export const KirimDialog: React.FC<{ p: number }> = ({ p }) => (
  <div style={{ position: 'absolute', inset: 0, backgroundColor: `rgba(0,0,0,${0.45 * p})` }}>
    <div style={{ position: 'absolute', left: 30, right: 30, top: 250, opacity: p, scale: String(0.92 + 0.08 * p), backgroundColor: C.card, borderRadius: 22, padding: '20px 22px 12px', fontFamily: FONT, color: C.ink, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
      <div style={{ fontSize: 19, fontWeight: 800 }}>Kirim laporan ini?</div>
      <div style={{ fontSize: 14, color: C.muted, marginTop: 10, lineHeight: 1.5, whiteSpace: 'pre-line' }}>
        {'Tidak ada ramp\nKeparahan 4 (Berat)\nHambatan disabilitas\nTitik -6.89150, 107.61070\nStatus awal: Menunggu verifikasi. Berlaku 7 hari.'}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 26, marginTop: 16, fontSize: 14, fontWeight: 800, color: C.amberDeep, letterSpacing: 0.5 }}>
        <span>PERIKSA LAGI</span><span>KIRIM</span>
      </div>
    </div>
  </div>
);

/** Penutup angka skor di kartu Ringkasan (layar Figma menampilkan 56 Cukup). */
export const SkorRingkasan: React.FC<{ score: number; label: string; p: number }> = ({ score, label, p }) => (
  <div style={{ position: 'absolute', left: 26, top: 160, width: 330, height: 120, opacity: p, pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', left: 14, top: 12, width: 78, height: 78, borderRadius: 39, border: `6px solid ${score >= 40 ? '#8C5200' : C.accent}`, backgroundColor: C.card, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
      <div style={{ fontSize: 22, fontWeight: 800, color: score >= 40 ? '#8C5200' : C.accent, lineHeight: 1 }}>{score}</div>
      <div style={{ fontSize: 10, color: C.muted }}>/100</div>
    </div>
    <div style={{ position: 'absolute', left: 100, top: 26, width: 200, height: 30, backgroundColor: C.card, padding: '3px 8px', fontFamily: FONT, fontSize: 18, fontWeight: 800, color: score >= 40 ? '#8C5200' : C.accent, whiteSpace: 'nowrap' }}>{label}</div>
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
