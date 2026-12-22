import { useState } from 'react';

const SAFE_PRIMES = [
  { p: 23, g: 5, label: 'p = 23, g = 5' },
  { p: 47, g: 5, label: 'p = 47, g = 5' },
  { p: 83, g: 2, label: 'p = 83, g = 2' },
];

function modPow(base: number, exp: number, mod: number): number {
  let result = 1;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0) {
    if (e % 2 === 1) result = (result * b) % mod;
    e = Math.floor(e / 2);
    b = (b * b) % mod;
  }
  return result;
}

export function DiffieHellmanModel() {
  const [primeIdx, setPrimeIdx] = useState(0);
  const [aliceSecret, setAliceSecret] = useState(6);
  const [bobSecret, setBobSecret] = useState(15);

  const { p, g } = SAFE_PRIMES[primeIdx];
  const a = Math.min(aliceSecret, p - 2);
  const b = Math.min(bobSecret, p - 2);

  const pubA = modPow(g, a, p);
  const pubB = modPow(g, b, p);
  const aliceShared = modPow(pubB, a, p);
  const bobShared = modPow(pubA, b, p);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Diffie–Hellman Key Exchange</h3>
            <span className="font-sans tabular-nums text-xs text-[#9A9A9A]">
              Public parameters: p = {p}, g = {g}
            </span>
          </div>

          <svg
            viewBox="0 0 560 250"
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Diffie-Hellman modular exponentiation exchange showing Alice and Bob deriving an identical shared secret over a public channel"
          >
            {/* Public channel column */}
            <rect x="195" y="16" width="170" height="218" fill="#111111" stroke="#222222" strokeWidth="1" strokeDasharray="3 3" />
            <text x="280" y="34" textAnchor="middle" fill="#858585" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              Public Channel (Observed)
            </text>
            <text x="280" y="50" textAnchor="middle" fill="#B5B5B5" fontSize="10" fontFamily="DM Sans, sans-serif">
              p = {p} · g = {g}
            </text>

            {/* Alice box */}
            <rect x="20" y="28" width="150" height="196" fill="#0D0D0D" stroke="#333333" strokeWidth="1" />
            <text x="95" y="50" textAnchor="middle" fill="#EFEFEF" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Alice
            </text>
            <text x="95" y="76" textAnchor="middle" fill="#858585" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              Private secret a
            </text>
            <text x="95" y="94" textAnchor="middle" fill="#EFEFEF" fontSize="14" fontWeight="600" fontFamily="DM Sans, sans-serif">
              {a}
            </text>
            <line x1="38" y1="108" x2="152" y2="108" stroke="#222222" strokeWidth="1" />
            <text x="95" y="128" textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              A = {g}^{a} mod {p}
            </text>
            <text x="95" y="144" textAnchor="middle" fill="#B5B5B5" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
              A = {pubA}
            </text>
            <line x1="38" y1="158" x2="152" y2="158" stroke="#222222" strokeWidth="1" />
            <text x="95" y="178" textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              s = B^a mod {p}
            </text>
            <text x="95" y="196" textAnchor="middle" fill="#9A9A9A" fontSize="9" fontFamily="DM Sans, sans-serif">
              {pubB}^{a} mod {p}
            </text>
            <rect x="52" y="203" width="86" height="20" fill="#EFEFEF" />
            <text x="95" y="216" textAnchor="middle" fill="#080808" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              s = {aliceShared}
            </text>

            {/* Bob box */}
            <rect x="390" y="28" width="150" height="196" fill="#0D0D0D" stroke="#333333" strokeWidth="1" />
            <text x="465" y="50" textAnchor="middle" fill="#EFEFEF" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Bob
            </text>
            <text x="465" y="76" textAnchor="middle" fill="#858585" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              Private secret b
            </text>
            <text x="465" y="94" textAnchor="middle" fill="#EFEFEF" fontSize="14" fontWeight="600" fontFamily="DM Sans, sans-serif">
              {b}
            </text>
            <line x1="408" y1="108" x2="522" y2="108" stroke="#222222" strokeWidth="1" />
            <text x="465" y="128" textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              B = {g}^{b} mod {p}
            </text>
            <text x="465" y="144" textAnchor="middle" fill="#B5B5B5" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
              B = {pubB}
            </text>
            <line x1="408" y1="158" x2="522" y2="158" stroke="#222222" strokeWidth="1" />
            <text x="465" y="178" textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              s = A^b mod {p}
            </text>
            <text x="465" y="196" textAnchor="middle" fill="#9A9A9A" fontSize="9" fontFamily="DM Sans, sans-serif">
              {pubA}^{b} mod {p}
            </text>
            <rect x="422" y="203" width="86" height="20" fill="#EFEFEF" />
            <text x="465" y="216" textAnchor="middle" fill="#080808" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              s = {bobShared}
            </text>

            {/* Exchange arrows */}
            <line x1="170" y1="112" x2="386" y2="112" stroke="#EFEFEF" strokeWidth="1.4" />
            <polygon points="390,112 381,108 381,116" fill="#EFEFEF" />
            <rect x="236" y="96" width="88" height="14" fill="#111111" />
            <text x="280" y="106" textAnchor="middle" fill="#EFEFEF" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              sends A = {pubA}
            </text>

            <line x1="390" y1="150" x2="174" y2="150" stroke="#B5B5B5" strokeWidth="1.4" strokeDasharray="4 3" />
            <polygon points="170,150 179,146 179,154" fill="#B5B5B5" />
            <rect x="236" y="156" width="88" height="14" fill="#111111" />
            <text x="280" y="166" textAnchor="middle" fill="#B5B5B5" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              sends B = {pubB}
            </text>

            {/* Eavesdropper note */}
            <text x="280" y="198" textAnchor="middle" fill="#858585" fontSize="8.8" fontFamily="DM Sans, sans-serif">
              Observer sees p, g, A, B
            </text>
            <text x="280" y="212" textAnchor="middle" fill="#858585" fontSize="8.8" fontFamily="DM Sans, sans-serif">
              Must invert g^x mod p
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Public A</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{pubA}</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Public B</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{pubB}</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Shared Secret</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">
              {aliceShared === bobShared ? aliceShared : 'Mismatch'}
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Modular Identity</div>
            <div className="text-sm font-medium text-[#B5B5B5] tabular-nums mt-0.5">
              {g}^({a}·{b}) mod {p}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs text-[#858585] mb-2">Key Exchange Controls</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Modular exponentiation commutes: (gᵇ)ᵃ ≡ (gᵃ)ᵇ (mod p). Both sides land on the same secret without ever transmitting it.
          </p>
        </div>

        <div className="space-y-5 pt-5 border-t border-[#222222]">
          <div>
            <span className="text-xs text-[#EFEFEF] block mb-2.5">Prime Group (p, g)</span>
            <div className="grid grid-cols-3 gap-1 bg-[#141414] p-1 border border-[#242424]">
              {SAFE_PRIMES.map((sp, idx) => (
                <button
                  key={sp.p}
                  type="button"
                  onClick={() => setPrimeIdx(idx)}
                  className={`py-2 text-[11px] tabular-nums transition-colors cursor-pointer ${
                    primeIdx === idx ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                  }`}
                >
                  p={sp.p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="dh-alice" className="text-[#EFEFEF]">Alice’s Secret (a)</label>
              <span className="tabular-nums text-[#B5B5B5]">{a}</span>
            </div>
            <input
              id="dh-alice"
              type="range"
              min={2}
              max={p - 2}
              value={a}
              onChange={(e) => setAliceSecret(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="dh-bob" className="text-[#EFEFEF]">Bob’s Secret (b)</label>
              <span className="tabular-nums text-[#B5B5B5]">{b}</span>
            </div>
            <input
              id="dh-bob"
              type="range"
              min={2}
              max={p - 2}
              value={b}
              onChange={(e) => setBobSecret(Number(e.target.value))}
              className="mono-slider"
            />
          </div>
        </div>

        <div className="pt-5 border-t border-[#222222] text-xs text-[#9A9A9A] leading-relaxed">
          Tiny primes are used here so you can verify every number by hand. Real TLS 1.3 uses 256-bit elliptic curves (X25519), where inverting the discrete log is computationally infeasible.
        </div>
      </div>
    </div>
  );
}
