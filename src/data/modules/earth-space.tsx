import { GreenhouseBalanceModel } from '../../components/models/earth-space/GreenhouseBalanceModel';
import { HrDiagramModel } from '../../components/models/earth-space/HrDiagramModel';
import { HubbleExpansionModel } from '../../components/models/earth-space/HubbleExpansionModel';
import { RadiometricDecayModel } from '../../components/models/earth-space/RadiometricDecayModel';
import { EARTH_SPACE_CATALOGS } from '../earth-space/catalogs';
import { EARTH_SPACE_CHAPTERS, EARTH_SPACE_PARTS } from '../earth-space/chapters';
import {
  EARTH_SPACE_GLOSSARY,
  EARTH_SPACE_QUIZ,
  EARTH_SPACE_SCHOOLS,
  EARTH_SPACE_TIMELINE,
} from '../earth-space/reference';
import type { DisciplineModuleContent } from '../types';

const earthSpaceModule: DisciplineModuleContent = {
  disciplineId: 'earth-space',
  chapters: EARTH_SPACE_CHAPTERS,
  parts: EARTH_SPACE_PARTS,
  models: [
    { id: 'radiometric-decay', label: 'Radiometric Decay', chapterRef: 'Ch. 03', render: () => <RadiometricDecayModel /> },
    { id: 'greenhouse-balance', label: 'Greenhouse Balance', chapterRef: 'Ch. 06', render: () => <GreenhouseBalanceModel /> },
    { id: 'hr-diagram', label: 'H–R Diagram', chapterRef: 'Ch. 11', render: () => <HrDiagramModel /> },
    { id: 'hubble-expansion', label: 'Hubble Expansion', chapterRef: 'Ch. 12', render: () => <HubbleExpansionModel /> },
  ],
  catalogs: EARTH_SPACE_CATALOGS,
  timeline: EARTH_SPACE_TIMELINE,
  schools: EARTH_SPACE_SCHOOLS,
  glossary: EARTH_SPACE_GLOSSARY,
  quiz: EARTH_SPACE_QUIZ,
};

export default earthSpaceModule;
