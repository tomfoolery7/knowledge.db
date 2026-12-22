import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

function erf(x: number): number {
  const s = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return s * y;
}

const normalCdf = (x: number) => 0.5 * (1 + erf(x / Math.SQRT2));

export function RocCurveModel() {
  const [separation, setSeparation] = useState(1.8);
  const [threshold, setThreshold] = useState(0.9);

  const fpr = 1 - normalCdf(threshold);
  const tpr = 1 - normalCdf(threshold - separation);
  const auc = normalCdf(separation / Math.SQRT2);
  const youden = tpr - fpr;

  const size = 210;
  const padL = 40;
  const padB = 34;
  const padT = 16;
  const padR = 16;
  const plot = size - padT - padB;
  const toX = (v: number) => padL + v * plot;
  const toY = (v: number) => padT + (1 - v) * plot;

  const rocPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = 4.5 - (i / 100) * 9;
      const fx = 1 - normalCdf(t);
      const fy = 1 - normalCdf(t - separation);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(fx).toFixed(2)} ${toY(fy).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [separation]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Decision Theory · Ch. 14</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            ROC Curve &amp; AUC
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">AUC</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{auc.toFixed(3)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">Youden’s J</div>
            <div className="text-xl font-medium text-[#B5B5B5]">{youden.toFixed(3)}</div>
          </div>
        </div>
      </div>

      <MathBlock
        tex={`\\mathrm{AUC} = \\Phi\\!\\left(\\frac{d'}{\\sqrt{2}}\\right) = ${auc.toFixed(3)}, \\qquad \\mathrm{TPR} = ${tpr.toFixed(3)}, \\quad \\mathrm{FPR} = ${fpr.toFixed(3)}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4 flex justify-center">
          <svg viewBox={`0 0 ${padL + plot + padR} ${size}`} className="w-full max-w-[290px] h-auto" role="img" aria-label="ROC curve with active threshold">
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <g key={t}>
                <line x1={padL} y1={toY(t)} x2={toX(1)} y2={toY(t)} stroke="#141414" />
                <line x1={toX(t)} y1={padT} x2={toX(t)} y2={toY(0)} stroke="#141414" />
              </g>
            ))}
            <line x1={padL} y1={toY(0)} x2={toX(1)} y2={toY(0)} stroke="#383838" />
            <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="#383838" />
            <line x1={toX(0)} y1={toY(0)} x2={toX(1)} y2={toY(1)} stroke="#4F4F4F" strokeDasharray="3 3" />

            <path d={`${rocPath} L ${toX(1)} ${toY(0)} L ${toX(0)} ${toY(0)} Z`} fill="#EFEFEF" fillOpacity="0.06" />
            <path d={rocPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />

            <line x1={toX(fpr)} y1={toY(0)} x2={toX(fpr)} y2={toY(tpr)} stroke="#8A8A8A" strokeDasharray="2 2" />
            <line x1={padL} y1={toY(tpr)} x2={toX(fpr)} y2={toY(tpr)} stroke="#8A8A8A" strokeDasharray="2 2" />
            <circle cx={toX(fpr)} cy={toY(tpr)} r="4.5" fill="#EFEFEF" />

            <text x={padL + plot / 2} y={size - 6} textAnchor="middle" fontSize="9.5" fill="#858585">False Positive Rate (1 − Spec)</text>
            <text x="12" y={padT + plot / 2} textAnchor="middle" fontSize="9.5" fill="#858585" transform={`rotate(-90 12 ${padT + plot / 2})`}>True Positive Rate (Sens)</text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Signal Separation (d′)</span><span className="text-[#EFEFEF]">{separation.toFixed(2)}</span></div>
            <input type="range" min={0} max={3.5} step={0.05} value={separation} onChange={(e) => setSeparation(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Decision Threshold (t)</span><span className="text-[#EFEFEF]">{threshold.toFixed(2)}</span></div>
            <input type="range" min={-2.5} max={4.0} step={0.05} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1E1E1E] text-xs font-sans tabular-nums">
            <div><div className="text-[#7A7A7A]">Sensitivity (TPR)</div><div className="text-[#EFEFEF] text-base font-medium">{(tpr * 100).toFixed(1)}%</div></div>
            <div><div className="text-[#7A7A7A]">False Alarm (FPR)</div><div className="text-[#B5B5B5] text-base font-medium">{(fpr * 100).toFixed(1)}%</div></div>
          </div>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Threshold slides along a fixed ROC curve trading recall for false alarms; raising separation <span className="text-[#B5B5B5]">d′</span> bends the entire curve toward the ideal top-left corner.
          </p>
        </div>
      </div>
    </div>
  );
}
