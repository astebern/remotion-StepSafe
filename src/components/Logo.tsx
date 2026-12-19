// Logo StepSafe 9 balok, porting langsung dari frontend/src/components/brand
// (logoGeometry.ts dan AnimatedLogo.tsx) supaya bentuk dan lompatannya sama persis.
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const LOGO_COLORS = {
  top: '#F5A30F', left: '#E69500', right: '#8C5200',
  seamLight: '#D48C00', seamDark: '#7A4700', studTop: '#FBB43A', studSide: '#C98300',
} as const;

const COS30 = Math.cos(Math.PI / 6);
const SIDE_HEIGHT = 0.733;
const STUD_RADIUS = 0.075;
const STUDS = 4;
type P = [number, number];
export const LOGO_CELLS: readonly P[] = [[1, 0], [0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 3], [2, 4], [1, 4]];
const PAINT_ORDER = LOGO_CELLS.map((_, i) => i).sort((a, b) => {
  const [ai, aj] = LOGO_CELLS[a];
  const [bi, bj] = LOGO_CELLS[b];
  return ai + aj - (bi + bj) || ai - bi;
});
const iso = (u: number, v: number): P => [(u - v) * COS30, (u + v) * 0.5];
const corners = LOGO_CELLS.flatMap(([i, j]) => [iso(i, j), iso(i + 1, j), iso(i + 1, j + 1), iso(i, j + 1)]);
const X_MIN = Math.min(...corners.map((p) => p[0]));
const X_MAX = Math.max(...corners.map((p) => p[0]));
const Y_MAX = Math.max(...LOGO_CELLS.map(([i, j]) => iso(i + 1, j + 1)[1])) + SIDE_HEIGHT;
export const LOGO_SIZE = { width: X_MAX - X_MIN, height: Y_MAX };

const block = (index: number) => {
  const [i, j] = LOGO_CELLS[index];
  const a = iso(i, j), b = iso(i + 1, j), c = iso(i + 1, j + 1), d = iso(i, j + 1);
  const ox = d[0], oy = a[1];
  const L = (p: P, dy = 0): P => [p[0] - ox, p[1] - oy + dy];
  const studs: P[] = [];
  for (let k = 0; k < STUDS; k++) for (let l = 0; l < STUDS; l++) studs.push(L(iso(i + (k + 0.5) / STUDS, j + (l + 0.5) / STUDS)));
  return {
    x: ox - X_MIN, y: oy,
    top: [L(a), L(b), L(c), L(d)], left: [L(d), L(c), L(c, SIDE_HEIGHT), L(d, SIDE_HEIGHT)],
    right: [L(c), L(b), L(b, SIDE_HEIGHT), L(c, SIDE_HEIGHT)], studs,
    rx: STUD_RADIUS * Math.SQRT2 * COS30, ry: STUD_RADIUS * Math.SQRT2 * 0.5, drop: 0.03,
  };
};
const BLOCKS = PAINT_ORDER.map((index) => ({ index, s: block(index) }));
const pts = (ps: P[], k: number) => ps.map(([x, y]) => `${(x * k).toFixed(2)},${(y * k).toFixed(2)}`).join(' ');

type Props = {
  width: number;
  /** Frame mulai balok berjatuhan menyusun huruf S. null = langsung utuh. */
  buildFrom?: number | null;
  /** Frame mulai lompatan bergantian seperti splash aplikasi. null = diam. */
  hopFrom?: number | null;
  /** Jumlah siklus lompatan sebelum logo diam. */
  hopCycles?: number;
  style?: React.CSSProperties;
};

export const Logo: React.FC<Props> = ({ width, buildFrom = null, hopFrom = null, hopCycles = 2, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = width / LOGO_SIZE.width;
  const height = LOGO_SIZE.height * k;
  const lift = width * (14 / 220);
  const msPerFrame = 1000 / fps;
  const cycle = 8 * 150 + 180 + 180 + 500;

  const offsetFor = (index: number) => {
    let dy = 0;
    let op = 1;
    if (buildFrom !== null) {
      const t = frame - buildFrom - index * 4;
      const p = interpolate(t, [0, 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6)) });
      dy += (1 - p) * -height * 0.9;
      op = interpolate(t, [0, 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    }
    if (hopFrom !== null && frame >= hopFrom && (frame - hopFrom) * msPerFrame < hopCycles * cycle) {
      const ms = ((frame - hopFrom) * msPerFrame) % cycle;
      const local = ms - index * 150;
      if (local >= 0 && local < 180) dy -= lift * Easing.out(Easing.quad)(local / 180);
      else if (local >= 180 && local < 360) dy -= lift * (1 - Easing.in(Easing.quad)((local - 180) / 180));
    }
    return { dy, op };
  };

  return (
    <div style={{ position: 'relative', width, height, ...style }}>
      {BLOCKS.map(({ index, s }) => {
        const { dy, op } = offsetFor(index);
        return (
          <svg key={index} width={width} height={height} style={{ position: 'absolute', inset: 0, translate: `0px ${dy}px`, opacity: op, overflow: 'visible' }}>
            <g transform={`translate(${s.x * k} ${s.y * k})`}>
              <polygon points={pts(s.left, k)} fill={LOGO_COLORS.left} stroke={LOGO_COLORS.seamLight} strokeWidth={0.008 * k} />
              <polygon points={pts(s.right, k)} fill={LOGO_COLORS.right} stroke={LOGO_COLORS.seamDark} strokeWidth={0.008 * k} />
              <polygon points={pts(s.top, k)} fill={LOGO_COLORS.top} stroke={LOGO_COLORS.seamLight} strokeWidth={0.008 * k} />
              {s.studs.map(([cx, cy], n) => <ellipse key={`s${n}`} cx={cx * k} cy={(cy + s.drop) * k} rx={s.rx * k} ry={s.ry * k} fill={LOGO_COLORS.studSide} />)}
              {s.studs.map(([cx, cy], n) => <ellipse key={`t${n}`} cx={cx * k} cy={cy * k} rx={s.rx * k} ry={s.ry * k} fill={LOGO_COLORS.studTop} />)}
            </g>
          </svg>
        );
      })}
    </div>
  );
};
