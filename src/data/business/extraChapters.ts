import type { Chapter, GlossaryEntry, QuizQuestion } from '../types';

export const BUSINESS_EXTRA_CHAPTER: Chapter = {
  id: 'bus-13',
  number: '04',
  slug: 'auditing-internal-controls-assurance',
  part: 'Accounting & Finance',
  domain: 'Auditing & Assurance',
  title: 'Auditing, Internal Controls & Financial Assurance',
  subtitle: 'Materiality, audit risk, segregation of duties, statistical sampling, independence, and assurance opinions.',
  summary: 'How independent auditors verify financial statements, detect internal control failures, and maintain capital-market trust.',
  readTime: '6 min read',
  sections: [
    {
      id: 'audit-risk-model',
      title: 'Why External Assurance Exists and the Audit Risk Model',
      paragraphs: [
        'Managers possess private information about firm performance and often face incentives to smooth earnings or delay loss recognition. External auditing resolves this agency asymmetry by testing whether published financial statements conform materially to GAAP or IFRS—providing *reasonable assurance* rather than an absolute guarantee against every hidden fraud.',
        'Auditors cannot examine every transaction in a global enterprise, so they allocate effort through the audit risk equation: $\\text{AR} = \\text{IR} \\times \\text{CR} \\times \\text{DR}$, balancing inherent risk (complexity or fraud temptation), control risk (likelihood internal checks fail), and detection risk (chance audit testing misses a material misstatement).',
      ],
      keyPoints: [
        { term: 'Materiality', detail: 'Magnitude of omission or misstatement likely to alter a reasonable investor’s decision.' },
        { term: 'Reasonable vs. Absolute Assurance', detail: 'Because audits rely on sampling and management representations, they substantially reduce—but cannot eliminate—error.' },
        { term: 'Professional Skepticism', detail: 'Testing corroborating third-party evidence (bank confirmations, physical counts) rather than accepting assertions at face value.' },
      ],
    },
    {
      id: 'internal-controls-sox',
      title: 'Internal Controls and Segregation of Duties',
      paragraphs: [
        'Sound financial reporting starts before the auditor arrives through internal controls—policies ensuring transactions are properly authorized, recorded, and reconciled. The foundational principle is *segregation of duties*: no single employee should simultaneously authorize a payment, hold custody of the cash or asset, and record the journal entry in the ledger.',
        'Following major early-2000s accounting scandals (Enron, WorldCom), frameworks such as the Sarbanes–Oxley Act (SOX) required public-company executives to certify both financial statements and internal-control effectiveness, while prohibiting auditors from simultaneously supplying lucrative consulting services that impair independence.',
      ],
      comparison: {
        heading: 'Core Audit Opinions',
        columns: ['Opinion Type', 'Meaning', 'Market Signal'],
        rows: [
          ['Unqualified (Clean)', 'Statements present fairly in all material respects', 'Standard investor confidence'],
          ['Qualified', 'Fairly presented except for one bounded departure', 'Targeted scrutiny required'],
          ['Adverse / Disclaimer', 'Pervasive misstatement or insufficient evidence', 'Severe governance red flag'],
        ],
      },
    },
    {
      id: 'independence-and-limits',
      title: 'Auditor Independence and the Expectation Gap',
      paragraphs: [
        'The hardest structural tension in assurance is that audited firms typically pay the auditor’s fee. Mandatory partner rotation, independent audit committees, and public oversight boards (such as the PCAOB) mitigate—though never fully erase—conflicts of interest.',
      ],
      principle: {
        label: 'Audit Risk Identity',
        statement: '$$\\text{AR} = \\text{IR} \\times \\text{CR} \\times \\text{DR}$$ Lower inherent or control failure allows higher tolerable detection risk; weak internal controls force expanded substantive testing.',
      },
    },
  ],
  thinkers: [
    { name: 'R. K. Mautz & H. A. Sharaf', years: '1961', contribution: 'Articulated modern auditing theory around independence, evidentiary validity, and professional skepticism.' },
  ],
  coreTerms: ['Materiality', 'Audit Risk Model', 'Segregation of Duties', 'Internal Control', 'Unqualified Opinion', 'SOX Compliance', 'Reasonable Assurance', 'Expectation Gap'],
  takeaways: [
    'Auditing turns self-reported accounts into credible market signals by pairing statistical testing with independent verification.',
    'Segregation of duties prevents single-actor fraud by separating authorization, custody, and recordkeeping.',
    'Reasonable assurance relies on independence; fee conflicts remain an ongoing governance challenge.',
  ],
};

export const BUSINESS_EXTRA_GLOSSARY: GlossaryEntry[] = [
  { term: 'Materiality', domain: 'Auditing & Assurance', chapterNumber: '04', definition: 'Threshold of misstatement or omission large enough to influence a reasonable financial-statement user’s judgment.' },
  { term: 'Segregation of Duties', domain: 'Auditing & Assurance', chapterNumber: '04', definition: 'Internal control dividing authorization, asset custody, and ledger recording across different people to prevent fraud.' },
  { term: 'Unqualified Opinion', domain: 'Auditing & Assurance', chapterNumber: '04', definition: 'Clean audit conclusion affirming financial statements are fairly presented in all material respects.' },
  { term: 'Expectation Gap', domain: 'Auditing & Assurance', chapterNumber: '04', definition: 'Mismatch between the public’s belief that audits guarantee zero fraud and auditors’ actual mandate of reasonable assurance.' },
];

export const BUSINESS_EXTRA_QUIZ: QuizQuestion[] = [
  {
    id: 'bus-q-aud1',
    chapterNumber: '04',
    domain: 'Auditing & Assurance',
    prompt: 'According to the segregation of duties principle, which three functions should be split across separate employees?',
    options: ['Marketing, sales, and support', 'Authorization, asset custody, and recordkeeping', 'Hiring, payroll, and legal', 'Forecasting, pricing, and auditing'],
    correctIndex: 1,
    explanation: 'Separating authorization, custody, and ledger recording ensures no single individual can both misappropriate an asset and conceal the entry.',
  },
];
