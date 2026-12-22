import type { ReferenceCatalog } from '../types';

export const MEDICINE_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'formulas',
    label: 'Clinical Equations',
    layout: 'accordion',
    groups: ['Bedside & PK', 'Diagnostics & Epi'],
    entries: [
      { id: 'mf-map', name: 'Mean Arterial Pressure', group: 'Bedside & PK', summary: 'Primary driving perfusion pressure across systemic organs.', fields: [{ label: 'Equation', value: '$\\text{MAP} = \\text{CO} \\times \\text{SVR}$' }, { label: 'Approx', value: '$\\text{DBP} + \\frac{1}{3}(\\text{SBP} - \\text{DBP})$' }, { label: 'Target', value: '$\\ge 65\\,\\text{mmHg}$ in septic shock.' }], relatedChapter: '04' },
      { id: 'mf-t12', name: 'Elimination Half-Life', group: 'Bedside & PK', summary: 'First-order time for plasma drug level to drop by half.', fields: [{ label: 'Equation', value: '$t_{1/2} = \\frac{0.693\\,V_d}{\\text{CL}}$' }, { label: 'Steady State', value: 'Reached in ~4–5 half-lives.' }, { label: 'Washout', value: '~97% cleared after 5 half-lives.' }], relatedChapter: '08' },
      { id: 'mf-bayes', name: 'Positive Predictive Value', group: 'Diagnostics & Epi', summary: 'Posterior disease probability following a positive diagnostic result.', fields: [{ label: 'Equation', value: '$\\text{PPV} = \\frac{\\text{Sens}\\cdot p}{\\text{Sens}\\cdot p + (1-\\text{Spec})(1-p)}$' }, { label: 'Paradox', value: 'Collapses at low disease prevalence.' }], relatedChapter: '07' },
      { id: 'mf-nnt', name: 'Number Needed to Treat', group: 'Diagnostics & Epi', summary: 'Patients treated to avert one adverse clinical event.', fields: [{ label: 'Equation', value: '$\\text{NNT} = 1 / \\text{ARR}$' }, { label: 'Check', value: 'Compare directly against NNH (harm).' }], relatedChapter: '10' },
      { id: 'mf-hit', name: 'Herd Immunity Threshold', group: 'Diagnostics & Epi', summary: 'Immune fraction halting sustained exponential epidemic growth.', fields: [{ label: 'Equation', value: '$H = 1 - 1/R_0$' }, { label: 'Example', value: '$R_0 = 4 \\Rightarrow 75\\%$ immune needed.' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'drugs',
    label: 'Therapeutic Classes',
    layout: 'grid',
    groups: ['Acute & Antimicrobial', 'Chronic Systems'],
    entries: [
      { id: 'md-beta', name: 'Beta-Lactam Antibiotics', group: 'Acute & Antimicrobial', summary: 'Penicillins/cephalosporins blocking bacterial cell-wall synthesis.', fields: [{ label: 'Action', value: 'Bactericidal.' }, { label: 'Watch', value: 'Allergy, resistance.' }], relatedChapter: '03' },
      { id: 'md-ace', name: 'ACE Inhibitors / ARBs', group: 'Chronic Systems', summary: 'Renin-angiotensin blockers lowering BP and kidney progression.', fields: [{ label: 'Use', value: 'Hypertension, heart failure.' }, { label: 'Watch', value: 'Potassium, creatinine.' }], relatedChapter: '04' },
      { id: 'md-statin', name: 'Statins', group: 'Chronic Systems', summary: 'HMG-CoA reductase inhibitors cutting LDL and plaque events.', fields: [{ label: 'Use', value: 'Cardiovascular prevention.' }, { label: 'Outcome', value: 'Lower MI & stroke.' }], relatedChapter: '04' },
      { id: 'md-insulin', name: 'Insulin Formulations', group: 'Chronic Systems', summary: 'Rapid- to basal-acting hormone replacement for glucose control.', fields: [{ label: 'Use', value: 'Type 1 & advanced Type 2.' }, { label: 'Risk', value: 'Hypoglycemia.' }], relatedChapter: '05' },
      { id: 'md-ppi', name: 'Proton Pump Inhibitors', group: 'Chronic Systems', summary: 'Gastric acid suppression protecting ulcers and bleeding.', fields: [{ label: 'Action', value: 'Blocks H+/K+ ATPase.' }, { label: 'Use', value: 'GERD, ulcer healing.' }], relatedChapter: '05' },
      { id: 'md-cpi', name: 'Immune Checkpoints', group: 'Acute & Antimicrobial', summary: 'Monoclonal antibodies releasing T-cell brakes against tumors.', fields: [{ label: 'Targets', value: 'PD-1, PD-L1, CTLA-4.' }, { label: 'Risk', value: 'Immune-related colitis.' }], relatedChapter: '02' },
    ],
  },
  {
    id: 'tests',
    label: 'Diagnostic Pillars',
    layout: 'grid',
    groups: ['Imaging & Labs', 'Bedside Tools'],
    entries: [
      { id: 'mt-ecg', name: '12-Lead ECG', group: 'Bedside Tools', summary: 'Instant electrical tracing spotting infarction and arrhythmias.', fields: [{ label: 'Speed', value: 'Seconds.' }, { label: 'Key Find', value: 'ST elevation, block.' }], relatedChapter: '04' },
      { id: 'mt-ct', name: 'Non-Contrast CT Head', group: 'Imaging & Labs', summary: 'Rapid rule-out of brain hemorrhage before stroke thrombolysis.', fields: [{ label: 'Strength', value: 'Acute blood & bone.' }, { label: 'Dose', value: 'Ionizing X-ray.' }], relatedChapter: '05' },
      { id: 'mt-trop', name: 'High-Sens Troponin', group: 'Imaging & Labs', summary: 'Cardiac structural protein flagging acute myocardial injury.', fields: [{ label: 'Use', value: 'ACS serial trend.' }, { label: 'Nuance', value: 'Check renal/demand rise.' }], relatedChapter: '04' },
      { id: 'mt-abg', name: 'Arterial Blood Gas', group: 'Imaging & Labs', summary: 'Direct pH, $PaCO_2$, $PaO_2$, and bicarbonate profile.', fields: [{ label: 'Use', value: 'Shock, ventilation.' }, { label: 'Normal pH', value: '7.35–7.45.' }], relatedChapter: '04' },
      { id: 'mt-cx', name: 'Blood Cultures', group: 'Imaging & Labs', summary: 'Identifies bloodstream pathogen to narrow empiric antibiotics.', fields: [{ label: 'Timing', value: 'Draw before first dose.' }, { label: 'Goal', value: 'Targeted stewardship.' }], relatedChapter: '03' },
      { id: 'mt-vital', name: 'Vital Sign Trends', group: 'Bedside Tools', summary: 'HR, BP, RR, Temp, SpO2—earliest bedside deterioration radar.', fields: [{ label: 'Warning', value: 'Tachypnea precedes arrest.' }, { label: 'Action', value: 'Trigger ABCDE survey.' }], relatedChapter: '09' },
    ],
  },
];
