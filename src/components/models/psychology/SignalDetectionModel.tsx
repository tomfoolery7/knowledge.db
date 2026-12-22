import { useMemo, useState } from 'react';

// Error function approximation for standard normal CDF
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

export function SignalDetectionModel() {
  const [sensitivity, setSensitivity] = useState(1.8); // d'
  const [criterion, setCriterion] = useState(1.0); // c threshold

  const metrics = useMemo(() => {
    const falseAlarm = 1 - normalCdf(criterion);
    const correctReject = 1 - falseAlarm;
    const hit = 1 - normalCdf(criterion - sensitivity);
    const miss = 1 - hit;
    return {
      hit: Math.round(hit * 100),
      miss: Math.round(miss * 100),
      falseAlarm: Math.round(falseAlarm * 100),
      correctReject: Math.round(correctReject * 100),
    };
  }, [sensitivity, criterion]);

  const chart = useMemo(() => {
    const w = 560;
    const h = 230;
    const padL = 32;
    const padR = 24;
    const padT = 26;
    const padB = 34;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const minX = -3.2;
    const maxX = 5.6;
    const maxY = 0.44;

    const toX = (val: number) => padL + ((val - minX) / (maxX - minX)) * cw;
    const toY = (val: number) => padT + (1 - val / maxY) * ch;

    const noisePts: string[] = [];
    const sigPts: string[] = [];
    const faArea: string[] = [`${toX(criterion).toFixed(1)},${toY(0).toFixed(1)}`];
    const hitArea: string[] = [`${toX(criterion).toFixed(1)},${toY(0).toFixed(1)}`];

    for (let i = 0; i <= 140; i++) {
      const xVal = minX + (i / 140) * (maxX - minX);
      const nY = normalPdf(xVal, 0);
      const sY = normalPdf(xVal, sensitivity);
      noisePts.push(`${toX(xVal).toFixed(1)},${toY(nY).toFixed(1)}`);
      sigPts.push(`${toX(xVal).toFixed(1)},${toY(sY).toFixed(1)}`);
      if (xVal >= criterion) {
        faArea.push(`${toX(xVal).toFixed(1)},${toY(nY).toFixed(1)}`);
        hitArea.push(`${toX(xVal).toFixed(1)},${toY(sY).toFixed(1)}`);
      }
    }
    faArea.push(`${toX(maxX).toFixed(1)},${toY(0).toFixed(1)}`);
    hitArea.push(`${toX(maxX).toFixed(1)},${toY(0).toFixed(1)}`);

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      toX,
      toY,
      noisePath: noisePts.join(' '),
      sigPath: sigPts.join(' '),
      faArea: faArea.join(' '),
      hitArea: hitArea.join(' '),
      critX: toX(criterion),
    };
  }, [sensitivity, criterion]);

  const biasLabel =
    criterion < sensitivity * 0.42
      ? 'Liberal (prefers hits, tolerates false alarms)'
      : criterion > sensitivity * 0.62
        ? 'Conservative (avoids false alarms, tolerates misses)'
        : 'Balanced criterion';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-6">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Signal Detection Distributions</h3>
            <span className="font-sans tabular-nums text-xs tabular-nums text-[#858585]">
              d′ = {sensitivity.toFixed(1)} · c = {criterion.toFixed(1)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${chart.w} ${chart.h}`}
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Noise and signal-plus-noise normal distributions with adjustable decision criterion"
          >
            {/* Base axis */}
            <line
              x1={chart.padL}
              x2={chart.w - chart.padR}
              y1={chart.toY(0)}
              y2={chart.toY(0)}
              stroke="#333333"
              strokeWidth="1"
            />

            {/* Hit area shading */}
            <polygon points={chart.hitArea} fill="#EFEFEF" fillOpacity="0.14" />
            {/* False alarm shading */}
            <polygon points={chart.faArea} fill="#858585" fillOpacity="0.22" />

            {/* Noise curve */}
            <polyline points={chart.noisePath} fill="none" stroke="#7A7A7A" strokeWidth="1.4" strokeDasharray="4 4" />
            {/* Signal + Noise curve */}
            <polyline points={chart.sigPath} fill="none" stroke="#EFEFEF" strokeWidth="1.8" />

            {/* Decision Criterion line */}
            <line
              x1={chart.critX}
              x2={chart.critX}
              y1={chart.padT - 8}
              y2={chart.toY(0)}
              stroke="#EFEFEF"
              strokeWidth="1.5"
            />
            <text
              x={chart.critX}
              y={chart.padT - 12}
              textAnchor="middle"
              fill="#EFEFEF"
              fontSize="10"
              fontFamily="DM Sans, sans-serif"
            >
              Criterion ({criterion.toFixed(1)})
            </text>

            <text x={chart.toX(0)} y={chart.h - 10} textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Noise only
            </text>
            <text x={chart.toX(sensitivity)} y={chart.h - 10} textAnchor="middle" fill="#EFEFEF" fontSize="10" fontFamily="DM Sans, sans-serif">
              Signal + Noise
            </text>
          </svg>
        </div>

        {/* 2x2 Outcome Table */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs font-sans tabular-nums text-[#858585]">Hit Rate</div>
            <div className="font-sans tabular-nums text-2xl text-[#EFEFEF] tabular-nums mt-1">{metrics.hit}%</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs font-sans tabular-nums text-[#858585]">Miss Rate</div>
            <div className="font-sans tabular-nums text-2xl text-[#B5B5B5] tabular-nums mt-1">{metrics.miss}%</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs font-sans tabular-nums text-[#858585]">False Alarm</div>
            <div className="font-sans tabular-nums text-2xl text-[#B5B5B5] tabular-nums mt-1">{metrics.falseAlarm}%</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs font-sans tabular-nums text-[#858585]">Correct Reject</div>
            <div className="font-sans tabular-nums text-2xl text-[#EFEFEF] tabular-nums mt-1">{metrics.correctReject}%</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Perceptual vs. Decision Separation</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Signal Detection Theory separates raw sensory acuity (d′) from willingness to say “yes” under uncertainty—governing everything from radiology scans to smoke alarms and eyewitness lineups.
          </p>
        </div>

        <div className="space-y-6 pt-6 border-t border-[#222222]">
          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="sdt-d" className="text-[#EFEFEF]">Sensitivity (d′)</label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{sensitivity.toFixed(1)} SD</span>
            </div>
            <input
              id="sdt-d"
              type="range"
              min={0.4}
              max={3.6}
              step={0.1}
              value={sensitivity}
              onChange={(e) => setSensitivity(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="sdt-c" className="text-[#EFEFEF]">Decision Threshold</label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{criterion.toFixed(1)}</span>
            </div>
            <input
              id="sdt-c"
              type="range"
              min={-0.6}
              max={3.2}
              step={0.1}
              value={criterion}
              onChange={(e) => setCriterion(Number(e.target.value))}
              className="mono-slider"
            />
          </div>
        </div>

        <p className="text-xs text-[#9A9A9A] leading-relaxed pt-4 border-t border-[#222222]">
          Current posture: <span className="text-[#EFEFEF]">{biasLabel}</span>
        </p>
      </div>
    </div>
  );
}
