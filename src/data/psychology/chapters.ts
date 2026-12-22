import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { CHAPTERS_PART_3 } from './chaptersPart3';
import { CHAPTERS_PART_4 } from './chaptersPart4';
import { PSYCHOLOGY_DEPTH } from './depth';
import { PSYCHOLOGY_GUIDES_PART_1 } from './guidesPart1';
import { PSYCHOLOGY_GUIDES_PART_2 } from './guidesPart2';
import type { Chapter, ChapterPart } from '../types';

export const CHAPTER_PARTS: ChapterPart[] = [
  'Foundations & Biology',
  'Mind & Cognition',
  'Self & Society',
  'Applied & Specialized',
];

export const CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [...CHAPTERS_PART_1, ...CHAPTERS_PART_2, ...CHAPTERS_PART_3, ...CHAPTERS_PART_4].sort(
      (a, b) => Number(a.number) - Number(b.number),
    ),
    PSYCHOLOGY_DEPTH,
  ),
  { ...PSYCHOLOGY_GUIDES_PART_1, ...PSYCHOLOGY_GUIDES_PART_2 },
);

export const getChapterByNumber = (num: string): Chapter | undefined =>
  CHAPTERS.find((c) => c.number === num);

export const getChapterById = (id: string): Chapter | undefined =>
  CHAPTERS.find((c) => c.id === id);
