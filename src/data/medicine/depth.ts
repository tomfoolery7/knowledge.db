import type { ChapterDepthMap } from '../depthHelper';

export const MEDICINE_DEPTH: ChapterDepthMap = {
  'med-02': {
    0: [
      'When cells encounter ischemia, toxins, or mechanical overload, they first adapt via hypertrophy (larger cells), hyperplasia (more cells), atrophy (shrinking), or metaplasia (switching cell type). Once stress exceeds adaptive capacity, apoptosis executes clean, ATP-dependent self-dismantling without spilling contents, whereas necrosis ruptures membranes violently and triggers collateral tissue damage.',
    ],
    1: [
      'Acute inflammation deploys vasodilation, increased capillary permeability, and rapid neutrophil migration to contain microbes and clear debris—producing redness, heat, swelling, pain, and lost function. When injury persists unresolved, macrophages and lymphocytes dominate chronic inflammation, driving collateral fibrosis (scarring) that stiffens organs such as liver, lungs, or heart.',
    ],
  },
  'med-03': {
    0: [
      'Innate immunity reacts within minutes using pre-coded pattern-recognition receptors (like Toll-like receptors), complement cascades, and phagocytes—fast but non-specific and memoryless. Adaptive immunity requires days to mount its primary response through somatic rearrangement of B- and T-cell receptors, generating exquisite specificity and long-lived clonal memory.',
    ],
    1: [
      'Nucleated cells constantly display internal peptide snippets on MHC Class I molecules so cytotoxic $\\text{CD8}^+$ T cells detect viral infection or malignant mutation, while professional antigen-presenting cells load engulfed proteins onto MHC Class II to activate $\\text{CD4}^+$ helper T cells. Breakdown in central thymic deletion or peripheral regulatory suppression yields autoimmunity.',
    ],
  },
  'med-04': {
    0: [
      'Antimicrobials rely on selective toxicity, attacking structures absent in human hosts: bacterial peptidoglycan cell walls ($\\beta$-lactams), 70S ribosomes (macrolides, aminoglycosides), fungal ergosterol membranes, or viral polymerases. Sepsis arises not merely from pathogen load, but from a dysregulated host cytokine cascade causing microvascular leak, hypotension, and multi-organ failure.',
    ],
    1: [
      'Rapid bacterial replication combined with horizontal plasmid transfer selects fiercely for resistance mutations whenever broad-spectrum drugs are overused. Stewardship pairs early empiric therapy in critical illness with timely culture-guided de-escalation, while modern vaccines (mRNA, protein subunit, viral-vector, attenuated) train durable immunity without disease risk.',
    ],
  },
  'med-05': {
    0: [
      'Mean arterial pressure ($\\text{MAP} = \\text{CO} \\times \\text{SVR}$) drives systemic organ perfusion, with cardiac output governed by heart rate, preload, contractility, and afterload. Heart failure reflects either impaired ventricular ejection (systolic dysfunction) or stiff, impaired filling (diastolic dysfunction), triggering compensatory neurohormonal activation that gradually worsens remodeling.',
    ],
    1: [
      'Pulmonary gas exchange depends on matching alveolar ventilation ($V$) to capillary perfusion ($Q$); shunts (blood bypassing ventilated alveoli) resist supplemental oxygen far more than dead space or diffusion thickening. Simultaneously, lungs and kidneys defend blood pH within 7.35–7.45 via rapid $\\text{CO}_2$ venting and slower bicarbonate/acid handling.',
    ],
  },
  'med-06': {
    0: [
      'Endocrine axes (thyroid, adrenal, gonadal) operate as hierarchical negative-feedback loops linking hypothalamus, pituitary, and peripheral glands—letting clinicians separate primary gland failure (low hormone, elevated pituitary driver) from secondary pituitary failure (both low). In Type 2 diabetes, chronic metabolic excess blunts insulin signaling, forcing compensatory hyperinsulinemia before eventual $\\beta$-cell exhaustion.',
    ],
    1: [
      'Neurologic localization leverages precise anatomical crossing: upper motor neuron lesions produce weakness with spasticity and brisk reflexes, whereas lower motor neuron injuries cause flaccid atrophy and fasciculations. In acute ischemic stroke, "time is brain"—every minute of arterial occlusion destroys millions of neurons inside the salvageable ischemic penumbra.',
    ],
  },
  'med-01': {
    0: [
      'Diagnostic accuracy begins before any lab test is ordered with pre-test probability grounded in epidemiology, age, risk factors, and symptom time course. Applying Bayes’ rule via likelihood ratios updates odds systematically, helping clinicians weigh common benign explanations alongside rare "cannot-miss" emergencies like pulmonary embolism, aortic dissection, or meningitis.',
    ],
    1: [
      'Structured history taking and focused physical exams generate most decisive diagnostic clues cheaply and non-invasively. Guarding against cognitive traps—anchoring on the first hypothesis, availability bias from a recent dramatic case, or premature closure stopping inquiry too early—keeps reasoning calibrated under uncertainty and time pressure.',
    ],
  },
  'med-09': {
    0: [
      'Sensitivity (true-positive rate) and specificity (true-negative rate) are intrinsic test traits, yet what a patient actually needs is positive predictive value (PPV)—the probability disease is present given a positive result. When screening a rare condition, even a 99% specific test generates substantial false positives simply because healthy individuals vastly outnumber true cases.',
    ],
    1: [
      'Population screening must also account for subtle statistical artifacts: lead-time bias detects disease earlier without extending true survival, and length-time bias disproportionately catches slow-growing indolent tumors while missing aggressive ones. Receiver Operating Characteristic (ROC) curves expose the inevitable trade-off between catching more true cases and subjecting healthy people to invasive follow-up.',
    ],
  },
  'med-07': {
    0: [
      'Pharmacokinetics tracks how the body processes a drug across ADME: oral absorption faces first-pass liver metabolism, volume of distribution dictates tissue vs. plasma spread, hepatic CYP450 enzymes biotransform lipophilic compounds, and renal clearance sets elimination rate. Under first-order kinetics, drugs reach steady state or clear nearly completely after roughly 4–5 half-lives ($t_{1/2} = \\frac{0.693 V_d}{CL}$).',
    ],
    1: [
      'Pharmacodynamics describes drug action at receptors—distinguishing potency ($\\text{EC}_{50}$, concentration needed for half-max effect) from efficacy (maximal biological ceiling), alongside full agonists, partial agonists, and competitive vs. irreversible antagonists. Narrow therapeutic-index drugs (warfarin, lithium, digoxin) demand active blood-level monitoring because small dose shifts risk toxicity.',
    ],
  },
  'med-08': {
    0: [
      'Acute trauma care enforces the sequential ABCDE primary survey—airway with cervical protection, breathing, circulation with hemorrhage control, disability (neurologic status), and full exposure—because an obstructed airway kills in minutes while a missed occult fracture can wait. Damage-control surgery prioritizes arresting bleeding and contamination swiftly before restoring anatomy once shock physiology stabilizes.',
    ],
    1: [
      'Modern anesthesia integrates amnesia, unconsciousness, analgesia, immobility, and autonomic stability while continuously monitoring capnography, oxygenation, and hemodynamics. Multimodal pain management pairs targeted regional nerve blocks, anti-inflammatories, and non-opioid agents to minimize respiratory depression, delirium, and long-term opioid dependence.',
    ],
  },
  'med-10': {
    0: [
      'Incidence measures new cases occurring per person-time (tracking risk), while prevalence captures all existing cases at a moment (rising when either incidence climbs or survival improves). Relative risk reductions often sound dramatic in headlines—a "50% drop" from 2% to 1%—so evidence-based medicine always translates effects into absolute risk reduction and Number Needed to Treat ($\\text{NNT} = 1/\\text{ARR}$).',
    ],
    1: [
      'Randomization balances both measured and unmeasured confounders across treatment arms on average, separating causal drug benefit from healthy-user bias. Double-blinding curbs placebo expectations and observer grading drift, while intention-to-treat analysis preserves original randomization even when participants drop out or cross over.',
    ],
  },
  'med-11': {
    0: [
      'Public health stratifies intervention into primary prevention (vaccines, clean water, seatbelts halting disease onset), secondary prevention (early detection reducing severity), and tertiary prevention (rehabilitation limiting disability). Historically, sanitation, nutrition, antibiotics, and immunization drove far larger life-expectancy gains than late-stage acute interventions alone.',
    ],
    1: [
      'Geoffrey Rose’s prevention paradox notes that shifting a population’s average exposure (e.g., modest sodium reduction or tobacco taxation) often prevents far more total heart attacks and cancers than aggressively treating only the tiny highest-risk tail—while DALYs (disability-adjusted life years) weigh premature death together with years lived with illness.',
    ],
  },
  'med-12': {
    0: [
      'Long-term cardiometabolic health tracks body-composition energy balance, dietary fiber and micronutrient adequacy, skeletal-muscle resistance stimulus, and cardiorespiratory fitness ($\\text{VO}_2\\,\\max$), which ranks among the strongest modifiable predictors of all-cause mortality across age groups.',
    ],
    1: [
      'Hospital and outpatient outcomes rely tightly on multidisciplinary teams: registered nurses provide continuous physiological surveillance and medication safety checks, physical and occupational therapists restore functional autonomy after injury or stroke, and clinical pharmacists catch high-risk drug interactions before harm reaches the bedside.',
    ],
  },
};
