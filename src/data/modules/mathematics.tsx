import { ComplexPlaneModel } from '../../components/models/mathematics/ComplexPlaneModel';
import { DerivativeIntegralModel } from '../../components/models/mathematics/DerivativeIntegralModel';
import { MatrixTransformModel } from '../../components/models/mathematics/MatrixTransformModel';
import { PrimeSieveModel } from '../../components/models/mathematics/PrimeSieveModel';
import { MATH_CATALOGS } from '../mathematics/catalogs';
import { MATH_CHAPTERS, MATH_PARTS } from '../mathematics/chapters';
import {
  MATH_GLOSSARY,
  MATH_QUIZ,
  MATH_SCHOOLS,
  MATH_TIMELINE,
} from '../mathematics/reference';
import type { DisciplineModuleContent } from '../types';

const mathematicsModule: DisciplineModuleContent = {
  disciplineId: 'mathematics',
  chapters: MATH_CHAPTERS,
  parts: MATH_PARTS,
  models: [
    { id: 'prime-sieve', label: 'Prime Sieve (1–120)', chapterRef: 'Ch. 02', render: () => <PrimeSieveModel /> },
    { id: 'matrix-transform', label: 'Matrix Transformation', chapterRef: 'Ch. 03', render: () => <MatrixTransformModel /> },
    { id: 'derivative-integral', label: 'Derivative & Integral', chapterRef: 'Ch. 07', render: () => <DerivativeIntegralModel /> },
    { id: 'complex-plane', label: 'Complex Exponentiation', chapterRef: 'Ch. 09', render: () => <ComplexPlaneModel /> },
  ],
  catalogs: MATH_CATALOGS,
  timeline: MATH_TIMELINE,
  schools: MATH_SCHOOLS,
  glossary: MATH_GLOSSARY,
  quiz: MATH_QUIZ,
};

export default mathematicsModule;
