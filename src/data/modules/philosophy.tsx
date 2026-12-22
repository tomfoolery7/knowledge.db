import { IsOughtGapModel } from '../../components/models/philosophy/IsOughtGapModel';
import { JtbGettierModel } from '../../components/models/philosophy/JtbGettierModel';
import { PopperFalsificationModel } from '../../components/models/philosophy/PopperFalsificationModel';
import { TrolleyFrameworksModel } from '../../components/models/philosophy/TrolleyFrameworksModel';
import { PHILOSOPHY_CATALOGS } from '../philosophy/catalogs';
import { PHILOSOPHY_CHAPTERS, PHILOSOPHY_PARTS } from '../philosophy/chapters';
import { PHILOSOPHY_EXTRA_GLOSSARY, PHILOSOPHY_EXTRA_QUIZ } from '../philosophy/extraChapters';
import {
  PHILOSOPHY_GLOSSARY,
  PHILOSOPHY_QUIZ,
  PHILOSOPHY_SCHOOLS,
  PHILOSOPHY_TIMELINE,
} from '../philosophy/reference';
import type { DisciplineModuleContent } from '../types';

const philosophyModule: DisciplineModuleContent = {
  disciplineId: 'philosophy',
  chapters: PHILOSOPHY_CHAPTERS,
  parts: PHILOSOPHY_PARTS,
  models: [
    { id: 'jtb-gettier', label: 'JTB & Gettier', chapterRef: 'Ch. 04', render: () => <JtbGettierModel /> },
    { id: 'trolley-frameworks', label: 'Trolley Frameworks', chapterRef: 'Ch. 07', render: () => <TrolleyFrameworksModel /> },
    { id: 'is-ought-gap', label: 'Is–Ought Gap', chapterRef: 'Ch. 08', render: () => <IsOughtGapModel /> },
    { id: 'popper-falsification', label: 'Falsifiability', chapterRef: 'Ch. 11', render: () => <PopperFalsificationModel /> },
  ],
  catalogs: PHILOSOPHY_CATALOGS,
  timeline: PHILOSOPHY_TIMELINE,
  schools: PHILOSOPHY_SCHOOLS,
  glossary: [...PHILOSOPHY_GLOSSARY, ...PHILOSOPHY_EXTRA_GLOSSARY],
  quiz: [...PHILOSOPHY_QUIZ, ...PHILOSOPHY_EXTRA_QUIZ],
};

export default philosophyModule;
