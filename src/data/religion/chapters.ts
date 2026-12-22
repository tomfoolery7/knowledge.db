import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { RELIGION_CHAPTERS_PART_1 } from './chaptersPart1';
import { RELIGION_CHAPTERS_PART_2 } from './chaptersPart2';
import { RELIGION_EXTRA_CHAPTER } from './extraChapters';
import { RELIGION_DEPTH } from './depth';
import { RELIGION_GUIDES } from './guides';

export const RELIGION_PARTS: string[] = [
  'Foundations & Comparative Study',
  'World Traditions & Modernity',
];

export const RELIGION_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...RELIGION_CHAPTERS_PART_1, ...RELIGION_CHAPTERS_PART_2, RELIGION_EXTRA_CHAPTER].sort(
      (a, b) => Number(a.number) - Number(b.number),
    ),
    RELIGION_DEPTH,
  ),
  RELIGION_GUIDES,
);
