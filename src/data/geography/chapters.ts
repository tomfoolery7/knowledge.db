import type { Chapter } from '../types';
import { applyChapterDepth } from '../depthHelper';
import { GEOGRAPHY_CHAPTERS_PART_1 } from './chaptersPart1';
import { GEOGRAPHY_CHAPTERS_PART_2 } from './chaptersPart2';
import { GEOGRAPHY_DEPTH } from './depth';

export const GEOGRAPHY_PARTS: string[] = [
  'Earth, Maps & Spatial Tools',
  'Human, Economic & Urban Geography',
];

export const GEOGRAPHY_CHAPTERS: Chapter[] = applyChapterDepth(
  [...GEOGRAPHY_CHAPTERS_PART_1, ...GEOGRAPHY_CHAPTERS_PART_2],
  GEOGRAPHY_DEPTH,
);
