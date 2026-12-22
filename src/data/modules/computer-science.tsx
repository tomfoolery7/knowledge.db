import { BiasVarianceModel } from '../../components/models/computer-science/BiasVarianceModel';
import { BigOModel } from '../../components/models/computer-science/BigOModel';
import { CacheHierarchyModel } from '../../components/models/computer-science/CacheHierarchyModel';
import { CapPacelcModel } from '../../components/models/computer-science/CapPacelcModel';
import { DiffieHellmanModel } from '../../components/models/computer-science/DiffieHellmanModel';
import { FittsLawModel } from '../../components/models/computer-science/FittsLawModel';
import { GraphSearchModel } from '../../components/models/computer-science/GraphSearchModel';
import { HashCollisionModel } from '../../components/models/computer-science/HashCollisionModel';
import { SortingStepsModel } from '../../components/models/computer-science/SortingStepsModel';
import { TcpWindowModel } from '../../components/models/computer-science/TcpWindowModel';
import { CS_CHAPTERS, CS_CHAPTER_PARTS } from '../computer-science/chapters';
import {
  CS_CATALOGS,
  CS_GLOSSARY,
  CS_QUIZ,
  CS_SCHOOLS,
  CS_TIMELINE,
} from '../computer-science/reference';
import type { DisciplineModuleContent } from '../types';

export const COMPUTER_SCIENCE_MODULE: DisciplineModuleContent = {
  disciplineId: 'computer-science',
  chapters: CS_CHAPTERS,
  parts: CS_CHAPTER_PARTS,
  models: [
    { id: 'big-o', label: 'Big-O Growth', chapterRef: 'Ch. 04', render: () => <BigOModel /> },
    { id: 'sorting-steps', label: 'Sorting Stepper', chapterRef: 'Ch. 07', render: () => <SortingStepsModel /> },
    { id: 'graph-search', label: 'Graph Search', chapterRef: 'Ch. 08', render: () => <GraphSearchModel /> },
    { id: 'hash-collision', label: 'Hash Load Factor', chapterRef: 'Ch. 06', render: () => <HashCollisionModel /> },
    { id: 'cache-hierarchy', label: 'Cache & Amdahl', chapterRef: 'Ch. 12', render: () => <CacheHierarchyModel /> },
    { id: 'tcp-window', label: 'TCP Congestion', chapterRef: 'Ch. 14', render: () => <TcpWindowModel /> },
    { id: 'cap-pacelc', label: 'CAP & PACELC', chapterRef: 'Ch. 16', render: () => <CapPacelcModel /> },
    { id: 'diffie-hellman', label: 'Diffie–Hellman', chapterRef: 'Ch. 18', render: () => <DiffieHellmanModel /> },
    { id: 'bias-variance', label: 'Bias–Variance', chapterRef: 'Ch. 20', render: () => <BiasVarianceModel /> },
    { id: 'fitts-law', label: 'Fitts’s Law', chapterRef: 'Ch. 24', render: () => <FittsLawModel /> },
  ],
  catalogs: CS_CATALOGS,
  catalogDisclaimer: 'Educational reference only.',
  timeline: CS_TIMELINE,
  schools: CS_SCHOOLS,
  glossary: CS_GLOSSARY,
  quiz: CS_QUIZ,
};
