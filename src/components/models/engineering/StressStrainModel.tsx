import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

type MaterialKey = 'steel' | 'aluminum' | 'ceramic';

interface MaterialSpec {
  label: string;
  modulusGPa: number;
  yieldMPa: number;
  ultimateMPa: number;
  fractureStrain: number;
  note: string;
}

const MATERIALS: Record<MaterialKey, MaterialSpec> = {
  steel: {
    label: 'Structural Steel',
    modulusGPa: 200,
    yieldMPa: 250,
    ultimateMPa: 420,
    fractureStrain: 0.08,
    note: 'Ductile yielding warns before fracture; steep elastic slope.',
  },
  aluminum: {
    label: 'Aluminum 6061',
    modulusGPa: 69,
    yieldMPa: 240,
    ultimateMPa: 310,
    fractureStrain: 0.065,
    note: 'One-third the stiffness of steel, light and ductile.',
  },
  ceramic: {
    label: 'Technical Ceramic',
    modulusGPa: 300,
    yieldMPa: 380,
    ultimateMPa: 380,
    fractureStrain: 0.0013,
    note: 'Extreme stiffness, zero plastic yield; snaps abruptly.',
  },
};

function sampleStress(mat: MaterialSpec, eps: number): number | null {
  if (eps > mat.fractureStrain) return null;
  const epsY = mat.yieldMPa / (mat.modulusGPa * 1000);
  if (eps <= epsY) return mat.modulusGPa * 1000 * eps;
  const frac = (eps - epsY) / Math.max(0.0001, mat.fractureStrain - epsY);
  const peakAt = 0.65;
  if (frac <= peakAt) {
    const t = frac / peakAt;
    return mat.yieldMPa + (mat.ultimateMPa - mat.yieldMPa) * Math.sin((t * Math.PI) / 2);
  }
  const t = (frac - peakAt) / (1 - peakAt);
  return mat.ultimateMPa - (mat.ultimateMPa - mat.yieldMPa * 0.92) * t * t;
}

export function StressStrainModel() {
  const [selected, setSelected] = useState<MaterialKey>('steel');
  const [strainPct, setStrainPct] = useState<number>(1.2);

  const eps = strainPct / 100;
  const spec = MATERIALS[selected];
  const currentStress = sampleStress(spec, eps);
  const yieldEps = spec.yieldMPa / (spec.modulusGPa * 1000);
  const status =
    currentStress === null
      ? 'Fractured'
      : eps <= yieldEps
        ? 'Elastic'
        : 'Plastic Yield';

  const w = 440;
  const h = 200;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxEps = 0.08;
  const maxSig = 460;
  const toX = (e: number) => padL + (e / maxEps) * plotW;
  const toY = (s: number) => padT + (1 - s / maxSig) * plotH;

  const paths = useMemo(() => {
    const result: Record<MaterialKey, string> = { steel: '', aluminum: '', ceramic: '' };
    (Object.keys(MATERIALS) as MaterialKey[]).forEach((key) => {
      const m = MATERIALS[key];
      const pts: string[] = [];
      const steps = 160;
      for (let i = 0; i <= steps; i++) {
        const e = (i / steps) * m.fractureStrain;
        const s = sampleStress(m, e);
        if (s !== null) {
          pts.push(`${i === 0 ? 'M' : 'L'} ${toX(e).toFixed(1)} ${toY(s).toFixed(1)}`);
        }
      }
      result[key] = pts.join(' ');
    });
    return result;
  }, []);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Mechanics of Materials · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Stress–Strain Curve Explorer
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">State: {status}</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">
            {currentStress !== null ? `${currentStress.toFixed(0)} MPa` : 'Broken'}
          </div>
        </div>
      </div>

      <MathBlock tex={`\\sigma = E\\,\\varepsilon \\quad (E = ${spec.modulusGPa}\\,\\text{GPa},\\; \\sigma_y = ${spec.yieldMPa}\\,\\text{MPa})`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Stress-strain curves for steel, aluminum, and ceramic">
            {[0, 100, 200, 300, 400].map((s) => (
              <g key={s}>
                <line x1={padL} y1={toY(s)} x2={w - padR} y2={toY(s)} stroke="#161616" />
                <text x={padL - 8} y={toY(s) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{s}</text>
              </g>
            ))}
            {[0, 0.02, 0.04, 0.06, 0.08].map((e) => (
              <text key={e} x={toX(e)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">
                {(e * 100).toFixed(0)}%
              </text>
            ))}
            <text x={padL + plotW / 2} y={h - 4} textAnchor="middle" fontSize="9" fill="#7A7A7A">Engineering Strain (ε)</text>
            {(Object.keys(MATERIALS) as MaterialKey[]).map((key) => (
              <path
                key={key}
                d={paths[key]}
                fill="none"
                stroke={key === selected ? '#EFEFEF' : '#3E3E3E'}
                strokeWidth={key === selected ? '2.2' : '1.2'}
                strokeDasharray={key === selected ? undefined : '4 3'}
              />
            ))}
            <line x1={toX(eps)} y1={padT} x2={toX(eps)} y2={h - padB} stroke="#2E2E2E" strokeDasharray="2 3" />
            {currentStress !== null && (
              <circle cx={toX(eps)} cy={toY(currentStress)} r="4" fill="#EFEFEF" />
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(MATERIALS) as MaterialKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                className={`py-2 px-2 text-xs font-medium border cursor-pointer ${
                  selected === key
                    ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]'
                    : 'bg-[#080808] text-[#EFEFEF] border-[#2C2C2C]'
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span>Applied Strain</span>
              <span className="text-[#EFEFEF]">{strainPct.toFixed(2)}%</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={8}
              step={0.05}
              value={strainPct}
              onChange={(e) => setStrainPct(Number(e.target.value))}
              className="mono-slider"
            />
          </label>

          <p className="text-xs text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">
            {spec.note}
          </p>
        </div>
      </div>
    </div>
  );
}
