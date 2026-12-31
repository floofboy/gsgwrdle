import { Characters, type Character } from './enums/Characters';

export interface Dialogue {
  kr: string;
  eng: string;
  chapter: number;
  character: Character;
}

export const BASE_DATE = new Date('2026-12-29');
export const DIALOGUES: Dialogue[] = [
  {
    kr: '애초부터 안 믿었던 거였군요.',
    eng: 'You never believed me from the start, did you?',
    chapter: 353,
    character: Characters.KSE,
  },
  {
    kr: '무사히 돌아가십시오. 시민님.',
    eng: 'Please return safely, citizen-nim.',
    chapter: 371,
    character: Characters.Choi,
  },
];
