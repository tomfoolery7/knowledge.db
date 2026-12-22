import type { Chapter } from '../types';
import { applyChapterDepth } from '../depthHelper';
import { SOCIOLOGY_CHAPTERS_PART_1 } from './chaptersPart1';
import { SOCIOLOGY_CHAPTERS_PART_2 } from './chaptersPart2';
import { SOCIOLOGY_DEPTH } from './depth';

export const SOCIOLOGY_PARTS: string[] = [
  'Foundations, Origins & Culture',
  'Inequality, Institutions & Change',
];

export const SOCIOLOGY_CHAPTERS: Chapter[] = applyChapterDepth(
  [...SOCIOLOGY_CHAPTERS_PART_1, ...SOCIOLOGY_CHAPTERS_PART_2].sort(
    (a, b) => Number(a.number) - Number(b.number),
  ),
  SOCIOLOGY_DEPTH,
);
