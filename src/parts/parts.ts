import React from 'react';
import { PARTS } from '../timeline';
import { makePart } from './Part';

// Komponen bagian dibuat sekali agar referensinya sama di Root dan FullVideo
// (pola connected composition: klik dua kali bagian di timeline untuk membukanya).
export const PART_COMPONENTS: Record<string, React.FC> = Object.fromEntries(PARTS.map((p) => [p.id, makePart(p)]));
