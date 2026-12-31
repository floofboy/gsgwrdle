import type { ValueOf } from 'type-fest';

export const Matches = {
  Full: 'full',
  Partial: 'partial',
  None: 'none',
} as const;

export type Match = ValueOf<typeof Matches>;
