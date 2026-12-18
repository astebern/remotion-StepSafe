import React from 'react';
import { AbsoluteFill, Easing, Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Chip } from '../components/Brutal';
import { Logo } from '../components/Logo';
import { ShootPlaceholder } from '../components/Placeholder';
import { povRoda, trotoarGuiding, trotoarKerb, trotoarMotor, trotoarPejalan, trotoarWide } from '../sketches';
import { C, FONT } from '../theme';

/** 1.1 Roda di trotoar rusak */
export const S1_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <ShootPlaceholder
        id="pov-roda" kind="footage" width={1920} height={1080} sketch={povRoda}
        title="POV roda di paving retak"
        shot="Kamera setinggi 30 cm mengikuti roda koper yang tersendat di paving rusak sekitar ITB Ganesha. Gerak maju pelan, tanpa musik, hanya suara jalan dan roda."
      />
      <Interactive.Div
        name="Lokasi"
        style={{
          position: 'absolute', right: 90, bottom: 80, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: '#FFF6E5',
          backgroundColor: 'rgba(17,17,17,0.6)', padding: '8px 20px', borderRadius: 12, letterSpacing: 1,
          opacity: interpolate(frame, [1 * fps, 1.6 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        Jl. Ganesha, Bandung
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const HAZARDS = [
  { id: 'trotoar-guiding', label: 'Guiding block terputus', sketch: trotoarGuiding, shot: 'Guiding block kuning yang terputus atau tertutup, diambil dari arah pejalan kaki.' },
  { id: 'trotoar-motor', label: 'Motor parkir di trotoar', sketch: trotoarMotor, shot: 'Motor parkir menutup jalur trotoar. Plat nomor nanti diblur.' },
  { id: 'trotoar-kerb', label: 'Kerb tanpa ramp', sketch: trotoarKerb, shot: 'Kerb tinggi tanpa ramp, dari samping setinggi lutut supaya tinggi tangganya terlihat.' },
  { id: 'trotoar-pejalan', label: 'Pejalan kaki turun ke jalan', sketch: trotoarPejalan, shot: 'Orang terpaksa turun ke badan jalan karena trotoar terhalang. Dari belakang, wajah tidak jelas.' },
] as const;

/** 1.2 Hambatan satu per satu */
export const S1_2: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const each = Math.floor(durationInFrames / HAZARDS.length);
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      {HAZARDS.map((h, i) => (
        <Sequence key={h.id} from={i * each} durationInFrames={i === HAZARDS.length - 1 ? durationInFrames - i * each : each} name={h.label}>
          <HazardShot {...h} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const HazardShot: React.FC<{ id: string; label: string; sketch: (w: number, h: number) => React.ReactNode; shot: string }> = ({ id, label, sketch, shot }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, fps, 6);
  const zoom = interpolate(frame, [0, 60], [1.0, 1.04]);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, scale: String(zoom) }}>
        <ShootPlaceholder id={id} kind="footage" width={1920} height={1080} sketch={sketch} title={label} shot={shot} />
      </div>
      <div style={{ position: 'absolute', right: 90, top: 90, opacity: p, translate: `${(1 - p) * 40}px 0px` }}>
        <Chip size={40}>{label}</Chip>
      </div>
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
      <ShootPlaceholder id="trotoar-wide" kind="footage" width={1920} height={1080} sketch={trotoarWide} title="Trotoar lebar, ruang kosong di atas" shot="Shot lebar trotoar sekitar ITB. Sisakan ruang kosong di atas (langit atau pagar) untuk teks besar." compact />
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
        <Logo width={330} buildFrom={4} hopFrom={2.2 * fps} />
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
