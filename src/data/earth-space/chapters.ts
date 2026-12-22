import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { EARTH_SPACE_CHAPTERS_PART_1 } from './chaptersPart1';
import { EARTH_SPACE_CHAPTERS_PART_2 } from './chaptersPart2';
import { EARTH_SPACE_DEPTH } from './depth';
import { EARTH_SPACE_GUIDES } from './guides';

export const EARTH_SPACE_PARTS: string[] = [
  'Solid Earth & Time',
  'Atmosphere & Hydrosphere',
  'Space & Cosmology',
];

export const EARTH_SPACE_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...EARTH_SPACE_CHAPTERS_PART_1, ...EARTH_SPACE_CHAPTERS_PART_2],
    EARTH_SPACE_DEPTH,
  ),
  EARTH_SPACE_GUIDES,
);
