import { CellularAutomatonModel } from '../../components/models/complex-systems/CellularAutomatonModel';
import { EntropyBinaryModel } from '../../components/models/complex-systems/EntropyBinaryModel';
import { LogisticMapModel } from '../../components/models/complex-systems/LogisticMapModel';
import { PidControlModel } from '../../components/models/complex-systems/PidControlModel';
import { CSYS_CATALOGS } from '../complex-systems/catalogs';
import { CSYS_CHAPTERS, CSYS_PARTS } from '../complex-systems/chapters';
import {
  CSYS_GLOSSARY,
  CSYS_QUIZ,
  CSYS_SCHOOLS,
  CSYS_TIMELINE,
} from '../complex-systems/reference';
import type { DisciplineModuleContent } from '../types';

const complexSystemsModule: DisciplineModuleContent = {
  disciplineId: 'complex-systems',
  chapters: CSYS_CHAPTERS,
  parts: CSYS_PARTS,
  models: [
    { id: 'entropy-binary', label: 'Binary Entropy & BSC', chapterRef: 'Ch. 01', render: () => <EntropyBinaryModel /> },
    { id: 'cellular-automaton', label: 'Cellular Automaton', chapterRef: 'Ch. 05', render: () => <CellularAutomatonModel /> },
    { id: 'pid-control', label: 'PID Step-Response', chapterRef: 'Ch. 08', render: () => <PidControlModel /> },
    { id: 'logistic-map', label: 'Logistic Map & Chaos', chapterRef: 'Ch. 11', render: () => <LogisticMapModel /> },
  ],
  catalogs: CSYS_CATALOGS,
  timeline: CSYS_TIMELINE,
  schools: CSYS_SCHOOLS,
  glossary: CSYS_GLOSSARY,
  quiz: CSYS_QUIZ,
};

export default complexSystemsModule;
