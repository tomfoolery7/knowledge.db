import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { CHEMISTRY_CHAPTERS_PART_1 } from './chaptersPart1';
import { CHEMISTRY_CHAPTERS_PART_2 } from './chaptersPart2';
import { CHEMISTRY_DEPTH } from './depth';
import { CHEMISTRY_GUIDES } from './guides';

export const CHEMISTRY_PARTS: string[] = [
  'Foundations & Bonding',
  'Physical Chemistry',
  'Organic & Analytical',
];

export const CHEMISTRY_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...CHEMISTRY_CHAPTERS_PART_1, ...CHEMISTRY_CHAPTERS_PART_2],
    CHEMISTRY_DEPTH,
  ),
  CHEMISTRY_GUIDES,
);
