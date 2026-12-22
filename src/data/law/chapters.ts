import type { Chapter } from '../types';
import { applyChapterDepth } from '../depthHelper';
import { LAW_CHAPTERS_PART_1 } from './chaptersPart1';
import { LAW_CHAPTERS_PART_2 } from './chaptersPart2';
import { LAW_DEPTH } from './depth';

export const LAW_PARTS: string[] = [
  'Politics & Global Order',
  'Law & Legal Systems',
];

export const LAW_CHAPTERS: Chapter[] = applyChapterDepth(
  [...LAW_CHAPTERS_PART_1, ...LAW_CHAPTERS_PART_2],
  LAW_DEPTH,
);
