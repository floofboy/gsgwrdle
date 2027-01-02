import type { ValueOf } from 'type-fest';

export const Affilations = {
  Bureau: '⚖️ Supernatural Disaster Management Bureau',
  Daydream: '🏢 Daydream Inc.',
  Darkness: '🦇 Any Darkness',
  Institute: '🔬 Cheerful Research Institute',
  Church: '⛪ The Church of the Luminous Unknown',
} as const;

export type Affiliation = ValueOf<typeof Affilations>;
