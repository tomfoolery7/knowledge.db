import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { ARTS_CHAPTERS_PART_1 } from './chaptersPart1';
import { ARTS_CHAPTERS_PART_2 } from './chaptersPart2';
import { ARTS_EXTRA_CHAPTER } from './extraChapters';
import { ARTS_DEPTH } from './depth';
import { ARTS_GUIDES } from './guides';

export const ARTS_PARTS: string[] = [
  'Visual Arts & Music',
  'Architecture, Stage, Screen & Design',
];

export const ARTS_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...ARTS_CHAPTERS_PART_1, ...ARTS_CHAPTERS_PART_2, ARTS_EXTRA_CHAPTER].sort(
      (a, b) => Number(a.number) - Number(b.number),
    ),
    ARTS_DEPTH,
  ),
  ARTS_GUIDES,
);
