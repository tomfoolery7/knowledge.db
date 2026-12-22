import { BrachistochroneModel } from '../../components/models/mathematics/BrachistochroneModel';
import { ComplexPlaneModel } from '../../components/models/mathematics/ComplexPlaneModel';
import { DerivativeIntegralModel } from '../../components/models/mathematics/DerivativeIntegralModel';
import { EllipticCurveModel } from '../../components/models/mathematics/EllipticCurveModel';
import { FourierSynthesisModel } from '../../components/models/mathematics/FourierSynthesisModel';
import { GradientDescentModel } from '../../components/models/mathematics/GradientDescentModel';
import { MatrixTransformModel } from '../../components/models/mathematics/MatrixTransformModel';
import { NewtonMethodModel } from '../../components/models/mathematics/NewtonMethodModel';
import { PrimeSieveModel } from '../../components/models/mathematics/PrimeSieveModel';
import { RandomWalkModel } from '../../components/models/mathematics/RandomWalkModel';
import { MATH_CATALOGS } from '../mathematics/catalogs';
import { MATH_CHAPTERS, MATH_PARTS } from '../mathematics/chapters';
import {
  MATH_GLOSSARY,
  MATH_QUIZ,
  MATH_SCHOOLS,
  MATH_TIMELINE,
} from '../mathematics/reference';
import {
  MATH_EXTRA_GLOSSARY,
  MATH_EXTRA_QUIZ,
  MATH_EXTRA_SCHOOLS,
  MATH_EXTRA_TIMELINE,
} from '../mathematics/referenceExtra';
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
    { id: 'elliptic-curve', label: 'Elliptic Curve Group Law', chapterRef: 'Ch. 15', render: () => <EllipticCurveModel /> },
    { id: 'fourier-synthesis', label: 'Fourier Synthesis', chapterRef: 'Ch. 19', render: () => <FourierSynthesisModel /> },
    { id: 'brachistochrone', label: 'Brachistochrone Descent', chapterRef: 'Ch. 20', render: () => <BrachistochroneModel /> },
    { id: 'random-walk', label: 'Brownian Motion', chapterRef: 'Ch. 21', render: () => <RandomWalkModel /> },
    { id: 'gradient-descent', label: 'Gradient Descent', chapterRef: 'Ch. 23', render: () => <GradientDescentModel /> },
    { id: 'newton-method', label: 'Newton–Raphson', chapterRef: 'Ch. 24', render: () => <NewtonMethodModel /> },
  ],
  catalogs: MATH_CATALOGS,
  timeline: [...MATH_TIMELINE, ...MATH_EXTRA_TIMELINE],
  schools: [...MATH_SCHOOLS, ...MATH_EXTRA_SCHOOLS],
  glossary: [...MATH_GLOSSARY, ...MATH_EXTRA_GLOSSARY],
  quiz: [...MATH_QUIZ, ...MATH_EXTRA_QUIZ],
};

export default mathematicsModule;
