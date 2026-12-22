import type { Chapter } from '../types';
import { applyChapterGuides } from '../depthHelper';
import { CSYS_CHAPTERS_PART_1 } from './chaptersPart1';
import { CSYS_CHAPTERS_PART_2 } from './chaptersPart2';
import { COMPLEX_SYSTEMS_GUIDES } from './guides';

export const CSYS_PARTS: string[] = [
  'Information Theory',
  'Systems & Emergence',
  'Cybernetics & Control',
  'Chaos & Networks',
];

export const CSYS_CHAPTERS: Chapter[] = applyChapterGuides(
  [...CSYS_CHAPTERS_PART_1, ...CSYS_CHAPTERS_PART_2],
  COMPLEX_SYSTEMS_GUIDES
);
