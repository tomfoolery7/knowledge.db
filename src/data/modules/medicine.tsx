import { CardioPressureModel } from '../../components/models/medicine/CardioPressureModel';
import { DiagnosticPredictiveModel } from '../../components/models/medicine/DiagnosticPredictiveModel';
import { PkClearanceModel } from '../../components/models/medicine/PkClearanceModel';
import { SirEpidemicModel } from '../../components/models/medicine/SirEpidemicModel';
import { MEDICINE_CATALOGS } from '../medicine/catalogs';
import { MEDICINE_CHAPTERS, MEDICINE_PARTS } from '../medicine/chapters';
import {
  MEDICINE_GLOSSARY,
  MEDICINE_QUIZ,
  MEDICINE_SCHOOLS,
  MEDICINE_TIMELINE,
} from '../medicine/reference';
import type { DisciplineModuleContent } from '../types';

const medicineModule: DisciplineModuleContent = {
  disciplineId: 'medicine',
  chapters: MEDICINE_CHAPTERS,
  parts: MEDICINE_PARTS,
  models: [
    { id: 'cardio-pressure', label: 'Hemodynamics (MAP)', chapterRef: 'Ch. 04', render: () => <CardioPressureModel /> },
    { id: 'pk-clearance', label: 'PK Clearance', chapterRef: 'Ch. 08', render: () => <PkClearanceModel /> },
    { id: 'diagnostic-predictive', label: 'Screening PPV', chapterRef: 'Ch. 07', render: () => <DiagnosticPredictiveModel /> },
    { id: 'sir-epidemic', label: 'SIR Epidemic', chapterRef: 'Ch. 10', render: () => <SirEpidemicModel /> },
  ],
  catalogs: MEDICINE_CATALOGS,
  timeline: MEDICINE_TIMELINE,
  schools: MEDICINE_SCHOOLS,
  glossary: MEDICINE_GLOSSARY,
  quiz: MEDICINE_QUIZ,
};

export default medicineModule;
