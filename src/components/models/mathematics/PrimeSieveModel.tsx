import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

const SIEVE_MAX = 120;
const PRIMES_TO_SQRT = [2, 3, 5, 7];

export function PrimeSieveModel() {
  const [step, setStep] = useState(4); // 0..4 primes sieved

  const { eliminated, primesCount } = useMemo(() => {
    const activePrimes = PRIMES_TO_SQRT.slice(0, step);
    const elim = new Set<number>([1]);
    for (const p of activePrimes) {
      for (let m = p * p; m <= SIEVE_MAX; m += p) elim.add(m);
    }
    let count = 0;
    for (let n = 2; n <= SIEVE_MAX; n++) if (!elim.has(n)) count++;
    return { eliminated: elim, primesCount: count };
  }, [step]);

  const pntEstimate = SIEVE_MAX / Math.log(SIEVE_MAX);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Sieve of Eratosthenes · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Prime Distribution (1–{SIEVE_MAX})
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[0, 1, 2, 3, 4].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(s)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer tabular-nums ${
                step === s
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {s === 0 ? 'None' : `Sieve ≤ ${PRIMES_TO_SQRT[s - 1]}`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: SIEVE_MAX }, (_, i) => i + 1).map((n) => {
          const isElim = eliminated.has(n);
          const isSiever = PRIMES_TO_SQRT.slice(0, step).includes(n);
          return (
            <div
              key={n}
              className={`aspect-square flex items-center justify-center text-xs font-sans tabular-nums border transition-colors ${
                n === 1
                  ? 'border-[#1A1A1A] bg-[#080808] text-[#444444] line-through'
                  : isElim
                    ? 'border-[#181818] bg-[#080808] text-[#4A4A4A]'
                    : isSiever
                      ? 'border-[#EFEFEF] bg-[#EFEFEF] text-[#080808] font-semibold'
                      : 'border-[#2E2E2E] bg-[#141414] text-[#EFEFEF] font-medium'
              }`}
            >
              {n}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#1E1E1E] text-xs font-sans tabular-nums text-[#9A9A9A]">
        <span>
          Remaining survivors: <strong className="text-[#EFEFEF]">{primesCount}</strong>
          {step === 4 && <> (<MathText text="exact $\pi(120) = 30$" />)</>}
        </span>
        <span>
          <MathText text={`Prime Number Theorem estimate: $120 / \\ln 120 \\approx ${pntEstimate.toFixed(1)}$`} />
        </span>
      </div>
    </div>
  );
}
