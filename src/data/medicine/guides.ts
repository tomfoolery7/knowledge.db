import type { ChapterGuideMap } from '../depthHelper';

export const MEDICINE_GUIDES: ChapterGuideMap = {
  'med-02': {
    fromScratch: [
      'Every disease is simply normal cellular machinery pushed outside its safe operating range: starved of oxygen (**ischemia**), battered by toxins, hit by germs, or running stuck "keep dividing!" switches (**cancer / neoplasia**).',
      '**Inflammation** is your body’s emergency repair crew rushing blood, fluid, and white blood cells to injured tissue—causing redness, warmth, swelling, and pain. Short-term inflammation heals cuts; *chronic* smoldering inflammation slowly scars arteries, joints, and lungs.'
    ],
    analogy: 'Think of a house fire: acute inflammation is the firefighters smashing a door and flooding water to save the structure; chronic inflammation is the sprinklers stuck running nonstop for ten years until the drywall rots.',
    workedExample: {
      title: 'Reversible Swelling vs. Irreversible Cell Death in Heart Muscle',
      setup: 'A coronary artery clot blocks blood flow to heart cells (*myocardial ischemia*). Trace what happens minute by minute.',
      steps: [
        '**Minutes 0–10 (Reversible):** Oxygen drops $\\to$ mitochondria halt ATP production $\\to$ $\\mathrm{Na^+/K^+}$ pumps stall $\\to$ cell swells with water. Restore flow *now* and the cell bounces back completely.',
        '**Minutes 20–40 (Point of no return):** Severe ATP crash lets calcium flood inward, activating destructive enzymes that rip apart cell membranes (**necrosis**).',
        'Dead cells leak cardiac **troponin** proteins straight into blood—giving ER doctors a sharp blood-test fingerprint within hours.',
        'Healed zone cannot regrow heart muscle—it patches with stiff collagen **scar** (*"Time is Muscle"*).'
      ],
      result: 'Opening blocked arteries fast saves living heart cells before membrane collapse crosses the irreversible threshold.'
    },
    deepDive: [
      'Cell death splits cleanly between messy **necrosis** (accidental bursting triggering fierce inflammation) and tidy **apoptosis** (programmed DNA/membrane packaging eaten quietly by macrophages—essential during embryonic finger sculpting and deleting mutated cells).',
      '**Neoplasia / cancer** requires multiple accumulated hits (Knudson’s two-hit hypothesis for tumor suppressors like *TP53* / *RB*, plus gain-of-function oncogenes like *RAS*), acquiring Hanahan–Weinberg *hallmarks*: sustained growth signaling, apoptosis evasion, angiogenesis, immune evasion, and tissue invasion/metastasis.'
    ],
    commonPitfall: 'Assuming every tumor ("neoplasm") is cancer. **Benign** tumors stay localized and encapsulated (dangerous only by pressing nearby organs, e.g., inside the skull); **malignant** tumors invade adjacent tissue and metastasize.',
    frontier: 'Liquid biopsies detecting trace circulating tumor DNA (ctDNA) in blood tubes promise earlier cancer screening and minimal-residual-disease tracking.'
  },
  'med-03': {
    fromScratch: [
      'Your **immune system** solves a difficult discrimination problem: neutralize trillions of shifting bacteria, viruses, fungi, and rogue tumor cells *without attacking your own healthy organs*. It achieves this by layering two coordinated arms.',
      '**Innate immunity** responds within minutes using pre-built defenses—epithelial barriers, complement proteins, macrophages, neutrophils, and fever—recognizing broad microbial patterns. **Adaptive immunity** arrives days later with custom memory: **B cells** secrete antibodies that bind free pathogens and toxins, while **T cells** inspect protein fragments displayed on cell surfaces (**MHC**) to coordinate responses or eliminate infected host cells.'
    ],
    analogy: 'MHC molecules act like glass display cases outside each cell showing random samples of proteins being synthesized inside. Healthy cells display normal self-peptides; virus-infected cells inadvertently display viral fragments, signaling cytotoxic T cells to eliminate the compromised host cell.',
    workedExample: {
      title: 'Mapping the Four Gell–Coombs Hypersensitivity Failure Modes',
      setup: 'Classify clinical allergic and autoimmune disorders by which immune arm misfires and over what time course.',
      steps: [
        '**Type I (Immediate / IgE):** IgE antibodies sensitize mast cells to benign antigens (pollen, peanuts); re-exposure triggers rapid degranulation of **histamine** and leukotrienes within minutes (urticaria, anaphylaxis—treated immediately with intramuscular **epinephrine**).',
        '**Type II (Antibody-mediated cytotoxic):** IgG or IgM binds directly to host cell surfaces or receptors, triggering complement lysis or receptor disruption (e.g., autoimmune hemolytic anemia, myasthenia gravis, Graves’ disease).',
        '**Type III (Immune complex):** Soluble antigen–antibody clumps deposit inside tiny capillary beds in kidneys, skin, and joints, inciting complement-driven inflammation (e.g., lupus nephritis, serum sickness).',
        '**Type IV (Delayed T-cell mediated):** Antigen-specific T cells recruit macrophages 48–72 hours after exposure without antibody involvement (e.g., contact dermatitis from poison ivy, tuberculin skin tests, pancreatic $\\beta$-cell destruction in Type 1 diabetes).'
      ],
      result: 'Many severe chronic diseases reflect misdirected or poorly regulated immune force rather than a weak immune response.'
    },
    deepDive: [
      'Adaptive specificity arises from **V(D)J somatic recombination**: developing lymphocytes shuffle discrete gene segments to generate over $10^{11}$ distinct B- and T-cell receptors. *Central tolerance* deletes strongly self-reactive clones in the bone marrow and thymus; *peripheral tolerance* (regulatory T cells, anergy, and inhibitory checkpoints such as PD-1 and CTLA-4) prevents spillover autoimmunity.',
      'Vaccines exploit **clonal selection** safely—introducing inactivated pathogens, purified protein subunits, toxoids, or **mRNA** blueprints to generate affinity-matured IgG antibodies and long-lived memory cells so secondary encounters clear rapidly. Conversely, cancer immunotherapy *checkpoint inhibitors* release PD-1/CTLA-4 brakes so exhausted T cells attack tumors masking themselves as "self."'
    ],
    commonPitfall: 'Treating immune strength as a simple volume knob where "boosting immunity" is always desirable. Unchecked immune activation drives lethal cytokine storms, severe asthma, transplant rejection, and tissue-destroying autoimmunity—clinical health depends on **precise calibration and tolerance**, not maximal reactivity.',
    frontier: 'Antigen-specific *inverse vaccines*, CAR-T therapies adapted from oncology to reset refractory autoimmune disease, and structure-guided universal vaccines targeting conserved viral stalks aim to reshape immunity with surgical specificity.'
  },
  'med-04': {
    fromScratch: [
      'Infectious diseases happen when microscopic invaders (**bacteria, viruses, fungi, parasites**) beat our host defenses and multiply. The **basic reproduction number ($R_0$)** captures contagiousness in one number: on average, how many new people does one sick person infect in a totally unprotected crowd?',
      'If $R_0 > 1$, an outbreak grows exponentially; drop the effective reproduction number **$R_e$ below $1$** (via vaccines, masks, isolation, clean water, or treatment) and the epidemic shrinks straight to zero.'
    ],
    analogy: 'Think of sparks hitting dry woods: $R_0$ is how many new trees one burning tree lights up. Vaccines act like soaking random trees with water (**herd immunity**)—enough wet trees break every chain so fire starves out.',
    workedExample: {
      title: 'Computing the Exact Herd-Immunity Threshold',
      setup: 'Use $H = 1 - 1/R_0$ to compare seasonal flu ($R_0 \\approx 1.5$) against ultra-contagious measles ($R_0 \\approx 15$).',
      steps: [
        '**Seasonal flu ($R_0 = 1.5$):** $H = 1 - 1/1.5 = 1 - 0.67 = \\mathbf{33\\%}$ immune needed to flatten spread.',
        '**Measles ($R_0 = 15$):** $H = 1 - 1/15 = 1 - 0.067 = \\mathbf{93.3\\%}$ immune needed.',
        'If vaccine effectiveness is $95\\%$, nearly **98% community uptake** is needed to block measles outbreaks completely.',
        'That math explains *immediately* why tiny dips in measles vaccination trigger dramatic local flare-ups first.'
      ],
      result: 'Higher contagiousness compresses margin for error sharply—protecting infants and immunocompromised neighbors depends directly on $1 - 1/R_0$.'
    },
    deepDive: [
      'Antimicrobial selection balances *bactericidal* killing vs. *bacteriostatic* halting, *spectrum* (narrow targeted beats broad-spectrum Collateral damage to gut flora like *C. difficile*), and local resistance antibiograms. Key stewardship rules: skip antibiotics for viral syndromes, verify cultures when practical, and match tissue penetration (crossing the blood–brain barrier for meningitis).',
      'Note simple $H = 1 - 1/R_0$ assumes uniform mixing and sterilizing immunity; waning immunity, variant immune escape, and hub-heavy contact networks shift real-world eradication dynamics.'
    ],
    commonPitfall: 'Stopping a prescribed antibiotic short the moment symptoms ease—leaving behind the toughest semi-resistant mutants to rebound harder and spread resistance genes.',
    frontier: 'Rapid point-of-care metagenomic sequencing identifies exact pathogens and resistance plasmids in hours instead of multi-day Petri-dish cultures.'
  },
  'med-05': {
    fromScratch: [
      'Your heart, lungs, and kidneys form one nonstop pressurized life-support triangle. The **heart** is a dual pump (right side pushes blood through lungs to grab oxygen; left side blasts oxygenated blood across your entire body).',
      'Your **lungs** trade $\\mathrm{O_2}$ in and $\\mathrm{CO_2}$ out across millions of razor-thin air sacs. Your **kidneys** filter **180 liters of blood plasma every single day**—tossing toxins into urine while saving precious water, salts, and blood-pressure balance.'
    ],
    analogy: 'Think of plumbing in a house: heart = pressure pump (`CO = HR × SV`), arteries = pipes (`SVR`), blood pressure = `Flow × Resistance` (**Ohm’s Law for blood**), and kidneys = the smart water-softener regulating tank volume.',
    workedExample: {
      title: 'Why Heart Failure Causes Fluid Backup in Both Lungs and Ankles',
      setup: 'Trace Starling fluid pressures when the **left ventricle** weakens (low pump strength).',
      steps: [
        'Left ventricle fails to push blood forward efficiently $\\to$ **low forward output** (fatigue, dizziness) AND pressure **backs up behind it** into lung veins.',
        'High hydrostatic pressure squeezes watery plasma out of lung capillaries straight into air sacs (**pulmonary edema** $\\to$ crackling breath sounds, shortness of breath lying flat).',
        'Meanwhile, kidneys sense "low forward pressure" and panic—activating **RAAS hormones** that hoard *more* salt and water.',
        'Extra fluid raises backup congestion even worse (classic maladaptive feedback). Loop **diuretics** dump excess salt/water while ACE inhibitors/beta-blockers interrupt the panic loop.'
      ],
      result: 'Tracing upstream *backward congestion* vs. downstream *forward low flow* predicts symptoms and drug targets cleanly.'
    },
    deepDive: [
      'Mean Arterial Pressure obeys $\\mathrm{MAP} = \\mathrm{CO} \\times \\mathrm{SVR}$ (approximated clinically as $\\mathrm{DBP} + \\frac{1}{3}(\\mathrm{SBP}-\\mathrm{DBP})$). In lungs, *V/Q mismatch* (blood flowing past collapsed unventilated alveoli = **shunt**, barely fixable with pure $\\mathrm{O_2}$) contrasts sharply with *dead space* (ventilated alveoli lacking blood flow, e.g., pulmonary embolism).',
      'Kidney nephrons concentrate urine via the *loop of Henle countercurrent multiplier*, maintaining systemic pH paired dynamically with respiratory $\\mathrm{CO_2}$ clearance (metabolic vs. respiratory acidosis/alkalosis).'
    ],
    commonPitfall: 'Giving high-dose diuretics blindly or treating *high blood pressure readings* while missing **end-organ perfusion** drops—especially during sepsis or acute kidney injury.',
    frontier: 'SGLT2 inhibitors—originally diabetes pills—transformed both heart failure and chronic kidney protection dramatically via unexpected tubular–hemodynamic unloading.'
  },
  'med-06': {
    fromScratch: [
      'While heart and lungs move fast second-by-second, three quiet command networks steer longer-term survival: the **endocrine system** (blood-borne chemical hormones adjusting metabolism, stress, thyroid speed, and sugar over minutes to days), **gastrointestinal tract** (a continuous tube breaking food down and absorbing fuel while blocking gut bacteria), and **nervous system** (wiring sensation, thought, and movement down to millimeter precision).',
      'Because brain circuits are mapped cleanly like power cables, neurologists pinpoint stroke locations straight from physical exams (*"localization first, diagnosis second."*).'
    ],
    analogy: 'Nerves act like wired fiber-optic emails hitting one exact desk instantaneously; hormones act like radio broadcasts heard everywhere—only cells carrying the matching **receptor antenna** tune in and respond.',
    workedExample: {
      title: 'Localizing Brain Damage From Opposite-Side Weakness',
      setup: 'A patient wakes up suddenly unable to smile on the **right lower face**, with **right arm weakness** and slurred speech—yet walks cleanly.',
      steps: [
        'Motor fibers controlling the body **cross over (decussate)** in the lower brainstem $\\implies$ right-side weakness means **left-brain** injury.',
        'Arm + face + speech (Broca’s area in most people) all sit together on the *outer lateral surface* of the left frontal lobe—fed directly by the **left Middle Cerebral Artery (MCA)**.',
        '(If the *leg* alone were weak, that points to the inner midline **Anterior Cerebral Artery** instead)',
        'Urgent CT rules out bleeding first; clot-busting **tPA/thrombectomy** saves salvageable surrounding brain tissue (*penumbra*).'
      ],
      result: 'Vascular anatomy turns a 60-second bedside exam into precise millimeter stroke localization.'
    },
    deepDive: [
      'Endocrine axes obey clean **hierarchical negative feedback** (hypothalamus $\\to$ pituitary $\\to$ target gland, e.g., TRH $\\to$ TSH $\\to$ T3/T4): *primary* gland failure shows low hormone + **high** pituitary TSH, whereas *secondary* pituitary failure shows both **low**.',
      'In neurology, distinguishing **Upper Motor Neuron** (brain/cord: stiff spasticity, brisk reflexes, Babinski upgoing toe) from **Lower Motor Neuron** (peripheral nerve: limp flaccidity, muscle wasting, absent reflexes) splits dozens of diseases immediately.'
    ],
    commonPitfall: 'Treating an **acute focal deficit** like a migraine or fatigue without checking *time last known well* immediately—missing narrow clot-retrieval windows costs permanent brain function.',
    frontier: 'GLP-1 / GIP incretin receptor agonists revealed deep gut–brain–metabolic signaling axes reshaping obesity, cardiovascular, and fatty-liver medicine.'
  },
  'med-01': {
    fromScratch: [
      'Experienced clinicians do not scan every textbook disease blindly when a patient arrives with chest pain or fever. They construct a ranked **differential diagnosis** built along two axes: **most probable causes first** (*base-rate reasoning*: "common things occur commonly") alongside **must-not-miss, high-mortality causes** that demand immediate rule-out even when less likely.',
      'Each focused history question, physical exam finding, and diagnostic test updates disease probability sequentially—turning bedside diagnosis into live Bayesian reasoning constrained by time and patient safety.'
    ],
    analogy: 'Troubleshooting a stalled engine follows the same logic: inspect the most common dead battery or empty fuel tank first, while immediately ruling out catastrophic fuel leaks before considering an exotic transmission replacement.',
    workedExample: {
      title: 'Structuring an Acute Chest-Pain Differential Diagnosis Safely',
      setup: 'A 58-year-old smoker presents to the emergency department with sudden substernal pressure radiating to the left jaw and diaphoresis.',
      steps: [
        '**Stabilize and check ABCs first:** secure Airway, Breathing, and Circulation alongside vital signs and pulse oximetry—immediate resuscitation never waits for a finalized label.',
        '**Anchor the six lethal must-not-miss causes:** Acute Coronary Syndrome (myocardial infarction), Pulmonary Embolism, Aortic Dissection, Tension Pneumothorax, Esophageal Rupture (Boerhaave syndrome), and Cardiac Tamponade. Obtain a **12-lead ECG within 10 minutes**.',
        '**Refine pre-test probability with focused history (OPQRST):** Onset (abrupt tearing vs. building pressure), Provocation/Palliation, Quality, Radiation, Severity, and Time course separate cardiac ischemia, dissection, and benign musculoskeletal pain steeply.',
        '**Test selectively against the pre-test probability:** order high-sensitivity serial **troponins** for suspected ACS, and apply validated clinical decision rules (Wells/PERC) before D-dimer or CT pulmonary angiography—avoiding unfocused "shotgun" panels that generate misleading false positives.'
      ],
      result: 'Paired base-rate and worst-case-first triage protects against lethal misses while curbing harmful over-testing cascades.'
    },
    deepDive: [
      'Clinical reasoning combines rapid pattern matching (**System 1** *illness scripts* built from thousands of encounters) with deliberate analytical verification (**System 2** *probabilistic matrices*). Audits of diagnostic errors show that cognitive failures—not obscure factual gaps—account for the majority of preventable harm: *anchoring* (clinging to an initial impression despite contradictory clues), *premature closure* (stopping the differential after spotting the first plausible fit), and *availability bias* (overweighting a dramatic recent case).',
      'At the quantitative level, clinicians update pre-test odds using **likelihood ratios** ($\\text{post-test odds} = \\text{pre-test odds} \\times \\mathrm{LR}$), stopping further testing once probability crosses either the *rule-out threshold* (harm of testing exceeds benefit) or the *treatment threshold* (starting therapy beats waiting). Every final plan anchors to **shared decision-making** and *informed consent* aligned with patient values.'
    ],
    commonPitfall: 'Ordering broad low-yield screening batteries "just to be thorough" in healthy, low-pre-test-probability patients. Because false positives outnumber true positives when prevalence is very low, incidental findings trigger invasive biopsies, anxiety, radiation, and iatrogenic harm.',
    frontier: 'Structured diagnostic timeouts, ambient clinical documentation systems, and prospectively validated decision-support models are being evaluated as "second-reader" safeguards against cognitive anchoring—measured against hard patient outcomes rather than benchmark exam scores alone.'
  },
  'med-09': {
    fromScratch: [
      'No medical test is 100% infallible. Every lab, swab, and mammogram has two built-in accuracy stats: **sensitivity** (*among truly sick people, what % test positive?*) and **specificity** (*among truly healthy people, what % test negative?*).',
      'Memory trick: **SnNOut** (a high-**S**e**n**sitivity test rules **OUT** disease when **N**egative—great for screening) and **SpPIn** (a high-**Sp**ecificity test rules **IN** disease when **P**ositive—great for confirming).'
    ],
    analogy: 'A smoke detector is tuned **high sensitivity** (beeps even at burnt toast—if it stays silent, you trust there’s *no fire*). A firefighter inspecting with a thermal camera is **high specificity** (confirms a real blaze before smashing the wall).',
    workedExample: {
      title: 'Computing Likelihood Ratios & Screening Overdiagnosis',
      setup: 'A rapid strep test has Sensitivity $= 85\\%$ and Specificity $= 95\\%$. Compute its positive Likelihood Ratio ($LR^+$) and watch pre-test probability update.',
      steps: [
        'Positive Likelihood Ratio: $LR^+ = \\frac{\\text{Sensitivity}}{1 - \\text{Specificity}} = \\frac{0.85}{0.05} = \\mathbf{17}$ (multiplies odds $17\\times$).',
        '**Low pre-test odds** (1%—mild runny nose): prior odds $\\approx 0.01 \\implies$ post odds $0.17 \\implies$ only **15% chance** of strep.',
        '**High pre-test odds** (50%—fever, white tonsils, swollen nodes, no cough): prior odds $= 1.0 \\implies$ post odds $= 17 \\implies$ **94.4% chance** of strep.',
        'Exact same test strip yields widely different real meaning depending on the patient walking through the door.'
      ],
      result: 'Interpret every medical test through *both* test accuracy AND baseline patient risk—never raw "positive = sick."'
    },
    deepDive: [
      'Population **screening** programs battle three subtle illusions making survival stats look fake-good even if a test saves zero lives: **lead-time bias** (finding an incurable disease 2 years earlier makes "survival after diagnosis" look 2 years longer with identical death date), **length-time bias** (slow harmless tumors stay detectable longer than aggressive ones), and **overdiagnosis** (finding indolent lesions that would *never* have caused harm).',
      'Gold-standard screening evaluation therefore tracks **all-cause or disease-specific mortality** inside randomized trials—not merely 5-year post-diagnosis survival.'
    ],
    commonPitfall: 'Falling for "earlier detection doubled 5-year survival!" without checking lead-time bias and mortality endpoints.',
    frontier: 'Multi-cancer early detection (MCED) methylation blood tests push sensitivity earlier—demanding rigorous RCT mortality proof before universal rollout.'
  },
  'med-07': {
    fromScratch: [
      'Pharmacology splits neatly into two mirrored questions: **pharmacokinetics (PK)**—*what the BODY does to the drug* (**ADME**: **A**bsorption, **D**istribution, **M**etabolism, **E**xcretion)—and **pharmacodynamics (PD)**—*what the DRUG does to the body* (locking onto receptors to turn signals ON, block them OFF, or tweak enzymes).',
      'Every safe pill walks a tightrope called the **therapeutic window**: high enough to work, low enough to stay safe.'
    ],
    analogy: 'Think of dosing like keeping a leaky bucket filled between two chalk lines (minimum effective vs. toxic): **half-life** measures how fast water leaks out—meaning after **4 to 5 half-lives**, the bucket hits a steady level matching your refill rate.',
    workedExample: {
      title: 'Computing Steady-State & Washout Using Drug Half-Life',
      setup: 'A blood thinner has half-life **$t_{1/2} = 12\\text{ hours}$**. A patient stops taking it before surgery—how much stays in the bloodstream after 2 days (48 hours)?',
      steps: [
        'Divide elapsed time by half-life: $48 / 12 = \\mathbf{4\\text{ half-lives}}$.',
        'Halve remaining drug 4 times: $100\\% \\to 50\\% \\to 25\\% \\to 12.5\\% \\to \\mathbf{6.25\\%}$.',
        'After 5 half-lives ($60\\text{ hours}$): only **$3.1\\%$** remains (practically cleared).',
        'Running forward, daily dosing takes the exact same **4–5 half-lives** to reach steady state—which is why emergencies start with a bigger *loading dose*.'
      ],
      result: 'Half-life dictates dosing intervals, time to full effect, and surgical washout safely.'
    },
    deepDive: [
      'Most drugs follow **first-order elimination** (fixed *fraction* cleared per hour, $C(t) = C_0 e^{-kt}$); a few critical molecules (ethanol, high-dose phenytoin, aspirin) saturate liver enzymes into dangerous **zero-order elimination** (fixed *amount* per hour—tiny dose bumps spike toxicity steeply).',
      'Cytochrome **CYP450 liver enzymes** mediate huge drug–drug interactions (e.g., grapefruit juice inhibits CYP3A4, spiking statin/immunosuppressant levels; smoking induces CYP1A2). On the PD side, note **potency** ($\\mathrm{EC}_{50}$, dose needed) differs completely from **efficacy** ($E_{\\max}$, peak effect reachable).'
    ],
    commonPitfall: 'Confusing **potency** ("takes only 1 mg instead of 100 mg") with **efficacy** ("actually works better."). A weak potent drug still cannot match a stronger full agonist at any dose.',
    frontier: 'Pharmacogenomics (testing CYP2C19/CYP2D6 variants upfront) and antibody–drug conjugates (chemo payloads stapled to tumor-seeking antibodies) cut toxic off-target side effects sharply.'
  },
  'med-08': {
    fromScratch: [
      '**Surgery, anesthesia, and emergency trauma** operate under ruthless time clocks: when a major artery bleeds or an airway closes, minutes beat textbook perfection. Emergency care always locks onto the exact same **ABCDE** order: **A**irway, **B**reathing, **C**irculation, **D**isability (neurologic check), **E**xposure.',
      'Modern **anesthesia** isn’t just "knocking someone out"—it balances **four pillars** independently: unconsciousness (amnesia), pain relief (analgesia), muscle relaxation (immobility), and calm reflexes—keeping heart and lungs steady while surgeons work safely.'
    ],
    analogy: 'Think of **shock** not as emotional surprise, but as an *oxygen delivery crisis*: your organs are starving for fuel—either the tank is empty (bleeding = *hypovolemic*), the pump broke (*cardiogenic*), pipes stretched way too wide (*distributive/septic*), or a pipe got pinched shut (*obstructive*, e.g. tension pneumothorax).',
    workedExample: {
      title: 'Why Shock Requires Finding the *Type* Before Flooding IV Fluids',
      setup: 'Two ER patients both arrive with dangerously low blood pressure ($70/40\\text{ mmHg}$) and racing heart ($130\\text{ bpm}$).',
      steps: [
        '**Patient A** bled heavily in a car crash (*hypovolemic shock*): cool clammy skin, empty veins $\\implies$ stop bleeding + **balanced blood transfusion** (not just plain salt water diluting clotting factors).',
        '**Patient B** suffered a massive heart attack (*cardiogenic shock*): lungs full of fluid, bulging neck veins $\\implies$ flooding IV liters **drowns their lungs.** Needs pump support (inotropes/catheter opening) instead.',
        'Bedside point-of-care ultrasound separates all 4 shock types in under 2 minutes.'
      ],
      result: 'Same low blood pressure demands completely opposite life-saving treatments depending on underlying shock physiology.'
    },
    deepDive: [
      'Aseptic technique (Lister/Semmelweis) plus modern balanced anesthesia turned fatal 19th-century amputations into safe elective operations. Trauma resuscitation emphasizes **damage control**—preventing the *lethal diamond*: hypothermia, acidosis, coagulopathy, and hypocalcemia—stopping active hemorrhage immediately before lengthy definitive reconstruction.',
      'Enhanced Recovery After Surgery (ERAS) pathways cut complications dramatically using multimodal opioid-sparing analgesia, early nutrition, and mobilization.'
    ],
    commonPitfall: 'Delaying **epinephrine** in anaphylaxis (or waiting on blood cultures before giving antibiotics in **septic shock**). Every hour of delayed antibiotics in septic shock raises mortality measurably.',
    frontier: 'Robotic minimally invasive surgery, closed-loop EEG-guided anesthesia titration, and hybrid endovascular trauma suites turn open cavities into tiny needle-entry repairs.'
  },
  'med-10': {
    fromScratch: [
      'Establishing that a treatment *actually causes* recovery—rather than merely coinciding with healthier patients choosing it—requires separating signal from bias and chance. **Epidemiology** quantifies disease burden and risk factors across populations, culminating in the **Randomized Controlled Trial (RCT)**.',
      'Random assignment places participants into treatment or control arms by chance, balancing both measured factors (age, blood pressure) and unmeasured confounders in expectation. **Double-blinding** (concealing assignment from both participants and outcome assessors) prevents placebo expectation and biased clinical grading from distorting results.'
    ],
    analogy: 'Observational headlines ("coffee drinkers live longer") resemble comparing winners and losers after everyone chooses their own shoes: shoe choice might explain the race, or faster runners might simply prefer a particular brand (*confounding*). Random assignment removes self-selection.',
    workedExample: {
      title: 'Translating Relative Risk Reduction into Absolute Risk and NNT',
      setup: 'A 5-year preventive trial with $1{,}000$ patients per arm records $20$ heart attacks in the placebo arm (**$2.0\\%$**) and $10$ in the drug arm (**$1.0\\%$**).',
      steps: [
        '**Relative Risk (RR):** $0.01 / 0.02 = 0.50$, yielding a **Relative Risk Reduction (RRR)** of $1 - 0.50 = \\mathbf{50\\%}$. Headlines frequently stop here.',
        '**Absolute Risk Reduction (ARR):** $0.02 - 0.01 = \\mathbf{0.01}$ (**$1.0$ percentage point**, or $10$ fewer events per $1{,}000$ treated patients).',
        '**Number Needed to Treat (NNT):** $1 / \\mathrm{ARR} = 1 / 0.01 = \\mathbf{100}$. One hundred patients must take the medication for 5 years to prevent **1** heart attack; the other $99$ see no event change.',
        '**Benefit–harm comparison:** compare NNT directly against **Number Needed to Harm (NNH)** (say NNH $= 200$ for major bleeding). At baseline risk $20\\%$ instead of $2\\%$, the *same* $50\\%$ RRR yields ARR $= 10\\%$ and NNT $= 10$—dramatically altering the clinical decision.'
      ],
      result: 'Absolute risk and NNT tether treatment decisions to real patient baseline risk, exposing when a large relative headline masks a modest practical benefit.'
    },
    deepDive: [
      'Study designs form a complementary hierarchy rather than a rigid ladder: case series generate hypotheses; **case–control** studies efficiently probe rare diseases using **odds ratios** (vulnerable to *recall* and *selection* bias); **prospective cohorts** measure incidence and **relative risk** (vulnerable to *healthy-user confounding*); **RCTs** test efficacy using **Intention-to-Treat (ITT)** analysis to preserve randomization; and **meta-analyses** pool estimates while screening for *publication bias* via funnel plots and heterogeneity ($I^2$).',
      'Note that for rare outcomes ($<10\\%$), the odds ratio closely approximates relative risk; for common outcomes, OR exaggerates apparent effect size away from $1$. When randomization is unethical or infeasible (e.g., tobacco exposure), epidemiologists combine **Bradford Hill considerations** with natural-experiment causal methods such as regression discontinuity and Mendelian randomization.'
    ],
    commonPitfall: 'Analyzing an RCT strictly "per protocol" (dropping patients who stopped the drug early). Because patients experiencing side effects or deterioration drop out non-randomly, discarding them destroys the balance created by randomization and biases results toward the active intervention.',
    frontier: 'Target-trial emulation explicitly maps observational electronic health record cohorts onto hypothetical RCT protocols—clarifying eligibility, time zero, and treatment assignment to reduce immortal-time and confounding bias.'
  },
  'med-11': {
    fromScratch: [
      'Doctors treat **one patient at a time**; **public health** treats the **entire city, country, and planet**. Historically, clean drinking water, sewers, childhood vaccines, seatbelts, and tobacco taxes added **far more years to human life expectancy** than every high-tech hospital ICU combined.',
      'Prevention works on three layers: **primary** (stop disease before it starts: vaccines, sanitation), **secondary** (catch silently early: blood-pressure/cancer screening), and **tertiary** (reduce disability after diagnosis: stroke rehab).'
    ],
    analogy: 'Think of a river: ER doctors pull drowning swimmers out of the waterfall downstream; public health walks upstream to fix the broken bridge railing so nobody falls in at all.',
    workedExample: {
      title: 'Why Shifting a Population Curve Beats Chasing Only Extremes (Rose Paradox)',
      setup: 'A city wants to cut fatal heart attacks caused by high blood pressure (risk rises smoothly with systolic BP).',
      steps: [
        'Individual high-risk patients ($\\text{BP} > 180$) face steep *personal* danger—yet there are relatively few of them.',
        'Millions of people sit in the mildly elevated "average" zone ($125$–$145$): tiny individual risk $\\times$ **massive population** = *most total heart attacks happen right here.*',
        'A modest $3\\text{ mmHg}$ drop across the *entire* city (e.g., cutting hidden processed-food sodium) prevents **more total deaths** than aggressively treating only the top $1\\%$.',
        'Geoffrey Rose’s famous insight: *"A large number of people at small risk often yields more cases than a small number at high risk."*'
      ],
      result: 'Population-wide upstream nudges pair synergistically with individualized clinical care.'
    },
    deepDive: [
      'Global health tracks **DALYs** (Disability-Adjusted Life Years = years lost to premature death + weighted years lived with disability), guiding cost-effective resource allocation (*QALY/DALY per dollar*) across clean water, malaria bed nets, maternal care, and non-communicable chronic burdens.',
      'Social determinants of health (housing stability, air quality, education, income, safe food) explain far larger variance in life expectancy across zip codes than clinical genetics or hospital spending alone.'
    ],
    commonPitfall: 'Falling for the *prevention paradox*: great public health measures look invisible and "unnecessary" *precisely when they succeed* (zero polio outbreaks makes people forget why polio terrified grandparents).',
    frontier: 'One Health integrates human, livestock, and wildlife surveillance to catch zoonotic spillover pathogens before they turn global.'
  },
  'med-12': {
    fromScratch: [
      'Health isn’t only fighting dramatic emergencies—it is daily **maintenance**: what fuels cells (**nutrition**: balanced proteins, fiber, healthy fats, micronutrients), what keeps hearts and bones resilient (**exercise**—arguably the strongest broad-spectrum "pill" in medicine), and skilled bedside **nursing & allied care** translating doctors’ plans into real human recovery.',
      'Crucially, **energy balance** governs body weight trends, while **food quality & resistance training** protect muscle mass, insulin sensitivity, and healthy aging.'
    ],
    analogy: 'Think of muscles and heart like a house foundation: sitting totally still sends chemical signals to slowly dissolve unused bone and muscle; brief regular stress (walking, lifting) triggers stronger rebuilding.',
    workedExample: {
      title: 'Why Crash Diets Lose Muscle & Rebound Fast',
      setup: 'Compare a healthy modest calorie deficit ($-400\\text{ kcal/day}$ + adequate protein + lifting) vs. extreme starvation ($-1{,}500\\text{ kcal/day}$, zero protein/exercise).',
      steps: [
        '$1\\text{ kg}$ of fat stores roughly $7{,}700\\text{ kcal}$. Modest deficit burns ~0.35 kg/week smoothly without panic adaptation.',
        'Extreme starvation forces the body to strip **lean skeletal muscle** for amino acids alongside fat—dropping resting metabolic rate sharply.',
        'After quitting the unsustainable diet, lower muscle mass burns fewer daily calories—driving rapid **fat regain**.',
        'Preserving muscle via protein ($\\sim 1.2\\text{–}1.6\\text{ g/kg}$ in active adults) + resistance training preserves long-term metabolic health and frailty resistance.'
      ],
      result: 'Sustainable habits targeting *body composition, cardiorespiratory fitness ($\\mathrm{VO_2 max}$), and sleep* outperform extreme short-term fads reliably.'
    },
    deepDive: [
      'Cardiorespiratory fitness ($\\mathrm{VO_2 max}$) and grip/leg strength rank among the strongest independent predictors of all-cause mortality across cohort studies—operating via endothelial nitric oxide, mitochondrial biogenesis, GLUT4 glucose uptake independent of insulin, and reduced visceral inflammation.',
      'Nutrition science struggles with *weak observational confounding* (food-frequency questionnaires, healthy-user bias); highest-certainty evidence converges cleanly on whole minimally processed dietary patterns (Mediterranean-style fiber, legumes, nuts, unsaturated fats, low ultra-processed sodium/sugar excess). Meanwhile, **nursing and allied health** (PT, OT, speech, respiratory therapy, pharmacy) drive real-world safety via medication reconciliation, fall prevention, early deterioration checks, and rehab adherence.'
    ],
    commonPitfall: 'Majoring in exotic micro-supplements while skipping fundamentals (sleep consistency, daily movement, fiber, blood-pressure checks, vaccines, social connection).',
    frontier: 'Continuous wearable physiology, precision nutrition trials, and frailty-targeted strength rehabilitation extend *healthspan* (years free of disability), not merely lifespan.'
  }
};
