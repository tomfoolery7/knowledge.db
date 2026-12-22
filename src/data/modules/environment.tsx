import { CarbonBudgetModel } from '../../components/models/environment/CarbonBudgetModel';
import { EnergyLcoeModel } from '../../components/models/environment/EnergyLcoeModel';
import { MsyFisheryModel } from '../../components/models/environment/MsyFisheryModel';
import { SoilMoistureModel } from '../../components/models/environment/SoilMoistureModel';
import { ENVIRONMENT_CATALOGS } from '../environment/catalogs';
import { ENVIRONMENT_CHAPTERS, ENVIRONMENT_PARTS } from '../environment/chapters';
import {
  ENVIRONMENT_GLOSSARY,
  ENVIRONMENT_QUIZ,
  ENVIRONMENT_SCHOOLS,
  ENVIRONMENT_TIMELINE,
} from '../environment/reference';
import type { DisciplineModuleContent } from '../types';

const environmentModule: DisciplineModuleContent = {
  disciplineId: 'environment',
  chapters: ENVIRONMENT_CHAPTERS,
  parts: ENVIRONMENT_PARTS,
  models: [
    { id: 'soil-moisture', label: 'Soil Available Water', chapterRef: 'Ch. 02', render: () => <SoilMoistureModel /> },
    { id: 'msy-fishery', label: 'Fishery MSY Curve', chapterRef: 'Ch. 08', render: () => <MsyFisheryModel /> },
    { id: 'carbon-budget', label: 'Carbon Budget', chapterRef: 'Ch. 11', render: () => <CarbonBudgetModel /> },
    { id: 'energy-lcoe', label: 'Energy LCOE', chapterRef: 'Ch. 12', render: () => <EnergyLcoeModel /> },
  ],
  catalogs: ENVIRONMENT_CATALOGS,
  timeline: ENVIRONMENT_TIMELINE,
  schools: ENVIRONMENT_SCHOOLS,
  glossary: ENVIRONMENT_GLOSSARY,
  quiz: ENVIRONMENT_QUIZ,
};

export default environmentModule;
