import type { Chapter } from '../types';
import { applyChapterDepth } from '../depthHelper';
import { CHEMISTRY_CHAPTERS_PART_1 } from './chaptersPart1';
import { CHEMISTRY_CHAPTERS_PART_2 } from './chaptersPart2';
import { CHEMISTRY_DEPTH } from './depth';

export const CHEMISTRY_PARTS: string[] = [
  'Foundations & Bonding',
  'Physical Chemistry',
  'Organic & Analytical',
];

export const CHEMISTRY_CHAPTERS: Chapter[] = applyChapterDepth(
  [...CHEMISTRY_CHAPTERS_PART_1, ...CHEMISTRY_CHAPTERS_PART_2],
  CHEMISTRY_DEPTH,
);
