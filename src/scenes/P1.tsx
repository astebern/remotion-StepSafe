import React from 'react';
import { AbsoluteFill, Easing, Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Chip } from '../components/Brutal';
import { Logo } from '../components/Logo';
import { ShootPlaceholder } from '../components/Placeholder';
import { C, FONT } from '../theme';

const Vignette: React.FC = () => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(17,17,17,0) 55%, rgba(17,17,17,0.55) 100%)' }} />
);

/** 1.1 Langkah di trotoar */
export const S1_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.06]);
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <div style={{ position: 'absolute', inset: 0, scale: String(zoom) }}>
        <ShootPlaceholder id="hook-langkah" kind="footage" width={1920} height={1080} title="Langkah pejalan kaki di trotoar" muted />
      </div>
      <Vignette />
    </AbsoluteFill>
  );
};

// Kategori hambatan memakai label yang sama dengan form Lapor di aplikasi.
const HAZARDS = [
  { id: 'hambatan-terhalang', label: 'Jalur terhalang' },
  { id: 'hambatan-gelap', label: 'Penerangan kurang' },
  { id: 'hambatan-pemandu', label: 'Tidak ada jalur pemandu' },
  { id: 'hambatan-ramp', label: 'Tidak ada ramp' },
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

const HazardShot: React.FC<{ id: string; label: string }> = ({ id, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, fps, 4);
  const zoom = interpolate(frame, [0, 60], [1.03, 1.08]);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, scale: String(zoom) }}>
        <ShootPlaceholder id={id} kind="footage" width={1920} height={1080} title={label} muted />
      </div>
      <Vignette />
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
  const words = ['Trotoar', 'ini', 'aman', 'untuk'];
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <div style={{ position: 'absolute', inset: 0, scale: String(interpolate(frame, [0, 165], [1.08, 1.0])) }}>
        <ShootPlaceholder id="trotoar-kota" kind="footage" width={1920} height={1080} title="Trotoar kota" muted />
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
          name="Sorotan semua orang"
          style={{
            display: 'inline-block', backgroundColor: '#F5A30F', color: '#111111', padding: '0px 26px', borderRadius: 18, marginTop: 22, fontSize: 150,
            rotate: interpolate(frame, [1.3 * fps, 1.8 * fps], ['-6deg', '-2deg'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            scale: interpolate(frame, [1.3 * fps, 1.8 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({ damping: 12 }), output: 'perceptual-scale' }),
          }}
        >
          semua orang?
        </Interactive.Span>
      </div>
      <div style={{ position: 'absolute', left: 176, top: 640, display: 'flex', gap: 18 }}>
        {HAZARDS.map((h, i) => {
          const p = pop(frame, fps, (2.1 + i * 0.22) * fps);
          return (
            <div key={h.id} style={{ opacity: p, translate: `0px ${(1 - p) * 30}px` }}>
              <Chip size={34}>{h.label}</Chip>
            </div>
          );
        })}
      </div>
      <Interactive.Div
        name="Subjudul"
        style={{
          position: 'absolute', left: 176, top: 760, fontFamily: FONT, fontWeight: 600, fontSize: 56, color: '#FFF6E5',
          opacity: interpolate(frame, [3.2 * fps, 3.8 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          translate: interpolate(frame, [3.2 * fps, 3.8 * fps], ['0px 30px', '0px 0px'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) }),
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
