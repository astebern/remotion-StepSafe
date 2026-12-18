import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card, Chip } from '../components/Brutal';
import { Callout } from '../components/Callout';
import { CodePanel } from '../components/CodePanel';
import { Highlight, Phone, phonePt, Tap } from '../components/Phone';
import { ShootPlaceholder } from '../components/Placeholder';
import { VoNote } from '../components/VoNote';
import { kerbAndPhone, overShoulderPhone } from '../sketches';
import { C, FONT } from '../theme';

const Framed: React.FC<{ x: number; y: number; w: number; h: number; p: number; children: React.ReactNode }> = ({ x, y, w, h, p, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, translate: `0px ${(1 - p) * 50}px` }}>
    <div style={{ position: 'absolute', inset: 0, border: `6px solid ${C.ink}`, borderRadius: 28, overflow: 'hidden', boxShadow: `14px 14px 0 ${C.ink}` }}>{children}</div>
  </div>
);

/** 3.1 Buka aplikasi di lokasi */
export const S3_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PX = 1350, PY = 140, PH = 790;
  const splash = interpolate(frame, [3 * fps, 3.5 * fps], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const btn = phonePt(PX, PY, PH, 195, 728);
  return (
    <Backdrop>
      <Framed x={80} y={170} w={1180} h={760} p={pop(frame, fps, 0)}>
        <ShootPlaceholder id="lapor-ots" kind="footage" width={1168} height={748} sketch={overShoulderPhone} title="Over-shoulder: Satria membuka APK di trotoar"
          shot="Dari belakang bahu kiri Satria, HP di sepertiga kanan frame, trotoar rusak terlihat di latar. Rekam layar HP bersamaan." />
      </Framed>
      <div style={{ position: 'absolute', left: PX, top: PY, opacity: pop(frame, fps, 0.4 * fps), translate: `0px ${(1 - pop(frame, fps, 0.4 * fps)) * 80}px` }}>
        <Phone screen="login.png" recId="rec-3-1-login" height={PH}>
          <Img src={staticFile('screens/splash.png')} style={{ position: 'absolute', inset: 0, width: 390, height: 844, opacity: splash }} />
          <Tap x={195} y={728} progress={prog(frame, 5.6 * fps, 6.4 * fps)} />
        </Phone>
      </div>
      <Callout x={btn[0]} y={btn[1]} lx={790} ly={560} width={500} side="right" delay={6.4 * fps} title="Token JWT di SecureStore" body="Disimpan terenkripsi di HP, dikirim sebagai Authorization: Bearer" />
      <div style={{ position: 'absolute', left: 120, top: 210, opacity: pop(frame, fps, 9.5 * fps), translate: `0px ${(1 - pop(frame, fps, 9.5 * fps)) * 30}px` }}>
        <Card style={{ padding: '18px 26px', width: 620 }}>
          <div style={{ fontSize: 34, fontWeight: 800 }}>Token kedaluwarsa (401)?</div>
          <div style={{ fontSize: 28, color: C.muted, marginTop: 6, lineHeight: 1.3 }}>Aplikasi keluar otomatis ke layar Masuk. Draf laporan tetap aman.</div>
        </Card>
      </div>
      <VoNote who="Satria" text="membuka aplikasi di lokasi, login JWT, token di SecureStore" />
    </Backdrop>
  );
};

/** 3.2 Peta dan skor area */
export const S3_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PX = 180, PY = 120, PH = 820;
  const P = (nx: number, ny: number) => phonePt(PX, PY, PH, nx, ny);
  const pin = P(195, 272), ring = P(195, 190), score = P(78, 678), tab = P(300, 805);
  const nav = pop(frame, fps, 12.5 * fps);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: PX, top: PY, opacity: pop(frame, fps, 0), translate: `0px ${(1 - pop(frame, fps, 0)) * 80}px` }}>
        <Phone screen="peta.png" recId="rec-3-2-peta" height={PH}>
          <Highlight x={175} y={245} w={40} h={50} radius={25} progress={prog(frame, 1.6 * fps, 2.2 * fps) * (1 - prog(frame, 3.8 * fps, 4.2 * fps))} />
          <Highlight x={20} y={622} w={350} h={112} progress={prog(frame, 7 * fps, 7.6 * fps) * (1 - prog(frame, 9.8 * fps, 10.2 * fps))} />
          <Highlight x={0} y={765} w={390} h={70} radius={8} progress={prog(frame, 10 * fps, 10.6 * fps) * (1 - prog(frame, 12.3 * fps, 12.7 * fps))} />
        </Phone>
      </div>
      <Callout x={pin[0]} y={pin[1]} lx={760} ly={170} width={500} delay={1.5 * fps} title="Titik area dari GPS" body="Izin lokasi ditolak? Titik awal Kampus ITB Ganesha" />
      <Callout x={ring[0]} y={ring[1]} lx={760} ly={370} width={500} delay={4 * fps} title="Radius 500 m" body="Pilihan 250, 500, 1000, 2000 m, dikirim saat jari dilepas" />
      <Callout x={score[0]} y={score[1]} lx={760} ly={570} width={500} delay={7 * fps} title="Skor 56 · Cukup" body="Walkability Index dari laporan terverifikasi di radius ini" />
      <Callout x={tab[0]} y={tab[1]} lx={760} ly={770} width={500} delay={10 * fps} title="Lima tab" body="Peta, Ringkasan, Lapor, Tujuan, Profil" />
      <div style={{ position: 'absolute', left: 1330, top: 200, width: 520, opacity: nav, translate: `${(1 - nav) * 60}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: 28 }}>
          <div style={{ fontSize: 36, fontWeight: 800 }}>Struktur navigasi</div>
          <div style={{ marginTop: 18, border: `4px solid ${C.ink}`, borderRadius: 18, padding: 16, backgroundColor: C.surface }}>
            <div style={{ fontSize: 26, fontWeight: 800 }}>Native stack</div>
            <div style={{ marginTop: 10, border: `4px solid ${C.ink}`, borderRadius: 14, padding: 12, backgroundColor: C.amberSoft }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>Bottom tab</div>
              <div style={{ fontSize: 22, marginTop: 4, color: C.muted }}>Peta · Ringkasan · Lapor · Tujuan · Profil</div>
            </div>
            <div style={{ fontSize: 22, marginTop: 10, color: C.muted }}>+ Detail Laporan, Detail Tujuan, Cari Lokasi</div>
          </div>
          <div style={{ marginTop: 18, fontSize: 26, fontWeight: 700 }}>AreaContext</div>
          <div style={{ fontSize: 24, color: C.muted, lineHeight: 1.3 }}>Titik dan radius dipakai bersama oleh Peta, Ringkasan, dan Tujuan.</div>
        </Card>
      </div>
      <VoNote who="Satria" text="peta, radius, skor area, struktur navigasi stack dan tab" />
    </Backdrop>
  );
};

const CATS = ['Paving rusak', 'Tidak ada ramp', 'Terhalang', 'Kondisi baik'];

/** 3.3 Isi laporan */
export const S3_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PX = 1040, PY = 120, PH = 820;
  const P = (nx: number, ny: number) => phonePt(PX, PY, PH, nx, ny);
  const banner = P(30, 145), coord = P(40, 575), send = P(110, 715);
  const formP = pop(frame, fps, 2.5 * fps);
  const sel = frame > 4.2 * fps;
  const sev = Math.floor(interpolate(frame, [5.5 * fps, 7.5 * fps], [0, 4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const check = frame > 9 * fps;
  const err = frame > 11 * fps && frame < 14.5 * fps;
  return (
    <Backdrop>
      <Framed x={80} y={160} w={880} h={420} p={pop(frame, fps, 0)}>
        <ShootPlaceholder id="lapor-kerb" kind="footage" width={868} height={408} sketch={kerbAndPhone} title="Kerb tanpa ramp di samping HP" shot="Tangan Satria menunjuk kerb tanpa ramp, lalu mengisi form di HP." compact />
      </Framed>
      <div style={{ position: 'absolute', left: 80, top: 625, width: 880, opacity: formP, translate: `0px ${(1 - formP) * 50}px`, fontFamily: FONT }}>
        <Card style={{ padding: '22px 28px' }}>
          <div style={{ fontSize: 34, fontWeight: 800 }}>2. Kondisi trotoar</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
            {CATS.map((c) => (
              <Chip key={c} size={24} bg={c === 'Tidak ada ramp' && sel ? C.amber : c === 'Kondisi baik' ? C.successSoft : C.card}>{c === 'Tidak ada ramp' && sel ? '✓ ' : ''}{c}</Chip>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 16 }}>
            <div style={{ fontSize: 26, fontWeight: 700, width: 170 }}>Keparahan</div>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{ width: 44, height: 44, borderRadius: 22, border: `4px solid ${C.ink}`, backgroundColor: i <= sev ? C.amber : C.card, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22 }}>{i}</div>
            ))}
            <div style={{ marginLeft: 20, display: 'flex', alignItems: 'center', gap: 10, fontSize: 26, fontWeight: 700 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, border: `4px solid ${C.ink}`, backgroundColor: check ? C.amber : C.card, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{check ? '✓' : ''}</div>
              Hambatan disabilitas
            </div>
          </div>
          <div style={{ marginTop: 14, border: `4px solid ${err ? C.danger : C.ink}`, borderRadius: 14, padding: '10px 16px', fontSize: 24, color: C.muted, backgroundColor: err ? C.dangerSoft : C.card }}>
            {err ? 'Deskripsi terlalu panjang (maksimal 500 karakter)' : 'Tidak ada ramp di sisi timur gerbang, kerb sekitar 20 cm.'}
          </div>
        </Card>
      </div>
      <div style={{ position: 'absolute', left: PX, top: PY, opacity: pop(frame, fps, 0.3 * fps) }}>
        <Phone screen="lapor.png" recId="rec-3-3-lapor" height={PH}>
          <Highlight x={20} y={112} w={350} h={64} progress={prog(frame, 1 * fps, 1.5 * fps) * (1 - prog(frame, 4 * fps, 4.4 * fps))} />
          <Highlight x={20} y={548} w={350} h={56} progress={prog(frame, 12 * fps, 12.5 * fps) * (1 - prog(frame, 15 * fps, 15.4 * fps))} />
          <Tap x={195} y={715} progress={prog(frame, 17.5 * fps, 18.4 * fps)} />
        </Phone>
      </div>
      <Callout x={banner[0] + 320} y={banner[1]} lx={1500} ly={160} width={360} delay={1 * fps} title="Draf tersimpan" body="Tidak hilang walau aplikasi ditutup" />
      <Callout x={coord[0] + 310} y={coord[1]} lx={1500} ly={470} width={360} delay={12 * fps} title="Koordinat GPS" body="Atau pilih lewat Cari Lokasi" />
      <Callout x={send[0] + 170} y={send[1]} lx={1500} ly={740} width={360} delay={16.5 * fps} title="Validasi di HP" body="Aturannya sama dengan skema Zod di backend" />
      <VoNote who="Satria" text="mengisi form, validasi form, draf otomatis" />
    </Backdrop>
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
  const PX = 120, PY = 140, PH = 790;
  const toPeta = interpolate(frame, [2.6 * fps, 3.0 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const drop = pop(frame, fps, 3.2 * fps, 12);
  const toast = pop(frame, fps, 3.8 * fps);
  const hl = frame < 9.5 * fps ? [1, 2] as [number, number] : [15, 15] as [number, number];
  const hlOp = prog(frame, 6 * fps, 6.5 * fps);
  const chips = [
    { t: 'TIMEOUT 10 detik', d: 6.5 },
    { t: '401 → keluar otomatis', d: 10 },
    { t: '429 / 530 → pesan jelas + data tersimpan', d: 12.5 },
  ];
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: PX, top: PY, opacity: pop(frame, fps, 0) }}>
        <Phone screen="lapor.png" recId="rec-3-4-kirim" height={PH}>
          <Tap x={195} y={715} progress={prog(frame, 1 * fps, 1.9 * fps)} />
          <div style={{ position: 'absolute', inset: 0, opacity: toPeta }}>
            <Img src={staticFile('screens/peta.png')} style={{ width: 390, height: 844 }} />
            <div style={{ position: 'absolute', left: 232, top: 222 + (1 - drop) * -120, opacity: drop }}>
              <svg width={44} height={58} viewBox="0 0 44 58"><path d="M22 56 C8 38 3 30 3 21 a19 19 0 1 1 38 0 C41 30 36 38 22 56 Z" fill={C.amberDark} stroke={C.ink} strokeWidth={3} /><circle cx={22} cy={21} r={7} fill="#fff" /></svg>
            </div>
            <div style={{ position: 'absolute', left: 16, top: 60, width: 358, opacity: toast, translate: `0px ${(1 - toast) * -30}px`, backgroundColor: C.card, border: `3px solid ${C.ink}`, borderRadius: 14, boxShadow: `4px 4px 0 ${C.ink}`, padding: '10px 14px', fontFamily: FONT }}>
              <div style={{ fontSize: 17, fontWeight: 800 }}>Laporan terkirim</div>
              <div style={{ fontSize: 14, color: C.muted, marginTop: 2 }}>Menunggu verifikasi 0/2 · berlaku 7 hari</div>
            </div>
          </div>
        </Phone>
      </div>
      <CodePanel file="frontend/src/services/ApiService.ts (dipersingkat)" code={API_CODE} width={1180} height={700} fontSize={22} highlight={hl} highlightOpacity={hlOp} reveal={prog(frame, 4.5 * fps, 6 * fps)} style={{ left: 640, top: 150, opacity: pop(frame, fps, 4.2 * fps) }} />
      <div style={{ position: 'absolute', left: 640, top: 880, display: 'flex', gap: 16 }}>
        {chips.map((c) => {
          const p = pop(frame, fps, c.d * fps);
          return <div key={c.t} style={{ opacity: p, translate: `0px ${(1 - p) * 20}px` }}><Chip size={26}>{c.t}</Chip></div>;
        })}
      </div>
      <VoNote who="Satria" text="ApiService: timeout, kode error, logout otomatis saat 401" />
    </Backdrop>
  );
};

void AbsoluteFill;
