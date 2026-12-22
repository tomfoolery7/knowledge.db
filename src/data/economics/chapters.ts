import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { ECONOMICS_CHAPTERS_PART_1 } from './chaptersPart1';
import { ECONOMICS_CHAPTERS_PART_2 } from './chaptersPart2';
import { ECONOMICS_DEPTH } from './depth';
import { ECONOMICS_GUIDES } from './guides';

export const ECONOMICS_PARTS: string[] = [
  'Microeconomics & Incentives',
  'Macroeconomics & Policy',
];

export const ECONOMICS_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...ECONOMICS_CHAPTERS_PART_1, ...ECONOMICS_CHAPTERS_PART_2],
    ECONOMICS_DEPTH,
  ),
  ECONOMICS_GUIDES,
);
