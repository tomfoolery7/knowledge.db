import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { BUSINESS_CHAPTERS_PART_1 } from './chaptersPart1';
import { BUSINESS_CHAPTERS_PART_2 } from './chaptersPart2';
import { BUSINESS_EXTRA_CHAPTER } from './extraChapters';
import { BUSINESS_DEPTH } from './depth';
import { BUSINESS_GUIDES } from './guides';

export const BUSINESS_PARTS: string[] = [
  'Accounting & Finance',
  'Strategy, Marketing & Operations',
];

export const BUSINESS_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...BUSINESS_CHAPTERS_PART_1, ...BUSINESS_CHAPTERS_PART_2, BUSINESS_EXTRA_CHAPTER].sort(
      (a, b) => Number(a.number) - Number(b.number),
    ),
    BUSINESS_DEPTH,
  ),
  BUSINESS_GUIDES,
);
