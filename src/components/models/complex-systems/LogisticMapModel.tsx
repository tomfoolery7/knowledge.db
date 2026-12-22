import { useMemo, useState } from 'react';
import { MathBlock, MathText } from '../../MathText';

const R_MIN = 2.4;
const R_MAX = 4.0;

function regimeLabel(r: number): string {
  if (r < 3.0) return 'Stable fixed point';
  if (r < 3.449) return 'Period-2 oscillation';
  if (r < 3.544) return 'Period-4 cycle';
  if (r < 3.57) return 'Period-doubling cascade';
  if (r > 3.828 && r < 3.856) return 'Period-3 window';
  return 'Deterministic chaos';
}

export function LogisticMapModel() {
  const [r, setR] = useState(3.7);
  const [x0, setX0] = useState(0.2);

  // Precompute lightweight monochrome bifurcation points
  const bifurcationPts = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    const cols = 180;
    for (let i = 0; i <= cols; i++) {
      const rv = R_MIN + (i / cols) * (R_MAX - R_MIN);
      let x = 0.37;
      for (let k = 0; k < 140; k++) {
        x = rv * x * (1 - x);
      }
      const seen = new Set<string>();
      for (let k = 0; k < 28; k++) {
        x = rv * x * (1 - x);
        const key = x.toFixed(3);
        if (!seen.has(key)) {
          seen.add(key);
          pts.push({ x: rv, y: x });
        }
      }
    }
    return pts;
  }, []);

  const series = useMemo(() => {
    const vals: number[] = [];
    let x = x0;
    for (let n = 0; n <= 48; n++) {
      vals.push(x);
      x = r * x * (1 - x);
    }
    return vals;
  }, [r, x0]);

  const seriesAlt = useMemo(() => {
    const vals: number[] = [];
    let x = Math.min(0.999, x0 + 0.001);
    for (let n = 0; n <= 48; n++) {
      vals.push(x);
      x = r * x * (1 - x);
    }
    return vals;
  }, [r, x0]);

  const bifW = 440;
  const bifH = 150;
  const padL = 36;
  const padR = 14;
  const padT = 12;
  const padB = 26;
  const bPlotW = bifW - padL - padR;
  const bPlotH = bifH - padT - padB;
  const bx = (rv: number) => padL + ((rv - R_MIN) / (R_MAX - R_MIN)) * bPlotW;
  const by = (val: number) => padT + (1 - val) * bPlotH;

  const tsW = 440;
  const tsH = 126;
  const tPlotW = tsW - padL - padR;
  const tPlotH = tsH - padT - padB;
  const tx = (n: number) => padL + (n / 48) * tPlotW;
  const ty = (val: number) => padT + (1 - val) * tPlotH;

  const mainPath = series.map((v, i) => `${i === 0 ? 'M' : 'L'} ${tx(i).toFixed(1)} ${ty(v).toFixed(1)}`).join(' ');
  const altPath = seriesAlt.map((v, i) => `${i === 0 ? 'M' : 'L'} ${tx(i).toFixed(1)} ${ty(v).toFixed(1)}`).join(' ');
  const divergence = Math.abs(series[48] - seriesAlt[48]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Nonlinear Dynamics · Ch. 11</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Logistic Map &amp; Bifurcation
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{regimeLabel(r)}</div>
          <div className="text-lg font-medium text-[#EFEFEF]">r = {r.toFixed(3)}</div>
        </div>
      </div>

      <MathBlock tex={`x_{n+1} = r\\,x_n(1 - x_n), \\qquad r = ${r.toFixed(3)}, \\quad |\\Delta x_{48}| = ${divergence.toFixed(3)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="border border-[#1A1A1A] bg-[#080808] p-3">
            <div className="flex justify-between text-[10px] text-[#7A7A7A] px-1 mb-1">
              <span>Bifurcation Diagram (long-term attractors)</span>
              <span className="tabular-nums">r ∈ [2.4, 4.0]</span>
            </div>
            <svg viewBox={`0 0 ${bifW} ${bifH}`} className="w-full h-auto" role="img" aria-label="Logistic map bifurcation diagram">
              <line x1={padL} y1={bifH - padB} x2={bifW - padR} y2={bifH - padB} stroke="#2E2E2E" strokeWidth="1" />
              <line x1={padL} y1={padT} x2={padL} y2={bifH - padB} stroke="#2E2E2E" strokeWidth="1" />
              {[2.4, 2.8, 3.0, 3.4, 3.57, 3.83, 4.0].map((tick) => (
                <text key={tick} x={bx(tick)} y={bifH - 8} textAnchor="middle" fontSize="9" fill="#7A7A7A">
                  {tick}
                </text>
              ))}
              {[0, 0.5, 1].map((tick) => (
                <text key={`y-${tick}`} x={padL - 6} y={by(tick) + 3} textAnchor="end" fontSize="9" fill="#7A7A7A">
                  {tick}
                </text>
              ))}
              {bifurcationPts.map((pt, i) => (
                <circle key={i} cx={bx(pt.x)} cy={by(pt.y)} r="0.85" fill="#B8B8B8" fillOpacity="0.65" />
              ))}
              <line x1={bx(r)} y1={padT} x2={bx(r)} y2={bifH - padB} stroke="#EFEFEF" strokeWidth="1.2" strokeDasharray="3 2" />
            </svg>
          </div>

          <div className="border border-[#1A1A1A] bg-[#080808] p-3">
            <div className="flex justify-between text-[10px] text-[#7A7A7A] px-1 mb-1">
              <span>Trajectory Sensitivity (solid: x₀, dashed: x₀ + 0.001)</span>
              <span className="tabular-nums">n = 0..48</span>
            </div>
            <svg viewBox={`0 0 ${tsW} ${tsH}`} className="w-full h-auto" role="img" aria-label="Logistic map time series comparison">
              <line x1={padL} y1={tsH - padB} x2={tsW - padR} y2={tsH - padB} stroke="#2E2E2E" strokeWidth="1" />
              <line x1={padL} y1={padT} x2={padL} y2={tsH - padB} stroke="#2E2E2E" strokeWidth="1" />
              {[0, 16, 32, 48].map((tick) => (
                <text key={tick} x={tx(tick)} y={tsH - 8} textAnchor="middle" fontSize="9" fill="#7A7A7A">
                  {tick}
                </text>
              ))}
              {[0, 0.5, 1].map((tick) => (
                <text key={`ty-${tick}`} x={padL - 6} y={ty(tick) + 3} textAnchor="end" fontSize="9" fill="#7A7A7A">
                  {tick}
                </text>
              ))}
              <path d={altPath} fill="none" stroke="#7A7A7A" strokeWidth="1.2" strokeDasharray="3 2" />
              <path d={mainPath} fill="none" stroke="#EFEFEF" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span><MathText text="Growth Parameter $r$" /></span>
              <span className="text-[#EFEFEF]">{r.toFixed(3)}</span>
            </div>
            <input type="range" min={R_MIN} max={R_MAX} step={0.005} value={r} onChange={(e) => setR(Number(e.target.value))} className="mono-slider" />
          </label>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span><MathText text="Initial State $x_0$" /></span>
              <span className="text-[#EFEFEF]">{x0.toFixed(2)}</span>
            </div>
            <input type="range" min={0.05} max={0.95} step={0.01} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="mono-slider" />
          </label>

          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Fixed (2.8)', val: 2.8 },
              { label: '2-Cycle (3.2)', val: 3.2 },
              { label: '4-Cycle (3.5)', val: 3.5 },
              { label: 'Chaos (3.7)', val: 3.7 },
              { label: '3-Window (3.835)', val: 3.835 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setR(p.val)}
                className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] hover:border-[#4A4A4A] cursor-pointer tabular-nums"
              >
                {p.label}
              </button>
            ))}
          </div>

          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Past <MathText text="$r \approx 3.57$" />, two trajectories starting just <MathText text="$0.001$" /> apart diverge completely within a few dozen steps—yet narrow islands like the period-3 window reappear inside chaos.
          </p>
        </div>
      </div>
    </div>
  );
}
