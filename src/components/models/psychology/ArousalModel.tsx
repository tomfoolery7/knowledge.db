import { useMemo, useState } from 'react';

type Complexity = 'simple' | 'moderate' | 'complex';

const COMPLEXITY_META: Record<Complexity, { label: string; peak: number; spread: number; note: string }> = {
  simple: {
    label: 'Simple / Physical',
    peak: 74,
    spread: 28,
    note: 'Repetitive, well-rehearsed, or physical sprint tasks benefit from elevated adrenaline and brisk focus.',
  },
  moderate: {
    label: 'Moderate / Mixed',
    peak: 52,
    spread: 24,
    note: 'Routine professional work peaks in an alert, calm equilibrium—engaged without rushing.',
  },
  complex: {
    label: 'Complex / Analytical',
    peak: 32,
    spread: 19,
    note: 'Novel problem-solving, nuanced writing, and strategic reasoning degrade rapidly when arousal spikes toward panic.',
  },
};

export function ArousalModel() {
  const [arousal, setArousal] = useState(46);
  const [complexity, setComplexity] = useState<Complexity>('complex');

  const meta = COMPLEXITY_META[complexity];

  const evalPerf = (x: number, peak: number, spread: number) => {
    const z = (x - peak) / spread;
    return Math.round(Math.max(6, Math.min(98, 96 * Math.exp(-0.5 * z * z))));
  };

  const currentPerf = evalPerf(arousal, meta.peak, meta.spread);

  const stateLabel = useMemo(() => {
    const delta = arousal - meta.peak;
    if (Math.abs(delta) <= 12) return 'Optimal Zone';
    if (delta < -12) return 'Under-Aroused (Sluggish / Unfocused)';
    return 'Over-Aroused (Narrowed / Anxious)';
  }, [arousal, meta.peak]);

  const curve = useMemo(() => {
    const w = 560;
    const h = 250;
    const padL = 42;
    const padR = 20;
    const padT = 22;
    const padB = 38;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const buildPath = (peak: number, spread: number) => {
      const pts: string[] = [];
      for (let i = 0; i <= 100; i++) {
        const x = padL + (i / 100) * cw;
        const yVal = evalPerf(i, peak, spread);
        const y = padT + (1 - yVal / 100) * ch;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    const markerX = padL + (arousal / 100) * cw;
    const markerY = padT + (1 - currentPerf / 100) * ch;
    const peakX = padL + (meta.peak / 100) * cw;

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      cw,
      ch,
      activePath: buildPath(meta.peak, meta.spread),
      simplePath: buildPath(COMPLEXITY_META.simple.peak, COMPLEXITY_META.simple.spread),
      complexPath: buildPath(COMPLEXITY_META.complex.peak, COMPLEXITY_META.complex.spread),
      markerX,
      markerY,
      peakX,
    };
  }, [arousal, currentPerf, meta]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Yerkes–Dodson Performance Curve</h3>
            <span className="font-sans tabular-nums text-xs tabular-nums text-[#B5B5B5]">
              {stateLabel} · {currentPerf}% output
            </span>
          </div>

          <svg
            viewBox={`0 0 ${curve.w} ${curve.h}`}
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Inverted U curve illustrating performance versus physiological arousal"
          >
            {/* Grid lines */}
            {[25, 50, 75, 100].map((v) => {
              const y = curve.padT + (1 - v / 100) * curve.ch;
              return (
                <g key={v}>
                  <line x1={curve.padL} x2={curve.w - curve.padR} y1={y} y2={y} stroke="#1E1E1E" strokeWidth="1" />
                  <text
                    x={curve.padL - 8}
                    y={y + 3}
                    textAnchor="end"
                    fill="#858585"
                    fontSize="10"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {v}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line x1={curve.padL} x2={curve.padL} y1={curve.padT} y2={curve.h - curve.padB} stroke="#333333" strokeWidth="1" />
            <line x1={curve.padL} x2={curve.w - curve.padR} y1={curve.h - curve.padB} y2={curve.h - curve.padB} stroke="#333333" strokeWidth="1" />

            {/* Ghost reference curve */}
            <polyline
              points={complexity === 'simple' ? curve.complexPath : curve.simplePath}
              fill="none"
              stroke="#3A3A3A"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Peak optimal guide */}
            <line
              x1={curve.peakX}
              x2={curve.peakX}
              y1={curve.padT}
              y2={curve.h - curve.padB}
              stroke="#2C2C2C"
              strokeDasharray="2 3"
              strokeWidth="1"
            />

            {/* Active curve */}
            <polyline points={curve.activePath} fill="none" stroke="#EFEFEF" strokeWidth="1.75" />

            {/* Current arousal marker */}
            <line
              x1={curve.markerX}
              x2={curve.markerX}
              y1={curve.markerY}
              y2={curve.h - curve.padB}
              stroke="#858585"
              strokeWidth="1"
            />
            <circle cx={curve.markerX} cy={curve.markerY} r="5.5" fill="#EFEFEF" stroke="#080808" strokeWidth="2" />

            {/* Axis Labels */}
            <text x={curve.padL} y={curve.h - 12} fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Low (Drowsy)
            </text>
            <text x={curve.padL + curve.cw / 2} y={curve.h - 12} textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Physiological Arousal ({arousal})
            </text>
            <text x={curve.w - curve.padR} y={curve.h - 12} textAnchor="end" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              High (Acute Stress)
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Calibration Controls</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Shift task complexity and physiological activation to observe how the optimal performance window moves leftward for cognitively demanding work.
          </p>
        </div>

        <div className="space-y-6 pt-6 border-t border-[#222222]">
          <div>
            <span className="text-xs text-[#EFEFEF] block mb-3">Task Complexity</span>
            <div className="grid grid-cols-3 gap-1 bg-[#141414] p-1 border border-[#242424]">
              {(['complex', 'moderate', 'simple'] as Complexity[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setComplexity(id)}
                  className={`py-2 px-1 text-xs transition-colors capitalize cursor-pointer whitespace-nowrap ${
                    complexity === id ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="arousal-slider" className="text-[#EFEFEF]">Arousal Level</label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{arousal} / 100</span>
            </div>
            <input
              id="arousal-slider"
              type="range"
              min={5}
              max={95}
              value={arousal}
              onChange={(e) => setArousal(Number(e.target.value))}
              className="mono-slider"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-[#222222] space-y-3 text-sm text-[#B5B5B5] leading-relaxed">
          <p>{meta.note}</p>
          <div className="flex justify-between pt-2 text-xs border-t border-[#1A1A1A]">
            <span className="text-[#858585]">Optimal peak for {meta.label.toLowerCase()}</span>
            <span className="font-sans tabular-nums text-[#EFEFEF]">{meta.peak}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
