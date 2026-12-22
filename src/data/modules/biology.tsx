import { ActionPotentialModel } from '../../components/models/biology/ActionPotentialModel';
import { EnzymeKineticsModel } from '../../components/models/biology/EnzymeKineticsModel';
import { HardyWeinbergModel } from '../../components/models/biology/HardyWeinbergModel';
import { LogisticGrowthModel } from '../../components/models/biology/LogisticGrowthModel';
import { BIOLOGY_CATALOGS } from '../biology/catalogs';
import { BIOLOGY_CHAPTERS, BIOLOGY_PARTS } from '../biology/chapters';
import {
  BIOLOGY_GLOSSARY,
  BIOLOGY_QUIZ,
  BIOLOGY_SCHOOLS,
  BIOLOGY_TIMELINE,
} from '../biology/reference';
import type { DisciplineModuleContent } from '../types';

const biologyModule: DisciplineModuleContent = {
  disciplineId: 'biology',
  chapters: BIOLOGY_CHAPTERS,
  parts: BIOLOGY_PARTS,
  models: [
    { id: 'enzyme-kinetics', label: 'Enzyme Kinetics', chapterRef: 'Ch. 02', render: () => <EnzymeKineticsModel /> },
    { id: 'hardy-weinberg', label: 'Hardy–Weinberg', chapterRef: 'Ch. 06', render: () => <HardyWeinbergModel /> },
    { id: 'action-potential', label: 'Action Potential', chapterRef: 'Ch. 11', render: () => <ActionPotentialModel /> },
    { id: 'logistic-growth', label: 'Logistic Growth', chapterRef: 'Ch. 12', render: () => <LogisticGrowthModel /> },
  ],
  catalogs: BIOLOGY_CATALOGS,
  timeline: BIOLOGY_TIMELINE,
  schools: BIOLOGY_SCHOOLS,
  glossary: BIOLOGY_GLOSSARY,
  quiz: BIOLOGY_QUIZ,
};

export default biologyModule;
