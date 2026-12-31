import { Parts, type Part } from './enums/Parts';
import type { Range } from './types/range';

export const PART_CHAPTERS: Record<Part, Range> = {
  [Parts.One]: {
    start: 1,
    end: 208,
  },
  [Parts.Two]: {
    start: 209,
    end: 371,
  },
  [Parts.Three]: {
    start: 372,
    end: 130666,
  },
};
