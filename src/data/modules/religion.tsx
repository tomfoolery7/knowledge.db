import { OrthodoxyOrthopraxyModel } from '../../components/models/religion/OrthodoxyOrthopraxyModel';
import { RiteOfPassageModel } from '../../components/models/religion/RiteOfPassageModel';
import { TheodicyTrilemmaModel } from '../../components/models/religion/TheodicyTrilemmaModel';
import { TraditionMatrixModel } from '../../components/models/religion/TraditionMatrixModel';
import { RELIGION_CATALOGS } from '../religion/catalogs';
import { RELIGION_CHAPTERS, RELIGION_PARTS } from '../religion/chapters';
import { RELIGION_EXTRA_GLOSSARY, RELIGION_EXTRA_QUIZ } from '../religion/extraChapters';
import {
  RELIGION_GLOSSARY,
  RELIGION_QUIZ,
  RELIGION_SCHOOLS,
  RELIGION_TIMELINE,
} from '../religion/reference';
import type { DisciplineModuleContent } from '../types';

const religionModule: DisciplineModuleContent = {
  disciplineId: 'religion',
  chapters: RELIGION_CHAPTERS,
  parts: RELIGION_PARTS,
  models: [
    { id: 'rite-of-passage', label: 'Rites of Passage', chapterRef: 'Ch. 03', render: () => <RiteOfPassageModel /> },
    { id: 'orthodoxy-orthopraxy', label: 'Belief vs. Practice', chapterRef: 'Ch. 05', render: () => <OrthodoxyOrthopraxyModel /> },
    { id: 'tradition-matrix', label: 'Tradition Matrix', chapterRef: 'Ch. 06', render: () => <TraditionMatrixModel /> },
    { id: 'theodicy-trilemma', label: 'Theodicy Trilemma', chapterRef: 'Ch. 13', render: () => <TheodicyTrilemmaModel /> },
  ],
  catalogs: RELIGION_CATALOGS,
  timeline: RELIGION_TIMELINE,
  schools: RELIGION_SCHOOLS,
  glossary: [...RELIGION_GLOSSARY, ...RELIGION_EXTRA_GLOSSARY],
  quiz: [...RELIGION_QUIZ, ...RELIGION_EXTRA_QUIZ],
};

export default religionModule;
