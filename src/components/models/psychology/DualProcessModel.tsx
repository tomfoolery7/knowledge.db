import { useState } from 'react';

interface Scenario {
  id: string;
  title: string;
  prompt: string;
  system1Answer: string;
  system1Why: string;
  system2Answer: string;
  system2Why: string;
  biasNamed: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'bat-ball',
    title: '01. The Bat & Ball Problem',
    prompt: 'A bat and a ball together cost $1.10. The bat costs $1.00 more than the ball. How much does the ball cost?',
    system1Answer: '10 cents ($0.10)',
    system1Why: 'The mind cleanly partitions $1.10 into the familiar round pair of $1.00 and $0.10—substituting effortless arithmetic fluency for the constraint "more than."',
    system2Answer: '5 cents ($0.05)',
    system2Why: 'Verify by addition: if the ball is $0.05 and the bat is $1.00 more ($1.05), the total equals $1.10. An intuitive $0.10 answer yields $1.20 total.',
    biasNamed: 'Cognitive Reflection Override',
  },
  {
    id: 'linda',
    title: '02. The Conjunction Problem',
    prompt: 'Maya studied philosophy, writes sharp essays on housing equity, and leads local transit advocacy. Which is statistically more probable: (A) Maya is an accountant, or (B) Maya is an accountant active in civic reform?',
    system1Answer: '(B) Accountant active in civic reform',
    system1Why: 'The rich narrative strongly resembles our prototype of a civic advocate, overpowering basic probability logic.',
    system2Answer: '(A) Accountant',
    system2Why: 'The intersection of two events (Accountant AND Civic Advocate) can never exceed the probability of either single event alone.',
    biasNamed: 'Representativeness & Conjunction Fallacy',
  },
  {
    id: 'framing',
    title: '03. Clinical Framing Inversion',
    prompt: 'A treatment plan is presented either as "90% of patients survive the first year" or "10% of patients die within the first year." Why do identical numbers yield different consent rates?',
    system1Answer: 'Strong preference for the "90% survival" framing',
    system1Why: 'Automatic affective association responds swiftly to the emotional valence of "survival" versus "die," anchoring risk evaluation before checking math.',
    system2Answer: 'Both expressions describe the identical probability (p = 0.90)',
    system2Why: 'Translating percentages into identical natural frequencies ("900 survive, 100 do not out of 1,000") strips away framing asymmetry.',
    biasNamed: 'Framing Effect & Loss Aversion',
  },
];

export function DualProcessModel() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [mode, setMode] = useState<'prompt' | 's1' | 's2'>('prompt');

  const current = SCENARIOS[scenarioIdx];

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setMode('prompt');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-6">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">{current.title}</h3>
            <span className="text-xs font-sans tabular-nums text-[#858585]">{current.biasNamed}</span>
          </div>

          <p className="text-base sm:text-lg text-[#EFEFEF] leading-relaxed max-w-[62ch]">
            {current.prompt}
          </p>

          {/* Interactive toggle controls */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setMode('s1')}
              className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 's1'
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]'
                  : 'bg-transparent text-[#B5B5B5] border-[#333333] hover:border-[#EFEFEF] hover:text-[#EFEFEF]'
              }`}
            >
              Inspect System 1 (Intuition)
            </button>
            <button
              type="button"
              onClick={() => setMode('s2')}
              className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 's2'
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]'
                  : 'bg-transparent text-[#B5B5B5] border-[#333333] hover:border-[#EFEFEF] hover:text-[#EFEFEF]'
              }`}
            >
              Audit with System 2 (Analysis)
            </button>
            {mode !== 'prompt' && (
              <button
                type="button"
                onClick={() => setMode('prompt')}
                className="px-3 py-2 text-xs text-[#858585] hover:text-[#EFEFEF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Reset
              </button>
            )}
          </div>

          {/* Comparative schematic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#222222] border border-[#222222] mt-4">
            <div className={`p-5 transition-colors ${mode === 's1' ? 'bg-[#171717]' : 'bg-[#0A0A0A]'}`}>
              <div className="flex items-center justify-between text-xs font-sans tabular-nums text-[#858585] mb-3">
                <span>System 1</span>
                <span>Fast · Associative</span>
              </div>
              {mode === 'prompt' ? (
                <p className="text-sm text-[#7A7A7A]">Form your immediate instinct first, then inspect System 1.</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-[#EFEFEF]">{current.system1Answer}</p>
                  <p className="text-xs text-[#B5B5B5] leading-relaxed">{current.system1Why}</p>
                </div>
              )}
            </div>

            <div className={`p-5 transition-colors ${mode === 's2' ? 'bg-[#171717]' : 'bg-[#0A0A0A]'}`}>
              <div className="flex items-center justify-between text-xs font-sans tabular-nums text-[#858585] mb-3">
                <span>System 2</span>
                <span>Slow · Deliberate</span>
              </div>
              {mode !== 's2' ? (
                <p className="text-sm text-[#7A7A7A]">Audit the intuitive response using explicit rule-checking.</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-[#EFEFEF]">{current.system2Answer}</p>
                  <p className="text-xs text-[#B5B5B5] leading-relaxed">{current.system2Why}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Scenario Index</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Work through classic dual-process tasks showing how intuitive speed trades accuracy for effortless pattern matching.
          </p>
        </div>

        <div className="divide-y divide-[#222222] border-y border-[#222222]">
          {SCENARIOS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectScenario(idx)}
              className={`w-full text-left py-3.5 transition-colors cursor-pointer ${
                idx === scenarioIdx ? 'text-[#EFEFEF] font-medium' : 'text-[#858585] hover:text-[#CFCFCF]'
              }`}
            >
              <span className="text-sm">{s.title}</span>
            </button>
          ))}
        </div>

        <p className="text-xs text-[#858585] leading-relaxed">
          Note: System 1 and System 2 are functional metaphors for processing speed and effort—not two separate anatomical halves of the brain.
        </p>
      </div>
    </div>
  );
}
