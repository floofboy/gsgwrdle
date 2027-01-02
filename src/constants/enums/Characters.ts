import type { ValueOf } from 'type-fest';

export const Characters = {
  Choi: 'Agent Choi',
  Haegeum: 'Agent Haegeum',
  BSH: 'Baek Saheon',
  BSJ: 'Baek Seokju',
  Braun: 'Braun',
  Cheong: 'Cheong Dallae',
  EHJ: 'Eun Haje',
  GYE: 'Go Yeongeun',
  HYW: 'Ho Yuwon',
  J3: 'J3',
  JH: 'Jang Heoun',
  JNS: 'Jin Nasol',
  KYH: 'Kang Yihak',
  KSE: 'Kim Soleum',
  KJK: 'Kwak Jekang',
  LG: 'Lee Gyeol',
  LH: 'Lee Heoun',
  LJH: 'Lee Jaheon',
  LKH: 'Lee Kangheon',
  LSH: 'Lee Seonghae',
  LYW: 'Lee Yeonwha',
  LodgeKeeper: 'Lodge Keeper',
  MagicBunny: 'Magic Bunny',
  PHR: 'Park Hongrim',
  PJC: 'Park Jeongcheol',
  PMS: 'Park Minseong',
  RJK: 'Ryu Jaekwan',
  YJH: 'Yoo Johoon',
} as const;

export type Character = ValueOf<typeof Characters>;
