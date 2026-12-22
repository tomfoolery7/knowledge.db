import type { Chapter } from '../types';
import { STATS_CHAPTERS_PART_1 } from './chaptersPart1';
import { STATS_CHAPTERS_PART_2 } from './chaptersPart2';

export const STATS_PARTS: string[] = [
  'Data & Probability Foundations',
  'Frequentist Inference',
  'Bayesian & Linear Models',
  'Causality & Design',
];

export const STATS_CHAPTERS: Chapter[] = [
  ...STATS_CHAPTERS_PART_1,
  ...STATS_CHAPTERS_PART_2,
].sort((a, b) => Number(a.number) - Number(b.number));
