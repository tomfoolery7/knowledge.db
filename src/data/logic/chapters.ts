import type { Chapter } from '../types';
import { LOGIC_CHAPTERS_PART_1 } from './chaptersPart1';
import { LOGIC_CHAPTERS_PART_2 } from './chaptersPart2';

export const LOGIC_PARTS: string[] = [
  'Classical Systems',
  'Proof & Semantics',
  'Foundations & Limits',
  'Non-Classical & Informal',
];

export const LOGIC_CHAPTERS: Chapter[] = [
  ...LOGIC_CHAPTERS_PART_1,
  ...LOGIC_CHAPTERS_PART_2,
];
