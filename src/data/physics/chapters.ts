import type { Chapter } from '../types';
import { PHYSICS_CHAPTERS_PART_1 } from './chaptersPart1';
import { PHYSICS_CHAPTERS_PART_2 } from './chaptersPart2';

export const PHYSICS_PARTS: string[] = [
  'Classical Mechanics',
  'Electromagnetism & Optics',
  'Thermal & Statistical Physics',
  'Modern Physics',
];

export const PHYSICS_CHAPTERS: Chapter[] = [
  ...PHYSICS_CHAPTERS_PART_1,
  ...PHYSICS_CHAPTERS_PART_2,
];
