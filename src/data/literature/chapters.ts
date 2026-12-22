import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { LITERATURE_CHAPTERS_PART_1 } from './chaptersPart1';
import { LITERATURE_CHAPTERS_PART_2 } from './chaptersPart2';
import { LITERATURE_EXTRA_CHAPTER } from './extraChapters';
import { LITERATURE_DEPTH } from './depth';
import { LITERATURE_GUIDES } from './guides';

export const LITERATURE_PARTS: string[] = [
  'Linguistics, Signs & Meaning',
  'Poetics, Narrative & World Literature',
];

export const LITERATURE_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...LITERATURE_CHAPTERS_PART_1, ...LITERATURE_CHAPTERS_PART_2, LITERATURE_EXTRA_CHAPTER].sort(
      (a, b) => Number(a.number) - Number(b.number),
    ),
    LITERATURE_DEPTH,
  ),
  LITERATURE_GUIDES,
);
