import { ArrheniusKineticsModel } from '../../components/models/chemistry/ArrheniusKineticsModel';
import { GibbsSpontaneityModel } from '../../components/models/chemistry/GibbsSpontaneityModel';
import { PeriodicTrendsModel } from '../../components/models/chemistry/PeriodicTrendsModel';
import { TitrationCurveModel } from '../../components/models/chemistry/TitrationCurveModel';
import { CHEMISTRY_CATALOGS } from '../chemistry/catalogs';
import { CHEMISTRY_CHAPTERS, CHEMISTRY_PARTS } from '../chemistry/chapters';
import {
  CHEMISTRY_GLOSSARY,
  CHEMISTRY_QUIZ,
  CHEMISTRY_SCHOOLS,
  CHEMISTRY_TIMELINE,
} from '../chemistry/reference';
import type { DisciplineModuleContent } from '../types';

const chemistryModule: DisciplineModuleContent = {
  disciplineId: 'chemistry',
  chapters: CHEMISTRY_CHAPTERS,
  parts: CHEMISTRY_PARTS,
  models: [
    { id: 'periodic-trends', label: 'Periodic Trends', chapterRef: 'Ch. 01', render: () => <PeriodicTrendsModel /> },
    { id: 'gibbs-spontaneity', label: 'Gibbs Free Energy', chapterRef: 'Ch. 04', render: () => <GibbsSpontaneityModel /> },
    { id: 'arrhenius-kinetics', label: 'Activation Barrier', chapterRef: 'Ch. 05', render: () => <ArrheniusKineticsModel /> },
    { id: 'titration-curve', label: 'Titration & Buffers', chapterRef: 'Ch. 06', render: () => <TitrationCurveModel /> },
  ],
  catalogs: CHEMISTRY_CATALOGS,
  timeline: CHEMISTRY_TIMELINE,
  schools: CHEMISTRY_SCHOOLS,
  glossary: CHEMISTRY_GLOSSARY,
  quiz: CHEMISTRY_QUIZ,
};

export default chemistryModule;
