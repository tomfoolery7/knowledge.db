import { BayesUpdateModel } from '../../components/models/statistics/BayesUpdateModel';
import { CltSamplingModel } from '../../components/models/statistics/CltSamplingModel';
import { DistributionsModel } from '../../components/models/statistics/DistributionsModel';
import { RegressionOlsModel } from '../../components/models/statistics/RegressionOlsModel';
import { STATS_CATALOGS } from '../statistics/catalogs';
import { STATS_CHAPTERS, STATS_PARTS } from '../statistics/chapters';
import {
  STATS_GLOSSARY,
  STATS_QUIZ,
  STATS_SCHOOLS,
  STATS_TIMELINE,
} from '../statistics/reference';
import type { DisciplineModuleContent } from '../types';

const statisticsModule: DisciplineModuleContent = {
  disciplineId: 'statistics',
  chapters: STATS_CHAPTERS,
  parts: STATS_PARTS,
  models: [
    { id: 'bayes-update', label: 'Bayesian Posterior', chapterRef: 'Ch. 02', render: () => <BayesUpdateModel /> },
    { id: 'distributions', label: 'PDF / PMF Explorer', chapterRef: 'Ch. 03', render: () => <DistributionsModel /> },
    { id: 'clt-sampling', label: 'Central Limit Theorem', chapterRef: 'Ch. 04', render: () => <CltSamplingModel /> },
    { id: 'regression-ols', label: 'OLS Leverage & Fit', chapterRef: 'Ch. 08', render: () => <RegressionOlsModel /> },
  ],
  catalogs: STATS_CATALOGS,
  timeline: STATS_TIMELINE,
  schools: STATS_SCHOOLS,
  glossary: STATS_GLOSSARY,
  quiz: STATS_QUIZ,
};

export default statisticsModule;
