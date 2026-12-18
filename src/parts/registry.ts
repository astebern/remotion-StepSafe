import React from 'react';
import * as P1 from '../scenes/P1';
import * as P2 from '../scenes/P2';
import * as P3 from '../scenes/P3';
import * as P4 from '../scenes/P4';
import * as P5 from '../scenes/P5';
import * as P6 from '../scenes/P6';
import * as P7 from '../scenes/P7';
import * as P8 from '../scenes/P8';
import * as P9 from '../scenes/P9';

// Semua komponen scene, dikunci dengan id di timeline.ts.
export const SCENES: Record<string, React.FC> = {
  ...P1,
  ...P2,
  ...P3,
  ...P4,
  ...P5,
  ...P6,
  ...P7,
  ...P8,
  ...P9,
};
