import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { GEOGRAPHY_CHAPTERS_PART_1 } from './chaptersPart1';
import { GEOGRAPHY_CHAPTERS_PART_2 } from './chaptersPart2';
import { GEOGRAPHY_DEPTH } from './depth';
import { GEOGRAPHY_GUIDES } from './guides';

export const GEOGRAPHY_PARTS: string[] = [
  'Earth, Maps & Spatial Tools',
  'Human, Economic & Urban Geography',
];

export const GEOGRAPHY_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...GEOGRAPHY_CHAPTERS_PART_1, ...GEOGRAPHY_CHAPTERS_PART_2],
    GEOGRAPHY_DEPTH,
  ),
  GEOGRAPHY_GUIDES,
);
