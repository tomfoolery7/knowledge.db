import { useMemo, useState } from 'react';
import { MathBlock, MathText } from '../../MathText';

function binaryEntropy(p: number): number {
  if (p <= 0 || p >= 1) return 0;
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

export function EntropyBinaryModel() {
  const [prob, setProb] = useState(0.5);
  const [flipRate, setFlipRate] = useState(0.1);

  const entropy = binaryEntropy(prob);
  const channelNoise = binaryEntropy(flipRate);
  const capacity = 1 - channelNoise;

  const w = 440;
  const h = 210;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (p: number) => padL + p * plotW;
  const toY = (val: number) => padT + (1 - val) * plotH;

  const entropyPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const p = i / 100;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(p).toFixed(2)} ${toY(binaryEntropy(p)).toFixed(2)}`);
    }
    return pts.join(' ');
  }, []);

  const capacityPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const f = i / 100;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(f).toFixed(2)} ${toY(1 - binaryEntropy(f)).toFixed(2)}`);
    }
    return pts.join(' ');
  }, []);

  const curX = toX(prob);
  const curY = toY(entropy);
  const flipX = toX(flipRate);
  const capY = toY(capacity);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Shannon Entropy &amp; Channel · Ch. 01</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Binary Entropy &amp; BSC Capacity
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">Source H(p)</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{entropy.toFixed(3)} bit</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">Capacity C(f)</div>
            <div className="text-xl font-medium text-[#B5B5B5]">{capacity.toFixed(3)} bit</div>
          </div>
        </div>
      </div>

      <MathBlock
        tex={`H(p) = -p\\log_2 p - (1-p)\\log_2(1-p) = ${entropy.toFixed(3)}, \\qquad C = 1 - H(f) = ${capacity.toFixed(3)}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Binary Shannon entropy and binary symmetric channel capacity curves">
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
              <g key={`y-${tick}`}>
                <line x1={padL} y1={toY(tick)} x2={w - padR} y2={toY(tick)} stroke="#1A1A1A" strokeWidth="1" />
                <text x={padL - 8} y={toY(tick) + 3.5} textAnchor="end" fontSize="9.5" fill="#7A7A7A">
                  {tick.toFixed(2)}
                </text>
              </g>
            ))}
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
              <g key={`x-${tick}`}>
                <line x1={toX(tick)} y1={padT} x2={toX(tick)} y2={h - padB} stroke="#141414" strokeWidth="1" />
                <text x={toX(tick)} y={h - padB + 15} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">
                  {tick.toFixed(2)}
                </text>
              </g>
            ))}

            <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#383838" strokeWidth="1" />
            <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#383838" strokeWidth="1" />

            {/* Curves */}
            <path d={capacityPath} fill="none" stroke="#6E6E6E" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={entropyPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />

            {/* Active guides */}
            <line x1={curX} y1={h - padB} x2={curX} y2={curY} stroke="#EFEFEF" strokeOpacity="0.35" strokeDasharray="2 2" />
            <circle cx={curX} cy={curY} r="4.5" fill="#EFEFEF" />

            <line x1={flipX} y1={h - padB} x2={flipX} y2={capY} stroke="#8A8A8A" strokeOpacity="0.45" strokeDasharray="2 2" />
            <rect x={flipX - 3.5} y={capY - 3.5} width="7" height="7" fill="#080808" stroke="#CFCFCF" strokeWidth="1.5" />

            {/* Axis label */}
            <text x={padL + plotW / 2} y={h - 4} textAnchor="middle" fontSize="10" fill="#858585">
              Probability p (source) / Crossover error f (channel)
            </text>
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 px-1 text-[11px] text-[#858585]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-0.5 bg-[#EFEFEF] inline-block" />
                <span><MathText text="Entropy $H(p)$" /></span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-0 border-t border-dashed border-[#8A8A8A] inline-block" />
                <span><MathText text="Capacity $C(f)$" /></span>
              </span>
            </div>
            <span className="tabular-nums text-[#7A7A7A]">Redundancy: {(1 - entropy).toFixed(3)} bit</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span><MathText text="Source Bias $p = P(X=1)$" /></span>
              <span className="text-[#EFEFEF]">{prob.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={prob}
              onChange={(e) => setProb(Number(e.target.value))}
              className="mono-slider"
            />
          </label>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span><MathText text="Bit-Flip Error Rate $f$" /></span>
              <span className="text-[#EFEFEF]">{flipRate.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={flipRate}
              onChange={(e) => setFlipRate(Number(e.target.value))}
              className="mono-slider"
            />
          </label>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1E1E1E] text-xs font-sans tabular-nums">
            <div>
              <div className="text-[#7A7A7A]">Min code length</div>
              <div className="text-[#EFEFEF] text-base font-medium">{entropy.toFixed(2)} bits/sym</div>
            </div>
            <div>
              <div className="text-[#7A7A7A]">Channel equivocation</div>
              <div className="text-[#B5B5B5] text-base font-medium">{channelNoise.toFixed(2)} bits/use</div>
            </div>
          </div>

          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Entropy peaks at <MathText text="$p = 0.5$" /> (1 bit per symbol). A completely noisy binary channel at <MathText text="$f = 0.5$" /> drops capacity to zero; flipping every bit (<MathText text="$f = 1$" />) is deterministic and restores full 1-bit capacity.
          </p>
        </div>
      </div>
    </div>
  );
}
