import { BeamBendingModel } from '../../components/models/engineering/BeamBendingModel';
import { PidRobotModel } from '../../components/models/engineering/PidRobotModel';
import { RcFilterModel } from '../../components/models/engineering/RcFilterModel';
import { StressStrainModel } from '../../components/models/engineering/StressStrainModel';
import { ENGINEERING_CATALOGS } from '../engineering/catalogs';
import { ENGINEERING_CHAPTERS, ENGINEERING_PARTS } from '../engineering/chapters';
import {
  ENGINEERING_GLOSSARY,
  ENGINEERING_QUIZ,
  ENGINEERING_SCHOOLS,
  ENGINEERING_TIMELINE,
} from '../engineering/reference';
import type { DisciplineModuleContent } from '../types';

const engineeringModule: DisciplineModuleContent = {
  disciplineId: 'engineering',
  chapters: ENGINEERING_CHAPTERS,
  parts: ENGINEERING_PARTS,
  models: [
    { id: 'stress-strain', label: 'Stress–Strain Curves', chapterRef: 'Ch. 02', render: () => <StressStrainModel /> },
    { id: 'rc-filter', label: 'RC Bode Filter', chapterRef: 'Ch. 07', render: () => <RcFilterModel /> },
    { id: 'beam-bending', label: 'Beam Bending', chapterRef: 'Ch. 09', render: () => <BeamBendingModel /> },
    { id: 'pid-robot', label: 'Inverse Kinematics', chapterRef: 'Ch. 12', render: () => <PidRobotModel /> },
  ],
  catalogs: ENGINEERING_CATALOGS,
  timeline: ENGINEERING_TIMELINE,
  schools: ENGINEERING_SCHOOLS,
  glossary: ENGINEERING_GLOSSARY,
  quiz: ENGINEERING_QUIZ,
};

export default engineeringModule;
