import type { Chapter } from '../types';
import { applyChapterGuides } from '../depthHelper';
import { STATS_CHAPTERS_PART_1 } from './chaptersPart1';
import { STATS_CHAPTERS_PART_2 } from './chaptersPart2';
import { STATS_CHAPTERS_PART_3 } from './chaptersPart3';
import { STATS_CHAPTERS_PART_4 } from './chaptersPart4';
import { STATISTICS_GUIDES } from './guides';
import { STATISTICS_GUIDES_EXTRA } from './guidesExtra';

export const STATS_PARTS: string[] = [
  'Data & Probability Foundations',
  'Frequentist Inference',
  'Bayesian & Linear Models',
  'Causality & Design',
  'Advanced Bayesian & Computational Methods',
  'High-Dimensional & Multivariate Learning',
  'Temporal, Spatial & Survival Analysis',
  'Modern Causal & Decision Theory',
];

export const STATS_CHAPTERS: Chapter[] = applyChapterGuides(
  [
    ...STATS_CHAPTERS_PART_1,
    ...STATS_CHAPTERS_PART_2,
    ...STATS_CHAPTERS_PART_3,
    ...STATS_CHAPTERS_PART_4,
  ].sort((a, b) => Number(a.number) - Number(b.number)),
  { ...STATISTICS_GUIDES, ...STATISTICS_GUIDES_EXTRA }
);
