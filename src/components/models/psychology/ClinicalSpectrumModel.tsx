import { useState } from 'react';

interface Spectrum {
  id: string;
  name: string;
  coreTension: string;
  subfactors: string[];
  dsmOverlap: string;
  neurobehavioralSystem: string;
  interventions: string;
}

const SPECTRA: Spectrum[] = [
  {
    id: 'internalizing',
    name: 'Internalizing',
    coreTension: 'Elevated negative affectivity, threat anticipation, distress, and withdrawal.',
    subfactors: ['Fear (panic, phobias)', 'Distress (MDD, GAD, PTSD)', 'Obsessive–Compulsive', 'Eating pathology'],
    dsmOverlap: 'Major Depression, Generalized Anxiety, Panic, OCD, PTSD, Social Anxiety',
    neurobehavioralSystem: 'Heightened amygdala–insula threat tagging & reduced medial prefrontal down-regulation.',
    interventions: 'CBT, Exposure / ERP, Behavioral Activation, ACT, SSRIs / SNRIs.',
  },
  {
    id: 'externalizing',
    name: 'Disinhibited / Antagonistic Externalizing',
    coreTension: 'Low impulse braking, steeper reward-delay discounting, and friction against social rules.',
    subfactors: ['Substance use', 'Impulsive risk-taking', 'Rule violation / aggression', 'Callous antagonism'],
    dsmOverlap: 'Substance Use Disorders, Antisocial PD, Conduct Disorder, aspects of Bipolar mania',
    neurobehavioralSystem: 'Striatal reward hypersensitivity paired with weaker fronto-striatal inhibitory gating.',
    interventions: 'Contingency Management, Motivational Interviewing, DBT skills, family systems care.',
  },
  {
    id: 'thought',
    name: 'Thought Disorder',
    coreTension: 'Altered reality testing, aberrant salience attribution, and perceptual–associative disorganization.',
    subfactors: ['Hallucinatory perception', 'Fixed unusual beliefs', 'Cognitive disorganization', 'Mania overlap'],
    dsmOverlap: 'Schizophrenia, Schizoaffective, Bipolar I with psychosis, Schizotypal traits',
    neurobehavioralSystem: 'Mesolimbic dopamine dysregulation interacting with NMDA cortical predictive precision.',
    interventions: 'Antipsychotic medication, CBT for psychosis, circadian protection, social support.',
  },
  {
    id: 'detachment',
    name: 'Detachment',
    coreTension: 'Constricted positive emotional experience, muted social reward seeking, and withdrawal.',
    subfactors: ['Anhedonia', 'Social aloofness', 'Emotional flattening', 'Intimacy avoidance'],
    dsmOverlap: 'Negative symptoms of psychosis, Avoidant & Schizoid traits, severe depressive withdrawal',
    neurobehavioralSystem: 'Dampened ventral-striatal anticipation of social and hedonic reward.',
    interventions: 'Behavioral Activation, graded social exposure, relational/psychodynamic work.',
  },
  {
    id: 'somatoform',
    name: 'Somatoform',
    coreTension: 'Amplified bodily symptom perception paired with intense somatic distress and health vigilance.',
    subfactors: ['Pain amplification', 'Conversion / functional neurological cues', 'Illness anxiety'],
    dsmOverlap: 'Somatic Symptom Disorder, Functional Neurological Disorder, Illness Anxiety',
    neurobehavioralSystem: 'Heightened predictive interoceptive precision weighting bodily noise as structural damage.',
    interventions: 'Biopsychosocial pain rehab, CBT for health anxiety, graded movement, interoceptive recalibration.',
  },
];

export function ClinicalSpectrumModel() {
  const [selectedId, setSelectedId] = useState<string>('internalizing');
  const [lens, setLens] = useState<'dimensional' | 'categorical'>('dimensional');

  const active = SPECTRA.find((s) => s.id === selectedId) ?? SPECTRA[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-5 space-y-6">
        <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1 w-full">
          <button
            type="button"
            onClick={() => setLens('dimensional')}
            className={`flex-1 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              lens === 'dimensional' ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            HiTOP Dimensional
          </button>
          <button
            type="button"
            onClick={() => setLens('categorical')}
            className={`flex-1 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              lens === 'categorical' ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            Categorical DSM Mapping
          </button>
        </div>

        <div className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
          {SPECTRA.map((spec, idx) => {
            const isSelected = spec.id === selectedId;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => setSelectedId(spec.id)}
                className={`w-full text-left py-4 px-2 -mx-2 flex items-baseline justify-between gap-4 transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#141414] text-[#EFEFEF]' : 'text-[#858585] hover:text-[#CFCFCF]'
                }`}
              >
                <span className="text-sm font-medium">
                  0{idx + 1}. {spec.name}
                </span>
                <span className="font-sans tabular-nums text-xs shrink-0">{isSelected ? 'Active' : ''}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#858585] leading-relaxed">
          General psychopathology factor (“p-factor”) sits above all five spectra, reflecting shared vulnerability such as emotional dysregulation, chronic stress load, and sleep instability.
        </p>
      </div>

      <div className="lg:col-span-7">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-[#222222] space-y-2">
            <p className="text-xs font-sans tabular-nums text-[#858585]">
              {lens === 'dimensional' ? 'Continuous Spectrum View' : 'Legacy Diagnostic Grouping'}
            </p>
            <h3 className="font-sans tracking-tight text-2xl sm:text-3xl text-[#EFEFEF] font-medium">
              {active.name}
            </h3>
            <p className="text-sm text-[#B5B5B5] leading-relaxed">{active.coreTension}</p>
          </div>

          {lens === 'dimensional' ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-sans tabular-nums text-[#858585] mb-3">Empirical Subfactors</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#EFEFEF]">
                  {active.subfactors.map((sf) => (
                    <li key={sf} className="border border-[#222222] bg-[#080808] px-4 py-3">
                      {sf}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-[#1E1E1E] space-y-2 text-sm leading-relaxed">
                <p className="text-xs font-sans tabular-nums text-[#858585]">Shared Neurobehavioral Mechanism</p>
                <p className="text-[#CFCFCF]">{active.neurobehavioralSystem}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-sm leading-relaxed">
              <p className="text-xs font-sans tabular-nums text-[#858585]">Overlapping DSM-5-TR / ICD-11 Labels</p>
              <p className="text-[#EFEFEF] text-base">{active.dsmOverlap}</p>
              <p className="text-xs text-[#9A9A9A] leading-relaxed pt-2 border-t border-[#1E1E1E]">
                Notice why comorbidity appears so frequently inside categorical manuals: multiple discrete diagnoses sit right beside one another along the exact same underlying continuum.
              </p>
            </div>
          )}

          <div className="pt-5 border-t border-[#1E1E1E] text-sm leading-relaxed">
            <p className="text-xs font-sans tabular-nums text-[#858585] mb-1">First-Line Evidence-Based Interventions</p>
            <p className="text-[#EFEFEF]">{active.interventions}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
