import { CollectiveThresholdModel } from '../../components/models/sociology/CollectiveThresholdModel';
import { SocialCapitalModel } from '../../components/models/sociology/SocialCapitalModel';
import { StructureAgencyModel } from '../../components/models/sociology/StructureAgencyModel';
import { WeakTiesModel } from '../../components/models/sociology/WeakTiesModel';
import { SOCIOLOGY_CATALOGS } from '../sociology/catalogs';
import { SOCIOLOGY_CHAPTERS, SOCIOLOGY_PARTS } from '../sociology/chapters';
import {
  SOCIOLOGY_GLOSSARY,
  SOCIOLOGY_QUIZ,
  SOCIOLOGY_SCHOOLS,
  SOCIOLOGY_TIMELINE,
} from '../sociology/reference';
import type { DisciplineModuleContent } from '../types';

const sociologyModule: DisciplineModuleContent = {
  disciplineId: 'sociology',
  chapters: SOCIOLOGY_CHAPTERS,
  parts: SOCIOLOGY_PARTS,
  models: [
    { id: 'structure-agency', label: 'Structure–Agency', chapterRef: 'Ch. 01', render: () => <StructureAgencyModel /> },
    { id: 'social-capital', label: 'Multi-Capital Index', chapterRef: 'Ch. 08', render: () => <SocialCapitalModel /> },
    { id: 'weak-ties', label: 'Weak Ties Bridge', chapterRef: 'Ch. 10', render: () => <WeakTiesModel /> },
    { id: 'collective-threshold', label: 'Threshold Cascade', chapterRef: 'Ch. 11', render: () => <CollectiveThresholdModel /> },
  ],
  catalogs: SOCIOLOGY_CATALOGS,
  timeline: SOCIOLOGY_TIMELINE,
  schools: SOCIOLOGY_SCHOOLS,
  glossary: SOCIOLOGY_GLOSSARY,
  quiz: SOCIOLOGY_QUIZ,
};

export default sociologyModule;
