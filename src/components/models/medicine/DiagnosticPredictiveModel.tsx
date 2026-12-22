import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function DiagnosticPredictiveModel() {
  const [prevalencePct, setPrevalencePct] = useState(2);
  const [sensPct, setSensPct] = useState(95);
  const [specPct, setSpecPct] = useState(95);

  const pop = 10000;
  const p = prevalencePct / 100;
  const sens = sensPct / 100;
  const spec = specPct / 100;

  const diseased = pop * p;
  const healthy = pop - diseased;
  const tp = diseased * sens;
  const fn = diseased - tp;
  const tn = healthy * spec;
  const fp = healthy - tn;

  const ppv = tp + fp > 0 ? (tp / (tp + fp)) * 100 : 0;
  const npv = tn + fn > 0 ? (tn / (tn + fn)) * 100 : 0;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Diagnostic Accuracy · Ch. 09</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Prevalence &amp; Positive Predictive Value
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">PPV (True if Positive)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{ppv.toFixed(1)}%</div>
        </div>
      </div>

      <MathBlock tex={`\\text{PPV} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}} = \\frac{${tp.toFixed(0)}}{${tp.toFixed(0)} + ${fp.toFixed(0)}} = ${ppv.toFixed(1)}\\%`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-5 space-y-4">
          <div className="grid grid-cols-3 text-xs border-b border-[#1E1E1E] pb-2 text-[#858585]">
            <div>Per 10,000 People</div>
            <div className="text-right">Disease +</div>
            <div className="text-right">Disease −</div>
          </div>
          <div className="grid grid-cols-3 text-sm tabular-nums items-center">
            <div className="text-[#B8B8B8]">Test Positive</div>
            <div className="text-right text-[#EFEFEF] font-medium">TP: {tp.toFixed(0)}</div>
            <div className="text-right text-[#8A8A8A]">FP: {fp.toFixed(0)}</div>
          </div>
          <div className="grid grid-cols-3 text-sm tabular-nums items-center border-t border-[#161616] pt-3">
            <div className="text-[#B8B8B8]">Test Negative</div>
            <div className="text-right text-[#8A8A8A]">FN: {fn.toFixed(0)}</div>
            <div className="text-right text-[#EFEFEF] font-medium">TN: {tn.toFixed(0)}</div>
          </div>

          <div className="pt-3 border-t border-[#1E1E1E]">
            <div className="flex justify-between text-xs text-[#9A9A9A] mb-1.5 tabular-nums">
              <span>Share of Positive Tests That Are Real</span>
              <span className="text-[#EFEFEF]">{ppv.toFixed(1)}% (NPV {npv.toFixed(1)}%)</span>
            </div>
            <div className="w-full h-3 bg-[#1A1A1A] overflow-hidden">
              <div className="h-full bg-[#EFEFEF]" style={{ width: `${Math.min(100, Math.max(0, ppv))}%` }} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Disease Prevalence</span><span className="text-[#EFEFEF]">{prevalencePct.toFixed(1)}%</span></div>
            <input type="range" min={0.5} max={40} step={0.5} value={prevalencePct} onChange={(e) => setPrevalencePct(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Sensitivity (SnNout)</span><span className="text-[#EFEFEF]">{sensPct}%</span></div>
            <input type="range" min={70} max={99} step={1} value={sensPct} onChange={(e) => setSensPct(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Specificity (SpPin)</span><span className="text-[#EFEFEF]">{specPct}%</span></div>
            <input type="range" min={70} max={99} step={1} value={specPct} onChange={(e) => setSpecPct(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>
      </div>
    </div>
  );
}
