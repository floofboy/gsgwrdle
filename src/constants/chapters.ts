import { ARC_CHAPTERS } from './arc-chapters';
import { Arcs, type Arc } from './enums/Arcs';
import { Parts, type Part } from './enums/Parts';
import { PART_CHAPTERS } from './part-chapters';
import { DateTime } from 'luxon';

export const LATEST_CHAPTER = 407;
export const BASE_DATE = DateTime.utc(2026, 12, 29);

export const CHAPTERS: Array<{ part: Part; arc: Arc }> = [
  { part: Parts.One, arc: Arcs.WelcometoAbyssTranspo },
];

for (const [arc, range] of Object.entries(ARC_CHAPTERS)) {
  let part: Part;
  if (range.start > PART_CHAPTERS[Parts.Two].end) {
    part = Parts.Three;
  } else if (range.start > PART_CHAPTERS[Parts.One].end) {
    part = Parts.Two;
  } else {
    part = Parts.One;
  }

  for (let chapter = range.start; chapter <= range.end; chapter++) {
    CHAPTERS[chapter] = { arc: arc as Arc, part };
  }
}

if (CHAPTERS.length !== LATEST_CHAPTER + 1) {
  console.warn(
    `Expected ${LATEST_CHAPTER} chapters, got ${CHAPTERS.length}`,
    CHAPTERS,
  );
}
