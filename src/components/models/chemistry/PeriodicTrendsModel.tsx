import { useState } from 'react';
import { MathText } from '../../MathText';

interface Elem { sym: string; z: number; en: number; ie: number; r: number }
const MAIN_GROUP: Elem[] = [
  { sym: 'Li', z: 3, en: 0.98, ie: 520, r: 152 }, { sym: 'Be', z: 4, en: 1.57, ie: 900, r: 112 },
  { sym: 'B', z: 5, en: 2.04, ie: 801, r: 85 }, { sym: 'C', z: 6, en: 2.55, ie: 1086, r: 77 },
  { sym: 'N', z: 7, en: 3.04, ie: 1402, r: 70 }, { sym: 'O', z: 8, en: 3.44, ie: 1314, r: 66 },
  { sym: 'F', z: 9, en: 3.98, ie: 1681, r: 64 }, { sym: 'Na', z: 11, en: 0.93, ie: 496, r: 186 },
  { sym: 'Mg', z: 12, en: 1.31, ie: 738, r: 160 }, { sym: 'Al', z: 13, en: 1.61, ie: 578, r: 143 },
  { sym: 'Si', z: 14, en: 1.90, ie: 787, r: 117 }, { sym: 'P', z: 15, en: 2.19, ie: 1012, r: 110 },
  { sym: 'S', z: 16, en: 2.58, ie: 1000, r: 104 }, { sym: 'Cl', z: 17, en: 3.16, ie: 1251, r: 99 },
  { sym: 'K', z: 19, en: 0.82, ie: 419, r: 227 }, { sym: 'Ca', z: 20, en: 1.00, ie: 590, r: 197 },
  { sym: 'Ga', z: 31, en: 1.81, ie: 579, r: 122 }, { sym: 'Ge', z: 32, en: 2.01, ie: 762, r: 122 },
  { sym: 'As', z: 33, en: 2.18, ie: 947, r: 121 }, { sym: 'Se', z: 34, en: 2.55, ie: 941, r: 117 },
  { sym: 'Br', z: 35, en: 2.96, ie: 1140, r: 114 },
];

type Metric = 'en' | 'ie' | 'r';

export function PeriodicTrendsModel() {
  const [metric, setMetric] = useState<Metric>('en');
  const [selected, setSelected] = useState<Elem>(MAIN_GROUP[6]);

  const vals = MAIN_GROUP.map((e) => e[metric]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const norm = (v: number) => (v - min) / (max - min);
  const unit = metric === 'en' ? '' : metric === 'ie' ? ' kJ/mol' : ' pm';

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Periods 2–4 Main Group · Ch. 01</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Periodic Trends Heatmap</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{selected.sym} (Z = {selected.z})</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{selected[metric]}{unit}</div>
        </div>
      </div>

      <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1">
        {([['en', 'Electronegativity'], ['ie', '1st Ionization'], ['r', 'Atomic Radius']] as [Metric, string][]).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setMetric(id)} className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${metric === id ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {MAIN_GROUP.map((el) => {
          const t = norm(el[metric]);
          const bg = Math.round(18 + t * 215);
          const ink = t > 0.55 ? '#080808' : '#EFEFEF';
          const isSel = selected.sym === el.sym;
          return (
            <button
              key={el.sym}
              type="button"
              onClick={() => setSelected(el)}
              style={{ backgroundColor: `rgb(${bg},${bg},${bg})`, color: ink }}
              className={`p-3 border text-left cursor-pointer transition-transform ${isSel ? 'border-[#EFEFEF] ring-1 ring-[#EFEFEF]' : 'border-[#242424]'}`}
            >
              <div className="text-[10px] tabular-nums opacity-75">{el.z}</div>
              <div className="text-sm font-semibold">{el.sym}</div>
              <div className="text-[10px] tabular-nums mt-0.5">{el[metric]}</div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
        Brighter cells indicate larger values. Across each row, rising <MathText text="$Z_{\text{eff}}$" /> pulls electrons inward (shrinking radius while raising ionization energy and electronegativity). Notice nitrogen’s half-filled <MathText text="$2p^3$" /> bump over oxygen.
      </p>
    </div>
  );
}
