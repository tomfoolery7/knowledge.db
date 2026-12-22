import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

const PRESETS = [
  { id: 'square', label: 'Square Wave', coeff: (k: number) => (k % 2 === 1 ? 4 / (Math.PI * k) : 0) },
  { id: 'saw', label: 'Sawtooth', coeff: (k: number) => (2 * Math.pow(-1, k + 1)) / (Math.PI * k) },
  { id: 'triangle', label: 'Triangle', coeff: (k: number) => (k % 2 === 1 ? (8 / (Math.PI * Math.PI)) * (Math.pow(-1, (k - 1) / 2) / (k * k)) : 0) },
] as const;

type PresetId = (typeof PRESETS)[number]['id'];

function targetValue(id: PresetId, x: number): number {
  const xm = ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  if (id === 'square') return xm >= 0 ? 1 : -1;
  if (id === 'saw') return xm / Math.PI;
  return (2 / Math.PI) * Math.asin(Math.sin(xm));
}

export function FourierSynthesisModel() {
  const [presetId, setPresetId] = useState<PresetId>('square');
  const [terms, setTerms] = useState(5);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const { targetPath, approxPath, l2Error, peakVal } = useMemo(() => {
    const N = 260;
    const W = 540;
    const H = 220;
    const yMid = H / 2;
    const yScale = 70;
    let tPath = '';
    let aPath = '';
    let sqErr = 0;
    let peak = 0;

    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const x = -Math.PI + u * 2 * Math.PI;
      const yT = targetValue(preset.id, x);
      let yA = 0;
      for (let k = 1; k <= terms; k++) {
        yA += preset.coeff(k) * Math.sin(k * x);
      }
      sqErr += (yT - yA) ** 2;
      if (Math.abs(yA) > peak) peak = Math.abs(yA);
      const sx = 20 + u * (W - 40);
      const syT = yMid - yT * yScale;
      const syA = yMid - yA * yScale;
      tPath += `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${syT.toFixed(1)} `;
      aPath += `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${syA.toFixed(1)} `;
    }

    return {
      targetPath: tPath,
      approxPath: aPath,
      l2Error: Math.sqrt(sqErr / (N + 1)),
      peakVal: peak,
    };
  }, [preset, terms]);

  const harmonicBars = Array.from({ length: Math.min(terms, 15) }, (_, idx) => {
    const k = idx + 1;
    return { k, amp: Math.abs(preset.coeff(k)) };
  });

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Hilbert Basis Projection · Ch. 19</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Fourier Series Synthesis
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                p.id === presetId
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-[#1E1E1E] bg-[#080808] p-3">
        <svg viewBox="0 0 540 220" className="w-full h-auto" role="img" aria-label="Fourier partial sum approximation">
          <line x1="20" y1="110" x2="520" y2="110" stroke="#242424" strokeWidth="1" />
          <line x1="270" y1="15" x2="270" y2="205" stroke="#1E1E1E" strokeWidth="1" strokeDasharray="3 3" />
          <path d={targetPath} fill="none" stroke="#4D4D4D" strokeWidth="1.2" strokeDasharray="4 3" />
          <path d={approxPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-6 space-y-2 text-xs">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Max harmonic index N</span>
            <span className="text-[#EFEFEF] font-medium">{terms}</span>
          </div>
          <input type="range" min="1" max="25" step="1" value={terms} onChange={(e) => setTerms(Number(e.target.value))} className="mono-slider" />
          <div className="flex justify-between pt-2 text-[#858585] tabular-nums">
            <span><MathText text={`RMS $L^2$ error: $${l2Error.toFixed(3)}$`} /></span>
            <span>Peak |Sₙ|: <strong className="text-[#EFEFEF]">{peakVal.toFixed(3)}</strong>{presetId === 'square' && terms >= 7 ? ' (Gibbs ≈ 1.179)' : ''}</span>
          </div>
        </div>

        <div className="md:col-span-6 border border-[#1E1E1E] bg-[#080808] p-3">
          <p className="text-[11px] text-[#7A7A7A] mb-2">Coefficient Magnitude |bₖ|</p>
          <svg viewBox="0 0 300 64" className="w-full h-auto" role="img" aria-label="Harmonic magnitudes">
            {harmonicBars.map((bar, i) => {
              const bw = Math.max(8, 280 / Math.max(1, harmonicBars.length) - 4);
              const x = 10 + i * (280 / Math.max(1, harmonicBars.length));
              const h = Math.min(44, bar.amp * 34);
              return (
                <g key={bar.k}>
                  <rect x={x} y={48 - h} width={bw} height={h} fill={bar.amp > 0 ? '#EFEFEF' : '#1E1E1E'} />
                  <text x={x + bw / 2} y="60" textAnchor="middle" fontSize="8" fill="#7A7A7A">{bar.k}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
