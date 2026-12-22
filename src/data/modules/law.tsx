import { BurdenProofModel } from '../../components/models/law/BurdenProofModel';
import { IrTheoriesModel } from '../../components/models/law/IrTheoriesModel';
import { SeparationChecksModel } from '../../components/models/law/SeparationChecksModel';
import { VotingSystemsModel } from '../../components/models/law/VotingSystemsModel';
import { LAW_CATALOGS } from '../law/catalogs';
import { LAW_CHAPTERS, LAW_PARTS } from '../law/chapters';
import {
  LAW_GLOSSARY,
  LAW_QUIZ,
  LAW_SCHOOLS,
  LAW_TIMELINE,
} from '../law/reference';
import type { DisciplineModuleContent } from '../types';

const lawModule: DisciplineModuleContent = {
  disciplineId: 'law',
  chapters: LAW_CHAPTERS,
  parts: LAW_PARTS,
  models: [
    { id: 'separation-checks', label: 'Separation of Powers', chapterRef: 'Ch. 02', render: () => <SeparationChecksModel /> },
    { id: 'voting-systems', label: 'Voting Systems', chapterRef: 'Ch. 04', render: () => <VotingSystemsModel /> },
    { id: 'ir-theories', label: 'IR Theories', chapterRef: 'Ch. 06', render: () => <IrTheoriesModel /> },
    { id: 'burden-proof', label: 'Burdens of Proof', chapterRef: 'Ch. 12', render: () => <BurdenProofModel /> },
  ],
  catalogs: LAW_CATALOGS,
  timeline: LAW_TIMELINE,
  schools: LAW_SCHOOLS,
  glossary: LAW_GLOSSARY,
  quiz: LAW_QUIZ,
};

export default lawModule;
