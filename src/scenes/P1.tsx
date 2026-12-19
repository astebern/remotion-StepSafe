import React from 'react';
import { AbsoluteFill, Easing, Img, Interactive, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Chip } from '../components/Brutal';
import { Logo } from '../components/Logo';
import { BackWalker, Emote, HazardOutline, perspective, WheelchairSide } from '../components/Actors';
import { FilmLook, interp, PhotoShot, PlaceTag } from '../components/PhotoShot';
import { bodyAt, GaneshaScene } from '../components/Ganesha';
import { C, FONT } from '../theme';

/** 1.1 Kampus ITB Ganesha */
export const S1_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <PhotoShot src="gerbang.jpg" w={1920} h={1080} cam={[{ t: 0, cx: 960, cy: 540, zw: 1920 }, { t: 5, cx: 1010, cy: 470, zw: 1640 }]} />
      <FilmLook />
      <PlaceTag text="Jl. Ganesha, Bandung" p={pop(frame, fps, 0.8 * fps)} />
    </AbsoluteFill>
  );
};

/** Empat hambatan, tiap foto dari sekitar ITB dengan aktor motion graphic. */
const HAZARD_LEN = 96;
const HAZARD_OVERLAP = 12;
const HAZARDS = [
  { label: 'Tidak ada jalur pemandu', icon: 'walk' },
  { label: 'Jalur terhalang', icon: 'hand-left' },
  { label: 'Penerangan kurang', icon: 'bulb' },
  { label: 'Tidak ada ramp', icon: 'accessibility' },
] as const;

const HazardShot: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const h = HAZARDS[index];
  const chip = pop(frame, fps, 8);
  let shot: React.ReactNode = null;
  if (index === 0) {
    // Jalan dalam kampus dari gerbang: tidak ada ubin pemandu. Tunanetra berjalan menjauh.
    const HZ = 485;
    const pos = perspective({ x: 1010, y: 1290, h: bodyAt(1290, HZ) }, { x: 975, y: 820 }, HZ, interp(t, [0, 3.3], [0, 1]));
    shot = (
      <PhotoShot src="jalan-kampus.jpg" w={1920} h={2112} cam={[{ t: 0, cx: 960, cy: 780, zw: 1920 }, { t: 3.3, cx: 965, cy: 735, zw: 1760 }]}>
        {(tt) => (
          <>
            <BackWalker x={pos.x} y={pos.y} h={pos.h} phase={tt * 6} cane look={{ shirt: '#F5A30F', pants: '#13233A', shoe: '#2B2B2B' }} />
            <Emote x={pos.x} y={pos.y - pos.h * 1.03} size={pos.h * 0.26} p={pop(frame, fps, 1.7 * fps, 12)} mark="?" />
          </>
        )}
      </PhotoShot>
    );
  } else if (index === 1) {
    shot = (
      <PhotoShot src="ganesha.jpg" w={1920} h={3412} cam={[{ t: 0, cx: 1000, cy: 2260, zw: 1920 }, { t: 3.3, cx: 1080, cy: 2230, zw: 1720 }]}>
        {(tt) => <GaneshaScene t={tt} outline={pop(frame, fps, 0.5 * fps)} emote={pop(frame, fps, 1.9 * fps, 12)} />}
      </PhotoShot>
    );
  } else if (index === 2) {
    // Plaza terowongan di malam hari: hanya cahaya senter ponsel.
    const pos = perspective({ x: 940, y: 1530, h: 330 }, { x: 955, y: 1120 }, 150, interp(t, [0, 3.3], [0, 1]));
    shot = (
      <PhotoShot src="terowongan-malam.jpg" w={1920} h={1963} cam={[{ t: 0, cx: 960, cy: 1000, zw: 1920 }, { t: 3.3, cx: 960, cy: 960, zw: 1740 }]}>
        {(tt) => <BackWalker x={pos.x} y={pos.y} h={pos.h} phase={tt * 6.4} phone night look={{ shirt: '#5B6B7A', pants: '#2B2F36', backpack: '#F5A30F', shoe: '#2B2B2B' }} />}
      </PhotoShot>
    );
  } else {
    // Tangga CC Barat: kursi roda berhenti di kaki tangga.
    const u = interp(t, [0, 2.1], [0, 1]);
    const e = 1 - Math.pow(1 - u, 2.4);
    const x = 330 + (1300 - 330) * e;
    const y = 1046 + (1010 - 1046) * e;
    const hh = 236 + (226 - 236) * e;
    const dist = (x - 330) / (hh / 100);
    shot = (
      <PhotoShot src="cc-barat.jpg" w={1920} h={1080} cam={[{ t: 0, cx: 1000, cy: 650, zw: 1560 }, { t: 3.3, cx: 1180, cy: 660, zw: 1440 }]}>
        {(tt) => (
          <>
            <HazardOutline d="M 1388 982 L 1700 846 L 1920 840 L 1920 1080 L 1760 1080 Z" p={pop(frame, fps, 1.6 * fps)} t={tt} width={7} />
            <WheelchairSide x={x} y={y} h={hh} dist={dist} push={dist / 55} look={{ shirt: '#F5A30F', pants: '#13233A', shoe: '#2B2B2B' }} />
            <Emote x={x - 2} y={y - hh * 0.92} size={hh * 0.34} p={pop(frame, fps, 2.2 * fps, 12)} mark="?" />
          </>
        )}
      </PhotoShot>
    );
  }
  return (
    <AbsoluteFill>
      {shot}
      <FilmLook />
      <div style={{ position: 'absolute', right: 90, top: 90, opacity: chip, translate: `${(1 - chip) * 40}px 0px` }}>
        <Chip size={40} bg={C.card}>
          <Img src={staticFile(`icons/${h.icon}.svg`)} style={{ width: 40, height: 40 }} />
          {h.label}
        </Chip>
      </div>
    </AbsoluteFill>
  );
};

/** 1.2 Hambatan satu per satu, berpindah dengan geser cepat dan blur gerak */
export const S1_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const step = HAZARD_LEN - HAZARD_OVERLAP;
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, overflow: 'hidden' }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        {HAZARDS.map((_, i) => {
          const local = frame - i * step;
          const inT = interpolate(local, [0, HAZARD_OVERLAP], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const outT = interpolate(local, [HAZARD_LEN - HAZARD_OVERLAP, HAZARD_LEN], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const b = 40 * Math.sin(Math.PI * (i > 0 ? inT : 1)) + 40 * Math.sin(Math.PI * (i < HAZARDS.length - 1 ? outT : 0));
          return (
            <filter key={i} id={`whip${i}`} x="-5%" y="0%" width="110%" height="100%">
              <feGaussianBlur stdDeviation={`${b.toFixed(2)} 0`} />
            </filter>
          );
        })}
      </svg>
      {HAZARDS.map((h, i) => {
        const local = frame - i * step;
        if (local < 0 || local >= HAZARD_LEN) return null;
        const e = Easing.bezier(0.65, 0, 0.35, 1);
        const inT = i > 0 ? interpolate(local, [0, HAZARD_OVERLAP], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e }) : 1;
        const outT = i < HAZARDS.length - 1 ? interpolate(local, [HAZARD_LEN - HAZARD_OVERLAP, HAZARD_LEN], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e }) : 0;
        const x = (1 - inT) * width - outT * width;
        const blurring = (i > 0 && local < HAZARD_OVERLAP) || (i < HAZARDS.length - 1 && local >= HAZARD_LEN - HAZARD_OVERLAP);
        return (
          <Sequence key={h.label} from={i * step} durationInFrames={HAZARD_LEN} name={h.label} layout="none">
            <AbsoluteFill style={{ translate: `${x}px 0px`, filter: blurring ? `url(#whip${i})` : undefined }}>
              <HazardShot index={i} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/** 1.3 Pertanyaan di layar */
export const S1_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = ['Trotoar', 'ini', 'bisa', 'dilewati'];
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <PhotoShot src="ganesha.jpg" w={1920} h={3412} cam={[{ t: 0, cx: 1000, cy: 2330, zw: 1920 }, { t: 5.5, cx: 1000, cy: 2200, zw: 1920 }]} />
      </div>
      <AbsoluteFill style={{ backgroundColor: 'rgba(17,17,17,0.55)' }} />
      <div style={{ position: 'absolute', left: 170, top: 250, width: 1700, fontFamily: FONT, fontWeight: 800, fontSize: 118, lineHeight: 1.1, color: '#FFF6E5' }}>
        {words.map((w, i) => {
          const p = pop(frame, fps, 8 + i * 7, 18);
          return (
            <span key={w} style={{ display: 'inline-block', marginRight: 28, opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }), translate: `0px ${(1 - p) * 60}px` }}>
              {w}
            </span>
          );
        })}
        <br />
        <Interactive.Span
          name="Sorotan kursi roda"
          style={{
            display: 'inline-block', backgroundColor: '#F5A30F', color: '#111111', padding: '0px 26px', borderRadius: 18, marginTop: 22, fontSize: 150,
            rotate: interpolate(frame, [1.3 * fps, 1.8 * fps], ['-6deg', '-2deg'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            scale: interpolate(frame, [1.3 * fps, 1.8 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({ damping: 12 }), output: 'perceptual-scale' }),
          }}
        >
          kursi roda?
        </Interactive.Span>
      </div>
      <Interactive.Div
        name="Subjudul"
        style={{
          position: 'absolute', left: 176, top: 700, fontFamily: FONT, fontWeight: 600, fontSize: 60, color: '#FFF6E5',
          opacity: interpolate(frame, [2.6 * fps, 3.2 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          translate: interpolate(frame, [2.6 * fps, 3.2 * fps], ['0px 30px', '0px 0px'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Biasanya kita baru tahu setelah sampai.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** 1.4 Logo StepSafe */
export const S1_4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Backdrop tone="navy">
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <Logo width={330} hopFrom={0} />
        <Interactive.Div
          name="Nama aplikasi"
          style={{
            marginTop: 54, fontFamily: FONT, fontWeight: 800, fontSize: 150, color: '#FFF6E5', letterSpacing: -2,
            opacity: interpolate(frame, [1.3 * fps, 1.9 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            translate: interpolate(frame, [1.3 * fps, 1.9 * fps], ['0px 40px', '0px 0px'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          StepSafe
        </Interactive.Div>
        <Interactive.Div
          name="Tagline"
          style={{
            marginTop: 6, fontFamily: FONT, fontWeight: 500, fontSize: 52, color: '#F5A30F',
            opacity: interpolate(frame, [2.0 * fps, 2.6 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          Step out · Stay safe
        </Interactive.Div>
      </AbsoluteFill>
    </Backdrop>
  );
};
