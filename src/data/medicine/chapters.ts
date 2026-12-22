import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { MEDICINE_CHAPTERS_PART_1 } from './chaptersPart1';
import { MEDICINE_CHAPTERS_PART_2 } from './chaptersPart2';
import { MEDICINE_DEPTH } from './depth';
import { MEDICINE_GUIDES } from './guides';

export const MEDICINE_PARTS: string[] = [
  'Foundations & Pathophysiology',
  'Therapeutics & Clinical Practice',
  'Population & Allied Health',
];

export const MEDICINE_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...MEDICINE_CHAPTERS_PART_1, ...MEDICINE_CHAPTERS_PART_2].sort(
      (a, b) => Number(a.number) - Number(b.number),
    ),
    MEDICINE_DEPTH,
  ),
  MEDICINE_GUIDES,
);
