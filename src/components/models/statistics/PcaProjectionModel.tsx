import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function PcaProjectionModel() {
  const [corr, setCorr] = useState(0.75);
  const [sdRatio, setSdRatio] = useState(1.2);

  // Covariance matrix [[sdRatio^2, corr*sdRatio], [corr*sdRatio, 1]]
  const a = sdRatio * sdRatio;
  const d = 1;
  const b = corr * sdRatio;
  const trace = a + d;
  const det = a * d - b * b;
  const disc = Math.sqrt(Math.max(0, (a - d) ** 2 + 4 * b * b));
  const l1 = 0.5 * (trace + disc);
  const l2 = 0.5 * (trace - disc);
  const explained = trace > 0 ? (l1 / trace) * 100 : 50;
  const angle = Math.abs(b) < 1e-6 ? (a >= d ? 0 : Math.PI / 2) : Math.atan2(l1 - a, b);

  const v1x = Math.cos(angle);
  const v1y = Math.sin(angle);
  const v2x = -v1y;
  const v2y = v1x;

  // Deterministic cloud from Cholesky
  const points = useMemo(() => {
    const out: [number, number][] = [];
    const l22 = Math.sqrt(Math.max(0, 1 - corr * corr));
    for (let i = 0; i < 64; i++) {
      // Deterministic pseudo-Gaussian via Box-Muller on Halton-ish fractions
      const u1 = ((i * 37 + 11) % 64 + 0.5) / 64;
      const u2 = ((i * 53 + 29) % 64 + 0.5) / 64;
      const r = Math.sqrt(-2 * Math.log(u1));
      const z1 = r * Math.cos(2 * Math.PI * u2);
      const z2 = r * Math.sin(2 * Math.PI * u2);
      const x = Math.max(-2.6, Math.min(2.6, z1 * sdRatio));
      const y = Math.max(-2.6, Math.min(2.6, corr * z1 + l22 * z2));
      out.push([x, y]);
    }
    return out;
  }, [corr, sdRatio]);

  const s = 230;
  const cx = s / 2;
  const cy = s / 2;
  const px = 36;
  const toX = (x: number) => cx + x * px;
  const toY = (y: number) => cy - y * px;

  const deg = (angle * 180) / Math.PI;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Multivariate Axes · Ch. 16</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            2D PCA &amp; Covariance Ellipse
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">PC1 Variance</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{explained.toFixed(1)}%</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">det(Σ)</div>
            <div className="text-xl font-medium text-[#B5B5B5]">{det.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <MathBlock
        tex={`\\lambda_1 = ${l1.toFixed(2)}, \\quad \\lambda_2 = ${l2.toFixed(2)}, \\qquad \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2} = ${explained.toFixed(1)}\\%`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4 flex justify-center">
          <svg viewBox={`0 0 ${s} ${s}`} className="w-full max-w-[270px] h-auto" role="img" aria-label="2D scatter cloud with PCA eigenvectors and 2-sigma ellipse">
            <line x1="12" y1={cy} x2={s - 12} y2={cy} stroke="#242424" />
            <line x1={cx} y1="12" x2={cx} y2={s - 12} stroke="#242424" />

            <ellipse
              cx={cx}
              cy={cy}
              rx={Math.sqrt(l1) * px * 1.4}
              ry={Math.sqrt(Math.max(0.01, l2)) * px * 1.4}
              transform={`rotate(${-deg} ${cx} ${cy})`}
              fill="#EFEFEF"
              fillOpacity="0.04"
              stroke="#5A5A5A"
              strokeDasharray="3 3"
            />

            {points.map(([x, y], i) => (
              <circle key={i} cx={toX(x)} cy={toY(y)} r="2" fill="#A0A0A0" fillOpacity="0.6" />
            ))}

            {/* Eigenvectors */}
            <line
              x1={toX(-v1x * Math.sqrt(l1) * 1.5)}
              y1={toY(-v1y * Math.sqrt(l1) * 1.5)}
              x2={toX(v1x * Math.sqrt(l1) * 1.5)}
              y2={toY(v1y * Math.sqrt(l1) * 1.5)}
              stroke="#EFEFEF"
              strokeWidth="2"
            />
            <line
              x1={toX(-v2x * Math.sqrt(l2) * 1.5)}
              y1={toY(-v2y * Math.sqrt(l2) * 1.5)}
              x2={toX(v2x * Math.sqrt(l2) * 1.5)}
              y2={toY(v2y * Math.sqrt(l2) * 1.5)}
              stroke="#7A7A7A"
              strokeWidth="1.25"
              strokeDasharray="3 2"
            />
            <text x={toX(v1x * Math.sqrt(l1) * 1.65)} y={toY(v1y * Math.sqrt(l1) * 1.65)} fontSize="9" fill="#EFEFEF" textAnchor="middle">PC1</text>
            <text x={toX(v2x * Math.sqrt(l2) * 1.75)} y={toY(v2y * Math.sqrt(l2) * 1.75)} fontSize="9" fill="#858585" textAnchor="middle">PC2</text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Correlation (ρ)</span><span className="text-[#EFEFEF]">{corr.toFixed(2)}</span></div>
            <input type="range" min={-0.95} max={0.95} step={0.05} value={corr} onChange={(e) => setCorr(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Scale Ratio (σ₁ / σ₂)</span><span className="text-[#EFEFEF]">{sdRatio.toFixed(2)}</span></div>
            <input type="range" min={0.6} max={2.0} step={0.05} value={sdRatio} onChange={(e) => setSdRatio(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            PC1 points along the widest axis of the ellipse; as correlation approaches ±1, nearly all variation collapses onto a single dimension. Changing scale ratio rotates PC1 even without changing correlation—why standardization matters before PCA.
          </p>
        </div>
      </div>
    </div>
  );
}
