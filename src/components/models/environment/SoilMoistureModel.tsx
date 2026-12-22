import { useState } from 'react';
import { MathBlock } from '../../MathText';

interface SoilSpec {
  id: 'sand' | 'loam' | 'clay';
  label: string;
  pwp: number;
  fc: number;
  sat: number;
  note: string;
}

const SOILS: SoilSpec[] = [
  { id: 'sand', label: 'Sand', pwp: 5, fc: 13, sat: 40, note: 'Drains swiftly; low nutrient & water retention without organic matter.' },
  { id: 'loam', label: 'Silt Loam', pwp: 12, fc: 31, sat: 48, note: 'Balanced pores maximize plant-available water and root oxygen.' },
  { id: 'clay', label: 'Clay', pwp: 25, fc: 40, sat: 52, note: 'Holds huge total water, yet much stays locked tightly below PWP.' },
];

export function SoilMoistureModel() {
  const [selected, setSelected] = useState<'sand' | 'loam' | 'clay'>('loam');
  const [organicBonus, setOrganicBonus] = useState(0);

  const base = SOILS.find((s) => s.id === selected) ?? SOILS[1];
  const fc = Math.min(base.sat - 2, base.fc + organicBonus * 2.2);
  const pwp = Math.min(fc - 4, base.pwp + organicBonus * 0.6);
  const paw = fc - pwp;

  const barW = 360;
  const maxPct = 60;
  const toW = (v: number) => (Math.min(maxPct, Math.max(0, v)) / maxPct) * barW;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Soil Physics · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Plant-Available Water Explorer
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Available Water (PAW)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{paw.toFixed(1)}% vol</div>
        </div>
      </div>

      <MathBlock tex={`\\text{PAW} = \\theta_{\\text{FC}} - \\theta_{\\text{PWP}} = ${fc.toFixed(1)}\\% - ${pwp.toFixed(1)}\\% = ${paw.toFixed(1)}\\%`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-5 space-y-5">
          <svg viewBox="0 0 420 112" className="w-full h-auto" role="img" aria-label="Soil moisture volumetric fractions showing wilting point, field capacity, and saturation">
            <text x="30" y="22" fontSize="9.5" fill="#8A8A8A">Volumetric Water Content (% of soil volume, 0–60%)</text>
            {/* Full pore space up to saturation */}
            <rect x="30" y="38" width={toW(base.sat)} height="26" fill="#171717" stroke="#333333" />
            {/* Unavailable water (0 -> PWP) */}
            <rect x="30" y="38" width={toW(pwp)} height="26" fill="#2A2A2A" />
            {/* Plant-available water (PWP -> FC) */}
            <rect x={30 + toW(pwp)} y="38" width={toW(paw)} height="26" fill="#EFEFEF" />
            {/* Labels */}
            {[0, 15, 30, 45, 60].map((v) => (
              <text key={v} x={30 + toW(v)} y="80" textAnchor="middle" fontSize="9" fill="#7A7A7A">{v}%</text>
            ))}
            <text x={30 + toW(pwp) / 2} y="98" textAnchor="middle" fontSize="8" fill="#8A8A8A">Locked</text>
            <text x={30 + toW(pwp) + toW(paw) / 2} y="98" textAnchor="middle" fontSize="8.5" fill="#EFEFEF">Available (PAW)</text>
          </svg>

          <p className="text-xs text-[#9A9A9A] border-t border-[#1A1A1A] pt-3">{base.note}</p>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {SOILS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelected(s.id)}
                className={`py-2 px-2 text-xs font-medium border cursor-pointer ${
                  selected === s.id
                    ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]'
                    : 'bg-[#080808] text-[#EFEFEF] border-[#2C2C2C]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span>Added Soil Organic Matter</span>
              <span className="text-[#EFEFEF]">+{organicBonus.toFixed(1)}%</span>
            </div>
            <input type="range" min={0} max={5} step={0.5} value={organicBonus} onChange={(e) => setOrganicBonus(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>
      </div>
    </div>
  );
}
