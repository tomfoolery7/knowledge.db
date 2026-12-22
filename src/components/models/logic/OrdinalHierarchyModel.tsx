import { useState } from 'react';
import { MathText } from '../../MathText';

const TIERS = [
  {
    id: 'delta0',
    label: 'Δ⁰₁',
    tex: '\\Delta^0_1',
    name: 'Computable / Decidable',
    prefix: 'Bounded quantifiers only',
    example: 'Primality testing, truth-table validity, finite graph reachability.',
    strength: 'Base layer: decided directly by halting algorithms.',
    width: 24,
  },
  {
    id: 'sigma1',
    label: 'Σ⁰₁',
    tex: '\\Sigma^0_1',
    name: 'Semi-Decidable (r.e.)',
    prefix: '∃n R(x, n)',
    example: 'Halting problem K, First-Order Logic provability (⊢ φ).',
    strength: 'Oracle jump 0′. True instances eventually confirm; false ones may loop forever.',
    width: 44,
  },
  {
    id: 'pi1',
    label: 'Π⁰₁',
    tex: '\\Pi^0_1',
    name: 'Co-Semi-Decidable',
    prefix: '∀n R(x, n)',
    example: 'Consistency Con(PA), non-halting, Goldbach conjecture.',
    strength: 'Complement of Σ⁰₁. Counterexamples halt; universal truth runs indefinitely.',
    width: 44,
  },
  {
    id: 'pi2',
    label: 'Π⁰₂',
    tex: '\\Pi^0_2',
    name: 'Turing Jump 2 (Forall–Exists)',
    prefix: '∀x ∃y R(x, y, z)',
    example: 'Program totality (halts on every input), Goodstein termination.',
    strength: 'Strictly harder than the Halting Problem (needs oracle 0″).',
    width: 68,
  },
  {
    id: 'eps0',
    label: 'ε₀',
    tex: '\\varepsilon_0',
    name: 'Ordinal Measure of PA',
    prefix: 'ω^α = α limit tower',
    example: 'Gentzen’s consistency proof TI(ε₀) ⊢ Con(PA).',
    strength: 'Countable ordinal unreachable by finite ω-exponentiation towers; marks PA’s exact proof limit.',
    width: 92,
  },
];

export function OrdinalHierarchyModel() {
  const [selectedId, setSelectedId] = useState(TIERS[4].id);
  const active = TIERS.find((t) => t.id === selectedId) ?? TIERS[0];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Computability & Proof Strength · Ch. 19</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Arithmetical Hierarchy & ε₀
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TIERS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                t.id === selectedId
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-2.5">
          {[...TIERS].reverse().map((t) => {
            const isSel = t.id === selectedId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedId(t.id)}
                className="w-full text-left space-y-1 cursor-pointer group"
              >
                <div className="flex justify-between text-xs tabular-nums">
                  <span className={isSel ? 'text-[#EFEFEF] font-medium' : 'text-[#858585] group-hover:text-[#CFCFCF]'}>
                    {t.label} · {t.name}
                  </span>
                </div>
                <div className="w-full h-5 bg-[#080808] border border-[#1E1E1E]">
                  <div
                    className={`h-full transition-colors ${isSel ? 'bg-[#EFEFEF]' : 'bg-[#2C2C2C]'}`}
                    style={{ width: `${t.width}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 border border-[#1E1E1E] bg-[#080808] p-5 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-[#1E1E1E] pb-2">
            <span className="text-base font-medium text-[#EFEFEF]"><MathText text={`$${active.tex}$`} /> — {active.name}</span>
          </div>
          <p className="text-[#CFCFCF]"><strong>Form:</strong> {active.prefix}</p>
          <p className="text-[#A8A8A8] leading-relaxed"><strong>Canonical Examples:</strong> {active.example}</p>
          <p className="text-[#858585] leading-relaxed">{active.strength}</p>
        </div>
      </div>
    </div>
  );
}
