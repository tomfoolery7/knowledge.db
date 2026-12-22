import { CentralPlaceModel } from '../../components/models/geography/CentralPlaceModel';
import { DemographicTransitionModel } from '../../components/models/geography/DemographicTransitionModel';
import { ProjectionTradeoffModel } from '../../components/models/geography/ProjectionTradeoffModel';
import { UrbanDensityModel } from '../../components/models/geography/UrbanDensityModel';
import { GEOGRAPHY_CATALOGS } from '../geography/catalogs';
import { GEOGRAPHY_CHAPTERS, GEOGRAPHY_PARTS } from '../geography/chapters';
import {
  GEOGRAPHY_GLOSSARY,
  GEOGRAPHY_QUIZ,
  GEOGRAPHY_SCHOOLS,
  GEOGRAPHY_TIMELINE,
} from '../geography/reference';
import type { DisciplineModuleContent } from '../types';

const geographyModule: DisciplineModuleContent = {
  disciplineId: 'geography',
  chapters: GEOGRAPHY_CHAPTERS,
  parts: GEOGRAPHY_PARTS,
  models: [
    { id: 'projection-tradeoff', label: 'Map Projections', chapterRef: 'Ch. 04', render: () => <ProjectionTradeoffModel /> },
    { id: 'demographic-transition', label: 'Demographic Transition', chapterRef: 'Ch. 06', render: () => <DemographicTransitionModel /> },
    { id: 'central-place', label: 'Central Place Theory', chapterRef: 'Ch. 09', render: () => <CentralPlaceModel /> },
    { id: 'urban-density', label: 'Urban Density Gradient', chapterRef: 'Ch. 10', render: () => <UrbanDensityModel /> },
  ],
  catalogs: GEOGRAPHY_CATALOGS,
  timeline: GEOGRAPHY_TIMELINE,
  schools: GEOGRAPHY_SCHOOLS,
  glossary: GEOGRAPHY_GLOSSARY,
  quiz: GEOGRAPHY_QUIZ,
};

export default geographyModule;
