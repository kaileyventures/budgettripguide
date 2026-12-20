import type { DayPlan } from './itineraries';
import { extraA } from './extra-a';
import { extraB } from './extra-b';
import { extraC } from './extra-c';
import { extraD } from './extra-d';
import { extraE } from './extra-e';

export type ExtraGuide = { days: DayPlan[]; images: string[] };
export const extraGuides: Record<string, ExtraGuide> = {
  ...extraA,
  ...extraB,
  ...extraC,
  ...extraD,
  ...extraE,
};
