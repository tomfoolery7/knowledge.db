import { IpaVowelSpaceModel } from '../../components/models/literature/IpaVowelSpaceModel';
import { MeterScansionModel } from '../../components/models/literature/MeterScansionModel';
import { NarrativeArcModel } from '../../components/models/literature/NarrativeArcModel';
import { SaussureSignModel } from '../../components/models/literature/SaussureSignModel';
import { LITERATURE_CATALOGS } from '../literature/catalogs';
import { LITERATURE_CHAPTERS, LITERATURE_PARTS } from '../literature/chapters';
import { LITERATURE_EXTRA_GLOSSARY, LITERATURE_EXTRA_QUIZ } from '../literature/extraChapters';
import {
  LITERATURE_GLOSSARY,
  LITERATURE_QUIZ,
  LITERATURE_SCHOOLS,
  LITERATURE_TIMELINE,
} from '../literature/reference';
import type { DisciplineModuleContent } from '../types';

const literatureModule: DisciplineModuleContent = {
  disciplineId: 'literature',
  chapters: LITERATURE_CHAPTERS,
  parts: LITERATURE_PARTS,
  models: [
    { id: 'ipa-vowel-space', label: 'IPA Vowel Space', chapterRef: 'Ch. 01', render: () => <IpaVowelSpaceModel /> },
    { id: 'saussure-sign', label: 'Signifier & Signified', chapterRef: 'Ch. 06', render: () => <SaussureSignModel /> },
    { id: 'meter-scansion', label: 'Meter & Scansion', chapterRef: 'Ch. 07', render: () => <MeterScansionModel /> },
    { id: 'narrative-arc', label: 'Narrative Tension', chapterRef: 'Ch. 08', render: () => <NarrativeArcModel /> },
  ],
  catalogs: LITERATURE_CATALOGS,
  timeline: LITERATURE_TIMELINE,
  schools: LITERATURE_SCHOOLS,
  glossary: [...LITERATURE_GLOSSARY, ...LITERATURE_EXTRA_GLOSSARY],
  quiz: [...LITERATURE_QUIZ, ...LITERATURE_EXTRA_QUIZ],
};

export default literatureModule;
