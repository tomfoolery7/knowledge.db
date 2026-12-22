import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

const M = 24;

export function KuramotoSyncModel() {
  const [coupling, setCoupling] = useState(1.6);
  const kc = 1.0;

  const { phases, orderR, meanPsi } = useMemo(() => {
    const omegas = Array.from({ length: M }, (_, i) => ((i / (M - 1)) - 0.5) * 1.4);
    const theta = Array.from({ length: M }, (_, i) => (i / M) * Math.PI * 2);
    const dt = 0.08;
    for (let step = 0; step < 90; step++) {
      const next = theta.slice();
      for (let i = 0; i < M; i++) {
        let sumSin = 0;
        for (let j = 0; j < M; j++) sumSin += Math.sin(theta[j] - theta[i]);
        next[i] = theta[i] + dt * (omegas[i] + (coupling / M) * sumSin);
      }
      for (let i = 0; i < M; i++) theta[i] = next[i];
    }
    let cx = 0;
    let cy = 0;
    for (const th of theta) {
      cx += Math.cos(th);
      cy += Math.sin(th);
    }
    return { phases: theta, orderR: Math.hypot(cx, cy) / M, meanPsi: Math.atan2(cy, cx) };
  }, [coupling]);

  const s = 220;
  const cx = s / 2;
  const cy = s / 2;
  const rad = 80;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Synchronization · Ch. 21</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Kuramoto Phase Oscillators
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Order Parameter R</div>
          <div className="text-xl font-medium text-[#EFEFEF]">{orderR.toFixed(3)}</div>
        </div>
      </div>

      <MathBlock tex={`R e^{i\\psi} = \\frac{1}{N}\\sum_{j=1}^N e^{i\\theta_j}, \\qquad K = ${coupling.toFixed(2)}, \\quad K_c \\approx ${kc.toFixed(2)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4 flex justify-center">
          <svg viewBox={`0 0 ${s} ${s}`} className="w-full max-w-[240px] h-auto" role="img" aria-label="Kuramoto oscillators on unit circle with order parameter arrow">
            <circle cx={cx} cy={cy} r={rad} fill="none" stroke="#2C2C2C" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="2" fill="#555555" />

            {/* Mean field order vector */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + Math.cos(meanPsi) * orderR * rad}
              y2={cy - Math.sin(meanPsi) * orderR * rad}
              stroke="#EFEFEF"
              strokeWidth="2"
            />
            <circle
              cx={cx + Math.cos(meanPsi) * orderR * rad}
              cy={cy - Math.sin(meanPsi) * orderR * rad}
              r="3"
              fill="#EFEFEF"
            />

            {phases.map((th, i) => (
              <circle
                key={i}
                cx={cx + Math.cos(th) * rad}
                cy={cy - Math.sin(th) * rad}
                r="3.2"
                fill="#EFEFEF"
                fillOpacity="0.85"
              />
            ))}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Coupling Strength K</span><span className="text-[#EFEFEF]">{coupling.toFixed(2)}</span></div>
            <input type="range" min={0} max={3.5} step={0.05} value={coupling} onChange={(e) => setCoupling(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Dots represent 24 oscillators with differing natural speeds. Below <span className="text-[#B5B5B5]">K ≈ 1.0</span> phases scatter around the ring (<span className="text-[#B5B5B5]">R → 0</span>); raise coupling above threshold and the center vector lengthens as oscillators snap spontaneously into coherence.
          </p>
        </div>
      </div>
    </div>
  );
}
