import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { HISTORY_CHAPTERS_PART_1 } from './chaptersPart1';
import { HISTORY_CHAPTERS_PART_2 } from './chaptersPart2';
import { HISTORY_EXTRA_CHAPTERS } from './extraChapters';
import { HISTORY_DEPTH } from './depth';
import { HISTORY_GUIDES } from './guides';

export const HISTORY_PARTS: string[] = [
  'Foundations & Antiquity',
  'Modern & Comparative History',
];

export const HISTORY_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...HISTORY_CHAPTERS_PART_1, ...HISTORY_CHAPTERS_PART_2, ...HISTORY_EXTRA_CHAPTERS].sort(
      (a, b) => Number(a.number) - Number(b.number),
    ),
    HISTORY_DEPTH,
  ),
  HISTORY_GUIDES,
);
