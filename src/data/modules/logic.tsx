import { BooleanKarnaughModel } from '../../components/models/logic/BooleanKarnaughModel';
import { DeonticSquareModel } from '../../components/models/logic/DeonticSquareModel';
import { DpllSolverModel } from '../../components/models/logic/DpllSolverModel';
import { FuzzyMembershipModel } from '../../components/models/logic/FuzzyMembershipModel';
import { KripkeModalModel } from '../../components/models/logic/KripkeModalModel';
import { LambdaReducerModel } from '../../components/models/logic/LambdaReducerModel';
import { OrdinalHierarchyModel } from '../../components/models/logic/OrdinalHierarchyModel';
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
import {
  LOGIC_EXTRA_GLOSSARY,
  LOGIC_EXTRA_QUIZ,
  LOGIC_EXTRA_SCHOOLS,
  LOGIC_EXTRA_TIMELINE,
} from '../logic/referenceExtra';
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
    { id: 'boolean-karnaugh', label: 'Karnaugh Minimizer', chapterRef: 'Ch. 13', render: () => <BooleanKarnaughModel /> },
    { id: 'lambda-reducer', label: 'Lambda β-Stepper', chapterRef: 'Ch. 16', render: () => <LambdaReducerModel /> },
    { id: 'dpll-solver', label: 'DPLL Unit Prop', chapterRef: 'Ch. 17', render: () => <DpllSolverModel /> },
    { id: 'ordinal-hierarchy', label: 'Ordinals & Hierarchy', chapterRef: 'Ch. 19', render: () => <OrdinalHierarchyModel /> },
    { id: 'deontic-square', label: 'Deontic Square', chapterRef: 'Ch. 22', render: () => <DeonticSquareModel /> },
    { id: 'fuzzy-membership', label: 'Fuzzy T-Norms', chapterRef: 'Ch. 23', render: () => <FuzzyMembershipModel /> },
  ],
  catalogs: LOGIC_CATALOGS,
  timeline: [...LOGIC_TIMELINE, ...LOGIC_EXTRA_TIMELINE],
  schools: [...LOGIC_SCHOOLS, ...LOGIC_EXTRA_SCHOOLS],
  glossary: [...LOGIC_GLOSSARY, ...LOGIC_EXTRA_GLOSSARY],
  quiz: [...LOGIC_QUIZ, ...LOGIC_EXTRA_QUIZ],
};

export default logicModule;
