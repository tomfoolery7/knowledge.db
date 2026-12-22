import type { Chapter } from '../types';
import { applyChapterGuides } from '../depthHelper';
import { LOGIC_CHAPTERS_PART_1 } from './chaptersPart1';
import { LOGIC_CHAPTERS_PART_2 } from './chaptersPart2';
import { LOGIC_CHAPTERS_PART_3 } from './chaptersPart3';
import { LOGIC_CHAPTERS_PART_4 } from './chaptersPart4';
import { LOGIC_GUIDES } from './guides';
import { LOGIC_GUIDES_EXTRA } from './guidesExtra';

export const LOGIC_PARTS: string[] = [
  'Classical Systems',
  'Proof & Semantics',
  'Foundations & Limits',
  'Non-Classical & Informal',
];

export const LOGIC_CHAPTERS: Chapter[] = applyChapterGuides(
  [
    ...LOGIC_CHAPTERS_PART_1,
    ...LOGIC_CHAPTERS_PART_2,
    ...LOGIC_CHAPTERS_PART_3,
    ...LOGIC_CHAPTERS_PART_4,
  ],
  { ...LOGIC_GUIDES, ...LOGIC_GUIDES_EXTRA }
);
