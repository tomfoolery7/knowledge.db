import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

interface EventRow { t: number; d: number; c: number; }

const BASE_COHORT: EventRow[] = [
  { t: 2, d: 1, c: 0 },
  { t: 4, d: 1, c: 1 },
  { t: 6, d: 2, c: 1 },
  { t: 9, d: 1, c: 2 },
  { t: 12, d: 1, c: 1 },
  { t: 15, d: 2, c: 0 },
  { t: 18, d: 1, c: 1 },
  { t: 22, d: 1, c: 0 },
];

export function KaplanMeierModel() {
  const [nStart, setNStart] = useState(20);
  const [treatFactor, setTreatFactor] = useState(1); // 0 = naive drop censored, 1 = proper KM

  const { kmSteps, naiveSteps, kmFinal, naiveFinal } = useMemo(() => {
    let nKm = nStart;
    let sKm = 1;
    const km: { t: number; s: number; censored: boolean }[] = [{ t: 0, s: 1, censored: false }];

    const totalEvents = BASE_COHORT.reduce((acc, r) => acc + r.d, 0);
    const totalCens = BASE_COHORT.reduce((acc, r) => acc + r.c, 0);
    let nNaive = Math.max(totalEvents, nStart - totalCens);
    let sNaive = 1;
    const nv: { t: number; s: number }[] = [{ t: 0, s: 1 }];

    for (const row of BASE_COHORT) {
      if (nKm > 0) {
        const dEff = Math.min(row.d, nKm);
        sKm = sKm * (1 - dEff / nKm);
        km.push({ t: row.t, s: sKm, censored: row.c > 0 });
        nKm = Math.max(0, nKm - dEff - row.c);
      }
      if (nNaive > 0) {
        const dEff = Math.min(row.d, nNaive);
        sNaive = sNaive * (1 - dEff / nNaive);
        nv.push({ t: row.t, s: sNaive });
        nNaive = Math.max(0, nNaive - dEff);
      }
    }
    return { kmSteps: km, naiveSteps: nv, kmFinal: sKm, naiveFinal: sNaive };
  }, [nStart]);

  const w = 440;
  const h = 210;
  const padL = 40;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const toX = (t: number) => padL + (t / 24) * plotW;
  const toY = (s: number) => padT + (1 - s) * plotH;

  const stepPath = (pts: { t: number; s: number }[]) => {
    let d = `M ${toX(pts[0].t)} ${toY(pts[0].s)}`;
    for (let i = 1; i < pts.length; i++) {
      d += ` H ${toX(pts[i].t)} V ${toY(pts[i].s)}`;
    }
    d += ` H ${toX(24)}`;
    return d;
  };

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Survival Analysis · Ch. 19</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Kaplan–Meier Survival Curve
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">KM S(24)</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{(kmFinal * 100).toFixed(1)}%</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">Naive Drop</div>
            <div className="text-xl font-medium text-[#858585]">{(naiveFinal * 100).toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <MathBlock tex={`\\hat{S}(t) = \\prod_{t_i \\le t}\\left(1 - \\frac{d_i}{n_i}\\right), \\qquad \\text{Downward bias if censored dropped: } ${((kmFinal - naiveFinal) * 100).toFixed(1)}\\text{ pp}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Kaplan-Meier step survival curve vs naive dropped censoring curve">
            {[0, 0.25, 0.5, 0.75, 1].map((y) => (
              <g key={y}>
                <line x1={padL} y1={toY(y)} x2={w - padR} y2={toY(y)} stroke="#141414" />
                <text x={padL - 6} y={toY(y) + 3} textAnchor="end" fontSize="9" fill="#7A7A7A">{(y * 100).toFixed(0)}%</text>
              </g>
            ))}
            {[0, 6, 12, 18, 24].map((t) => (
              <text key={t} x={toX(t)} y={h - 14} textAnchor="middle" fontSize="9" fill="#7A7A7A">{t}m</text>
            ))}
            <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="#383838" />
            <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="#383838" />

            {treatFactor === 0 && (
              <path d={stepPath(naiveSteps)} fill="none" stroke="#6E6E6E" strokeWidth="1.5" strokeDasharray="4 3" />
            )}
            <path d={stepPath(kmSteps)} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            {kmSteps.filter((p) => p.censored).map((p) => (
              <line key={p.t} x1={toX(p.t)} y1={toY(p.s) - 4} x2={toX(p.t)} y2={toY(p.s) + 4} stroke="#EFEFEF" strokeWidth="1.5" />
            ))}
            <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" fontSize="9.5" fill="#858585">Follow-Up Time (months)</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Initial Cohort Size n₀</span><span className="text-[#EFEFEF]">{nStart}</span></div>
            <input type="range" min={16} max={45} step={1} value={nStart} onChange={(e) => setNStart(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTreatFactor(1)}
              className={`px-3 py-1.5 text-xs border transition-colors ${treatFactor === 1 ? 'border-[#EFEFEF] bg-[#EFEFEF] text-[#080808]' : 'border-[#2A2A2A] text-[#A8A8A8]'}`}
            >
              Proper KM Only
            </button>
            <button
              type="button"
              onClick={() => setTreatFactor(0)}
              className={`px-3 py-1.5 text-xs border transition-colors ${treatFactor === 0 ? 'border-[#EFEFEF] bg-[#EFEFEF] text-[#080808]' : 'border-[#2A2A2A] text-[#A8A8A8]'}`}
            >
              Compare Naive Drop
            </button>
          </div>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Vertical tick marks indicate right-censored subjects leaving event-free. Deleting them shrinks early denominators artificially, dragging survival estimates sharply downward.
          </p>
        </div>
      </div>
    </div>
  );
}
