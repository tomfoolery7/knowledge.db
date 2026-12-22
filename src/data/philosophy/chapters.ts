import type { Chapter } from '../types';
import { applyChapterDepth } from '../depthHelper';
import { PHILOSOPHY_CHAPTERS_PART_1 } from './chaptersPart1';
import { PHILOSOPHY_CHAPTERS_PART_2 } from './chaptersPart2';
import { PHILOSOPHY_EXTRA_CHAPTER } from './extraChapters';
import { PHILOSOPHY_DEPTH } from './depth';

export const PHILOSOPHY_PARTS: string[] = [
  'Foundations, Mind & Knowledge',
  'Ethics, Society, Language & Science',
];

export const PHILOSOPHY_CHAPTERS: Chapter[] = applyChapterDepth(
  [...PHILOSOPHY_CHAPTERS_PART_1, ...PHILOSOPHY_CHAPTERS_PART_2, PHILOSOPHY_EXTRA_CHAPTER].sort(
    (a, b) => Number(a.number) - Number(b.number),
  ),
  PHILOSOPHY_DEPTH,
);
