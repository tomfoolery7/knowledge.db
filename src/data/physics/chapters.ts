import type { Chapter } from '../types';
import { applyChapterGuides } from '../depthHelper';
import { PHYSICS_CHAPTERS_PART_1 } from './chaptersPart1';
import { PHYSICS_CHAPTERS_PART_2 } from './chaptersPart2';
import { PHYSICS_GUIDES } from './guides';

export const PHYSICS_PARTS: string[] = [
  'Classical Mechanics',
  'Electromagnetism & Optics',
  'Thermal & Statistical Physics',
  'Modern Physics',
];

export const PHYSICS_CHAPTERS: Chapter[] = applyChapterGuides(
  [...PHYSICS_CHAPTERS_PART_1, ...PHYSICS_CHAPTERS_PART_2],
  PHYSICS_GUIDES,
);
