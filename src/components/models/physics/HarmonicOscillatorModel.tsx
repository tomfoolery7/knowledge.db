import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

function responseAt(t: number, zeta: number, omega0: number): number {
  if (Math.abs(zeta - 1) < 0.01) {
    return (1 + omega0 * t) * Math.exp(-omega0 * t);
  }
  if (zeta < 1) {
    const wd = omega0 * Math.sqrt(1 - zeta * zeta);
    return Math.exp(-zeta * omega0 * t) * (Math.cos(wd * t) + (zeta * omega0 / wd) * Math.sin(wd * t));
  }
  const s = Math.sqrt(zeta * zeta - 1);
  const r1 = -omega0 * (zeta - s);
  const r2 = -omega0 * (zeta + s);
  const c1 = r2 / (r2 - r1);
  const c2 = -r1 / (r2 - r1);
  return c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
}

export function HarmonicOscillatorModel() {
  const [zeta, setZeta] = useState(0.25);
  const [omega0, setOmega0] = useState(3.0);

  const regime = zeta < 0.99 ? 'Underdamped' : zeta <= 1.01 ? 'Critically damped' : 'Overdamped';

  const w = 440;
  const h = 210;
  const padL = 40;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const tMax = 6;

  const toX = (t: number) => padL + (t / tMax) * plotW;
  const toY = (x: number) => padT + ((1.2 - x) / 2.4) * plotH;

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 150; i++) {
      const t = (i / 150) * tMax;
      const x = responseAt(t, zeta, omega0);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(t).toFixed(2)} ${toY(x).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [zeta, omega0]);

  const envPath = useMemo(() => {
    if (zeta >= 1) return '';
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * tMax;
      const e = Math.exp(-zeta * omega0 * t);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(t).toFixed(2)} ${toY(e).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [zeta, omega0]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Restoring Force &amp; Decay · Ch. 03</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Damped Harmonic Oscillator
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Regime</div>
          <div className="text-lg font-medium text-[#EFEFEF]">{regime}</div>
        </div>
      </div>

      <MathBlock tex={`\\ddot{x} + 2(${zeta.toFixed(2)})(${omega0.toFixed(1)})\\dot{x} + (${omega0.toFixed(1)})^2 x = 0`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Damped harmonic oscillator displacement vs time">
            {[-1, -0.5, 0, 0.5, 1].map((v) => (
              <g key={`y-${v}`}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke={v === 0 ? '#3E3E3E' : '#161616'} strokeWidth="1" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9.5" fill="#7A7A7A">{v.toFixed(1)}</text>
              </g>
            ))}
            {[0, 1.5, 3, 4.5, 6].map((t) => (
              <text key={`x-${t}`} x={toX(t)} y={h - padB + 15} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">{t}s</text>
            ))}
            {envPath && <path d={envPath} fill="none" stroke="#666666" strokeWidth="1" strokeDasharray="3 3" />}
            <path d={path} fill="none" stroke="#EFEFEF" strokeWidth="2" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Damping Ratio ζ</span><span className="text-[#EFEFEF]">{zeta.toFixed(2)}</span></div>
            <input type="range" min={0} max={2.0} step={0.05} value={zeta} onChange={(e) => setZeta(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Natural Frequency ω₀</span><span className="text-[#EFEFEF]">{omega0.toFixed(1)} rad/s</span></div>
            <input type="range" min={1.0} max={6.0} step={0.1} value={omega0} onChange={(e) => setOmega0(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {[{ l: 'Ring (0.15)', v: 0.15 }, { l: 'Critical (1.0)', v: 1.0 }, { l: 'Heavy (1.7)', v: 1.7 }].map((p) => (
              <button key={p.l} type="button" onClick={() => setZeta(p.v)} className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] hover:border-[#4A4A4A] cursor-pointer">
                {p.l}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Car suspensions and galvanometers aim near critical damping (ζ = 1) to kill rebound without sluggish recovery.
          </p>
        </div>
      </div>
    </div>
  );
}
