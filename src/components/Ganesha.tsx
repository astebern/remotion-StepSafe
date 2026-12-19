// Trotoar Jl. Ganesha di depan gerbang ITB: dipakai di pembuka (jalur terhalang) dan penutup.
import React from 'react';
import { BackWalker, Emote, HazardOutline, perspective, ScooterBack } from './Actors';
import { interp } from './PhotoShot';

/** Ukuran badan orang setinggi 1,65 m di foto, dari jarak kaki ke garis cakrawala. */
export const bodyAt = (y: number, horizon: number, k = 1.18) => k * (y - horizon);

/** Trotoar Jl. Ganesha dengan skuter parkir menutup ubin pemandu (juga dipakai di penutup). */
export const GANESHA_HORIZON = 1965;
export const SCOOTERS = [1185, 1450, 1712].map((x, i) => ({ x, y: 2470 + i * 6, body: ['#E4E7EB', '#2B2F36', '#B8343A'][i] }));
export const GaneshaScene: React.FC<{ t: number; walker?: boolean; outline?: number; emote?: number }> = ({ t, walker = true, outline = 0, emote = 0 }) => {
  const u = interp(t, [0.1, 3.3], [0, 1]);
  const pos = perspective({ x: 560, y: 2775, h: bodyAt(2775, GANESHA_HORIZON) }, { x: 1010, y: 2300 }, GANESHA_HORIZON, u);
  return (
    <>
      <HazardOutline d="M 1000 2545 L 1080 2385 L 1890 2375 L 1905 2545 Z" p={outline} t={t} width={9} />
      {SCOOTERS.map((s) => <ScooterBack key={s.x} x={s.x} y={s.y} h={0.68 * (s.y - GANESHA_HORIZON)} body={s.body} />)}
      {walker ? <BackWalker x={pos.x} y={pos.y} h={pos.h} phase={t * 7.2} look={{ shirt: '#E8DCC8', pants: '#2B2F36', hijab: '#2F4A6B', bag: '#F5A30F', shoe: '#EDEDED' }} /> : null}
      {walker ? <Emote x={pos.x} y={pos.y - pos.h * 1.04} size={pos.h * 0.3} p={emote} /> : null}
    </>
  );
};

