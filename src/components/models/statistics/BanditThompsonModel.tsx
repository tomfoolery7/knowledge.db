import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

// Simple deterministic PRNG for reproducible interactive bandit curves
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function BanditThompsonModel() {
  const [gap, setGap] = useState(0.2);
  const [horizon, setHorizon] = useState(300);

  const { ucbRegret, epsRegret, abRegret } = useMemo(() => {
    const rng1 = mulberry32(42);
    const rng2 = mulberry32(42);
    const p1 = 0.5 + gap / 2;
    const p2 = 0.5 - gap / 2;
    const pBest = Math.max(p1, p2);

    const ucb: number[] = [];
    const eps: number[] = [];
    const ab: number[] = [];

    let uN = [1, 1];
    let uS = [0, 0];
    let uReg = 0;

    let eN = [1, 1];
    let eS = [0, 0];
    let eReg = 0;

    let aReg = 0;

    for (let t = 1; t <= horizon; t++) {
      // UCB1
      const s0 = uS[0] / uN[0] + Math.sqrt((1.5 * Math.log(t + 1)) / uN[0]);
      const s1 = uS[1] / uN[1] + Math.sqrt((1.5 * Math.log(t + 1)) / uN[1]);
      const aU = s0 >= s1 ? 0 : 1;
      const rU = rng1() < (aU === 0 ? p1 : p2) ? 1 : 0;
      uN[aU]++;
      uS[aU] += rU;
      uReg += pBest - (aU === 0 ? p1 : p2);
      ucb.push(uReg);

      // Epsilon-greedy (eps=0.1)
      const explore = rng2() < 0.1;
      const aE = explore ? (rng2() < 0.5 ? 0 : 1) : eS[0] / eN[0] >= eS[1] / eN[1] ? 0 : 1;
      const rE = rng2() < (aE === 0 ? p1 : p2) ? 1 : 0;
      eN[aE]++;
      eS[aE] += rE;
      eReg += pBest - (aE === 0 ? p1 : p2);
      eps.push(eReg);

      // Fixed 50/50 A/B test
      aReg += 0.5 * gap;
      ab.push(aReg);
    }
    return { ucbRegret: ucb, epsRegret: eps, abRegret: ab };
  }, [gap, horizon]);

  const maxReg = Math.max(10, abRegret[abRegret.length - 1] * 1.1);
  const w = 440;
  const h = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const toX = (t: number) => padL + (t / horizon) * plotW;
  const toY = (r: number) => padT + (1 - r / maxReg) * plotH;

  const mkPath = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i + 1).toFixed(1)} ${toY(v).toFixed(1)}`).join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Adaptive Allocation · Ch. 24</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Bandit Cumulative Regret
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">UCB1 Regret</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{ucbRegret[ucbRegret.length - 1].toFixed(1)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">50/50 A/B Regret</div>
            <div className="text-xl font-medium text-[#858585]">{abRegret[abRegret.length - 1].toFixed(1)}</div>
          </div>
        </div>
      </div>

      <MathBlock tex={`R_T = \\sum_{t=1}^{${horizon}}(\\mu^* - \\mu_{a_t}), \\qquad \\Delta = ${gap.toFixed(2)} \\implies \\text{UCB1} = O(\\log T)`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Cumulative regret curves comparing UCB1, epsilon-greedy, and fixed 50/50 A/B">
            {[0, 0.5, 1].map((f) => {
              const yv = maxReg * f;
              return (
                <g key={f}>
                  <line x1={padL} y1={toY(yv)} x2={w - padR} y2={toY(yv)} stroke="#141414" />
                  <text x={padL - 6} y={toY(yv) + 3} textAnchor="end" fontSize="9" fill="#7A7A7A">{yv.toFixed(0)}</text>
                </g>
              );
            })}
            <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="#383838" />
            <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="#383838" />

            <path d={mkPath(abRegret)} fill="none" stroke="#5A5A5A" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={mkPath(epsRegret)} fill="none" stroke="#9A9A9A" strokeWidth="1.5" />
            <path d={mkPath(ucbRegret)} fill="none" stroke="#EFEFEF" strokeWidth="2" />

            <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" fontSize="9.5" fill="#858585">Rounds t</text>
          </svg>
          <div className="flex flex-wrap gap-4 pt-3 px-1 text-[11px] text-[#858585]">
            <span className="inline-flex items-center gap-2"><span className="w-4 h-0.5 bg-[#EFEFEF]" />UCB1</span>
            <span className="inline-flex items-center gap-2"><span className="w-4 h-0.5 bg-[#9A9A9A]" />ε-Greedy (10%)</span>
            <span className="inline-flex items-center gap-2"><span className="w-4 h-0 border-t border-dashed border-[#5A5A5A]" />50/50 A/B</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Reward Gap (Δ = μ₁ − μ₂)</span><span className="text-[#EFEFEF]">{gap.toFixed(2)}</span></div>
            <input type="range" min={0.05} max={0.5} step={0.05} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Horizon T</span><span className="text-[#EFEFEF]">{horizon}</span></div>
            <input type="range" min={100} max={600} step={50} value={horizon} onChange={(e) => setHorizon(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Fixed 50/50 splits incur strictly linear regret forever, ε-greedy pays a constant exploration tax, and UCB1 flattens logarithmically by shifting traffic smoothly onto the better arm.
          </p>
        </div>
      </div>
    </div>
  );
}
