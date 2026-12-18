import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Card, Chip } from '../components/Brutal';
import { CodePanel } from '../components/CodePanel';
import { FlowStage, focus, REST, ScrollScreen } from '../components/FlowStage';
import { DetailLaporan, KirimDialog, LaporLanjutan, SessionBanner } from '../components/MockScreens';
import { Highlight, Tap } from '../components/Phone';
import { VoNote } from '../components/VoNote';
import { C, FONT, TINT } from '../theme';

const R = REST.left;
const FULL: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: 390, height: 844 };
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
/** Sorotan yang muncul di `a` dan hilang di `b` (detik). */
const hl = (frame: number, fps: number, a: number, b: number) => prog(frame, a * fps, a * fps + 14) * (1 - prog(frame, b * fps - 10, b * fps));

/** 3.1 Buka aplikasi di lokasi */
export const S3_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const splash = interpolate(frame, [3 * fps, 3.5 * fps], [1, 0], CLAMP);
  return (
    <FlowStage
      role="Pelapor" who="Satria" faceId="fc-3-1-satria" faceTitle="Satria: buka aplikasi dan masuk" tint={TINT.pelapor}
      recId="rec-3-1-login"
      screen={<Img src={staticFile('screens/login.png')} style={FULL} />}
      mock={
        <>
          <Img src={staticFile('screens/splash.png')} style={{ ...FULL, opacity: splash }} />
          <Tap x={195} y={728} progress={prog(frame, 5.8 * fps, 6.7 * fps)} />
          <SessionBanner p={prog(frame, 10.4 * fps, 11 * fps)} />
        </>
      }
      steps={[
        { at: 0, title: 'Buka StepSafe di lokasi', body: 'Laporan dimulai di trotoar, saat hambatannya masih di depan mata.' },
        { at: 5.0, title: 'Masuk dengan akun', body: 'Token JWT disimpan terenkripsi di SecureStore, lalu dikirim sebagai Authorization: Bearer.', tags: ['JWT', 'SecureStore'] },
        { at: 9.6, title: 'Token kedaluwarsa?', body: 'Server membalas 401, aplikasi keluar sendiri ke layar Masuk. Draf laporan tetap aman.', tags: ['401'] },
      ]}
      cam={[
        { t: 0, x: 2350, y: 600, s: 0.9, ry: -48, rx: 10, rz: 4 },
        { t: 1.3, ...R },
        { t: 3.6 },
        { t: 4.8, ...focus(195, 650, 1.5, R.x), ry: -8, rx: 2 },
        { t: 7.0 },
        { t: 8.0, ...R, ry: -5 },
        { t: 9.8 },
        { t: 10.8, ...focus(195, 160, 1.42, R.x, 470), ry: -16, rx: 5 },
        { t: 12.5 },
        { t: 13.4, ...R },
      ]}
    >
      <VoNote who="Satria" text="membuka aplikasi di lokasi, login JWT, token di SecureStore" />
    </FlowStage>
  );
};

/** 3.2 Peta dan skor area */
export const S3_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nav = pop(frame, fps, 13.4 * fps);
  return (
    <FlowStage
      role="Pelapor" who="Satria" faceId="fc-3-2-satria" faceTitle="Satria: peta, radius, skor area" tint={TINT.pelapor}
      recId="rec-3-2-peta"
      screen={<Img src={staticFile('screens/peta.png')} style={FULL} />}
      overlay={
        <>
          <Highlight x={175} y={246} w={40} h={50} radius={25} progress={hl(frame, fps, 1.3, 3.9)} />
          <Highlight x={86} y={184} w={218} h={218} radius={109} progress={hl(frame, fps, 4.3, 6.8)} />
          <Highlight x={20} y={620} w={352} h={116} progress={hl(frame, fps, 6.9, 7.5)} />
          <Highlight x={0} y={764} w={390} h={78} radius={8} progress={hl(frame, fps, 10.6, 12.8)} />
        </>
      }
      breakouts={[{ from: 7.6, to: 10.1, rect: [20, 620, 352, 116], dx: 330, dy: -170, z: 200, k: 1.3, label: 'Walkability Index' }]}
      steps={[
        { at: 0, title: 'Titik area dari GPS', body: 'Izin lokasi ditolak? Titik awal jatuh ke Kampus ITB Ganesha.' },
        { at: 3.9, title: 'Radius 500 m', body: 'Pilihan 250, 500, 1000, dan 2000 m. Dikirim saat jari dilepas.' },
        { at: 6.9, title: 'Skor 56 · Cukup', body: 'Walkability Index dari laporan terverifikasi di radius ini.' },
        { at: 10.2, title: 'Lima tab', body: 'Peta, Ringkasan, Lapor, Tujuan, dan Profil.' },
        { at: 12.8, title: 'Struktur navigasi', body: 'Native stack di luar, bottom tab di dalam. AreaContext membagi titik dan radius ke tiga layar.' },
      ]}
      cam={[
        { t: 0, ...R },
        { t: 0.5 },
        { t: 1.3, ...focus(195, 285, 1.55, R.x), ry: -9 },
        { t: 3.9 },
        { t: 4.7, ...focus(195, 290, 1.32, R.x), ry: -14, rz: -1.5 },
        { t: 6.8 },
        { t: 7.5, ...R, ry: -20 },
        { t: 10.0 },
        { t: 10.8, ...focus(195, 790, 1.35, R.x, 600), ry: -10, rx: 14 },
        { t: 12.6 },
        { t: 13.4, ...R, ry: -7 },
        { t: 16.6 },
        { t: 17.5, ...R },
      ]}
    >
      <div style={{ position: 'absolute', left: 1418, top: 196, width: 440, opacity: nav, translate: `${(1 - nav) * 60}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: 24 }}>
          <div style={{ fontSize: 32, fontWeight: 800 }}>Struktur navigasi</div>
          <div style={{ marginTop: 16, border: `4px solid ${C.ink}`, borderRadius: 18, padding: 14, backgroundColor: C.surface }}>
            <div style={{ fontSize: 24, fontWeight: 800 }}>Native stack</div>
            <div style={{ marginTop: 10, border: `4px solid ${C.ink}`, borderRadius: 14, padding: 12, backgroundColor: C.amberSoft }}>
              <div style={{ fontSize: 22, fontWeight: 800 }}>Bottom tab</div>
              <div style={{ fontSize: 20, marginTop: 4, color: C.muted, lineHeight: 1.3 }}>Peta · Ringkasan · Lapor · Tujuan · Profil</div>
            </div>
            <div style={{ fontSize: 20, marginTop: 10, color: C.muted, lineHeight: 1.3 }}>+ Detail Laporan, Detail Tujuan, Cari Lokasi</div>
          </div>
          <div style={{ marginTop: 16, fontSize: 24, fontWeight: 800 }}>AreaContext</div>
          <div style={{ fontSize: 22, color: C.muted, lineHeight: 1.3 }}>Titik dan radius dipakai bersama Peta, Ringkasan, dan Tujuan.</div>
        </Card>
      </div>
      <VoNote who="Satria" text="peta, radius, skor area, struktur navigasi stack dan tab" />
    </FlowStage>
  );
};

/** Posisi gulir form Laporkan Kondisi (detik → piksel layar asli). */
const laporScroll = (t: number) => interpolate(t, [7.0, 8.2, 12.8, 13.6], [0, 520, 520, 600], { ...CLAMP, easing: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) });

const LaporForm: React.FC<{ scroll: number; category: number | null; severity: number | null; barrier: boolean; error?: boolean }> = ({ scroll, ...rest }) => (
  <ScrollScreen src="lapor.png" scroll={scroll} footerFrom={676} belowTop={636} below={<LaporLanjutan {...rest} />} />
);

/** 3.3 Isi laporan */
export const S3_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scroll = laporScroll(t);
  const category = t > 9.0 ? 2 : null;
  const severity = t > 9.9 ? 4 : null;
  const barrier = t > 10.6;
  const error = t > 14.2 && t < 16.2;
  return (
    <FlowStage
      role="Pelapor" who="Satria" faceId="fc-3-3-satria" faceTitle="Satria: mengisi form laporan" tint={TINT.pelapor}
      recId="rec-3-3-lapor"
      screen={<LaporForm scroll={scroll} category={category} severity={severity} barrier={barrier} error={error} />}
      mock={
        <>
          <Tap x={92} y={243} progress={prog(frame, 8.7 * fps, 9.5 * fps)} />
          <Tap x={70} y={436} progress={prog(frame, 9.6 * fps, 10.4 * fps)} />
          <Tap x={334} y={486} progress={prog(frame, 10.3 * fps, 11.1 * fps)} />
          <Tap x={195} y={716} progress={prog(frame, 17.8 * fps, 18.7 * fps)} />
        </>
      }
      overlay={
        <>
          <Highlight x={16} y={110} w={358} h={70} progress={hl(frame, fps, 0.9, 3.6)} />
          <Highlight x={16} y={545} w={358} h={62} progress={hl(frame, fps, 4.4, 6.9)} />
          <Highlight x={16} y={476} w={358} h={160} progress={hl(frame, fps, 13.8, 16.3)} />
          <Highlight x={16} y={690} w={358} h={56} progress={hl(frame, fps, 16.8, 19.2)} />
        </>
      }
      breakouts={[{ from: 11.3, to: 12.9, rect: [16, 116, 358, 424], dx: 290, dy: -10, z: 170, k: 1.12, label: 'Kondisi trotoar' }]}
      steps={[
        { at: 0, title: 'Draf tersimpan otomatis', body: 'Isian form tidak hilang walau aplikasi tertutup atau sesi berakhir.' },
        { at: 3.6, title: 'Titik dari GPS', body: 'Lintang dan bujur terisi sendiri. Bisa juga dipilih lewat Cari Lokasi.' },
        { at: 7.0, title: 'Pilih kondisi trotoar', body: 'Tidak ada ramp, keparahan 4, dan ditandai sebagai hambatan disabilitas.', tags: ['×1,5 penalti'] },
        { at: 12.9, title: 'Validasi di HP', body: 'Aturannya sama dengan skema Zod di backend. Deskripsi lebih dari 500 karakter langsung ditandai.', tags: ['Zod'] },
        { at: 16.4, title: 'Tinjau dan kirim', body: 'Ringkasan laporan muncul dulu sebelum dikirim.' },
      ]}
      cam={[
        { t: 0, ...R },
        { t: 0.5 },
        { t: 1.2, ...focus(195, 145, 1.45, R.x, 470), ry: -9 },
        { t: 3.2 },
        { t: 4.3, ...focus(195, 576, 1.45, R.x, 600), ry: -14, rx: 6 },
        { t: 6.6 },
        { t: 7.4, ...R, ry: -16 },
        { t: 8.3, ...focus(195, 330, 1.3, R.x), ry: -10 },
        { t: 10.5 },
        { t: 11.2, ...R, ry: -20 },
        { t: 12.8 },
        { t: 13.6, ...focus(195, 556, 1.4, R.x), ry: -10, rz: 1.5 },
        { t: 16.0 },
        { t: 16.8, ...focus(195, 716, 1.35, R.x, 640), ry: -13, rx: 9, rz: 0 },
        { t: 18.6 },
        { t: 19.5, ...R },
      ]}
    >
      <VoNote who="Satria" text="mengisi form, validasi form, draf otomatis" />
    </FlowStage>
  );
};

const API_CODE = `const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), timeoutMs); // 10 detik
try {
  response = await fetch(buildUrl(path, query), {
    method, headers, signal: controller.signal,
  });
} catch (error) {
  if (controller.signal.aborted) throw new ApiError(0, 'TIMEOUT');
  throw new ApiError(0, 'NETWORK_ERROR');
} finally {
  clearTimeout(timer);
}
if (!response.ok) {
  const code = errorBody?.error ?? codeFromHttpStatus(response.status);
  if (response.status === 401 && sentToken) unauthorizedHandler?.();
  throw new ApiError(response.status, code);
}`;

/** 3.4 Terkirim, status pending */
export const S3_4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dialog = prog(frame, 0.3 * fps, 0.8 * fps) * (1 - prog(frame, 2.6 * fps, 3.0 * fps));
  const detail = prog(frame, 2.9 * fps, 3.5 * fps);
  const hlLines: [number, number] = t < 10.6 ? [1, 2] : t < 13 ? [15, 15] : [14, 14];
  const code = pop(frame, fps, 7.4 * fps);
  const chips = [
    { t: 'TIMEOUT 10 detik', d: 8.6 },
    { t: '401 → keluar otomatis', d: 10.8 },
    { t: '429 / 530 → pesan jelas, data tersimpan', d: 13.2 },
  ];
  return (
    <FlowStage
      role="Pelapor" who="Satria" faceId="fc-3-4-satria" faceTitle="Satria: terkirim dan ApiService" tint={TINT.pelapor}
      recId="rec-3-4-kirim"
      screen={
        <>
          <LaporForm scroll={600} category={2} severity={4} barrier />
          <div style={{ ...FULL, translate: `${(1 - detail) * 390}px 0px` }}>
            {detail > 0 ? <DetailLaporan confirms={0} verified={false} mode="owner" banner="Laporan tersimpan di server. Statusnya Menunggu verifikasi dari 2 pengguna lain." /> : null}
          </div>
        </>
      }
      mock={
        <>
          <KirimDialog p={dialog} />
          <Tap x={328} y={436} progress={prog(frame, 1.9 * fps, 2.7 * fps)} />
        </>
      }
      overlay={<Highlight x={16} y={378} w={358} h={156} progress={hl(frame, fps, 6.6, 7.2)} />}
      breakouts={[{ from: 4.0, to: 6.6, rect: [16, 112, 358, 70], dx: 330, dy: 40, z: 220, k: 1.4, label: 'Respons 201' }]}
      steps={[
        { at: 0, title: 'Tinjau, lalu kirim', body: 'Ringkasan muncul dulu: kategori, keparahan, titik, dan status awal.' },
        { at: 3.0, title: 'Laporan tersimpan', body: 'Status Menunggu verifikasi 0/2, berlaku 7 hari. Belum dihitung dalam skor.' },
      ]}
      hideText={[7.0, 99]}
      face={[{ t: 6.8 }, { t: 7.8, x: 100, y: 736, w: 480 }]}
      cam={[
        { t: 0, ...R },
        { t: 0.5 },
        { t: 1.0, ...focus(195, 400, 1.3, R.x), ry: -9 },
        { t: 2.7 },
        { t: 3.4, ...R, ry: -20 },
        { t: 6.5 },
        { t: 7.6, x: 1610, y: 548, s: 0.78, ry: -18, rx: 3, rz: 0 },
      ]}
    >
      <CodePanel file="frontend/src/services/ApiService.ts (dipersingkat)" code={API_CODE} width={1240} height={548} fontSize={18}
        highlight={hlLines} highlightOpacity={prog(frame, 8.0 * fps, 8.5 * fps)} reveal={prog(frame, 7.6 * fps, 8.8 * fps)}
        style={{ left: 100, top: 150, opacity: code, translate: `0px ${(1 - code) * 40}px` }} />
      <div style={{ position: 'absolute', left: 640, top: 736, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        {chips.map((c) => {
          const p = pop(frame, fps, c.d * fps);
          return <div key={c.t} style={{ opacity: p, translate: `${(1 - p) * -24}px 0px` }}><Chip size={26}>{c.t}</Chip></div>;
        })}
      </div>
      <VoNote who="Satria" text="laporan tersimpan, lalu ApiService: timeout, kode error, keluar otomatis saat 401" />
    </FlowStage>
  );
};
