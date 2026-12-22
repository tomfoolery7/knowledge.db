import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { ENVIRONMENT_CHAPTERS_PART_1 } from './chaptersPart1';
import { ENVIRONMENT_CHAPTERS_PART_2 } from './chaptersPart2';
import { ENVIRONMENT_DEPTH } from './depth';
import { ENVIRONMENT_GUIDES } from './guides';

export const ENVIRONMENT_PARTS: string[] = [
  'Systems, Soil & Water',
  'Food & Living Resources',
  'Ecosystems & Sustainability',
];

export const ENVIRONMENT_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...ENVIRONMENT_CHAPTERS_PART_1, ...ENVIRONMENT_CHAPTERS_PART_2],
    ENVIRONMENT_DEPTH,
  ),
  ENVIRONMENT_GUIDES,
);
