import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function BayesUpdateModel() {
  const [prevalencePct, setPrevalencePct] = useState(1); // 0.1..30%
  const [sensitivityPct, setSensitivityPct] = useState(95);
  const [fprPct, setFprPct] = useState(5);

  const pH = prevalencePct / 100;
  const sens = sensitivityPct / 100;
  const fpr = fprPct / 100;

  const tp = pH * sens;
  const fp = (1 - pH) * fpr;
  const fn = pH * (1 - sens);
  const tn = (1 - pH) * (1 - fpr);
  const pPos = tp + fp;
  const posterior = pPos > 0 ? tp / pPos : 0;

  // 100-dot grid representation
  const tpDots = Math.round(tp * 1000); // display out of 1,000 natural frequency
  const fpDots = Math.round(fp * 1000);
  const fnDots = Math.round(fn * 1000);
  const tnDots = Math.max(0, 1000 - tpDots - fpDots - fnDots);

  const totalPosBar = Math.max(1, tp + fp);
  const tpWidth = (tp / totalPosBar) * 320;
  const fpWidth = (fp / totalPosBar) * 320;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Base-Rate Updater · Ch. 01</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Bayesian Posterior
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Posterior P(H | +)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{(posterior * 100).toFixed(1)}%</div>
        </div>
      </div>

      <MathBlock
        tex={`P(H \\mid +) = \\frac{${sens.toFixed(2)} \\times ${pH.toFixed(3)}}{${sens.toFixed(2)} \\times ${pH.toFixed(3)} + ${fpr.toFixed(2)} \\times ${(1 - pH).toFixed(3)}} = ${(posterior * 100).toFixed(1)}\\%`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Prior Prevalence P(H)</span><span className="text-[#EFEFEF]">{prevalencePct.toFixed(1)}%</span></div>
            <input type="range" min={0.5} max={30} step={0.5} value={prevalencePct} onChange={(e) => setPrevalencePct(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Sensitivity P(+ | H)</span><span className="text-[#EFEFEF]">{sensitivityPct}%</span></div>
            <input type="range" min={50} max={100} step={1} value={sensitivityPct} onChange={(e) => setSensitivityPct(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>False Positive Rate P(+ | ¬H)</span><span className="text-[#EFEFEF]">{fprPct}%</span></div>
            <input type="range" min={0.5} max={25} step={0.5} value={fprPct} onChange={(e) => setFprPct(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>

        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-5 space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between text-[11px] text-[#858585] tabular-nums">
              <span>Among Positive Results ({tpDots + fpDots} per 1,000)</span>
            </div>
            <svg viewBox="0 0 320 34" className="w-full h-auto" role="img" aria-label="True vs false positive proportion bar">
              <rect x="0" y="0" width={tpWidth} height="34" fill="#EFEFEF" />
              <rect x={tpWidth} y="0" width={fpWidth} height="34" fill="#3A3A3A" />
              <text x="8" y="21" fontSize="10" fill={tpWidth > 60 ? '#080808' : '#EFEFEF'} fontWeight="600">
                TP {tpDots}
              </text>
              <text x="312" y="21" textAnchor="end" fontSize="10" fill="#EFEFEF">
                FP {fpDots}
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#1E1E1E] text-xs font-sans tabular-nums">
            <div><div className="text-[#7A7A7A]">True Pos</div><div className="text-[#EFEFEF] text-base font-medium">{tpDots}</div></div>
            <div><div className="text-[#7A7A7A]">False Pos</div><div className="text-[#B5B5B5] text-base font-medium">{fpDots}</div></div>
            <div><div className="text-[#7A7A7A]">False Neg</div><div className="text-[#858585] text-base font-medium">{fnDots}</div></div>
            <div><div className="text-[#7A7A7A]">True Neg</div><div className="text-[#7A7A7A] text-base font-medium">{tnDots}</div></div>
          </div>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Natural frequency breakdown per 1,000 individuals. Low base rates let small false-positive percentages drown out true positives.
          </p>
        </div>
      </div>
    </div>
  );
}
