import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

const ISOTOPES = [
  { id: 'c14', label: '¹⁴C → ¹⁴N', halfLife: 5730, unit: 'yr', maxHl: 6 },
  { id: 'k40', label: '⁴⁰K → ⁴⁰Ar', halfLife: 1.25, unit: 'Gyr', maxHl: 6 },
  { id: 'u238', label: '²³⁸U → ²⁰⁶Pb', halfLife: 4.47, unit: 'Gyr', maxHl: 6 },
];

export function RadiometricDecayModel() {
  const [isoId, setIsoId] = useState('c14');
  const [halfLives, setHalfLives] = useState(1.5);

  const iso = ISOTOPES.find((i) => i.id === isoId) ?? ISOTOPES[0];
  const parentFrac = 0.5 ** halfLives;
  const daughterFrac = 1 - parentFrac;
  const age = halfLives * iso.halfLife;

  const w = 440; const h = 195; const padL = 42; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (n: number) => padL + (n / 6) * plotW;
  const toY = (f: number) => padT + (1 - f) * plotH;

  const pPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const n = (i / 60) * 6;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(n).toFixed(1)} ${toY(0.5 ** n).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const dPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const n = (i / 60) * 6;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(n).toFixed(1)} ${toY(1 - 0.5 ** n).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Isotope Geochronology · Ch. 03</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Radiometric Decay Clock</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Derived Age</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{age.toFixed(iso.unit === 'yr' ? 0 : 2)} {iso.unit}</div>
        </div>
      </div>

      <MathBlock tex={`N(t) = N_0\\left(\\frac{1}{2}\\right)^{t / t_{1/2}}, \\qquad P = ${(parentFrac * 100).toFixed(1)}\\%, \\quad D = ${(daughterFrac * 100).toFixed(1)}\\%`} />

      <div className="flex flex-wrap items-center gap-1 bg-[#111111] border border-[#222222] p-1 w-fit">
        {ISOTOPES.map((item) => (
          <button key={item.id} type="button" onClick={() => setIsoId(item.id)} className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${isoId === item.id ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'}`}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Parent and daughter radioactive decay curves">
            {[0, 0.25, 0.5, 0.75, 1].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke="#181818" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{Math.round(v * 100)}%</text>
              </g>
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <text key={n} x={toX(n)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{n}t½</text>
            ))}
            <path d={dPath} fill="none" stroke="#6E6E6E" strokeWidth="1.6" strokeDasharray="4 3" />
            <path d={pPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <line x1={toX(halfLives)} y1={padT} x2={toX(halfLives)} y2={h - padB} stroke="#444444" strokeDasharray="2 2" />
            <circle cx={toX(halfLives)} cy={toY(parentFrac)} r="4" fill="#EFEFEF" />
            <circle cx={toX(halfLives)} cy={toY(daughterFrac)} r="3.5" fill="#080808" stroke="#CFCFCF" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Elapsed Half-Lives</span><span className="text-[#EFEFEF]">{halfLives.toFixed(2)} t½</span></div>
            <input type="range" min={0} max={6} step={0.1} value={halfLives} onChange={(e) => setHalfLives(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Solid line tracks remaining parent isotope; dashed line tracks accumulated daughter atoms. Half-life for {iso.label} is {iso.halfLife} {iso.unit}.
          </p>
        </div>
      </div>
    </div>
  );
}
