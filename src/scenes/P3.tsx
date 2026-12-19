import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Card, Chip } from '../components/Brutal';
import { CodePanel } from '../components/CodePanel';
import { Dialog, Fade, Frame, maxScroll, onScreen, Patch, Push, Scroll } from '../components/Figma';
import { Logo, LOGO_SIZE } from '../components/Logo';
import { FlowStage, focus, REST } from '../components/FlowStage';
import { Highlight, Tap } from '../components/Phone';
import { VoNote } from '../components/VoNote';
import { C, FONT, TINT } from '../theme';

const R = REST.left;
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const EASE = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** Sorotan yang muncul di `a` dan hilang di `b` (detik). */
const hl = (frame: number, fps: number, a: number, b: number) => prog(frame, a * fps, a * fps + 14) * (1 - prog(frame, b * fps - 10, b * fps));
/** Transisi singkat mulai detik `a`. */
const tr = (frame: number, fps: number, a: number, d = 0.35) => prog(frame, a * fps, (a + d) * fps, EASE);

/** 3.1 Buka aplikasi di lokasi */
export const S3_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <FlowStage
      role="Pelapor" who="Satria" faceId="fc-3-1-satria" faceTitle="Satria: buka aplikasi dan masuk" tint={TINT.pelapor}
      screen={
        <Fade p={tr(frame, fps, 8.1, 0.4)}
          from={
            <Fade p={tr(frame, fps, 3.2, 0.4)}
              from={
                <>
                  <Frame id="A01" />
                  <div style={{ position: 'absolute', left: 78, top: 244, width: 234, height: 238, backgroundColor: '#13233A' }} />
                  <Logo width={220} hopFrom={0} style={{ position: 'absolute', left: 85, top: 478 - LOGO_SIZE.height * (220 / LOGO_SIZE.width) }} />
                </>
              }
              to={<Fade p={tr(frame, fps, 5.8, 0.25)} from={<Frame id="A02" />} to={<Frame id="A02b" />} />}
            />
          }
          to={<Frame id="B01" />}
        />
      }
      mock={
        <>
          <Tap x={300} y={712} progress={prog(frame, 5.5 * fps, 6.3 * fps)} />
          <Tap x={195} y={770} progress={prog(frame, 7.6 * fps, 8.4 * fps)} />
        </>
      }
      overlay={<Highlight x={42} y={498} w={306} h={157} progress={hl(frame, fps, 6.2, 7.5)} />}
      steps={[
        { at: 0, title: 'Buka StepSafe di lokasi', body: 'Layar awal memulihkan sesi dari token yang tersimpan di SecureStore.', tags: ['SecureStore'] },
        { at: 4.4, title: 'Masuk dengan akun', body: 'Email dan password ditukar token JWT, lalu dikirim sebagai Authorization: Bearer.', tags: ['JWT'] },
        { at: 9.6, title: 'Token kedaluwarsa?', body: 'Server membalas 401, aplikasi keluar sendiri ke layar Masuk. Draf laporan tetap aman.', tags: ['401'] },
      ]}
      cam={[
        { t: 0, x: 2350, y: 600, s: 0.9, ry: -48, rx: 10, rz: 4 },
        { t: 1.3, ...R },
        { t: 1.8 },
        { t: 2.6, ...focus(195, 470, 1.3, R.x), ry: -9 },
        { t: 3.5 },
        { t: 4.5, ...focus(195, 640, 1.45, R.x, 560), ry: -8, rx: 2 },
        { t: 7.2 },
        { t: 8.0, ...R, ry: -5 },
        { t: 9.8 },
        { t: 10.8, ...focus(195, 330, 1.25, R.x), ry: -14, rx: 4 },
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
  const radius = tr(frame, fps, 4.75, 0.25) * (1 - tr(frame, fps, 6.95, 0.25));
  return (
    <FlowStage
      role="Pelapor" who="Satria" faceId="fc-3-2-satria" faceTitle="Satria: peta, radius, skor area" tint={TINT.pelapor}
      screen={<Fade p={radius} from={<Frame id="B01" />} to={<Frame id="B02" />} />}
      mock={
        <>
          <Tap x={360} y={162} progress={prog(frame, 4.5 * fps, 5.3 * fps)} />
          <Tap x={359} y={328} progress={prog(frame, 5.7 * fps, 6.5 * fps)} />
          <Tap x={360} y={162} progress={prog(frame, 6.7 * fps, 7.5 * fps)} />
        </>
      }
      overlay={
        <>
          <Highlight x={181} y={274} w={28} h={40} radius={20} progress={hl(frame, fps, 1.3, 3.9)} />
          <Highlight x={278} y={192} w={104} h={204} progress={hl(frame, fps, 5.3, 6.9)} />
          <Highlight x={18} y={614} w={354} h={142} progress={hl(frame, fps, 7.2, 7.8)} />
          <Highlight x={0} y={772} w={390} h={72} radius={8} progress={hl(frame, fps, 10.6, 12.8)} />
        </>
      }
      breakouts={[{ from: 7.8, to: 10.1, rect: [18, 614, 354, 142], dx: 330, dy: -170, z: 200, k: 1.3, label: 'Walkability Index' }]}
      steps={[
        { at: 0, title: 'Titik area dari GPS', body: 'Izin lokasi ditolak? Titik awal jatuh ke Kampus ITB Ganesha.' },
        { at: 3.9, title: 'Radius 500 m', body: 'Pilihan 250, 500, 1000, dan 2000 m. Dikirim saat jari dilepas.' },
        { at: 7.2, title: 'Skor 56 · Cukup', body: 'Walkability Index dari laporan terverifikasi di radius ini.' },
        { at: 10.2, title: 'Lima tab', body: 'Peta, Ringkasan, Lapor, Tujuan, dan Profil.' },
        { at: 12.8, title: 'Struktur navigasi', body: 'Native stack di luar, bottom tab di dalam. AreaContext membagi titik dan radius ke tiga layar.' },
      ]}
      cam={[
        { t: 0, ...R },
        { t: 0.5 },
        { t: 1.3, ...focus(195, 300, 1.55, R.x), ry: -9 },
        { t: 3.9 },
        { t: 4.6, ...focus(300, 250, 1.45, R.x, 500), ry: -14, rz: -1.5 },
        { t: 7.0 },
        { t: 7.7, ...R, ry: -20, rz: 0 },
        { t: 10.0 },
        { t: 10.8, ...focus(195, 790, 1.35, R.x, 600), ry: -10, rx: 14 },
        { t: 12.6 },
        { t: 13.4, ...R, ry: -7, rx: 3 },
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

/** Posisi gulir form Laporkan Kondisi (detik → piksel isi). 835 = paling bawah. */
const LAPOR_END = maxScroll('D01');
const laporScroll = (t: number) => interpolate(t, [7.0, 8.2, 12.8, 13.6], [0, 520, 520, LAPOR_END], { ...CLAMP, easing: EASE });
/** Bagian form yang berubah saat diketuk, dalam koordinat isi D01. */
const CHIP_JALUR: [number, number, number, number] = [32, 657, 158, 48];
const CHIP_BERAT: [number, number, number, number] = [130, 1000, 84, 48];
const SWITCH: [number, number, number, number] = [315, 1069, 46, 29];

const LaporForm: React.FC<{ scroll: number; jalur: number; berat: number; sw: number }> = ({ scroll, jalur, berat, sw }) => (
  <Scroll id="D01" isi="D01pre" scroll={scroll}>
    <Patch isi="D01" rect={CHIP_JALUR} p={jalur} />
    <Patch isi="D01" rect={CHIP_BERAT} p={berat} />
    <Patch isi="D01" rect={SWITCH} p={sw} />
  </Scroll>
);

/** 3.3 Isi laporan */
export const S3_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scroll = laporScroll(t);
  const y = (contentY: number) => onScreen(contentY, scroll);
  return (
    <FlowStage
      role="Pelapor" who="Satria" faceId="fc-3-3-satria" faceTitle="Satria: mengisi form laporan" tint={TINT.pelapor}
      screen={<LaporForm scroll={scroll} jalur={tr(frame, fps, 9.0, 0.2)} berat={tr(frame, fps, 9.9, 0.2)} sw={tr(frame, fps, 10.6, 0.2)} />}
      mock={
        <>
          <Tap x={109} y={y(679)} progress={prog(frame, 8.8 * fps, 9.6 * fps)} />
          <Tap x={170} y={y(1022)} progress={prog(frame, 9.7 * fps, 10.5 * fps)} />
          <Tap x={338} y={y(1082)} progress={prog(frame, 10.4 * fps, 11.2 * fps)} />
          <Tap x={195} y={y(1413)} progress={prog(frame, 17.8 * fps, 18.7 * fps)} />
        </>
      }
      overlay={
        <>
          <Highlight x={16} y={y(16)} w={358} h={74} progress={hl(frame, fps, 0.9, 3.6)} />
          <Highlight x={34} y={y(346)} w={322} h={128} progress={hl(frame, fps, 4.4, 6.9)} />
          <Highlight x={34} y={y(1192)} w={322} h={157} progress={hl(frame, fps, 13.8, 16.3)} />
          <Highlight x={16} y={y(1389)} w={358} h={48} progress={hl(frame, fps, 16.8, 19.2)} />
        </>
      }
      breakouts={[{ from: 11.3, to: 12.9, rect: [16, onScreen(539, 520), 358, 589], dx: 300, dy: 0, z: 170, k: 1.0, label: 'Kondisi trotoar' }]}
      steps={[
        { at: 0, title: 'Draf tersimpan otomatis', body: 'Isian form tidak hilang walau aplikasi tertutup atau sesi berakhir.' },
        { at: 3.6, title: 'Titik dari GPS', body: 'Lintang dan bujur terisi sendiri. Bisa juga dicari lewat Cari Lokasi.' },
        { at: 7.0, title: 'Pilih kondisi trotoar', body: 'Jalur terhalang, keparahan 4, dan ditandai sebagai hambatan disabilitas.', tags: ['×1,5 penalti'] },
        { at: 12.9, title: 'Validasi di HP', body: 'Aturannya sama dengan skema Zod di backend. Deskripsi dibatasi 500 karakter.', tags: ['Zod', '50/500'] },
        { at: 16.4, title: 'Tinjau dan kirim', body: 'Ringkasan laporan muncul dulu sebelum dikirim.' },
      ]}
      cam={[
        { t: 0, ...R },
        { t: 0.5 },
        { t: 1.2, ...focus(195, 140, 1.45, R.x, 470), ry: -9 },
        { t: 3.2 },
        { t: 4.3, ...focus(195, 490, 1.45, R.x, 560), ry: -14, rx: 6 },
        { t: 6.6 },
        { t: 7.4, ...R, ry: -16, rx: 3 },
        { t: 8.3, ...focus(195, 430, 1.25, R.x), ry: -10 },
        { t: 10.5 },
        { t: 11.2, ...R, ry: -20 },
        { t: 12.8 },
        { t: 13.6, ...focus(195, 520, 1.4, R.x), ry: -10, rz: 1.5 },
        { t: 16.0 },
        { t: 16.8, ...focus(195, 660, 1.35, R.x, 640), ry: -13, rx: 9, rz: 0 },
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
  const dialog = tr(frame, fps, 0.3, 0.3) * (1 - tr(frame, fps, 2.6, 0.25));
  const push = tr(frame, fps, 2.85, 0.5);
  const detailScroll = interpolate(t, [5.6, 6.4], [0, maxScroll('F04')], { ...CLAMP, easing: EASE });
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
      screen={
        <Push p={push}
          from={
            <>
              <LaporForm scroll={LAPOR_END} jalur={1} berat={1} sw={1} />
              <Dialog id="D02" p={dialog} />
            </>
          }
          to={<Scroll id="F04" scroll={detailScroll} />}
        />
      }
      mock={<Tap x={296} y={532} progress={prog(frame, 1.9 * fps, 2.7 * fps)} />}
      overlay={<Highlight x={16} y={onScreen(746, maxScroll('F04'))} w={358} h={228} progress={hl(frame, fps, 6.3, 7.3)} />}
      breakouts={[{ from: 3.6, to: 5.6, rect: [16, 96, 358, 68], dx: 330, dy: 40, z: 220, k: 1.4, label: 'Respons 201' }]}
      steps={[
        { at: 0, title: 'Tinjau, lalu kirim', body: 'Ringkasan muncul dulu: kategori, keparahan, titik, dan status awal.' },
        { at: 3.0, title: 'Laporan tersimpan', body: 'Status Menunggu verifikasi 0/2, berlaku 7 hari. Pelapor tidak bisa memvalidasi laporannya sendiri.' },
      ]}
      hideText={[7.0, 99]}
      face={[{ t: 6.8 }, { t: 7.8, x: 100, y: 736, w: 480 }]}
      cam={[
        { t: 0, ...R },
        { t: 0.5 },
        { t: 1.0, ...focus(195, 430, 1.3, R.x), ry: -9 },
        { t: 2.7 },
        { t: 3.4, ...R, ry: -20 },
        { t: 5.5 },
        { t: 6.2, ...focus(195, 650, 1.2, R.x, 600), ry: -12, rx: 5 },
        { t: 6.9 },
        { t: 7.8, x: 1610, y: 548, s: 0.78, ry: -18, rx: 3, rz: 0 },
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
