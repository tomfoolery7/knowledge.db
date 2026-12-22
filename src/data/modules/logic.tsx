import { KripkeModalModel } from '../../components/models/logic/KripkeModalModel';
import { SetAlgebraModel } from '../../components/models/logic/SetAlgebraModel';
import { SyllogismVennModel } from '../../components/models/logic/SyllogismVennModel';
import { TruthTableModel } from '../../components/models/logic/TruthTableModel';
import { LOGIC_CATALOGS } from '../logic/catalogs';
import { LOGIC_CHAPTERS, LOGIC_PARTS } from '../logic/chapters';
import {
  LOGIC_GLOSSARY,
  LOGIC_QUIZ,
  LOGIC_SCHOOLS,
  LOGIC_TIMELINE,
} from '../logic/reference';
import type { DisciplineModuleContent } from '../types';

const logicModule: DisciplineModuleContent = {
  disciplineId: 'logic',
  chapters: LOGIC_CHAPTERS,
  parts: LOGIC_PARTS,
  models: [
    { id: 'truth-table', label: 'Truth-Table Evaluator', chapterRef: 'Ch. 02', render: () => <TruthTableModel /> },
    { id: 'syllogism-venn', label: 'Syllogism Venn Check', chapterRef: 'Ch. 03', render: () => <SyllogismVennModel /> },
    { id: 'kripke-modal', label: 'Kripke Frame Explorer', chapterRef: 'Ch. 06', render: () => <KripkeModalModel /> },
    { id: 'set-algebra', label: 'Set Algebra & Venn', chapterRef: 'Ch. 07', render: () => <SetAlgebraModel /> },
  ],
  catalogs: LOGIC_CATALOGS,
  timeline: LOGIC_TIMELINE,
  schools: LOGIC_SCHOOLS,
  glossary: LOGIC_GLOSSARY,
  quiz: LOGIC_QUIZ,
};

export default logicModule;
