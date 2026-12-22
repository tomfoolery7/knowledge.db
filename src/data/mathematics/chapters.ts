import type { Chapter } from '../types';
import { applyChapterGuides } from '../depthHelper';
import { MATH_CHAPTERS_PART_1 } from './chaptersPart1';
import { MATH_CHAPTERS_PART_2 } from './chaptersPart2';
import { MATH_CHAPTERS_PART_3 } from './chaptersPart3';
import { MATH_CHAPTERS_PART_4 } from './chaptersPart4';
import { MATH_GUIDES } from './guides';
import { MATH_GUIDES_EXTRA } from './guidesExtra';

export const MATH_PARTS: string[] = [
  'Number & Algebra',
  'Geometry & Topology',
  'Calculus & Analysis',
  'Discrete & Applied',
];

export const MATH_CHAPTERS: Chapter[] = applyChapterGuides(
  [
    ...MATH_CHAPTERS_PART_1,
    ...MATH_CHAPTERS_PART_2,
    ...MATH_CHAPTERS_PART_3,
    ...MATH_CHAPTERS_PART_4,
  ].sort((a, b) => Number(a.number) - Number(b.number)),
  { ...MATH_GUIDES, ...MATH_GUIDES_EXTRA }
);
