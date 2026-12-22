import type { Chapter } from '../types';

export const MEDICINE_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'med-07', number: '08', slug: 'pharmacology-pharmacokinetics-adme-therapeutics', part: 'Therapeutics & Clinical Practice', domain: 'Pharmacology',
    title: 'Pharmacology, Pharmacokinetics (ADME) & Therapeutics',
    subtitle: 'Absorption, distribution, metabolism, excretion, half-life, potency, efficacy, and drug safety.',
    summary: 'How drugs enter, act on receptors, clear through liver/kidney pathways, and reach steady state.',
    readTime: '7 min read', relatedModel: 'pk-clearance',
    sections: [
      { id: 'adme-half-life', title: 'ADME and First-Order Half-Life Kinetics', paragraphs: [
        '*Pharmacokinetics* tracks what the body does to a drug across **ADME**: Absorption, Distribution, Metabolism (often hepatic CYP450), and Excretion (renal). Most agents follow *first-order elimination* with constant *half-life* $t_{1/2} = 0.693\\,V_d / \\text{CL}$, reaching ~97% steady-state plasma levels after **5 half-lives** of regular dosing.'
      ], principle: { label: 'Half-Life & Steady State', statement: '$$t_{1/2} = \\frac{0.693\\,V_d}{\\text{CL}}, \\qquad C(t) = C_0\\,e^{-k t}$$' }, keyPoints: [
        { term: 'Half-Life', detail: 'Time required for plasma drug concentration to fall by 50% under first-order clearance.' },
        { term: 'Bioavailability', detail: 'Fraction $F$ of an administered dose reaching systemic circulation unchanged.' },
      ] },
      { id: 'pharmacodynamics', title: 'Agonists, Antagonists, and Therapeutic Index', paragraphs: [
        '*Pharmacodynamics* describes drug–receptor binding: *potency* ($\\text{EC}_{50}$) reflects dose needed, while *efficacy* ($E_{\\max}$) reflects ceiling response. Narrow *therapeutic index* drugs (warfarin, lithium, digoxin) require active blood-level monitoring to avoid toxicity.'
      ], keyPoints: [
        { term: 'Therapeutic Index', detail: 'Safety ratio comparing toxic dose ($\\text{TD}_{50}$) to effective dose ($\\text{ED}_{50}$).' },
        { term: 'CYP450 Interaction', detail: 'Drug induction or inhibition of liver enzymes altering co-medication blood levels dangerously.' },
      ] },
      { id: 'loading-maint', title: 'Loading vs. Maintenance Dosing', paragraphs: [
        'When urgency demands immediate therapeutic concentration for a long-half-life agent, clinicians give a single loading dose sized by $V_d$.'
      ], comparison: { heading: 'Dosing Determinants', columns: ['Dose Type', 'Primary PK Parameter', 'Goal'], rows: [['Loading dose', 'Volume of distribution ($V_d$)', 'Immediate target peak'], ['Maintenance dose', 'Clearance (CL)', 'Hold steady state'], ['Dose interval', 'Half-life ($t_{1/2}$)', 'Limit peak–trough swing']] } },
    ],
    thinkers: [
      { name: 'Paul Ehrlich', years: '1854–1915', contribution: 'Coined chemotherapy and the receptor-binding “magic bullet” concept.' },
      { name: 'Gertrude Elion', years: '1918–1999', contribution: 'Pioneered rational target-based drug design across antivirals and immunosuppressants.' },
    ],
    coreTerms: ['Half-Life', 'Bioavailability', 'Therapeutic Index', 'CYP450 Interaction', 'Steady State', 'Pharmacodynamics'],
    takeaways: ['Reaching steady state takes ~4–5 half-lives regardless of dose magnitude.', 'Potency controls dose size; efficacy controls maximum achievable therapeutic relief.', 'Renal impairment or CYP450 interactions silently double levels of narrow-index drugs.'],
  },
  {
    id: 'med-08', number: '09', slug: 'surgery-anesthesia-trauma-emergency', part: 'Therapeutics & Clinical Practice', domain: 'Acute Care',
    title: 'Surgery, Anesthesia, Trauma & Emergency Medicine',
    subtitle: 'ABCDE trauma survey, asepsis, perioperative risk, analgesia, and damage-control surgery.',
    summary: 'Stabilizing acute life threats rapidly and performing safe operative intervention.',
    readTime: '6 min read',
    sections: [
      { id: 'abcde-trauma', title: 'Primary Survey (ABCDE) and Stabilization', paragraphs: [
        'Emergency and trauma teams evaluate sequentially by lethality: **A**irway (with cervical protection), **B**reathing, **C**irculation (hemorrhage control), **D**isability (neurologic status), and **E**xposure (prevent hypothermia). Fixing massive bleeding before completing imaging saves lives.'
      ], keyPoints: [
        { term: 'ABCDE Survey', detail: 'Rapid standardized primary assessment prioritizing immediately fatal threats in order.' },
        { term: 'Asepsis', detail: 'Sterile barrier, instrument, and skin-prep protocols slashing surgical site infection.' },
      ] },
      { id: 'anesthesia-periop', title: 'Modern Anesthesia and Perioperative Safety', paragraphs: [
        'Balanced anesthesia combines hypnosis, analgesia, amnesia, and neuromuscular relaxation—continuously monitored by pulse oximetry and end-tidal $\\text{CO}_2$. Surgical checklists prevent wrong-site errors and retained items.'
      ], keyPoints: [
        { term: 'General Anesthesia', detail: 'Reversible drug-induced loss of consciousness, pain perception, and protective reflexes.' },
        { term: 'Damage-Control Surgery', detail: 'Abbreviated operation halting bleeding and contamination before full ICU resuscitation.' },
      ] },
      { id: 'analgesia-tiers', title: 'Multimodal Analgesia', paragraphs: [
        'Combining regional blocks, acetaminophen, NSAIDs, and targeted opioids curbs pain while lowering respiratory and addiction risk.'
      ], comparison: { heading: 'Airway & Hemorrhage Priorities', columns: ['Intervention', 'Trigger', 'Target'], rows: [['Tourniquet / packing', 'Massive limb bleeding', 'Immediate control'], ['Intubation', 'Unprotected airway / GCS $\\le 8$', 'Secure ventilation'], ['Tranexamic acid / blood', 'Hemorrhagic shock', 'Restore perfusion']] } },
    ],
    thinkers: [
      { name: 'Joseph Lister', years: '1827–1912', contribution: 'Introduced antiseptic surgery, drastically cutting postoperative mortality.' },
      { name: 'Virginia Apgar', years: '1909–1974', contribution: 'Created the rapid newborn assessment score transforming obstetric safety.' },
    ],
    coreTerms: ['ABCDE Survey', 'Asepsis', 'General Anesthesia', 'Damage-Control Surgery', 'Perioperative Risk', 'Multimodal Analgesia'],
    takeaways: ['Fix lethal threats (airway, breathing, bleeding) before chasing definitive diagnosis.', 'Sterile technique and team checklists produce enormous operative survival gains.', 'Balanced multimodal analgesia speeds mobilization and cuts opioid complications.'],
  },
  {
    id: 'med-09', number: '07', slug: 'diagnostics-radiology-labs-evidence-based-screening', part: 'Therapeutics & Clinical Practice', domain: 'Diagnostics',
    title: 'Diagnostics, Radiology, Labs & Evidence-Based Screening',
    subtitle: 'Sensitivity, specificity, PPV/NPV, ROC curves, lab error, imaging trade-offs, and screening bias.',
    summary: 'Interpreting tests mathematically so false positives and overdiagnosis do not cause harm.',
    readTime: '7 min read', relatedModel: 'diagnostic-predictive',
    sections: [
      { id: 'predictive-values', title: 'Sensitivity, Specificity, and Base-Rate Paradox', paragraphs: [
        '*Sensitivity* measures true positives among diseased patients (good for ruling *out*, **SnNout**); *specificity* measures true negatives among healthy people (good for ruling *in*, **SpPin**). Crucially, *Positive Predictive Value* (PPV) collapses when *prevalence* is low—even a 95%-accurate test produces mostly false positives when screening rare conditions.'
      ], principle: { label: 'Positive Predictive Value (Bayes)', statement: '$$\\text{PPV} = \\frac{\\text{Sens}\\cdot p}{\\text{Sens}\\cdot p + (1 - \\text{Spec})(1 - p)}$$' }, keyPoints: [
        { term: 'Sensitivity & Specificity', detail: 'Intrinsic test accuracy traits measuring true-positive and true-negative rates.' },
        { term: 'Positive Predictive Value', detail: 'Probability a patient truly has disease given a positive test—strongly prevalence-dependent.' },
      ] },
      { id: 'screening-bias', title: 'Screening Biases and Overdiagnosis', paragraphs: [
        'Effective screening must detect treatable disease early enough to cut *mortality*, not merely extend survival time on paper via *lead-time bias* (earlier diagnosis date) or *length-time bias* (preferentially catching slow-growing indolent tumors).'
      ], keyPoints: [
        { term: 'Lead-Time Bias', detail: 'Apparent survival boost caused by starting the clock earlier without delaying death.' },
        { term: 'Overdiagnosis', detail: 'Detecting true abnormalities that would never have caused symptoms or death in a lifetime.' },
      ] },
      { id: 'roc-thresholds', title: 'Choosing Test Cutoffs (ROC Curves)', paragraphs: [
        'Lowering a threshold boosts sensitivity at the direct cost of specificity; AUC summarizes discrimination across all cutoffs.'
      ], comparison: { heading: 'Screening Quality Criteria', columns: ['Requirement', 'Question Asked', 'Failure Consequence'], rows: [['High prevalence / risk', 'Is disease common enough?', 'False-positive flood'], ['Treatable latent phase', 'Does early therapy save lives?', 'Lead-time illusion'], ['Low downstream harm', 'Are biopsies safe?', 'Overdiagnosis harm']] } },
    ],
    thinkers: [
      { name: 'Thomas Bayes', years: '1701–1761', contribution: 'Provided the probabilistic theorem connecting sensitivity, specificity, and prevalence.' },
      { name: 'Archie Cochrane', years: '1909–1988', contribution: 'Demanded rigorous randomized evidence before scaling clinical screening and treatments.' },
    ],
    coreTerms: ['Sensitivity & Specificity', 'Positive Predictive Value', 'Lead-Time Bias', 'Overdiagnosis', 'ROC Curve', 'Screening Bias'],
    takeaways: ['Low prevalence destroys PPV even when tests boast impressive specificity.', 'Screen only when earlier treatment demonstrably lowers death or severe morbidity.', 'Sensitivity rules out; specificity rules in—thresholds always trade one against the other.'],
  },
  {
    id: 'med-10', number: '10', slug: 'epidemiology-causal-inference-randomized-trials', part: 'Population & Allied Health', domain: 'Epidemiology',
    title: 'Epidemiology, Causal Inference & Randomized Trials',
    subtitle: 'Incidence vs. prevalence, relative/absolute risk, confounding, RCTs, blinding, and SIR models.',
    summary: 'Separating genuine treatment benefit and disease causes from confounding and chance.',
    readTime: '7 min read', relatedModel: 'sir-epidemic',
    sections: [
      { id: 'risk-measures', title: 'Incidence, Prevalence, and Absolute Risk', paragraphs: [
        '*Incidence* counts new cases per time; *prevalence* counts all existing cases at a point. Reporting *relative risk* alone exaggerates benefit: cutting risk from 2% to 1% is a 50% relative reduction but only a 1% *absolute risk reduction* (ARR), giving *Number Needed to Treat* $\\text{NNT} = 1/\\text{ARR} = 100$.'
      ], keyPoints: [
        { term: 'Number Needed to Treat', detail: 'Patients who must receive a treatment to prevent one bad outcome ($1/\\text{ARR}$).' },
        { term: 'Confounding', detail: 'Hidden third variable linked to both exposure and outcome creating spurious association.' },
      ] },
      { id: 'trials-sir', title: 'Randomized Trials and Epidemic Curves', paragraphs: [
        '*Randomized Controlled Trials* (RCTs) balance known *and unknown* confounders across arms, paired with blinding and intention-to-treat analysis. In outbreaks, the *basic reproduction number* $R_0$ governs exponential spread; epidemics peak and decline once effective $R_{\\text{eff}} < 1$.'
      ], keyPoints: [
        { term: 'Randomized Controlled Trial', detail: 'Experimental study randomly assigning participants to neutralize baseline confounding.' },
        { term: 'Basic Reproduction Number', detail: 'Average secondary cases generated by one infectious person in a fully susceptible population ($R_0$).' },
      ] },
      { id: 'study-hierarchy', title: 'Observational vs. Experimental Designs', paragraphs: [
        'Meta-analyses of well-conducted RCTs anchor causal confidence while cohorts track long-term safety.'
      ], comparison: { heading: 'Study Design Strengths', columns: ['Design', 'Primary Metric', 'Key Weakness'], rows: [['Case–control', 'Odds ratio (OR)', 'Recall & selection bias'], ['Cohort', 'Relative risk / hazard', 'Residual confounding'], ['Double-blind RCT', 'ARR / NNT', 'Cost, external validity']] } },
    ],
    thinkers: [
      { name: 'John Snow', years: '1813–1858', contribution: 'Mapped London cholera deaths to the Broad Street pump, founding field epidemiology.' },
      { name: 'Austin Bradford Hill', years: '1897–1991', contribution: 'Led the first modern RCT (streptomycin) and drafted causal inference criteria.' },
    ],
    coreTerms: ['Number Needed to Treat', 'Confounding', 'Randomized Controlled Trial', 'Basic Reproduction Number', 'Intention-to-Treat', 'Incidence & Prevalence'],
    takeaways: ['Always convert flashy relative risk reductions into NNT and absolute risk.', 'Randomization uniquely neutralizes unmeasured confounders before treatment starts.', 'Outbreaks shrink automatically whenever effective $R_e$ drops strictly below 1.'],
  },
  {
    id: 'med-11', number: '11', slug: 'public-health-preventive-medicine-global-health', part: 'Population & Allied Health', domain: 'Public Health',
    title: 'Public Health, Preventive Medicine & Global Health',
    subtitle: 'Social determinants, sanitation, DALYs, surveillance, health policy, and pandemic readiness.',
    summary: 'Population-scale interventions responsible for most of modern human life-expectancy gains.',
    readTime: '6 min read',
    sections: [
      { id: 'prevention-tiers', title: 'Primary, Secondary, and Tertiary Prevention', paragraphs: [
        'Public health acts *upstream*: *primary prevention* stops disease before onset (vaccines, clean water, tobacco taxes); *secondary prevention* detects early cases; *tertiary prevention* limits complications after diagnosis. Non-medical *social determinants of health*—income, housing, education, air quality—often explain larger lifespan gaps than clinic access alone.'
      ], keyPoints: [
        { term: 'Social Determinants', detail: 'Upstream living, economic, educational, and environmental conditions shaping population health.' },
        { term: 'DALY', detail: 'Disability-Adjusted Life Year combining premature years lost with years lived with disability.' },
      ] },
      { id: 'global-health', title: 'Global Burden and Surveillance Systems', paragraphs: [
        'Clean water, vaccination, mosquito control, and maternal-child care drove the sharpest drops in child mortality worldwide. As populations age, cardiovascular disease, diabetes, and mental health dominate global DALYs.'
      ], keyPoints: [
        { term: 'Primary Prevention', detail: 'Interventions stopping pathology before occurrence (immunization, sanitation, nutrition policy).' },
        { term: 'Disease Surveillance', detail: 'Continuous monitoring of case reports, labs, and wastewater to catch outbreaks early.' },
      ] },
      { id: 'cost-effective', title: 'Population vs. High-Risk Strategies', paragraphs: [
        'Geoffrey Rose showed shifting an entire population’s distribution slightly (e.g., sodium, air pollution) often prevents more events than aggressively treating only extreme outliers.'
      ], comparison: { heading: 'Highest-Yield Public Health Levers', columns: ['Lever', 'Scale', 'Primary Impact'], rows: [['Clean water & sanitation', 'Municipal', 'Slashes diarrheal child death'], ['Immunization programs', 'National / global', 'Eradicates/controls epidemics'], ['Tobacco & air policy', 'Regulatory', 'Cuts COPD, CVD, cancer']] } },
    ],
    thinkers: [
      { name: 'Geoffrey Rose', years: '1926–1993', contribution: 'Articulated the prevention paradox between population-wide and high-risk strategies.' },
      { name: 'Paul Farmer', years: '1959–2022', contribution: 'Demonstrated complex infectious care is feasible and equitable in low-resource settings.' },
    ],
    coreTerms: ['Social Determinants', 'DALY', 'Primary Prevention', 'Disease Surveillance', 'Prevention Paradox', 'Health Equity'],
    takeaways: ['Most life-expectancy gains come from prevention, sanitation, and vaccines rather than rescue ICU care.', 'DALYs let health systems compare fatal and chronic disabling conditions on one scale.', 'Small population-wide shifts in risk factors beat extreme focus on outliers alone.'],
  },
  {
    id: 'med-12', number: '12', slug: 'nutrition-exercise-science-nursing-allied-health', part: 'Population & Allied Health', domain: 'Allied Health',
    title: 'Nutrition, Exercise Science, Nursing & Allied Health',
    subtitle: 'Macronutrients, energy balance, cardiorespiratory fitness, nursing care, and rehabilitation.',
    summary: 'Sustaining daily recovery, physical capacity, nutrition, and safe team-based bedside care.',
    readTime: '6 min read',
    sections: [
      { id: 'nutrition-exercise', title: 'Nutrition Science and Exercise Physiology', paragraphs: [
        'Body weight tracks long-term *energy balance* while diet quality—fiber, micronutrients, adequate protein, unsaturated fats, minimal ultra-processed surplus—governs cardiometabolic health. Cardiorespiratory fitness ($\\text{VO}_{2\\max}$) and resistance strength rank among the strongest modifiable predictors of healthy longevity.'
      ], keyPoints: [
        { term: 'VO2 Max', detail: 'Maximal rate of oxygen uptake during exhaustive exercise; benchmark of cardiorespiratory fitness.' },
        { term: 'Energy Balance', detail: 'Net difference between metabolizable caloric intake and total daily energy expenditure.' },
      ] },
      { id: 'nursing-rehab', title: 'Nursing Practice and Multidisciplinary Rehabilitation', paragraphs: [
        'Safe hospitals rely on *interprofessional teams*: nurses monitor minute-to-minute deterioration and medication safety; physical and occupational therapists rebuild gait, strength, and independence; pharmacists catch dosing interactions; dietitians protect recovery nutrition.'
      ], keyPoints: [
        { term: 'Interprofessional Care', detail: 'Coordinated team model uniting physicians, nurses, pharmacists, therapists, and dietitians.' },
        { term: 'Rehabilitation', detail: 'Structured functional therapy restoring mobility, speech, and daily-living autonomy post-injury.' },
      ] },
      { id: 'lifestyle-pillars', title: 'Foundational Lifestyle Targets', paragraphs: [
        'Consistent moderate aerobic work, twice-weekly resistance loading, sufficient sleep, and whole-food diets compound across decades.'
      ], comparison: { heading: 'Allied Health Roles', columns: ['Discipline', 'Core Focus', 'Key Outcome'], rows: [['Nursing', 'Continuous assessment & safety', 'Early escalation, healing'], ['Physical therapy', 'Strength, balance, gait', 'Fall reduction, mobility'], ['Clinical nutrition', 'Targeted macro/micro support', 'Prevents catabolism & frailty']] } },
    ],
    thinkers: [
      { name: 'Florence Nightingale', years: '1820–1910', contribution: 'Modernized nursing hygiene and invented polar-area statistical graphics proving sanitary care saved lives.' },
      { name: 'Kenneth Cooper', years: 'b. 1931', contribution: 'Popularized preventive aerobic conditioning and objective cardiovascular fitness scoring.' },
    ],
    coreTerms: ['VO2 Max', 'Energy Balance', 'Interprofessional Care', 'Rehabilitation', 'Macronutrient', 'Preventive Conditioning'],
    takeaways: ['Cardiorespiratory fitness and muscle strength powerfully predict late-life independence.', 'Bedside nursing vigilance catches subtle clinical decline hours before lab crashes.', 'Rehabilitation restores function so survival translates into actual quality of life.'],
  },
];
