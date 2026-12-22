import { useMemo, useState } from 'react';

function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const prob =
    d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - prob : prob;
}

function normalPdf(x: number, mean: number): number {
  const z = x - mean;
  return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);
}

export function PowerModel() {
  const [effectSize, setEffectSize] = useState(0.5); // Cohen's d
  const [samplePerGroup, setSamplePerGroup] = useState(64);
  const [alpha, setAlpha] = useState(0.05);

  // Two-sample z approximation of non-centrality parameter
  const stats = useMemo(() => {
    const ncp = effectSize * Math.sqrt(samplePerGroup / 2);
    const zCrit = alpha === 0.01 ? 2.576 : alpha === 0.05 ? 1.96 : 1.645;
    // Two-tailed power
    const powerRight = 1 - normalCdf(zCrit - ncp);
    const powerLeft = normalCdf(-zCrit - ncp);
    const power = Math.min(0.999, Math.max(alpha, powerRight + powerLeft));
    const beta = 1 - power;
    return {
      ncp,
      zCrit,
      powerPct: Math.round(power * 100),
      betaPct: Math.round(beta * 100),
    };
  }, [effectSize, samplePerGroup, alpha]);

  const chart = useMemo(() => {
    const w = 560;
    const h = 230;
    const padL = 28;
    const padR = 24;
    const padT = 26;
    const padB = 34;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const minX = -3.4;
    const maxX = Math.max(6.2, stats.ncp + 3.2);
    const maxY = 0.44;
    const toX = (val: number) => padL + ((val - minX) / (maxX - minX)) * cw;
    const toY = (val: number) => padT + (1 - val / maxY) * ch;

    const h0Pts: string[] = [];
    const h1Pts: string[] = [];
    const powerArea: string[] = [`${toX(stats.zCrit).toFixed(1)},${toY(0).toFixed(1)}`];

    for (let i = 0; i <= 150; i++) {
      const xv = minX + (i / 150) * (maxX - minX);
      const y0 = normalPdf(xv, 0);
      const y1 = normalPdf(xv, stats.ncp);
      h0Pts.push(`${toX(xv).toFixed(1)},${toY(y0).toFixed(1)}`);
      h1Pts.push(`${toX(xv).toFixed(1)},${toY(y1).toFixed(1)}`);
      if (xv >= stats.zCrit) {
        powerArea.push(`${toX(xv).toFixed(1)},${toY(y1).toFixed(1)}`);
      }
    }
    powerArea.push(`${toX(maxX).toFixed(1)},${toY(0).toFixed(1)}`);

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      toX,
      toY,
      h0Path: h0Pts.join(' '),
      h1Path: h1Pts.join(' '),
      powerArea: powerArea.join(' '),
      critX: toX(stats.zCrit),
    };
  }, [stats]);

  const adequacy =
    stats.powerPct >= 80
      ? 'Adequately powered (meets ≥80% benchmark)'
      : stats.powerPct >= 50
        ? 'Borderline power (misses many real effects)'
        : 'Severely underpowered (high false-negative & inflation risk)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-6">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Statistical Power &amp; Error Curves</h3>
            <span className="font-sans tabular-nums text-xs tabular-nums text-[#EFEFEF]">
              Power (1 − β): {stats.powerPct}%
            </span>
          </div>

          <svg
            viewBox={`0 0 ${chart.w} ${chart.h}`}
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Null versus alternative hypothesis distributions showing statistical power"
          >
            <line
              x1={chart.padL}
              x2={chart.w - chart.padR}
              y1={chart.toY(0)}
              y2={chart.toY(0)}
              stroke="#333333"
              strokeWidth="1"
            />
            <polygon points={chart.powerArea} fill="#EFEFEF" fillOpacity="0.16" />

            <polyline points={chart.h0Path} fill="none" stroke="#7A7A7A" strokeWidth="1.4" strokeDasharray="4 4" />
            <polyline points={chart.h1Path} fill="none" stroke="#EFEFEF" strokeWidth="1.8" />

            <line
              x1={chart.critX}
              x2={chart.critX}
              y1={chart.padT - 6}
              y2={chart.toY(0)}
              stroke="#EFEFEF"
              strokeWidth="1.25"
            />
            <text
              x={chart.critX}
              y={chart.padT - 10}
              textAnchor="middle"
              fill="#EFEFEF"
              fontSize="10"
              fontFamily="DM Sans, sans-serif"
            >
              α cutoff (z={stats.zCrit.toFixed(2)})
            </text>

            <text x={chart.toX(0)} y={chart.h - 10} textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Null (H₀)
            </text>
            <text x={chart.toX(stats.ncp)} y={chart.h - 10} textAnchor="middle" fill="#EFEFEF" fontSize="10" fontFamily="DM Sans, sans-serif">
              True Effect (H₁)
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs font-sans tabular-nums text-[#858585]">Power (1 − β)</div>
            <div className="font-sans tabular-nums text-2xl text-[#EFEFEF] tabular-nums mt-1">{stats.powerPct}%</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs font-sans tabular-nums text-[#858585]">Type II Miss (β)</div>
            <div className="font-sans tabular-nums text-2xl text-[#B5B5B5] tabular-nums mt-1">{stats.betaPct}%</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs font-sans tabular-nums text-[#858585]">Type I Cutoff (α)</div>
            <div className="font-sans tabular-nums text-2xl text-[#B5B5B5] tabular-nums mt-1">{(alpha * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Experimental Design Parameters</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Small samples detecting subtle psychological effects (d ≈ 0.2–0.4) systematically miss real patterns and distort published literature.
          </p>
        </div>

        <div className="space-y-6 pt-6 border-t border-[#222222]">
          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="pwr-d" className="text-[#EFEFEF]">Effect Size (Cohen’s d)</label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{effectSize.toFixed(2)}</span>
            </div>
            <input
              id="pwr-d"
              type="range"
              min={0.15}
              max={1.2}
              step={0.05}
              value={effectSize}
              onChange={(e) => setEffectSize(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="pwr-n" className="text-[#EFEFEF]">Participants per Group (n)</label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{samplePerGroup}</span>
            </div>
            <input
              id="pwr-n"
              type="range"
              min={12}
              max={240}
              step={4}
              value={samplePerGroup}
              onChange={(e) => setSamplePerGroup(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <span className="text-xs text-[#EFEFEF] block mb-3">Significance Threshold (α)</span>
            <div className="grid grid-cols-3 gap-1 bg-[#141414] p-1 border border-[#242424]">
              {[0.01, 0.05, 0.1].map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAlpha(a)}
                  className={`py-2 text-xs font-sans tabular-nums transition-colors cursor-pointer ${
                    alpha === a ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                  }`}
                >
                  {a.toFixed(2)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#9A9A9A] leading-relaxed pt-4 border-t border-[#222222]">
          Assessment: <span className="text-[#EFEFEF]">{adequacy}</span>
        </p>
      </div>
    </div>
  );
}
