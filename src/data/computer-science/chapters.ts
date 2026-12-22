import type { Chapter } from '../types';
import { applyChapterDepth, applyChapterGuides } from '../depthHelper';
import { CS_CHAPTERS_PART_1 } from './chaptersPart1';
import { CS_CHAPTERS_PART_2 } from './chaptersPart2';
import { CS_CHAPTERS_PART_3 } from './chaptersPart3';
import { CS_CHAPTERS_PART_4 } from './chaptersPart4';
import { COMPUTER_SCIENCE_DEPTH } from './depth';
import { CS_GUIDES_PART_1 } from './guidesPart1';
import { CS_GUIDES_PART_2 } from './guidesPart2';

export const CS_CHAPTER_PARTS: string[] = [
  'Theory & Computation',
  'Algorithms & Languages',
  'Systems & Networks',
  'Intelligence, Security & Interaction',
];

export const CS_CHAPTERS: Chapter[] = applyChapterGuides(
  applyChapterDepth(
    [
      ...CS_CHAPTERS_PART_1,
      ...CS_CHAPTERS_PART_2,
      ...CS_CHAPTERS_PART_3,
      ...CS_CHAPTERS_PART_4,
    ].sort((a, b) => Number(a.number) - Number(b.number)),
    COMPUTER_SCIENCE_DEPTH,
  ),
  { ...CS_GUIDES_PART_1, ...CS_GUIDES_PART_2 },
);
