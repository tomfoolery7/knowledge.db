import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

const GRAY = ['00', '01', '11', '10'] as const;

function mintermIndex(ab: string, cd: string): number {
  return parseInt(ab + cd, 2);
}

function mintermLiteral(idx: number): string {
  const bits = idx.toString(2).padStart(4, '0');
  const vars = ['A', 'B', 'C', 'D'];
  return vars.map((v, i) => (bits[i] === '1' ? v : `\\bar{${v}}`)).join('');
}

// Compute simplified sum-of-products via exact prime implicant cover (Quine-McCluskey style)
function simplifyKMap(ones: number[]): string[] {
  if (ones.length === 0) return ['0'];
  if (ones.length === 16) return ['1'];

  type Imp = { bits: string; covers: number[] };
  let groups: Map<number, Imp[]> = new Map();
  for (const m of ones) {
    const bits = m.toString(2).padStart(4, '0');
    const pop = bits.split('').filter((b) => b === '1').length;
    const arr = groups.get(pop) ?? [];
    arr.push({ bits, covers: [m] });
    groups.set(pop, arr);
  }

  const primes: Imp[] = [];
  let cur = [...groups.values()].flat();
  while (cur.length > 0) {
    const used = new Set<string>();
    const nextMap = new Map<string, Imp>();
    for (let i = 0; i < cur.length; i++) {
      for (let j = i + 1; j < cur.length; j++) {
        let diff = 0;
        let merged = '';
        for (let k = 0; k < 4; k++) {
          if (cur[i].bits[k] !== cur[j].bits[k]) {
            diff++;
            merged += '-';
          } else {
            merged += cur[i].bits[k];
          }
        }
        if (diff === 1) {
          used.add(cur[i].bits);
          used.add(cur[j].bits);
          if (!nextMap.has(merged)) {
            const cov = Array.from(new Set([...cur[i].covers, ...cur[j].covers]));
            nextMap.set(merged, { bits: merged, covers: cov });
          }
        }
      }
    }
    for (const imp of cur) {
      if (!used.has(imp.bits) && !primes.some((p) => p.bits === imp.bits)) {
        primes.push(imp);
      }
    }
    cur = [...nextMap.values()];
  }

  const remaining = new Set(ones);
  const chosen: Imp[] = [];
  while (remaining.size > 0) {
    let best = primes[0];
    let bestScore = -1;
    for (const p of primes) {
      const score = p.covers.filter((m) => remaining.has(m)).length;
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (!best || bestScore <= 0) break;
    chosen.push(best);
    for (const m of best.covers) remaining.delete(m);
  }

  const vars = ['A', 'B', 'C', 'D'];
  return chosen.map((imp) =>
    imp.bits
      .split('')
      .map((b, i) => (b === '-' ? '' : b === '1' ? vars[i] : `\\bar{${vars[i]}}`))
      .join('')
  );
}

export function BooleanKarnaughModel() {
  const [cells, setCells] = useState<boolean[]>(() => {
    const arr = Array(16).fill(false);
    // Preset: B(A + C) + ~A~B~C
    for (const m of [0, 1, 6, 7, 12, 13, 14, 15]) arr[m] = true;
    return arr;
  });

  const ones = useMemo(
    () => cells.map((v, i) => (v ? i : -1)).filter((i) => i >= 0),
    [cells]
  );
  const terms = useMemo(() => simplifyKMap(ones), [ones]);

  const toggle = (idx: number) => {
    setCells((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Gray-Code Minimization · Ch. 13</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Karnaugh Map Minimizer (4-Var)
          </h2>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setCells(Array(16).fill(false))}
            className="px-3 py-1.5 text-xs border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => setCells(Array.from({ length: 16 }, (_, i) => [4, 5, 6, 7, 12, 13, 14, 15].includes(i)))}
            className="px-3 py-1.5 text-xs border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer"
          >
            Preset: B
          </button>
          <button
            type="button"
            onClick={() => setCells(Array.from({ length: 16 }, (_, i) => [0, 2, 8, 10].includes(i)))}
            className="px-3 py-1.5 text-xs border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer"
          >
            Corners
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 overflow-x-auto">
          <table className="w-full border-collapse text-center font-sans tabular-nums text-xs">
            <thead>
              <tr>
                <th className="p-2 text-[#7A7A7A] font-normal text-left">AB \ CD</th>
                {GRAY.map((cd) => (
                  <th key={cd} className="p-2 text-[#9A9A9A] font-normal">{cd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GRAY.map((ab) => (
                <tr key={ab}>
                  <td className="p-2 text-[#9A9A9A] text-left">{ab}</td>
                  {GRAY.map((cd) => {
                    const idx = mintermIndex(ab, cd);
                    const on = cells[idx];
                    return (
                      <td key={cd} className="p-1">
                        <button
                          type="button"
                          onClick={() => toggle(idx)}
                          className={`w-full py-3.5 border transition-colors cursor-pointer ${
                            on
                              ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-semibold'
                              : 'bg-[#080808] text-[#666666] border-[#242424] hover:border-[#444444]'
                          }`}
                        >
                          <div className="text-sm">{on ? '1' : '0'}</div>
                          <div className={`text-[10px] ${on ? 'text-[#444444]' : 'text-[#444444]'}`}>m{idx}</div>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-6 space-y-4 border border-[#1E1E1E] bg-[#080808] p-5">
          <div>
            <p className="text-[11px] text-[#7A7A7A]">Simplified Sum of Products ({terms.length} term{terms.length === 1 ? '' : 's'})</p>
            <div className="text-base text-[#EFEFEF] mt-1">
              <MathText text={`$F = ${terms.join(' + ')}$`} />
            </div>
          </div>
          <div className="border-t border-[#1E1E1E] pt-3">
            <p className="text-[11px] text-[#7A7A7A]">Unreduced Canonical Minterms ({ones.length})</p>
            <p className="text-xs text-[#9A9A9A] mt-1 leading-relaxed">
              {ones.length === 0 ? 'None (contradiction)' : <MathText text={`$${ones.slice(0, 6).map(mintermLiteral).join(' + ')}${ones.length > 6 ? ' + \\dots' : ''}$`} />}
            </p>
          </div>
          <p className="text-xs text-[#858585] border-t border-[#1E1E1E] pt-3">
            Click cells to toggle truth values. Gray-code ordering keeps adjacent cells—and opposite wrap-around edges—at Hamming distance $1$.
          </p>
        </div>
      </div>
    </div>
  );
}
