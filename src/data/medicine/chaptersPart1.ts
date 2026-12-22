import type { Chapter } from '../types';

export const MEDICINE_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'med-01', number: '06', slug: 'foundations-clinical-medicine-differential-diagnosis', part: 'Therapeutics & Clinical Practice', domain: 'Clinical Reasoning',
    title: 'Foundations of Clinical Medicine & Differential Diagnosis',
    subtitle: 'History taking, physical examination, illness scripts, Bayes’ rule, and diagnostic reasoning.',
    summary: 'How clinicians synthesize symptoms, exam signs, and base rates into safe working diagnoses.',
    readTime: '6 min read',
    sections: [
      { id: 'diagnostic-reasoning', title: 'Illness Scripts and Pre-Test Probability', paragraphs: [
        'Clinical reasoning pairs fast pattern recognition (*System 1*) with analytical hypothesis testing (*System 2*). Every encounter opens with a *differential diagnosis* ranked by severity (“do not miss”), base rate, and fit with the patient’s *illness script*. New symptoms and exam signs update *pre-test odds* into *post-test odds* via likelihood ratios rather than binary intuition alone.'
      ], principle: { label: 'Bayesian Odds Update', statement: '$$\\text{Odds}_{\\text{post}} = \\text{Odds}_{\\text{pre}} \\times \\text{LR}$$' }, keyPoints: [
        { term: 'Differential Diagnosis', detail: 'Structured list of candidate conditions ranked by probability and urgency before ordering confirmatory tests.' },
        { term: 'Likelihood Ratio', detail: 'Ratio quantifying how strongly a finding shifts disease odds ($\\text{LR}^+ = \\text{Sens}/(1-\\text{Spec})$).' },
      ] },
      { id: 'history-exam', title: 'History, Physical Exam, and Triage', paragraphs: [
        'Over 70% of outpatient diagnoses emerge primarily from a disciplined history—onset, character, radiation, alleviating factors, and red flags—guided by targeted physical signs and vital signs (heart rate, blood pressure, respiratory rate, temperature, oxygen saturation).'
      ], keyPoints: [
        { term: 'Cognitive Bias', detail: 'Anchoring, premature closure, or availability bias that distorts differential ranking.' },
        { term: 'Red Flag', detail: 'High-stakes symptom (e.g., thunderclap headache, chest pain with diaphoresis) demanding immediate exclusion.' },
      ] },
      { id: 'reasoning-modes', title: 'Analytical vs. Intuitive Diagnosis', paragraphs: [
        'Balanced clinicians deliberately pause at handoffs and high-risk cases to ask, “What else could kill this patient?”'
      ], comparison: { heading: 'Diagnostic Error Traps', columns: ['Trap', 'Mechanism', 'Mitigation'], rows: [['Anchoring', 'Locking onto first clue', 'Rebuild list from raw vitals'], ['Premature closure', 'Stopping after one match', 'Check opposing evidence'], ['Base-rate neglect', 'Ignoring prevalence', 'Estimate pre-test probability']] } },
    ],
    thinkers: [
      { name: 'William Osler', years: '1849–1919', contribution: 'Pioneered bedside residency training and disciplined clinical observation.' },
      { name: 'David Sackett', years: '1934–2015', contribution: 'Founded evidence-based medicine integrating research, expertise, and patient values.' },
    ],
    coreTerms: ['Differential Diagnosis', 'Likelihood Ratio', 'Cognitive Bias', 'Red Flag', 'Triage', 'Illness Script'],
    takeaways: ['History and vital signs drive most diagnostic accuracy before lab panels begin.', 'Likelihood ratios tell you how much a test genuinely changes your mind.', 'Explicitly hunting for red flags guards against premature closure.'],
  },
  {
    id: 'med-02', number: '01', slug: 'general-pathology-inflammation-cellular-injury', part: 'Foundations & Pathophysiology', domain: 'Pathology',
    title: 'General Pathology: Cellular Injury, Inflammation & Neoplasia',
    subtitle: 'Adaptation, necrosis vs. apoptosis, acute/chronic inflammation, fibrosis, and neoplasia.',
    summary: 'How cells adapt to stress, die cleanly or destructively, inflame tissue, and transform into cancer.',
    readTime: '6 min read',
    sections: [
      { id: 'cellular-injury', title: 'Adaptation, Apoptosis, and Necrosis', paragraphs: [
        'Cells answer chronic stress by changing size or identity—*hypertrophy* (larger muscle cells), *hyperplasia* (more cells), *atrophy*, or *metaplasia*. Severe ischemia or toxins overwhelm ATP supply: *necrosis* ruptures membranes and spills inflammatory debris, whereas *apoptosis* executes tidy caspase-driven self-disassembly without collateral damage.'
      ], keyPoints: [
        { term: 'Apoptosis', detail: 'Energy-dependent programmed cell death avoiding membrane rupture and surrounding inflammation.' },
        { term: 'Necrosis', detail: 'Unregulated lytic cell death leaking enzymes that trigger acute inflammatory destruction.' },
      ] },
      { id: 'inflammation-repair', title: 'Acute vs. Chronic Inflammation', paragraphs: [
        'Vascular dilation, leukocyte recruitment, and complement release generate the classic five signs—heat, redness, swelling, pain, and loss of function. When triggers persist, macrophages and fibroblasts drive *chronic inflammation* and collagen *fibrosis* (scarring).'
      ], keyPoints: [
        { term: 'Inflammation', detail: 'Protective vascular and leukocyte response clearing microbes and initiating tissue repair.' },
        { term: 'Neoplasia', detail: 'Autonomous, dysregulated cellular proliferation arising from accumulated driver mutations.' },
      ] },
      { id: 'benign-malignant', title: 'Benign vs. Malignant Neoplasms', paragraphs: [
        'Histologic grading and anatomic TNM staging (Tumor, Nodes, Metastasis) anchor cancer prognosis and therapy selection.'
      ], comparison: { heading: 'Neoplasm Characteristics', columns: ['Feature', 'Benign', 'Malignant'], rows: [['Differentiation', 'Well-differentiated', 'Often anaplastic / atypical'], ['Invasion', 'Expansile, encapsulated', 'Local tissue invasion'], ['Metastasis', 'Never', 'Defining hallmark']] } },
    ],
    thinkers: [
      { name: 'Rudolf Virchow', years: '1821–1902', contribution: 'Established cellular pathology—all disease stems from altered cell biology.' },
      { name: 'Judah Folkman', years: '1933–2008', contribution: 'Demonstrated tumor growth depends on angiogenesis (new blood-vessel sprouting).' },
    ],
    coreTerms: ['Apoptosis', 'Necrosis', 'Inflammation', 'Neoplasia', 'Fibrosis', 'Metastasis'],
    takeaways: ['Apoptosis disposes of damaged cells silently; necrosis sparks tissue-damaging inflammation.', 'Chronic unresolved inflammation trades regenerative function for rigid scar fibrosis.', 'Metastatic spread distinguishes malignant cancers from benign masses.'],
  },
  {
    id: 'med-03', number: '02', slug: 'immunology-host-defense-autoimmunity', part: 'Foundations & Pathophysiology', domain: 'Immunology',
    title: 'Immunology, Host Defense & Autoimmunity',
    subtitle: 'Innate vs. adaptive immunity, MHC presentation, antibodies, T cells, hypersensitivity, and tolerance.',
    summary: 'How immune networks discriminate self from pathogen—and what happens when tolerance breaks.',
    readTime: '6 min read',
    sections: [
      { id: 'innate-adaptive', title: 'Innate Speed vs. Adaptive Precision', paragraphs: [
        '*Innate immunity* deploys barriers, phagocytes, and complement within minutes using germline pattern receptors (TLRs). *Adaptive immunity* rearranges receptor genes in B and T lymphocytes to recognize virtually any antigen with clonal memory—driving long-lived vaccine protection.'
      ], keyPoints: [
        { term: 'Innate Immunity', detail: 'Fast, non-specific first-line defense via skin, macrophages, neutrophils, and complement proteins.' },
        { term: 'Adaptive Immunity', detail: 'Clonal B- and T-cell response generating antigen specificity and durable immunologic memory.' },
      ] },
      { id: 'mhc-tolerance', title: 'MHC Presentation and Autoimmunity', paragraphs: [
        'MHC class I flags intracellular viral/tumor peptides to CD8+ cytotoxic T cells; MHC class II presents extracellular peptides to CD4+ helper T cells. Failures of *central or peripheral tolerance* cause *autoimmunity* (e.g., rheumatoid arthritis, lupus, type 1 diabetes).'
      ], keyPoints: [
        { term: 'MHC Complex', detail: 'Cell-surface peptide display scaffold enabling T cells to inspect intracellular and phagocytosed proteins.' },
        { term: 'Autoimmunity', detail: 'Adaptive immune attack directed mistakenly against healthy self-tissues after tolerance breakdown.' },
      ] },
      { id: 'hypersensitivity', title: 'Four Hypersensitivity Reactions', paragraphs: [
        'Immune overreactions span immediate IgE anaphylaxis to delayed T-cell contact dermatitis.'
      ], comparison: { heading: 'Gell–Coombs Classification', columns: ['Type', 'Mediator', 'Clinical Example'], rows: [['Type I', 'IgE & mast cells', 'Anaphylaxis, asthma'], ['Type II / III', 'IgG/IgM or complexes', 'Hemolysis, lupus nephritis'], ['Type IV', 'T cells (delayed)', 'Contact dermatitis, TB test']] } },
    ],
    thinkers: [
      { name: 'Susumu Tonegawa', years: 'b. 1939', contribution: 'Discovered somatic V(D)J DNA recombination creating vast antibody diversity.' },
      { name: 'James Allison & Tasuku Honjo', years: 'b. 1948 / b. 1942', contribution: 'Pioneered immune checkpoint inhibitors unleashing T cells against cancer.' },
    ],
    coreTerms: ['Innate Immunity', 'Adaptive Immunity', 'MHC Complex', 'Autoimmunity', 'Hypersensitivity', 'Immune Tolerance'],
    takeaways: ['Innate alarms buy critical hours while adaptive clones expand and sharpen affinity.', 'MHC diversity protects populations from single-pathogen evasion while complicating transplants.', 'Autoimmunity and allergy reflect misdirected tolerance rather than weak defense.'],
  },
  {
    id: 'med-04', number: '03', slug: 'infectious-disease-antimicrobials-vaccines', part: 'Foundations & Pathophysiology', domain: 'Infectious Disease',
    title: 'Infectious Disease, Antimicrobials & Vaccines',
    subtitle: 'Bacteria, viruses, fungi, parasites, sepsis, antimicrobial resistance, and vaccine platforms.',
    summary: 'Biology of human pathogens, stewardship of antibiotics, and immunization engineering.',
    readTime: '6 min read',
    sections: [
      { id: 'pathogen-classes', title: 'Pathogen Spectrum and Sepsis', paragraphs: [
        'Infections divide across bacteria (prokaryotic targets of antibiotics), viruses (obligate intracellular parasites), fungi, and parasites. Life-threatening *sepsis* arises not simply from pathogen count, but from dysregulated host response triggering shock and multi-organ failure—requiring urgent source control, fluids, and empiric antimicrobials.'
      ], keyPoints: [
        { term: 'Sepsis', detail: 'Life-threatening organ dysfunction driven by a dysregulated host immune response to infection.' },
        { term: 'Antimicrobial Resistance', detail: 'Microbial evolution of efflux pumps, target mutations, or beta-lactamases defeating standard drugs.' },
      ] },
      { id: 'antimicrobials-vaccines', title: 'Stewardship and Vaccine Platforms', paragraphs: [
        'Narrowing broad-spectrum empiric therapy once cultures return preserves drug efficacy. *Vaccines* train adaptive memory safely via live-attenuated, inactivated, subunit/conjugate, viral-vector, or rapid *mRNA* platforms.'
      ], keyPoints: [
        { term: 'Antibiotic Stewardship', detail: 'Selecting the narrowest effective agent, dose, and duration to curb resistance and C. difficile.' },
        { term: 'Herd Immunity', detail: 'Indirect community protection when immune fraction exceeds $1 - 1/R_0$, starving transmission chains.' },
      ] },
      { id: 'drug-targets', title: 'Selective Toxicity Targets', paragraphs: [
        'Effective antimicrobials exploit structural gaps between microbe and human cell.'
      ], comparison: { heading: 'Antibiotic Mechanism Families', columns: ['Target', 'Example Class', 'Key Gap'], rows: [['Cell wall synthesis', 'Beta-lactams, vancomycin', 'Human cells lack peptidoglycan'], ['Bacterial ribosome', 'Macrolides, tetracyclines', '70S vs. human 80S ribosome'], ['DNA replication', 'Fluoroquinolones', 'Bacterial DNA gyrase']] } },
    ],
    thinkers: [
      { name: 'Alexander Fleming', years: '1881–1955', contribution: 'Discovered penicillin, inaugurating the modern antibiotic era.' },
      { name: 'Katalin Karikó & Drew Weissman', years: 'b. 1955 / b. 1959', contribution: 'Enabled safe nucleoside-modified mRNA vaccines reducing innate inflammation.' },
    ],
    coreTerms: ['Sepsis', 'Antimicrobial Resistance', 'Antibiotic Stewardship', 'Herd Immunity', 'Empiric Therapy', 'Vaccine Platform'],
    takeaways: ['Sepsis kills through dysregulated host inflammation and shock, not toxin alone.', 'Every unnecessary antibiotic course accelerates population-level resistance selection.', 'Vaccines mimic pathogen antigen signatures without inflicting disease mortality.'],
  },
  {
    id: 'med-05', number: '04', slug: 'organ-systems-cardiopulmonary-renal', part: 'Foundations & Pathophysiology', domain: 'Organ Systems',
    title: 'Organ Systems Pathophysiology: Cardiopulmonary & Renal',
    subtitle: 'Hemodynamics, heart failure, ischemia, ventilation–perfusion, acid–base, and GFR.',
    summary: 'How heart, lungs, and kidneys maintain oxygen delivery, blood pressure, and fluid equilibrium.',
    readTime: '7 min read', relatedModel: 'cardio-pressure',
    sections: [
      { id: 'hemodynamics', title: 'Cardiac Output, Pressure, and Heart Failure', paragraphs: [
        'Mean arterial pressure behaves like Ohm’s law for blood flow: $\\text{MAP} \\approx \\text{CO} \\times \\text{SVR}$, where *cardiac output* equals heart rate times stroke volume ($\\text{CO} = \\text{HR} \\times \\text{SV}$). Coronary atherosclerosis starves myocardium (*ischemia/infarction*); pump stiffness or weakness causes *heart failure* and congestion.'
      ], principle: { label: 'Hemodynamic Law', statement: '$$\\text{MAP} = \\text{CO} \\times \\text{SVR} = (\\text{HR} \\times \\text{SV}) \\times \\text{SVR}$$' }, keyPoints: [
        { term: 'Cardiac Output', detail: 'Blood volume pumped by the left ventricle per minute (~5 L/min at rest).' },
        { term: 'Glomerular Filtration Rate', detail: 'Total plasma filtered per minute across kidney nephrons (~90–120 mL/min healthy).' },
      ] },
      { id: 'pulm-renal', title: 'Gas Exchange and Acid–Base Balance', paragraphs: [
        'Lungs match alveolar ventilation ($V$) to capillary perfusion ($Q$) while clearing $\\text{CO}_2$ rapidly; mismatching drives hypoxemia. Kidneys govern long-term blood pressure (renin–angiotensin–aldosterone) and pH via bicarbonate reabsorption, reflected clinically by the *Henderson–Hasselbalch* equation.'
      ], keyPoints: [
        { term: 'V/Q Mismatch', detail: 'Imbalance between alveolar airflow and blood flow causing low arterial oxygen tension.' },
        { term: 'Acid–Base Disorder', detail: 'Respiratory ($\\text{CO}_2$) or metabolic ($\\text{HCO}_3^-$) shift moving arterial pH outside 7.35–7.45.' },
      ] },
      { id: 'shock-types', title: 'Four Shock Categories', paragraphs: [
        'Identifying shock mechanism directs resuscitation—fluids, vasopressors, drainage, or revascularization.'
      ], comparison: { heading: 'Shock Hemodynamic Profiles', columns: ['Type', 'Primary Defect', 'Example'], rows: [['Hypovolemic', 'Low preload volume', 'Hemorrhage, dehydration'], ['Cardiogenic', 'Pump failure (low CO)', 'Massive myocardial infarction'], ['Distributive', 'Vasodilation (low SVR)', 'Sepsis, anaphylaxis']] } },
    ],
    thinkers: [
      { name: 'William Harvey', years: '1578–1657', contribution: 'Demonstrated closed-loop blood circulation pumped by the heart.' },
      { name: 'Ernest Starling', years: '1866–1927', contribution: 'Formulated Frank–Starling stroke-volume response and capillary fluid forces.' },
    ],
    coreTerms: ['Cardiac Output', 'Glomerular Filtration Rate', 'V/Q Mismatch', 'Acid–Base Disorder', 'Mean Arterial Pressure', 'Shock'],
    takeaways: ['Blood pressure is governed jointly by pump flow (CO) and vascular tone (SVR).', 'Heart, lung, and kidney failure tightly couple through volume overload and pH shifts.', 'Classifying shock prevents harmful over-resuscitation in cardiogenic pump failure.'],
  },
  {
    id: 'med-06', number: '05', slug: 'organ-systems-endocrine-gi-neurology', part: 'Foundations & Pathophysiology', domain: 'Organ Systems',
    title: 'Organ Systems Pathophysiology: Endocrine, GI & Neurology',
    subtitle: 'Hormone axes, diabetes, liver/GI motility, stroke localization, epilepsy, and neurodegeneration.',
    summary: 'Signaling loops, digestion/hepatic metabolism, and focal-to-systemic brain disorders.',
    readTime: '6 min read',
    sections: [
      { id: 'endocrine-gi', title: 'Feedback Hormone Axes and GI Metabolism', paragraphs: [
        'Endocrine glands regulate metabolism through *negative feedback* loops (e.g., hypothalamus–pituitary–thyroid/adrenal axes). Insulin drives glucose uptake; *diabetes mellitus* impairs either insulin production (Type 1) or peripheral sensitivity (Type 2). In GI medicine, the liver detoxifies portal blood, synthesizes clotting factors, and produces bile—cirrhosis disrupts every pathway.'
      ], keyPoints: [
        { term: 'Negative Feedback Axis', detail: 'Self-stabilizing hormone loop where downstream gland output suppresses pituitary stimulation.' },
        { term: 'Insulin Resistance', detail: 'Reduced cellular responsiveness to insulin causing hyperglycemia and chronic vascular injury.' },
      ] },
      { id: 'neurology', title: 'Neurologic Localization and Acute Stroke', paragraphs: [
        'Neurologists ask two questions sequentially: *Where is the lesion?* and *What is the cause?* Sudden focal deficits trigger emergency CT imaging to separate ischemic *stroke* (eligible for clot-busting thrombolysis or thrombectomy) from hemorrhagic bleeding. Epilepsy reflects synchronous cortical hyperexcitability.'
      ], keyPoints: [
        { term: 'Ischemic Stroke', detail: 'Focal brain infarction from arterial occlusion—every minute costs millions of neurons.' },
        { term: 'Neurologic Localization', detail: 'Mapping sensory, motor, or cranial-nerve deficits to exact CNS anatomical tracts.' },
      ] },
      { id: 'hormone-patterns', title: 'Primary vs. Secondary Gland Disease', paragraphs: [
        'Comparing pituitary tropic hormone against end-organ hormone immediately pinpoints axis failure.'
      ], comparison: { heading: 'Axis Diagnostic Matrix', columns: ['Pattern', 'TSH Level', 'Free T4'], rows: [['Primary hypothyroidism', 'High', 'Low'], ['Central hypothyroidism', 'Low / normal', 'Low'], ['Primary hyperthyroidism', 'Low (suppressed)', 'High']] } },
    ],
    thinkers: [
      { name: 'Frederick Banting & Charles Best', years: '1891–1941 / 1899–1978', contribution: 'Isolated therapeutic insulin, transforming type 1 diabetes from fatal to manageable.' },
      { name: 'Santiago Ramón y Cajal', years: '1852–1934', contribution: 'Established the neuron doctrine underlying modern clinical neurology.' },
    ],
    coreTerms: ['Negative Feedback Axis', 'Insulin Resistance', 'Ischemic Stroke', 'Neurologic Localization', 'Cirrhosis', 'Epilepsy'],
    takeaways: ['Endocrine puzzles resolve cleanly by testing tropic and target hormones simultaneously.', 'In acute stroke, immediate non-contrast CT rules out bleeding before opening vessels.', 'Cirrhosis compromises detoxification, coagulation, albumin oncotic pressure, and portal flow.'],
  },
];
