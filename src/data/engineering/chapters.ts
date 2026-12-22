import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { ENGINEERING_CHAPTERS_PART_1 } from './chaptersPart1';
import { ENGINEERING_CHAPTERS_PART_2 } from './chaptersPart2';
import { ENGINEERING_DEPTH } from './depth';
import { ENGINEERING_GUIDES } from './guides';

export const ENGINEERING_PARTS: string[] = [
  'Mechanical & Aero',
  'Electrical & Signals',
  'Civil, Chem & Bio',
];

export const ENGINEERING_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...ENGINEERING_CHAPTERS_PART_1, ...ENGINEERING_CHAPTERS_PART_2],
    ENGINEERING_DEPTH,
  ),
  ENGINEERING_GUIDES,
);
