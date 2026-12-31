import type { ValueOf } from 'type-fest';

export const Parts = {
  One: 1,
  Two: 2,
  Three: 3,
} as const;

export type Part = ValueOf<typeof Parts>;
