import type { Chapter } from '../types';
import { applyChapterGuides } from '../depthHelper';
import { STATS_CHAPTERS_PART_1 } from './chaptersPart1';
import { STATS_CHAPTERS_PART_2 } from './chaptersPart2';
import { STATISTICS_GUIDES } from './guides';

export const STATS_PARTS: string[] = [
  'Data & Probability Foundations',
  'Frequentist Inference',
  'Bayesian & Linear Models',
  'Causality & Design',
];

export const STATS_CHAPTERS: Chapter[] = applyChapterGuides(
  [...STATS_CHAPTERS_PART_1, ...STATS_CHAPTERS_PART_2].sort(
    (a, b) => Number(a.number) - Number(b.number)
  ),
  STATISTICS_GUIDES
);
