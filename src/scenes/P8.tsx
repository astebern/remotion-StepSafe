import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card, Chip } from '../components/Brutal';
import { Empty, Loading } from '../components/MockScreens';
import { Phone } from '../components/Phone';
import { Pip } from '../components/Pip';
import { Terminal, TermLine } from '../components/Terminal';
import { GuideTag, VoNote } from '../components/VoNote';
import { C, FONT } from '../theme';

const FILES = ['ApiService.test.ts', 'IntegrationService.test.ts', 'ScoreCard.test.tsx', 'animatedLogo.test.tsx', 'authScreen.test.tsx', 'brandTabBar.test.tsx', 'choiceChips.test.tsx', 'destinationScreens.test.tsx', 'destinations.test.ts', 'domainRules.test.ts', 'geocoding.test.tsx', 'insightScreen.test.tsx', 'mapUi.test.tsx', 'osmMap.test.ts', 'profileAccountCard.test.tsx', 'radiusSlider.test.tsx', 'splashReplay.test.tsx', 'useMinimumDuration.test.ts', 'useRemoteData.test.ts', 'validators.test.ts'];
const JEST: TermLine[] = [
  { text: '$ npm test', at: 15, typed: true, color: '#F5A30F' },
  { text: '> jest', at: 40, color: '#8F8A80' },
  ...FILES.map((f, i) => ({ text: ` PASS  __tests__/${f}`, at: 60 + i * 9, color: '#9FD9A8' })),
  { text: '', at: 60 + 20 * 9 },
  { text: 'Test Suites: 20 passed, 20 total', at: 60 + 21 * 9, bold: true },
  { text: 'Tests:       171 passed, 171 total', at: 60 + 22 * 9, bold: true, color: '#9FD9A8' },
];
const COVER = [
  { t: 'ApiService', b: '401, 429, 530, timeout, jaringan putus', d: 9 },
  { t: 'IntegrationService', b: 'live, cached, stale_cache, unavailable', d: 10.5 },
  { t: 'Validator form', b: 'sama dengan skema Zod backend', d: 12 },
  { t: 'Layar dan komponen', b: 'Testing Library, fetch di-mock', d: 13.5 },
];

/** 8.1 171 test lulus */
export const S8_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Backdrop>
      <Terminal title="satria@laptop: StepSafe/frontend" lines={JEST} width={1220} height={760} fontSize={25} style={{ left: 80, top: 170, opacity: pop(frame, fps, 0) }} />
      <GuideTag text="output dibuat ulang dari repo · ganti rekaman asli (rec-8-1-jest)" style={{ left: 100, top: 950 }} />
      <div style={{ position: 'absolute', left: 1360, top: 170, width: 480, fontFamily: FONT, opacity: pop(frame, fps, 8.5 * fps) }}>
        <Card style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 32, fontWeight: 800 }}>Yang diuji</div>
          {COVER.map((c) => {
            const p = pop(frame, fps, c.d * fps);
            return (
              <div key={c.t} style={{ marginTop: 12, borderTop: `3px solid ${C.divider}`, paddingTop: 10, opacity: p, translate: `${(1 - p) * 20}px 0px` }}>
                <div style={{ fontSize: 26, fontWeight: 800 }}>{c.t}</div>
                <div style={{ fontSize: 22, color: C.muted }}>{c.b}</div>
              </div>
            );
          })}
        </Card>
      </div>
      <Pip id="th-8-satria" who="Satria" title="Satria: hasil Jest" x={1470} y={770} w={360} delay={0.5 * fps} />
    </Backdrop>
  );
};

const TC = [
  ['TC-01', 'GET /api/health dari internet', '200 · 0,27 dtk'],
  ['TC-02', '/api/walkability tanpa JWT atau API key', '401'],
  ['TC-03', '/api/walkability dengan API key mitra', '200 · 1,11 dtk'],
  ['TC-04', 'Validasi diri sendiri, lalu 2 konfirmasi', 'sesuai konsensus'],
  ['TC-05', '/trip-plan saat StepSafe dan BerangkatPas aktif', '200'],
  ['TC-06', 'Integrasi saat STB CuliNear offline', '200 · fallback'],
  ['TC-07', 'STB utama dimatikan 30 detik', 'failover + failback'],
];
const NFR = [
  { big: '0,27 dtk', small: '/api/health · target ≤ 2 dtk', d: 10 },
  { big: '1,11 dtk', small: '/api/walkability', d: 11 },
  { big: '77,82 MiB', small: 'dari batas 576 MB', d: 12 },
  { big: '± 20 dtk', small: 'failover ke VM Argos', d: 13 },
];

/** 8.2 Uji fungsional dan NFR */
export const S8_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: 80, top: 150, width: 1760, fontFamily: FONT, opacity: pop(frame, fps, 0.2 * fps) }}>
        <Card style={{ padding: '10px 0', overflow: 'hidden' }}>
          {TC.map((r, i) => {
            const p = pop(frame, fps, (1 + i * 1) * fps);
            return (
              <div key={r[0]} style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '12px 30px', borderTop: i ? `3px solid ${C.divider}` : undefined, opacity: p, translate: `${(1 - p) * 30}px 0px` }}>
                <div style={{ width: 130, fontSize: 30, fontWeight: 800 }}>{r[0]}</div>
                <div style={{ flex: 1, fontSize: 30 }}>{r[1]}</div>
                <div style={{ width: 300, fontSize: 26, color: C.muted, textAlign: 'right' }}>{r[2]}</div>
                <Chip size={24} bg={C.successSoft}>Pass</Chip>
              </div>
            );
          })}
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 80, top: 770, width: 1760, display: 'flex', gap: 24 }}>
        {NFR.map((n) => {
          const p = pop(frame, fps, n.d * fps);
          return (
            <div key={n.big} style={{ flex: 1, opacity: p, translate: `0px ${(1 - p) * 30}px` }}>
              <Card style={{ padding: '16px 22px' }} bg={C.amberSoft}>
                <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1 }}>{n.big}</div>
                <div style={{ fontSize: 24, color: C.muted, marginTop: 6 }}>{n.small}</div>
              </Card>
            </div>
          );
        })}
      </div>
      <VoNote who="Evan" text="uji fungsional TC-01 sampai TC-07 dan hasil NFR dari laporan Bab VI" bottom={20} />
    </Backdrop>
  );
};

const STATES = [
  { label: 'Memuat', screen: '', node: <Loading /> },
  { label: 'Berhasil', screen: 'detail-tujuan.png', node: null },
  { label: 'Kosong', screen: '', node: <Empty /> },
  { label: 'Galat', screen: 'mitra-mati.png', node: null },
];

/** 8.3 Semua kondisi layar */
export const S8_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Backdrop>
      {STATES.map((s, i) => {
        const p = pop(frame, fps, (0.3 + i * 0.4) * fps);
        return (
          <div key={s.label} style={{ position: 'absolute', left: 150 + i * 430, top: 170, opacity: p, translate: `0px ${(1 - p) * 60}px` }}>
            <Phone screen={s.screen} height={620} showTag={false}>{s.node}</Phone>
            <div style={{ marginTop: 34, textAlign: 'center' }}><Chip size={34} bg={i === 3 ? C.dangerSoft : i === 1 ? C.successSoft : C.card}>{s.label}</Chip></div>
          </div>
        );
      })}
      <GuideTag text="memuat dan kosong digambar ulang · ganti rekaman APK" style={{ left: 150, top: 120 }} />
      <VoNote who="Satria" text="setiap layar punya kondisi memuat, berhasil, kosong, dan galat" bottom={24} />
    </Backdrop>
  );
};
