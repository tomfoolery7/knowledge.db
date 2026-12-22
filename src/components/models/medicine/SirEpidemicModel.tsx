import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function SirEpidemicModel() {
  const [r0, setR0] = useState(2.6);
  const [vaxPct, setVaxPct] = useState(15);

  const hit = Math.max(0, (1 - 1 / r0) * 100);
  const reff = r0 * (1 - vaxPct / 100);

  const { sPath, iPath, rPath, peakI } = useMemo(() => {
    const gamma = 0.2;
    const beta = r0 * gamma;
    const dt = 0.2;
    const days = 90;
    let s = Math.max(0.01, 1 - vaxPct / 100 - 0.005);
    let inf = 0.005;
    let rec = 1 - s - inf;

    const w = 440; const h = 195; const padL = 42; const padR = 16; const padT = 18; const padB = 30;
    const plotW = w - padL - padR; const plotH = h - padT - padB;
    const toX = (t: number) => padL + (t / days) * plotW;
    const toY = (v: number) => padT + (1 - v) * plotH;

    const sp: string[] = []; const ip: string[] = []; const rp: string[] = [];
    let peak = inf;
    for (let step = 0; step <= days / dt; step++) {
      const t = step * dt;
      if (step % 2 === 0) {
        const cmd = step === 0 ? 'M' : 'L';
        sp.push(`${cmd} ${toX(t).toFixed(1)} ${toY(s).toFixed(1)}`);
        ip.push(`${cmd} ${toX(t).toFixed(1)} ${toY(inf).toFixed(1)}`);
        rp.push(`${cmd} ${toX(t).toFixed(1)} ${toY(rec).toFixed(1)}`);
      }
      const ds = -beta * s * inf;
      const di = beta * s * inf - gamma * inf;
      const dr = gamma * inf;
      s = Math.max(0, s + ds * dt);
      inf = Math.max(0, inf + di * dt);
      rec = Math.min(1, rec + dr * dt);
      if (inf > peak) peak = inf;
    }
    return { sPath: sp.join(' '), iPath: ip.join(' '), rPath: rp.join(' '), peakI: peak * 100 };
  }, [r0, vaxPct]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Epidemiology · Ch. 10</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            SIR Epidemic &amp; Herd Immunity
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Effective Rₑ (Threshold {hit.toFixed(0)}%)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{reff.toFixed(2)}</div>
        </div>
      </div>

      <MathBlock tex={`H = 1 - \\frac{1}{R_0} = ${hit.toFixed(1)}\\%, \\qquad R_e = R_0(1 - v) = ${reff.toFixed(2)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 440 195" className="w-full h-auto" role="img" aria-label="SIR epidemic curve showing susceptible, infected, and recovered fractions">
            {[0, 25, 50, 75, 100].map((pct) => {
              const y = 18 + (1 - pct / 100) * 147;
              return (
                <g key={pct}>
                  <line x1={42} y1={y} x2={424} y2={y} stroke="#161616" />
                  <text x={34} y={y + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{pct}%</text>
                </g>
              );
            })}
            {[0, 30, 60, 90].map((d) => (
              <text key={d} x={42 + (d / 90) * 382} y={180} textAnchor="middle" fontSize="9" fill="#7A7A7A">d{d}</text>
            ))}
            <path d={sPath} fill="none" stroke="#686868" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={rPath} fill="none" stroke="#9A9A9A" strokeWidth="1.5" />
            <path d={iPath} fill="none" stroke="#EFEFEF" strokeWidth="2.4" />
            <text x={420} y={14} textAnchor="end" fontSize="8.5" fill="#8A8A8A">Solid: Infected · Dashed: Susceptible</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Basic Reproduction R₀</span><span className="text-[#EFEFEF]">{r0.toFixed(1)}</span></div>
            <input type="range" min={1.1} max={5.0} step={0.1} value={r0} onChange={(e) => setR0(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Baseline Immune / Vaccinated</span><span className="text-[#EFEFEF]">{vaxPct}%</span></div>
            <input type="range" min={0} max={85} step={5} value={vaxPct} onChange={(e) => setVaxPct(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-xs text-[#9A9A9A] border-t border-[#1A1A1A] pt-3 tabular-nums">
            Peak simultaneous infected: <span className="text-[#EFEFEF] font-medium">{peakI.toFixed(1)}%</span>
            {reff < 1 ? ' — outbreak extinguishes immediately.' : ' — sustained wave.'}
          </p>
        </div>
      </div>
    </div>
  );
}
