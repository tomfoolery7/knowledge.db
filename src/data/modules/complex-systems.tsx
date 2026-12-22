import { BifurcationDiagramModel } from '../../components/models/complex-systems/BifurcationDiagramModel';
import { CellularAutomatonModel } from '../../components/models/complex-systems/CellularAutomatonModel';
import { EntropyBinaryModel } from '../../components/models/complex-systems/EntropyBinaryModel';
import { KlDivergenceModel } from '../../components/models/complex-systems/KlDivergenceModel';
import { KuramotoSyncModel } from '../../components/models/complex-systems/KuramotoSyncModel';
import { LogisticMapModel } from '../../components/models/complex-systems/LogisticMapModel';
import { NetworkRobustnessModel } from '../../components/models/complex-systems/NetworkRobustnessModel';
import { PercolationGridModel } from '../../components/models/complex-systems/PercolationGridModel';
import { PidControlModel } from '../../components/models/complex-systems/PidControlModel';
import { SchellingModel } from '../../components/models/complex-systems/SchellingModel';
import { CSYS_CATALOGS } from '../complex-systems/catalogs';
import { CSYS_CHAPTERS, CSYS_PARTS } from '../complex-systems/chapters';
import {
  CSYS_GLOSSARY,
  CSYS_QUIZ,
  CSYS_SCHOOLS,
  CSYS_TIMELINE,
} from '../complex-systems/reference';
import {
  CSYS_EXTRA_GLOSSARY,
  CSYS_EXTRA_QUIZ,
  CSYS_EXTRA_SCHOOLS,
  CSYS_EXTRA_TIMELINE,
} from '../complex-systems/referenceExtra';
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
    { id: 'kl-divergence', label: 'KL & JS Divergence', chapterRef: 'Ch. 13', render: () => <KlDivergenceModel /> },
    { id: 'bifurcation-cusp', label: 'Bifurcation Normal Forms', chapterRef: 'Ch. 16', render: () => <BifurcationDiagramModel /> },
    { id: 'percolation-grid', label: '2D Site Percolation', chapterRef: 'Ch. 18', render: () => <PercolationGridModel /> },
    { id: 'schelling-sim', label: 'Schelling Lattice', chapterRef: 'Ch. 19', render: () => <SchellingModel /> },
    { id: 'kuramoto-sync', label: 'Kuramoto Oscillators', chapterRef: 'Ch. 21', render: () => <KuramotoSyncModel /> },
    { id: 'network-robustness', label: 'Hub Attack Robustness', chapterRef: 'Ch. 22', render: () => <NetworkRobustnessModel /> },
  ],
  catalogs: CSYS_CATALOGS,
  timeline: [...CSYS_TIMELINE, ...CSYS_EXTRA_TIMELINE],
  schools: [...CSYS_SCHOOLS, ...CSYS_EXTRA_SCHOOLS],
  glossary: [...CSYS_GLOSSARY, ...CSYS_EXTRA_GLOSSARY],
  quiz: [...CSYS_QUIZ, ...CSYS_EXTRA_QUIZ],
};

export default complexSystemsModule;
