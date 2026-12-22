import { GiniLorenzModel } from '../../components/models/economics/GiniLorenzModel';
import { NashPrisonerModel } from '../../components/models/economics/NashPrisonerModel';
import { SolowGrowthModel } from '../../components/models/economics/SolowGrowthModel';
import { SupplyDemandModel } from '../../components/models/economics/SupplyDemandModel';
import { ECONOMICS_CATALOGS } from '../economics/catalogs';
import { ECONOMICS_CHAPTERS, ECONOMICS_PARTS } from '../economics/chapters';
import {
  ECONOMICS_GLOSSARY,
  ECONOMICS_QUIZ,
  ECONOMICS_SCHOOLS,
  ECONOMICS_TIMELINE,
} from '../economics/reference';
import type { DisciplineModuleContent } from '../types';

const economicsModule: DisciplineModuleContent = {
  disciplineId: 'economics',
  chapters: ECONOMICS_CHAPTERS,
  parts: ECONOMICS_PARTS,
  models: [
    { id: 'supply-demand', label: 'Supply, Demand & Tax', chapterRef: 'Ch. 02', render: () => <SupplyDemandModel /> },
    { id: 'nash-prisoner', label: 'Prisoner’s Dilemma', chapterRef: 'Ch. 05', render: () => <NashPrisonerModel /> },
    { id: 'solow-growth', label: 'Solow Steady State', chapterRef: 'Ch. 07', render: () => <SolowGrowthModel /> },
    { id: 'gini-lorenz', label: 'Lorenz & Gini', chapterRef: 'Ch. 12', render: () => <GiniLorenzModel /> },
  ],
  catalogs: ECONOMICS_CATALOGS,
  timeline: ECONOMICS_TIMELINE,
  schools: ECONOMICS_SCHOOLS,
  glossary: ECONOMICS_GLOSSARY,
  quiz: ECONOMICS_QUIZ,
};

export default economicsModule;
