import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

function logGamma(z: number): number {
  const g = 7;
  const p = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  z -= 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
  const t = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

function betaPdf(x: number, a: number, b: number): number {
  if (x <= 0.001 || x >= 0.999) return 0;
  const logB = logGamma(a) + logGamma(b) - logGamma(a + b);
  return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - logB);
}

export function BetaBinomialModel() {
  const [alpha0, setAlpha0] = useState(2);
  const [beta0, setBeta0] = useState(8);
  const [successes, setSuccesses] = useState(8);
  const [trials, setTrials] = useState(25);

  const safeSuccesses = Math.min(successes, trials);
  const alpha1 = alpha0 + safeSuccesses;
  const beta1 = beta0 + (trials - safeSuccesses);
  const priorMean = alpha0 / (alpha0 + beta0);
  const postMean = alpha1 / (alpha1 + beta1);
  const postVar = (alpha1 * beta1) / ((alpha1 + beta1) ** 2 * (alpha1 + beta1 + 1));
  const postSd = Math.sqrt(postVar);
  const mle = trials > 0 ? safeSuccesses / trials : 0;

  const w = 440;
  const h = 210;
  const padL = 40;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const { priorPath, postPath, maxY } = useMemo(() => {
    const steps = 120;
    const priorVals: number[] = [];
    const postVals: number[] = [];
    let mx = 0.5;
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      const p0 = betaPdf(x, alpha0, beta0);
      const p1 = betaPdf(x, alpha1, beta1);
      priorVals.push(p0);
      postVals.push(p1);
      if (p0 > mx) mx = p0;
      if (p1 > mx) mx = p1;
    }
    const scaleY = mx * 1.12;
    const toX = (x: number) => padL + x * plotW;
    const toY = (y: number) => padT + (1 - y / scaleY) * plotH;
    const mkPath = (vals: number[]) =>
      vals.map((y, i) => `${i === 0 ? 'M' : 'L'} ${toX(i / steps).toFixed(2)} ${toY(y).toFixed(2)}`).join(' ');
    return { priorPath: mkPath(priorVals), postPath: mkPath(postVals), maxY: scaleY };
  }, [alpha0, beta0, alpha1, beta1]);

  const toX = (x: number) => padL + x * plotW;
  const postArea = `${postPath} L ${toX(1).toFixed(2)} ${(padT + plotH).toFixed(2)} L ${toX(0).toFixed(2)} ${(padT + plotH).toFixed(2)} Z`;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Conjugate Updating · Ch. 13</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Beta–Binomial Posterior
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">Posterior Mean</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{(postMean * 100).toFixed(1)}%</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">Posterior SD</div>
            <div className="text-xl font-medium text-[#B5B5B5]">{(postSd * 100).toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <MathBlock
        tex={`\\mathrm{Beta}(${alpha0},${beta0}) + (${safeSuccesses}\\text{ hits} / ${trials}) \\longrightarrow \\mathrm{Beta}(${alpha1},${beta1}), \\qquad \\mathbb{E}[\\theta\\mid D] = \\frac{${alpha1}}{${alpha1 + beta1}} = ${postMean.toFixed(3)}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Prior and posterior Beta density curves">
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <g key={t}>
                <line x1={toX(t)} y1={padT} x2={toX(t)} y2={padT + plotH} stroke="#141414" strokeWidth="1" />
                <text x={toX(t)} y={h - 14} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">
                  {(t * 100).toFixed(0)}%
                </text>
              </g>
            ))}
            <line x1={padL} y1={padT + plotH} x2={w - padR} y2={padT + plotH} stroke="#383838" strokeWidth="1" />
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#383838" strokeWidth="1" />

            <path d={postArea} fill="#EFEFEF" fillOpacity="0.08" />
            <path d={priorPath} fill="none" stroke="#6E6E6E" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={postPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />

            {trials > 0 && (
              <g>
                <line x1={toX(mle)} y1={padT} x2={toX(mle)} y2={padT + plotH} stroke="#8A8A8A" strokeDasharray="2 3" />
                <text x={toX(mle)} y={padT + 10} textAnchor="middle" fontSize="8.5" fill="#8A8A8A">MLE</text>
              </g>
            )}
            <text x={padL - 6} y={padT + 8} textAnchor="end" fontSize="8.5" fill="#7A7A7A">{maxY.toFixed(1)}</text>
            <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" fontSize="10" fill="#858585">Rate θ</text>
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 px-1 text-[11px] text-[#858585] tabular-nums">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2"><span className="w-4 h-0 border-t border-dashed border-[#6E6E6E]" />Prior ({(priorMean * 100).toFixed(1)}%)</span>
              <span className="inline-flex items-center gap-2"><span className="w-4 h-0.5 bg-[#EFEFEF]" />Posterior</span>
            </div>
            <span>Raw MLE: {(mle * 100).toFixed(1)}%</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Prior α (pseudo-hits)</span><span className="text-[#EFEFEF]">{alpha0}</span></div>
            <input type="range" min={1} max={25} step={1} value={alpha0} onChange={(e) => setAlpha0(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Prior β (pseudo-misses)</span><span className="text-[#EFEFEF]">{beta0}</span></div>
            <input type="range" min={1} max={25} step={1} value={beta0} onChange={(e) => setBeta0(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Observed Trials n</span><span className="text-[#EFEFEF]">{trials}</span></div>
            <input type="range" min={1} max={100} step={1} value={trials} onChange={(e) => setTrials(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Observed Successes k</span><span className="text-[#EFEFEF]">{safeSuccesses}</span></div>
            <input type="range" min={0} max={trials} step={1} value={safeSuccesses} onChange={(e) => setSuccesses(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Small samples are pulled strongly toward the prior mean; large samples let the posterior concentrate sharply around the raw MLE.
          </p>
        </div>
      </div>
    </div>
  );
}
