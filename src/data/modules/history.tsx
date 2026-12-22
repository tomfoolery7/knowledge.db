import { BraudelScalesModel } from '../../components/models/history/BraudelScalesModel';
import { DecolonizationWaveModel } from '../../components/models/history/DecolonizationWaveModel';
import { ExchangeMatrixModel } from '../../components/models/history/ExchangeMatrixModel';
import { MalthusBreakModel } from '../../components/models/history/MalthusBreakModel';
import { HISTORY_CATALOGS } from '../history/catalogs';
import { HISTORY_CHAPTERS, HISTORY_PARTS } from '../history/chapters';
import { HISTORY_EXTRA_GLOSSARY, HISTORY_EXTRA_QUIZ } from '../history/extraChapters';
import {
  HISTORY_GLOSSARY,
  HISTORY_QUIZ,
  HISTORY_SCHOOLS,
  HISTORY_TIMELINE,
} from '../history/reference';
import type { DisciplineModuleContent } from '../types';

const historyModule: DisciplineModuleContent = {
  disciplineId: 'history',
  chapters: HISTORY_CHAPTERS,
  parts: HISTORY_PARTS,
  models: [
    { id: 'braudel-scales', label: 'Annales Time Scales', chapterRef: 'Ch. 01', render: () => <BraudelScalesModel /> },
    { id: 'exchange-matrix', label: 'Columbian Exchange', chapterRef: 'Ch. 09', render: () => <ExchangeMatrixModel /> },
    { id: 'malthus-break', label: 'Malthusian Break', chapterRef: 'Ch. 11', render: () => <MalthusBreakModel /> },
    { id: 'decolonization-wave', label: 'Decolonization Wave', chapterRef: 'Ch. 13', render: () => <DecolonizationWaveModel /> },
  ],
  catalogs: HISTORY_CATALOGS,
  timeline: HISTORY_TIMELINE,
  schools: HISTORY_SCHOOLS,
  glossary: [...HISTORY_GLOSSARY, ...HISTORY_EXTRA_GLOSSARY],
  quiz: [...HISTORY_QUIZ, ...HISTORY_EXTRA_QUIZ],
};

export default historyModule;
