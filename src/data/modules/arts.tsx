import { CircleFifthsModel } from '../../components/models/arts/CircleFifthsModel';
import { GoldenGridModel } from '../../components/models/arts/GoldenGridModel';
import { PerspectiveVanishingModel } from '../../components/models/arts/PerspectiveVanishingModel';
import { RuleOfThirdsModel } from '../../components/models/arts/RuleOfThirdsModel';
import { ARTS_CATALOGS } from '../arts/catalogs';
import { ARTS_CHAPTERS, ARTS_PARTS } from '../arts/chapters';
import { ARTS_EXTRA_GLOSSARY, ARTS_EXTRA_QUIZ } from '../arts/extraChapters';
import {
  ARTS_GLOSSARY,
  ARTS_QUIZ,
  ARTS_SCHOOLS,
  ARTS_TIMELINE,
} from '../arts/reference';
import type { DisciplineModuleContent } from '../types';

const artsModule: DisciplineModuleContent = {
  disciplineId: 'arts',
  chapters: ARTS_CHAPTERS,
  parts: ARTS_PARTS,
  models: [
    { id: 'rule-of-thirds', label: 'Focal Composition', chapterRef: 'Ch. 01', render: () => <RuleOfThirdsModel /> },
    { id: 'perspective-vanishing', label: 'Linear Perspective', chapterRef: 'Ch. 02', render: () => <PerspectiveVanishingModel /> },
    { id: 'circle-fifths', label: 'Circle of Fifths', chapterRef: 'Ch. 06', render: () => <CircleFifthsModel /> },
    { id: 'golden-grid', label: 'Modular Grid', chapterRef: 'Ch. 13', render: () => <GoldenGridModel /> },
  ],
  catalogs: ARTS_CATALOGS,
  timeline: ARTS_TIMELINE,
  schools: ARTS_SCHOOLS,
  glossary: [...ARTS_GLOSSARY, ...ARTS_EXTRA_GLOSSARY],
  quiz: [...ARTS_QUIZ, ...ARTS_EXTRA_QUIZ],
};

export default artsModule;
