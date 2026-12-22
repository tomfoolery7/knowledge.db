import { useMemo, useState } from 'react';

type ContingencyId = 'pos-reinf' | 'neg-reinf' | 'pos-pun' | 'neg-pun';
type ScheduleId = 'continuous' | 'fixed-ratio' | 'variable-ratio' | 'fixed-interval' | 'variable-interval';

const CONTINGENCIES: Record<
  ContingencyId,
  { label: string; valence: string; action: string; outcome: string; example: string; effect: string }
> = {
  'pos-reinf': {
    label: 'Positive Reinforcement',
    valence: 'Add Stimulus',
    action: 'Behavior Increases ↑',
    outcome: 'Introduces a desirable reward immediately after an action.',
    example: 'Completing a clear piece of work earns genuine recognition, increasing future diligence.',
    effect: 'Strengthens target behavior steadily.',
  },
  'neg-reinf': {
    label: 'Negative Reinforcement',
    valence: 'Remove Stimulus',
    action: 'Behavior Increases ↑',
    outcome: 'Removes an aversive or uncomfortable state immediately after an action.',
    example: 'Checking a worrying message relieves tension momentarily, reinforcing frequent checking.',
    effect: 'Strengthens escape or relief behaviors rapidly.',
  },
  'pos-pun': {
    label: 'Positive Punishment',
    valence: 'Add Stimulus',
    action: 'Behavior Decreases ↓',
    outcome: 'Introduces an aversive consequence following an action.',
    example: 'A sharp acoustic alert sounds when stepping into a restricted threshold, deterring entry.',
    effect: 'Suppresses behavior temporarily; may breed avoidance.',
  },
  'neg-pun': {
    label: 'Negative Punishment',
    valence: 'Remove Stimulus',
    action: 'Behavior Decreases ↓',
    outcome: 'Withdraws a valued privilege, resource, or access following an action.',
    example: 'Losing access to a shared tool for missing return deadlines discourages carelessness.',
    effect: 'Reduces behavior by increasing opportunity cost.',
  },
};

const SCHEDULES: Record<
  ScheduleId,
  { label: string; rate: string; extinction: string; description: string }
> = {
  continuous: {
    label: 'Continuous',
    rate: 'Fast initial learning',
    extinction: 'Low resistance',
    description: 'Every single correct action earns reinforcement. Ideal for acquiring new skills; fades swiftly if rewards stop.',
  },
  'fixed-ratio': {
    label: 'Fixed Ratio',
    rate: 'High burst + pause',
    extinction: 'Moderate resistance',
    description: 'Reward delivered after a set number of responses (e.g., every 5th completion), creating brief post-reward pauses.',
  },
  'variable-ratio': {
    label: 'Variable Ratio',
    rate: 'Highest & steadiest',
    extinction: 'Very high resistance',
    description: 'Reward arrives unpredictably after a varying number of actions. Produces persistent, extinction-resistant habits.',
  },
  'fixed-interval': {
    label: 'Fixed Interval',
    rate: 'Scalloped acceleration',
    extinction: 'Low–moderate',
    description: 'First response after a set time window is rewarded. Effort spikes sharply just before the deadline.',
  },
  'variable-interval': {
    label: 'Variable Interval',
    rate: 'Slow & steady',
    extinction: 'High resistance',
    description: 'First response after an unpredictable time window is rewarded. Sustains calm, continuous monitoring.',
  },
};

export function ConditioningModel() {
  const [contingency, setContingency] = useState<ContingencyId>('neg-reinf');
  const [schedule, setSchedule] = useState<ScheduleId>('variable-ratio');

  const curveData = useMemo(() => {
    const w = 560;
    const h = 210;
    const padL = 42;
    const padR = 18;
    const padT = 18;
    const padB = 34;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const pts: string[] = [];
    const rewards: { x: number; y: number }[] = [];
    const steps = 80;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 to 1
      let yNorm = 0;

      if (schedule === 'continuous') {
        // Steep early climb, plateaus during extinction after t=0.65
        yNorm = t < 0.62 ? (t / 0.62) * 0.78 : 0.78 + (1 - Math.exp(-(t - 0.62) * 9)) * 0.04;
        if (i > 0 && i < 48 && i % 6 === 0) rewards.push({ x: padL + t * cw, y: padT + (1 - yNorm) * ch });
      } else if (schedule === 'fixed-ratio') {
        const cycles = t * 5;
        const whole = Math.floor(cycles);
        const frac = cycles - whole;
        const stepProgress = frac < 0.2 ? 0.08 * frac : 0.016 + ((frac - 0.2) / 0.8) * 0.984;
        yNorm = Math.min(0.96, ((whole + stepProgress) / 5) * 0.92);
        if (i > 0 && Math.abs(frac - 0.98) < 0.08 && rewards.length < 4) {
          rewards.push({ x: padL + t * cw, y: padT + (1 - yNorm) * ch });
        }
      } else if (schedule === 'variable-ratio') {
        yNorm = Math.min(0.98, t * 0.97 + Math.sin(t * 28) * 0.008);
        if ([11, 29, 38, 62].includes(i)) rewards.push({ x: padL + t * cw, y: padT + (1 - yNorm) * ch });
      } else if (schedule === 'fixed-interval') {
        const cycles = t * 4;
        const whole = Math.floor(cycles);
        const frac = cycles - whole;
        yNorm = Math.min(0.92, ((whole + Math.pow(frac, 2.6)) / 4) * 0.85);
        if ([20, 40, 60].includes(i)) rewards.push({ x: padL + t * cw, y: padT + (1 - yNorm) * ch });
      } else {
        yNorm = Math.min(0.9, t * 0.72 + Math.sin(t * 14) * 0.012);
        if ([14, 34, 52, 68].includes(i)) rewards.push({ x: padL + t * cw, y: padT + (1 - yNorm) * ch });
      }

      pts.push(`${(padL + t * cw).toFixed(1)},${(padT + (1 - yNorm) * ch).toFixed(1)}`);
    }

    return { w, h, padL, padR, padT, padB, cw, ch, path: pts.join(' '), rewards };
  }, [schedule]);

  const activeContingency = CONTINGENCIES[contingency];
  const activeSchedule = SCHEDULES[schedule];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-8">
        {/* 2x2 Operant Matrix */}
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Operant Contingency Matrix</h3>
            <span className="text-xs text-[#858585]">Select any quadrant to inspect mechanism</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#222222] mt-6 border border-[#222222]">
            {(['pos-reinf', 'neg-reinf', 'pos-pun', 'neg-pun'] as ContingencyId[]).map((id) => {
              const item = CONTINGENCIES[id];
              const isSelected = contingency === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setContingency(id)}
                  className={`text-left p-5 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#191919] text-[#EFEFEF]' : 'bg-[#0D0D0D] text-[#B5B5B5] hover:bg-[#131313]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-sans tabular-nums text-[#858585] mb-2">
                    <span>{item.valence}</span>
                    <span className={isSelected ? 'text-[#EFEFEF]' : 'text-[#858585]'}>
                      {isSelected ? 'Selected' : ''}
                    </span>
                  </div>
                  <div className="text-base font-medium text-[#EFEFEF] mb-1">{item.label}</div>
                  <div className="text-xs text-[#B5B5B5]">{item.action}</div>
                </button>
              );
            })}
          </div>

          <div className="pt-5 mt-5 border-t border-[#1D1D1D] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm leading-relaxed">
            <div>
              <p className="text-xs font-sans tabular-nums text-[#858585] mb-1">Mechanism</p>
              <p className="text-[#CFCFCF]">{activeContingency.outcome}</p>
            </div>
            <div>
              <p className="text-xs font-sans tabular-nums text-[#858585] mb-1">Example</p>
              <p className="text-[#B5B5B5]">{activeContingency.example}</p>
            </div>
          </div>
        </div>

        {/* Cumulative response curve */}
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Cumulative Response Curve — {activeSchedule.label}</h3>
            <span className="text-xs font-sans tabular-nums text-[#858585]">Hollow marks denote reward events</span>
          </div>

          <svg
            viewBox={`0 0 ${curveData.w} ${curveData.h}`}
            className="w-full h-auto mt-6"
            role="img"
            aria-label={`Cumulative operant response curve for ${activeSchedule.label} reinforcement`}
          >
            {[0, 0.5, 1].map((g) => {
              const y = curveData.padT + (1 - g) * curveData.ch;
              return (
                <line
                  key={g}
                  x1={curveData.padL}
                  x2={curveData.w - curveData.padR}
                  y1={y}
                  y2={y}
                  stroke="#1E1E1E"
                  strokeWidth="1"
                />
              );
            })}
            <line
              x1={curveData.padL}
              x2={curveData.padL}
              y1={curveData.padT}
              y2={curveData.h - curveData.padB}
              stroke="#333333"
              strokeWidth="1"
            />
            <line
              x1={curveData.padL}
              x2={curveData.w - curveData.padR}
              y1={curveData.h - curveData.padB}
              y2={curveData.h - curveData.padB}
              stroke="#333333"
              strokeWidth="1"
            />
            <text
              x={curveData.padL - 8}
              y={curveData.padT + 8}
              textAnchor="end"
              fill="#858585"
              fontSize="10"
              fontFamily="DM Sans, sans-serif"
            >
              High
            </text>
            <text
              x={curveData.padL - 8}
              y={curveData.h - curveData.padB}
              textAnchor="end"
              fill="#858585"
              fontSize="10"
              fontFamily="DM Sans, sans-serif"
            >
              0
            </text>
            <text
              x={curveData.padL + curveData.cw / 2}
              y={curveData.h - 10}
              textAnchor="middle"
              fill="#858585"
              fontSize="10"
              fontFamily="DM Sans, sans-serif"
            >
              Elapsed Trials →
            </text>

            <polyline points={curveData.path} fill="none" stroke="#EFEFEF" strokeWidth="1.75" />

            {curveData.rewards.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r="4"
                fill="#0D0D0D"
                stroke="#EFEFEF"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Controls */}
      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Reinforcement Schedules</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Compare how reward timing shapes response pace and persistence after payoffs cease.
          </p>
        </div>

        <div className="divide-y divide-[#222222] border-y border-[#222222]">
          {(Object.keys(SCHEDULES) as ScheduleId[]).map((id) => {
            const s = SCHEDULES[id];
            const active = schedule === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSchedule(id)}
                className={`w-full text-left py-3.5 flex items-baseline justify-between gap-4 transition-colors cursor-pointer ${
                  active ? 'text-[#EFEFEF]' : 'text-[#858585] hover:text-[#CFCFCF]'
                }`}
              >
                <span className={`text-sm ${active ? 'font-medium' : ''}`}>{s.label}</span>
                <span className="text-xs font-sans tabular-nums whitespace-nowrap shrink-0">{s.extinction}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-[#B5B5B5]">
          <p>{activeSchedule.description}</p>
          <div className="pt-3 border-t border-[#222222] flex justify-between text-xs">
            <span className="text-[#858585]">Typical pace</span>
            <span className="text-[#EFEFEF] font-sans tabular-nums">{activeSchedule.rate}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-[#858585]">Contingency note</span>
            <span className="text-[#EFEFEF] text-right max-w-[180px]">{activeContingency.effect}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
