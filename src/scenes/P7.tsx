import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card, Chip } from '../components/Brutal';
import { Pip } from '../components/Pip';
import { GuideTag } from '../components/VoNote';
import { C, FONT, MONO } from '../theme';

type Feedback = {
  name: string;
  meta: string;
  method: string;
  endpoint: string;
  facts: string[];
  good: string[];
  hard: string[];
  idea: string[];
  first: { id: string; who: string };
  second: { id: string; who: string };
};

const GROUPS = [
  { key: 'good', title: 'Sudah baik', bg: C.successSoft, d: 2 },
  { key: 'hard', title: 'Menyulitkan saat integrasi', bg: C.dangerSoft, d: 12 },
  { key: 'idea', title: 'Usulan', bg: C.amberSoft, d: 23 },
] as const;

const FeedbackScene: React.FC<{ f: Feedback }> = ({ f }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const doc = pop(frame, fps, 0.3 * fps);
  const half = Math.round(durationInFrames / 2);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: 80, top: 170, width: 680, opacity: doc, translate: `0px ${(1 - doc) * 40}px`, fontFamily: FONT }}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ backgroundColor: C.navy, color: C.cream, padding: '20px 26px' }}>
            <div style={{ fontSize: 46, fontWeight: 800 }}>{f.name}</div>
            <div style={{ fontSize: 24, opacity: 0.85, marginTop: 2 }}>{f.meta}</div>
          </div>
          <div style={{ padding: '20px 26px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Chip size={22} bg={f.method === 'GET' ? C.info : C.success} color="#fff">{f.method}</Chip>
              <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700 }}>{f.endpoint}</span>
            </div>
            {f.facts.map((x) => <div key={x} style={{ fontSize: 24, color: C.muted, marginTop: 10 }}>• {x}</div>)}
          </div>
        </Card>
      </div>
      <GuideTag text="ringkasan dokumen mitra · bisa diganti tangkapan layar dokumen aslinya" style={{ left: 80, top: 600 }} />
      {GROUPS.map((g, gi) => {
        const p = pop(frame, fps, g.d * fps);
        const items = f[g.key];
        return (
          <div key={g.key} style={{ position: 'absolute', left: 840, top: 170 + gi * 260, width: 1000, opacity: p, translate: `${(1 - p) * 50}px 0px`, fontFamily: FONT }}>
            <Card style={{ padding: '18px 26px', height: 226, boxSizing: 'border-box' }} bg={g.bg}>
              <div style={{ fontSize: 34, fontWeight: 800 }}>{g.title}</div>
              {items.map((it, ii) => {
                const q = pop(frame, fps, (g.d + 1 + ii * 2.5) * fps);
                return <div key={it} style={{ fontSize: 27, marginTop: 8, lineHeight: 1.25, opacity: q, translate: `${(1 - q) * 20}px 0px` }}>• {it}</div>;
              })}
            </Card>
          </div>
        );
      })}
      <Sequence durationInFrames={half} name={`PiP ${f.first.who}`}>
        <Pip id={f.first.id} who={f.first.who} title={`${f.first.who}: tanggapan untuk ${f.name}`} x={80} y={660} w={540} />
      </Sequence>
      <Sequence from={half} name={`PiP ${f.second.who}`}>
        <Pip id={f.second.id} who={f.second.who} title={`${f.second.who}: tanggapan untuk ${f.name}`} x={80} y={660} w={540} />
      </Sequence>
    </Backdrop>
  );
};

/** 7.1 Untuk BerangkatPas */
export const S7_1: React.FC = () => (
  <FeedbackScene
    f={{
      name: 'BerangkatPas', meta: 'K02 · OpenAPI 3.0.3 · v1.2.0', method: 'POST', endpoint: '/api/v1/recommendations/preview',
      facts: ['X-API-Key, server ke server', 'Rate limit 5 r/s, burst 10', 'Respons: departAt, totalMinutes, sourceStatus'],
      good: ['Endpoint preview stateless, cukup satu POST tanpa akun', 'sourceStatus jujur: available, stale, unavailable', 'Cache rute 30 hari dan cuaca 6 jam saat penyedia gangguan'],
      hard: ['Rate limit dijawab 503, sama dengan ROUTE_UNAVAILABLE', 'Format error berbeda dari StepSafe dan CuliNear', 'Rute baru mengantre ke OSRM, timeout perlu 8 sampai 10 detik'],
      idea: ['Jawab rate limit dengan 429 dan Retry-After', 'Parameter kecepatan jalan untuk pengguna kursi roda dan lansia', 'bufferMinutes yang bisa diatur di endpoint preview'],
      first: { id: 'th-7-1-evan', who: 'Evan' }, second: { id: 'th-7-1-satria', who: 'Satria' },
    }}
  />
);

/** 7.2 Untuk CuliNear */
export const S7_2: React.FC = () => (
  <FeedbackScene
    f={{
      name: 'CuliNear', meta: 'K02 The Deadliners · OpenAPI 3.0.3 · v1.1.0', method: 'GET', endpoint: '/api/partner/tempat',
      facts: ['X-API-Key per kelompok', 'Rate limit 10 r/s per kunci, burst 20', 'Respons: nama, jenis, lat, lng, fasilitas_khusus'],
      good: ['Ulasan berpersona, termasuk pengguna disabilitas', 'fasilitas_khusus: ramp, akses kursi roda, toilet luas, lift', 'Jalur partner hanya GET, rate limit per kunci'],
      hard: ['Dua bentuk error dalam satu API', 'Tidak ada pencarian jarak, jadi kami hitung Haversine sendiri', 'Server tanpa cache dan data tempat masih fiktif'],
      idea: ['Satu format error untuk semua jalur', 'Parameter lat, lng, dan radius di /partner/tempat', 'Data tempat nyata di sekitar kampus untuk uji lintas kelompok'],
      first: { id: 'th-7-2-satria', who: 'Satria' }, second: { id: 'th-7-2-evan', who: 'Evan' },
    }}
  />
);
