import { HarmonicOscillatorModel } from '../../components/models/physics/HarmonicOscillatorModel';
import { ProjectileMotionModel } from '../../components/models/physics/ProjectileMotionModel';
import { QuantumBoxModel } from '../../components/models/physics/QuantumBoxModel';
import { RelativityLorentzModel } from '../../components/models/physics/RelativityLorentzModel';
import { PHYSICS_CATALOGS } from '../physics/catalogs';
import { PHYSICS_CHAPTERS, PHYSICS_PARTS } from '../physics/chapters';
import {
  PHYSICS_GLOSSARY,
  PHYSICS_QUIZ,
  PHYSICS_SCHOOLS,
  PHYSICS_TIMELINE,
} from '../physics/reference';
import type { DisciplineModuleContent } from '../types';

const physicsModule: DisciplineModuleContent = {
  disciplineId: 'physics',
  chapters: PHYSICS_CHAPTERS,
  parts: PHYSICS_PARTS,
  models: [
    { id: 'projectile-motion', label: 'Projectile Trajectory', chapterRef: 'Ch. 01', render: () => <ProjectileMotionModel /> },
    { id: 'harmonic-oscillator', label: 'Damped Oscillator', chapterRef: 'Ch. 03', render: () => <HarmonicOscillatorModel /> },
    { id: 'relativity-lorentz', label: 'Lorentz Factor', chapterRef: 'Ch. 09', render: () => <RelativityLorentzModel /> },
    { id: 'quantum-box', label: 'Quantum Box States', chapterRef: 'Ch. 10', render: () => <QuantumBoxModel /> },
  ],
  catalogs: PHYSICS_CATALOGS,
  timeline: PHYSICS_TIMELINE,
  schools: PHYSICS_SCHOOLS,
  glossary: PHYSICS_GLOSSARY,
  quiz: PHYSICS_QUIZ,
};

export default physicsModule;
