import type { Chapter } from '../types';
import { applyChapterGuides } from '../depthHelper';
import { CSYS_CHAPTERS_PART_1 } from './chaptersPart1';
import { CSYS_CHAPTERS_PART_2 } from './chaptersPart2';
import { CSYS_CHAPTERS_PART_3 } from './chaptersPart3';
import { CSYS_CHAPTERS_PART_4 } from './chaptersPart4';
import { COMPLEX_SYSTEMS_GUIDES } from './guides';
import { COMPLEX_SYSTEMS_GUIDES_EXTRA } from './guidesExtra';

export const CSYS_PARTS: string[] = [
  'Information Theory',
  'Systems & Emergence',
  'Cybernetics & Control',
  'Chaos & Networks',
  'Information Geometry & Coding',
  'Bifurcations, Criticality & Tipping',
  'Multi-Agent, Swarm & Synchronization',
  'Networks, Resilience & Systemic Risk',
];

export const CSYS_CHAPTERS: Chapter[] = applyChapterGuides(
  [
    ...CSYS_CHAPTERS_PART_1,
    ...CSYS_CHAPTERS_PART_2,
    ...CSYS_CHAPTERS_PART_3,
    ...CSYS_CHAPTERS_PART_4,
  ].sort((a, b) => Number(a.number) - Number(b.number)),
  { ...COMPLEX_SYSTEMS_GUIDES, ...COMPLEX_SYSTEMS_GUIDES_EXTRA }
);
