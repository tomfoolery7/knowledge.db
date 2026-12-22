import { BanditThompsonModel } from '../../components/models/statistics/BanditThompsonModel';
import { BayesUpdateModel } from '../../components/models/statistics/BayesUpdateModel';
import { BetaBinomialModel } from '../../components/models/statistics/BetaBinomialModel';
import { CltSamplingModel } from '../../components/models/statistics/CltSamplingModel';
import { DistributionsModel } from '../../components/models/statistics/DistributionsModel';
import { KaplanMeierModel } from '../../components/models/statistics/KaplanMeierModel';
import { PcaProjectionModel } from '../../components/models/statistics/PcaProjectionModel';
import { RegressionOlsModel } from '../../components/models/statistics/RegressionOlsModel';
import { RocCurveModel } from '../../components/models/statistics/RocCurveModel';
import { SequentialPeekModel } from '../../components/models/statistics/SequentialPeekModel';
import { STATS_CATALOGS } from '../statistics/catalogs';
import { STATS_CHAPTERS, STATS_PARTS } from '../statistics/chapters';
import {
  STATS_GLOSSARY,
  STATS_QUIZ,
  STATS_SCHOOLS,
  STATS_TIMELINE,
} from '../statistics/reference';
import {
  STATS_EXTRA_GLOSSARY,
  STATS_EXTRA_QUIZ,
  STATS_EXTRA_SCHOOLS,
  STATS_EXTRA_TIMELINE,
} from '../statistics/referenceExtra';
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
    { id: 'beta-binomial', label: 'Beta–Binomial Update', chapterRef: 'Ch. 13', render: () => <BetaBinomialModel /> },
    { id: 'roc-curve', label: 'ROC Curve & AUC', chapterRef: 'Ch. 14', render: () => <RocCurveModel /> },
    { id: 'pca-projection', label: '2D PCA & Ellipse', chapterRef: 'Ch. 16', render: () => <PcaProjectionModel /> },
    { id: 'kaplan-meier', label: 'Kaplan–Meier Survival', chapterRef: 'Ch. 19', render: () => <KaplanMeierModel /> },
    { id: 'sequential-peek', label: 'Sequential Stopping', chapterRef: 'Ch. 21', render: () => <SequentialPeekModel /> },
    { id: 'ev-value-bandit', label: 'Bandit Regret', chapterRef: 'Ch. 24', render: () => <BanditThompsonModel /> },
  ],
  catalogs: STATS_CATALOGS,
  timeline: [...STATS_TIMELINE, ...STATS_EXTRA_TIMELINE],
  schools: [...STATS_SCHOOLS, ...STATS_EXTRA_SCHOOLS],
  glossary: [...STATS_GLOSSARY, ...STATS_EXTRA_GLOSSARY],
  quiz: [...STATS_QUIZ, ...STATS_EXTRA_QUIZ],
};

export default statisticsModule;
