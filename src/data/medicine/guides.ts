import type { ChapterGuideMap } from '../depthHelper';

export const MEDICINE_GUIDES: ChapterGuideMap = {
  'med-02': {
    fromScratch: [
      'Every disease is simply normal cellular machinery pushed outside its safe operating range: starved of oxygen (**ischemia**), battered by toxins, hit by germs, or running stuck "keep dividing!" switches (**cancer / neoplasia**).',
      '**Inflammation** is your body’s emergency repair crew rushing blood, fluid, and white blood cells to injured tissue—causing redness, warmth, swelling, and pain. Short-term inflammation heals cuts; *chronic* smoldering inflammation slowly scars arteries, joints, and lungs!'
    ],
    analogy: 'Think of a house fire: acute inflammation is the firefighters smashing a door and flooding water to save the structure; chronic inflammation is the sprinklers stuck running nonstop for ten years until the drywall rots!',
    workedExample: {
      title: 'Reversible Swelling vs. Irreversible Cell Death in Heart Muscle',
      setup: 'A coronary artery clot blocks blood flow to heart cells (*myocardial ischemia*). Trace what happens minute by minute.',
      steps: [
        '**Minutes 0–10 (Reversible):** Oxygen drops $\\to$ mitochondria halt ATP production $\\to$ $\\mathrm{Na^+/K^+}$ pumps stall $\\to$ cell swells with water. Restore flow *now* and the cell bounces back completely!',
        '**Minutes 20–40 (Point of no return):** Severe ATP crash lets calcium flood inward, activating destructive enzymes that rip apart cell membranes (**necrosis**)!',
        'Dead cells leak cardiac **troponin** proteins straight into blood—giving ER doctors a sharp blood-test fingerprint within hours!',
        'Healed zone cannot regrow heart muscle—it patches with stiff collagen **scar** (*"Time is Muscle"*!).'
      ],
      result: 'Opening blocked arteries fast saves living heart cells before membrane collapse crosses the irreversible threshold.'
    },
    deepDive: [
      'Cell death splits cleanly between messy **necrosis** (accidental bursting triggering fierce inflammation) and tidy **apoptosis** (programmed DNA/membrane packaging eaten quietly by macrophages—essential during embryonic finger sculpting and deleting mutated cells!).',
      '**Neoplasia / cancer** requires multiple accumulated hits (Knudson’s two-hit hypothesis for tumor suppressors like *TP53* / *RB*, plus gain-of-function oncogenes like *RAS*), acquiring Hanahan–Weinberg *hallmarks*: sustained growth signaling, apoptosis evasion, angiogenesis, immune evasion, and tissue invasion/metastasis.'
    ],
    commonPitfall: 'Assuming every tumor ("neoplasm") is cancer. **Benign** tumors stay localized and encapsulated (dangerous only by pressing nearby organs, e.g., inside the skull); **malignant** tumors invade adjacent tissue and metastasize.',
    frontier: 'Liquid biopsies detecting trace circulating tumor DNA (ctDNA) in blood tubes promise earlier cancer screening and minimal-residual-disease tracking.'
  },
  'med-03': {
    fromScratch: [
      'Your **immune system** solves an impossible identification problem: destroy trillions of shifting bacteria, viruses, and rogue cancer cells *without ever attacking your own liver, brain, or joints*!',
      'It pairs instant frontline troops (**innate**: barriers, complement proteins, macrophages, fever) with elite precision scouts (**adaptive**: **B cells** shooting custom antibodies that glue onto free invaders, and **T cells** inspecting cell surface ID cards (**MHC**) to destroy virus-infected hosts!).'
    ],
    analogy: 'Think of **MHC molecules** as tiny glass display cases outside every cell showing random scraps of what’s cooking inside. Healthy cells display normal human ingredients; infected cells accidentally display virus scraps—and killer T cells smash the glass immediately!',
    workedExample: {
      title: 'Why Autoimmunity & Allergies Are Friendly-Fire Bugs',
      setup: 'Trace the 4 classic hypersensitivity failure modes when immune defenses misfire.',
      steps: [
        '**Type I (Immediate/Allergy):** IgE antibodies coat mast cells against harmless pollen/peanuts $\\to$ explosive **histamine** dump (hives, anaphylaxis—treated fast with **epinephrine**!).',
        '**Type II (Cytotoxic):** Antibodies tag your own blood cells or receptors directly (e.g., hemolytic anemia, Graves’ disease).',
        '**Type III (Immune Complex):** Clumped antibody–antigen debris jams tiny kidney/joint filters (e.g., lupus nephritis).',
        '**Type IV (Delayed T-cell):** Cell-mediated attack 48–72 hours later (e.g., poison ivy rash, Type 1 diabetes destroying pancreatic $\\beta$-cells).'
      ],
      result: 'Most clinical inflammatory diseases stem from an *overzealous or misaimed* immune response rather than a weak one.'
    },
    deepDive: [
      'Vaccines safely expose adaptive immunity to inactivated pathogens, purified protein subunits, or **mRNA** blueprints—producing high-affinity *affinity-matured* IgG antibodies plus long-lived memory B/T cells so secondary exposure clears infection exponentially faster.',
      'Immunotherapy *checkpoint inhibitors* (anti-PD-1 / anti-CTLA-4) work by taking the safety brakes off exhausted T cells so they recognize and clear cancers that disguised themselves as "self."'
    ],
    commonPitfall: 'Saying "boosting the immune system" is always healthy! Over-activated immunity drives cytokine storms, severe asthma, and destructive autoimmune flare-ups—health is **calibrated balance**, not maximum firepower.',
    frontier: 'Inverse vaccines aim to *re-teach* antigen-specific tolerance cleanly—halting autoimmune diseases like MS or Type 1 diabetes without leaving patients broadly immunocompromised.'
  },
  'med-04': {
    fromScratch: [
      'Infectious diseases happen when microscopic invaders (**bacteria, viruses, fungi, parasites**) beat our host defenses and multiply. The **basic reproduction number ($R_0$)** captures contagiousness in one number: on average, how many new people does one sick person infect in a totally unprotected crowd?',
      'If $R_0 > 1$, an outbreak grows exponentially; drop the effective reproduction number **$R_e$ below $1$** (via vaccines, masks, isolation, clean water, or treatment) and the epidemic shrinks straight to zero!'
    ],
    analogy: 'Think of sparks hitting dry woods: $R_0$ is how many new trees one burning tree lights up. Vaccines act like soaking random trees with water (**herd immunity**)—enough wet trees break every chain so fire starves out!',
    workedExample: {
      title: 'Computing the Exact Herd-Immunity Threshold',
      setup: 'Use $H = 1 - 1/R_0$ to compare seasonal flu ($R_0 \\approx 1.5$) against ultra-contagious measles ($R_0 \\approx 15$).',
      steps: [
        '**Seasonal flu ($R_0 = 1.5$):** $H = 1 - 1/1.5 = 1 - 0.67 = \\mathbf{33\\%}$ immune needed to flatten spread.',
        '**Measles ($R_0 = 15$):** $H = 1 - 1/15 = 1 - 0.067 = \\mathbf{93.3\\%}$ immune needed!',
        'If vaccine effectiveness is $95\\%$, nearly **98% community uptake** is needed to block measles outbreaks completely.',
        'That math explains *immediately* why tiny dips in measles vaccination trigger dramatic local flare-ups first!'
      ],
      result: 'Higher contagiousness compresses margin for error sharply—protecting infants and immunocompromised neighbors depends directly on $1 - 1/R_0$.'
    },
    deepDive: [
      'Antimicrobial selection balances *bactericidal* killing vs. *bacteriostatic* halting, *spectrum* (narrow targeted beats broad-spectrum Collateral damage to gut flora like *C. difficile*!), and local resistance antibiograms. Key stewardship rules: skip antibiotics for viral syndromes, verify cultures when practical, and match tissue penetration (crossing the blood–brain barrier for meningitis!).',
      'Note simple $H = 1 - 1/R_0$ assumes uniform mixing and sterilizing immunity; waning immunity, variant immune escape, and hub-heavy contact networks shift real-world eradication dynamics.'
    ],
    commonPitfall: 'Stopping a prescribed antibiotic short the moment symptoms ease—leaving behind the toughest semi-resistant mutants to rebound harder and spread resistance genes.',
    frontier: 'Rapid point-of-care metagenomic sequencing identifies exact pathogens and resistance plasmids in hours instead of multi-day Petri-dish cultures.'
  },
  'med-05': {
    fromScratch: [
      'Your heart, lungs, and kidneys form one nonstop pressurized life-support triangle. The **heart** is a dual pump (right side pushes blood through lungs to grab oxygen; left side blasts oxygenated blood across your entire body!).',
      'Your **lungs** trade $\\mathrm{O_2}$ in and $\\mathrm{CO_2}$ out across millions of razor-thin air sacs. Your **kidneys** filter **180 liters of blood plasma every single day**—tossing toxins into urine while saving precious water, salts, and blood-pressure balance!'
    ],
    analogy: 'Think of plumbing in a house: heart = pressure pump (`CO = HR × SV`), arteries = pipes (`SVR`), blood pressure = `Flow × Resistance` (**Ohm’s Law for blood!**), and kidneys = the smart water-softener regulating tank volume!',
    workedExample: {
      title: 'Why Heart Failure Causes Fluid Backup in Both Lungs and Ankles',
      setup: 'Trace Starling fluid pressures when the **left ventricle** weakens (low pump strength).',
      steps: [
        'Left ventricle fails to push blood forward efficiently $\\to$ **low forward output** (fatigue, dizziness) AND pressure **backs up behind it** into lung veins!',
        'High hydrostatic pressure squeezes watery plasma out of lung capillaries straight into air sacs (**pulmonary edema** $\\to$ crackling breath sounds, shortness of breath lying flat!).',
        'Meanwhile, kidneys sense "low forward pressure" and panic—activating **RAAS hormones** that hoard *more* salt and water!',
        'Extra fluid raises backup congestion even worse (classic maladaptive feedback!). Loop **diuretics** dump excess salt/water while ACE inhibitors/beta-blockers interrupt the panic loop!'
      ],
      result: 'Tracing upstream *backward congestion* vs. downstream *forward low flow* predicts symptoms and drug targets cleanly.'
    },
    deepDive: [
      'Mean Arterial Pressure obeys $\\mathrm{MAP} = \\mathrm{CO} \\times \\mathrm{SVR}$ (approximated clinically as $\\mathrm{DBP} + \\frac{1}{3}(\\mathrm{SBP}-\\mathrm{DBP})$). In lungs, *V/Q mismatch* (blood flowing past collapsed unventilated alveoli = **shunt**, barely fixable with pure $\\mathrm{O_2}$!) contrasts sharply with *dead space* (ventilated alveoli lacking blood flow, e.g., pulmonary embolism!).',
      'Kidney nephrons concentrate urine via the *loop of Henle countercurrent multiplier*, maintaining systemic pH paired dynamically with respiratory $\\mathrm{CO_2}$ clearance (metabolic vs. respiratory acidosis/alkalosis).'
    ],
    commonPitfall: 'Giving high-dose diuretics blindly or treating *high blood pressure readings* while missing **end-organ perfusion** drops—especially during sepsis or acute kidney injury.',
    frontier: 'SGLT2 inhibitors—originally diabetes pills—transformed both heart failure and chronic kidney protection dramatically via unexpected tubular–hemodynamic unloading.'
  },
  'med-06': {
    fromScratch: [
      'While heart and lungs move fast second-by-second, three quiet command networks steer longer-term survival: the **endocrine system** (blood-borne chemical hormones adjusting metabolism, stress, thyroid speed, and sugar over minutes to days), **gastrointestinal tract** (a continuous tube breaking food down and absorbing fuel while blocking gut bacteria), and **nervous system** (wiring sensation, thought, and movement down to millimeter precision!).',
      'Because brain circuits are mapped cleanly like power cables, neurologists pinpoint stroke locations straight from physical exams (*"localization first, diagnosis second!"*).'
    ],
    analogy: 'Nerves act like wired fiber-optic emails hitting one exact desk instantaneously; hormones act like radio broadcasts heard everywhere—only cells carrying the matching **receptor antenna** tune in and respond.',
    workedExample: {
      title: 'Localizing Brain Damage From Opposite-Side Weakness',
      setup: 'A patient wakes up suddenly unable to smile on the **right lower face**, with **right arm weakness** and slurred speech—yet walks cleanly.',
      steps: [
        'Motor fibers controlling the body **cross over (decussate)** in the lower brainstem $\\implies$ right-side weakness means **left-brain** injury!',
        'Arm + face + speech (Broca’s area in most people) all sit together on the *outer lateral surface* of the left frontal lobe—fed directly by the **left Middle Cerebral Artery (MCA)**!',
        '(If the *leg* alone were weak, that points to the inner midline **Anterior Cerebral Artery** instead!)',
        'Urgent CT rules out bleeding first; clot-busting **tPA/thrombectomy** saves salvageable surrounding brain tissue (*penumbra*).'
      ],
      result: 'Vascular anatomy turns a 60-second bedside exam into precise millimeter stroke localization.'
    },
    deepDive: [
      'Endocrine axes obey clean **hierarchical negative feedback** (hypothalamus $\\to$ pituitary $\\to$ target gland, e.g., TRH $\\to$ TSH $\\to$ T3/T4): *primary* gland failure shows low hormone + **high** pituitary TSH, whereas *secondary* pituitary failure shows both **low**!',
      'In neurology, distinguishing **Upper Motor Neuron** (brain/cord: stiff spasticity, brisk reflexes, Babinski upgoing toe) from **Lower Motor Neuron** (peripheral nerve: limp flaccidity, muscle wasting, absent reflexes) splits dozens of diseases immediately.'
    ],
    commonPitfall: 'Treating an **acute focal deficit** like a migraine or fatigue without checking *time last known well* immediately—missing narrow clot-retrieval windows costs permanent brain function.',
    frontier: 'GLP-1 / GIP incretin receptor agonists revealed deep gut–brain–metabolic signaling axes reshaping obesity, cardiovascular, and fatty-liver medicine.'
  },
  'med-01': {
    fromScratch: [
      'How do real doctors solve a mystery patient who shows up with "chest pain" or "fever"? They don’t scan every textbook page blindly—they run **differential diagnosis**: build a ranked shortlist combining *"most common first"* (*"when you hear hoofbeats, think horses, not zebras"*) AND *"must-not-miss lethal causes"* right up top!',
      'Every question, exam touch, and lab test simply nudges probabilities up or down—Bayesian reasoning applied live at the bedside!'
    ],
    analogy: 'Think of troubleshooting a dead car: check the common dead battery and empty tank *plus* dangerous fuel leaks before ordering a brand-new engine transmission!',
    workedExample: {
      title: 'Structuring a Chest-Pain Differential Diagnosis Safely',
      setup: 'A 58-year-old smoker arrives with sudden crushing chest pressure radiating to the left jaw.',
      steps: [
        'Immediately flag **6 lethal must-not-miss causes**: Acute Coronary Syndrome (heart attack), Pulmonary Embolism, Aortic Dissection, Tension Pneumothorax, Esophageal Rupture, Cardiac Tamponade.',
        'Check ABCs (Airway, Breathing, Circulation) and run a **10-minute ECG + vitals** right away—never delay life-threatening workups waiting for perfect history!',
        'Ask focused history (**OPQRST**: Onset, Provocation, Quality, Radiation, Severity, Time) narrowing probability steeply.',
        'Order targeted confirmatory labs (serial troponin, D-dimer/CT angio *only* if risk fits) rather than "shotgun testing" everything.'
      ],
      result: 'Structured probabilistic triage keeps patients safe while avoiding harmful over-testing cascades.'
    },
    deepDive: [
      'Clinical decision-making blends fast pattern-recognition (**System 1** *illness scripts*) with deliberate analytic checks (**System 2** *differential matrices*). Most diagnostic errors arise not from obscure textbook gaps, but from **cognitive biases**: *anchoring* (clinging to the ER’s first guess), *premature closure* (stopping right after spotting one plausible explanation!), and *availability bias* (over-diagnosing whatever rare case happened last week!).',
      'Always anchor treatment plans to **shared decision-making** and *informed consent* balancing patient goals, evidence certainty, harms, and alternatives.'
    ],
    commonPitfall: 'Ordering a giant battery of low-pretext tests "just to be thorough." In healthy low-risk patients, false positives trigger invasive biopsies, anxiety, and iatrogenic harm!',
    frontier: 'Ambient AI scribes and diagnostic decision-support tools reduce charting burnout and act as bias-checking "second readers"—validated strictly against real clinical outcomes.'
  },
  'med-09': {
    fromScratch: [
      'No medical test is 100% magic. Every lab, swab, and mammogram has two built-in accuracy stats: **sensitivity** (*among truly sick people, what % test positive?*) and **specificity** (*among truly healthy people, what % test negative?*).',
      'Memory trick: **SnNOut** (a high-**S**e**n**sitivity test rules **OUT** disease when **N**egative—great for screening!) and **SpPIn** (a high-**Sp**ecificity test rules **IN** disease when **P**ositive—great for confirming!).'
    ],
    analogy: 'A smoke detector is tuned **high sensitivity** (beeps even at burnt toast—if it stays silent, you trust there’s *no fire*!). A firefighter inspecting with a thermal camera is **high specificity** (confirms a real blaze before smashing the wall!).',
    workedExample: {
      title: 'Computing Likelihood Ratios & Screening Overdiagnosis',
      setup: 'A rapid strep test has Sensitivity $= 85\\%$ and Specificity $= 95\\%$. Compute its positive Likelihood Ratio ($LR^+$) and watch pre-test probability update!',
      steps: [
        'Positive Likelihood Ratio: $LR^+ = \\frac{\\text{Sensitivity}}{1 - \\text{Specificity}} = \\frac{0.85}{0.05} = \\mathbf{17}$ (multiplies odds $17\\times$!).',
        '**Low pre-test odds** (1%—mild runny nose): prior odds $\\approx 0.01 \\implies$ post odds $0.17 \\implies$ only **15% chance** of strep!',
        '**High pre-test odds** (50%—fever, white tonsils, swollen nodes, no cough): prior odds $= 1.0 \\implies$ post odds $= 17 \\implies$ **94.4% chance** of strep!',
        'Exact same test strip yields wildly different real meaning depending on the patient walking through the door!'
      ],
      result: 'Interpret every medical test through *both* test accuracy AND baseline patient risk—never raw "positive = sick."'
    },
    deepDive: [
      'Population **screening** programs battle three subtle illusions making survival stats look fake-good even if a test saves zero lives: **lead-time bias** (finding an incurable disease 2 years earlier makes "survival after diagnosis" look 2 years longer with identical death date!), **length-time bias** (slow harmless tumors stay detectable longer than aggressive ones), and **overdiagnosis** (finding indolent lesions that would *never* have caused harm!).',
      'Gold-standard screening evaluation therefore tracks **all-cause or disease-specific mortality** inside randomized trials—not merely 5-year post-diagnosis survival!'
    ],
    commonPitfall: 'Falling for "earlier detection doubled 5-year survival!" without checking lead-time bias and mortality endpoints.',
    frontier: 'Multi-cancer early detection (MCED) methylation blood tests push sensitivity earlier—demanding rigorous RCT mortality proof before universal rollout.'
  },
  'med-07': {
    fromScratch: [
      'Pharmacology splits neatly into two mirrored questions: **pharmacokinetics (PK)**—*what the BODY does to the drug* (**ADME**: **A**bsorption, **D**istribution, **M**etabolism, **E**xcretion)—and **pharmacodynamics (PD)**—*what the DRUG does to the body* (locking onto receptors to turn signals ON, block them OFF, or tweak enzymes!).',
      'Every safe pill walks a tightrope called the **therapeutic window**: high enough to work, low enough to stay safe!'
    ],
    analogy: 'Think of dosing like keeping a leaky bucket filled between two chalk lines (minimum effective vs. toxic): **half-life** measures how fast water leaks out—meaning after **4 to 5 half-lives**, the bucket hits a steady level matching your refill rate!',
    workedExample: {
      title: 'Computing Steady-State & Washout Using Drug Half-Life',
      setup: 'A blood thinner has half-life **$t_{1/2} = 12\\text{ hours}$**. A patient stops taking it before surgery—how much stays in the bloodstream after 2 days (48 hours)?',
      steps: [
        'Divide elapsed time by half-life: $48 / 12 = \\mathbf{4\\text{ half-lives}}$.',
        'Halve remaining drug 4 times: $100\\% \\to 50\\% \\to 25\\% \\to 12.5\\% \\to \\mathbf{6.25\\%}$!',
        'After 5 half-lives ($60\\text{ hours}$): only **$3.1\\%$** remains (practically cleared!).',
        'Running forward, daily dosing takes the exact same **4–5 half-lives** to reach steady state—which is why emergencies start with a bigger *loading dose*!'
      ],
      result: 'Half-life dictates dosing intervals, time to full effect, and surgical washout safely.'
    },
    deepDive: [
      'Most drugs follow **first-order elimination** (fixed *fraction* cleared per hour, $C(t) = C_0 e^{-kt}$); a few critical molecules (ethanol, high-dose phenytoin, aspirin) saturate liver enzymes into dangerous **zero-order elimination** (fixed *amount* per hour—tiny dose bumps spike toxicity steeply!).',
      'Cytochrome **CYP450 liver enzymes** mediate huge drug–drug interactions (e.g., grapefruit juice inhibits CYP3A4, spiking statin/immunosuppressant levels; smoking induces CYP1A2!). On the PD side, note **potency** ($\\mathrm{EC}_{50}$, dose needed) differs completely from **efficacy** ($E_{\\max}$, peak effect reachable!).'
    ],
    commonPitfall: 'Confusing **potency** ("takes only 1 mg instead of 100 mg") with **efficacy** ("actually works better!"). A weak potent drug still cannot match a stronger full agonist at any dose!',
    frontier: 'Pharmacogenomics (testing CYP2C19/CYP2D6 variants upfront) and antibody–drug conjugates (chemo payloads stapled to tumor-seeking antibodies) cut toxic off-target side effects sharply.'
  },
  'med-08': {
    fromScratch: [
      '**Surgery, anesthesia, and emergency trauma** operate under ruthless time clocks: when a major artery bleeds or an airway closes, minutes beat textbook perfection! Emergency care always locks onto the exact same **ABCDE** order: **A**irway, **B**reathing, **C**irculation, **D**isability (neurologic check), **E**xposure.',
      'Modern **anesthesia** isn’t just "knocking someone out"—it balances **four pillars** independently: unconsciousness (amnesia), pain relief (analgesia), muscle relaxation (immobility), and calm reflexes—keeping heart and lungs steady while surgeons work safely!'
    ],
    analogy: 'Think of **shock** not as emotional surprise, but as an *oxygen delivery crisis*: your organs are starving for fuel—either the tank is empty (bleeding = *hypovolemic*), the pump broke (*cardiogenic*), pipes stretched way too wide (*distributive/septic*), or a pipe got pinched shut (*obstructive*, e.g. tension pneumothorax!).',
    workedExample: {
      title: 'Why Shock Requires Finding the *Type* Before Flooding IV Fluids',
      setup: 'Two ER patients both arrive with dangerously low blood pressure ($70/40\\text{ mmHg}$) and racing heart ($130\\text{ bpm}$).',
      steps: [
        '**Patient A** bled heavily in a car crash (*hypovolemic shock*): cool clammy skin, empty veins $\\implies$ stop bleeding + **balanced blood transfusion** (not just plain salt water diluting clotting factors!).',
        '**Patient B** suffered a massive heart attack (*cardiogenic shock*): lungs full of fluid, bulging neck veins $\\implies$ flooding IV liters **drowns their lungs!** Needs pump support (inotropes/catheter opening) instead.',
        'Bedside point-of-care ultrasound separates all 4 shock types in under 2 minutes!'
      ],
      result: 'Same low blood pressure demands completely opposite life-saving treatments depending on underlying shock physiology.'
    },
    deepDive: [
      'Aseptic technique (Lister/Semmelweis) plus modern balanced anesthesia turned fatal 19th-century amputations into safe elective operations. Trauma resuscitation emphasizes **damage control**—preventing the *lethal diamond*: hypothermia, acidosis, coagulopathy, and hypocalcemia—stopping active hemorrhage immediately before lengthy definitive reconstruction.',
      'Enhanced Recovery After Surgery (ERAS) pathways cut complications dramatically using multimodal opioid-sparing analgesia, early nutrition, and mobilization.'
    ],
    commonPitfall: 'Delaying **epinephrine** in anaphylaxis (or waiting on blood cultures before giving antibiotics in **septic shock**!). Every hour of delayed antibiotics in septic shock raises mortality measurably.',
    frontier: 'Robotic minimally invasive surgery, closed-loop EEG-guided anesthesia titration, and hybrid endovascular trauma suites turn open cavities into tiny needle-entry repairs.'
  },
  'med-10': {
    fromScratch: [
      'How do we prove a new pill *truly* saves lives rather than merely looking good because healthier people took it? **Epidemiology** studies patterns of health across whole populations—culminating in the **Randomized Controlled Trial (RCT)**!',
      'Randomizing patients into treatment vs. placebo balances hidden age, wealth, and genetic quirks automatically; **double-blinding** (neither patient nor doctor knows who got the real pill!) cancels both placebo expectation and biased grading!'
    ],
    analogy: 'Reading observational health headlines ("coffee drinkers live longer!") is tricky because coffee drinkers might also sleep differently or afford better clinics (*confounding*); an RCT flips a fair coin to isolate coffee alone.',
    workedExample: {
      title: 'Why "50% Relative Risk Reduction" Can Hide a Tiny Real Benefit',
      setup: 'A prevention drug drops heart-attack rate from **$2\\%$ down to $1\\%$** over 5 years.',
      steps: [
        '**Relative Risk Reduction (RRR):** $(2\\% - 1\\%)/2\\% = \\mathbf{50\\%}$ (sounds headline-shocking!).',
        '**Absolute Risk Reduction (ARR):** $2\\% - 1\\% = \\mathbf{1\\text{ percentage point}}$ ($10$ fewer attacks per $1{,}000$ patients!).',
        '**Number Needed to Treat (NNT):** $1 / \\mathrm{ARR} = 1 / 0.01 = \\mathbf{100}$ people must take the pill for 5 years to prevent **1** heart attack!',
        'Compare against **Number Needed to Harm (NNH)** from side effects—always ask for **ARR and NNT**, never bare RRR!'
      ],
      result: 'Absolute risk + NNT reveals whether a dramatic-sounding headline truly warrants daily medication costs and side effects.'
    },
    deepDive: [
      'Evidence hierarchy scales cleanly from anecdotes/case series $\\to$ case–control (fast for rare outcomes; reports **odds ratios**, watch *recall bias*!) $\\to$ prospective cohort (reports **relative risk**; watch *healthy-user bias*!) $\\to$ **RCTs** (analyzed by *Intention-to-Treat* to preserve randomization balance!) $\\to$ systematic reviews / meta-analyses (watch *publication bias* via funnel plots!).',
      'When RCTs are unethical (e.g., randomizing people to smoke!), epidemiologists apply **Bradford Hill guidelines** + natural-experiment causal methods.'
    ],
    commonPitfall: 'Dropping non-adherent patients from an RCT ("per-protocol only"). Sickest or side-effect-hit patients drop out selectively, wrecking randomization balance!',
    frontier: 'Target-trial emulation extracts causal estimates transparently from massive electronic health records when RCTs are impractical or slow.'
  },
  'med-11': {
    fromScratch: [
      'Doctors treat **one patient at a time**; **public health** treats the **entire city, country, and planet**! Historically, clean drinking water, sewers, childhood vaccines, seatbelts, and tobacco taxes added **far more years to human life expectancy** than every high-tech hospital ICU combined!',
      'Prevention works on three layers: **primary** (stop disease before it starts: vaccines, sanitation), **secondary** (catch silently early: blood-pressure/cancer screening), and **tertiary** (reduce disability after diagnosis: stroke rehab).'
    ],
    analogy: 'Think of a river: ER doctors pull drowning swimmers out of the waterfall downstream; public health walks upstream to fix the broken bridge railing so nobody falls in at all!',
    workedExample: {
      title: 'Why Shifting a Population Curve Beats Chasing Only Extremes (Rose Paradox)',
      setup: 'A city wants to cut fatal heart attacks caused by high blood pressure (risk rises smoothly with systolic BP).',
      steps: [
        'Individual high-risk patients ($\\text{BP} > 180$) face steep *personal* danger—yet there are relatively few of them!',
        'Millions of people sit in the mildly elevated "average" zone ($125$–$145$): tiny individual risk $\\times$ **massive population** = *most total heart attacks happen right here!*',
        'A modest $3\\text{ mmHg}$ drop across the *entire* city (e.g., cutting hidden processed-food sodium) prevents **more total deaths** than aggressively treating only the top $1\\%$!',
        'Geoffrey Rose’s famous insight: *"A large number of people at small risk often yields more cases than a small number at high risk."*'
      ],
      result: 'Population-wide upstream nudges pair synergistically with individualized clinical care.'
    },
    deepDive: [
      'Global health tracks **DALYs** (Disability-Adjusted Life Years = years lost to premature death + weighted years lived with disability), guiding cost-effective resource allocation (*QALY/DALY per dollar*) across clean water, malaria bed nets, maternal care, and non-communicable chronic burdens.',
      'Social determinants of health (housing stability, air quality, education, income, safe food) explain far larger variance in life expectancy across zip codes than clinical genetics or hospital spending alone.'
    ],
    commonPitfall: 'Falling for the *prevention paradox*: great public health measures look invisible and "unnecessary" *precisely when they succeed* (zero polio outbreaks makes people forget why polio terrified grandparents!).',
    frontier: 'One Health integrates human, livestock, and wildlife surveillance to catch zoonotic spillover pathogens before they turn global.'
  },
  'med-12': {
    fromScratch: [
      'Health isn’t only fighting dramatic emergencies—it is daily **maintenance**: what fuels cells (**nutrition**: balanced proteins, fiber, healthy fats, micronutrients), what keeps hearts and bones resilient (**exercise**—arguably the strongest broad-spectrum "pill" in medicine!), and skilled bedside **nursing & allied care** translating doctors’ plans into real human recovery!',
      'Crucially, **energy balance** governs body weight trends, while **food quality & resistance training** protect muscle mass, insulin sensitivity, and healthy aging!'
    ],
    analogy: 'Think of muscles and heart like a house foundation: sitting totally still sends chemical signals to slowly dissolve unused bone and muscle; brief regular stress (walking, lifting) triggers stronger rebuilding!',
    workedExample: {
      title: 'Why Crash Diets Lose Muscle & Rebound Fast',
      setup: 'Compare a healthy modest calorie deficit ($-400\\text{ kcal/day}$ + adequate protein + lifting) vs. extreme starvation ($-1{,}500\\text{ kcal/day}$, zero protein/exercise).',
      steps: [
        '$1\\text{ kg}$ of fat stores roughly $7{,}700\\text{ kcal}$. Modest deficit burns ~0.35 kg/week smoothly without panic adaptation.',
        'Extreme starvation forces the body to strip **lean skeletal muscle** for amino acids alongside fat—dropping resting metabolic rate sharply!',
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
