import { useMemo, useState } from 'react';

interface Pt {
  x: number;
  y: number;
}

const TRUE_FN = (x: number) => Math.sin(x * Math.PI);

// Deterministic pseudo-noise samples so curves update cleanly across degrees
const TRAIN_NOISE = [0.22, -0.18, 0.27, -0.14, -0.25, 0.16, 0.21, -0.26, 0.12, -0.19, 0.24, -0.11];
const TEST_NOISE = [-0.15, 0.2, -0.22, 0.18, 0.14, -0.24, -0.1, 0.25, -0.17, 0.19, -0.13, 0.21];

const TRAIN_PTS: Pt[] = TRAIN_NOISE.map((eps, i) => {
  const x = -0.92 + (i / (TRAIN_NOISE.length - 1)) * 1.84;
  return { x, y: TRUE_FN(x) + eps };
});

const TEST_PTS: Pt[] = TEST_NOISE.map((eps, i) => {
  const x = -0.84 + (i / (TEST_NOISE.length - 1)) * 1.68;
  return { x, y: TRUE_FN(x) + eps };
});

// Solve normal equations (X^T X + lambda I) w = X^T y via Gaussian elimination
function fitPoly(pts: Pt[], degree: number, ridge = 1e-6): number[] {
  const m = degree + 1;
  const A: number[][] = Array.from({ length: m }, () => Array(m).fill(0));
  const b: number[] = Array(m).fill(0);

  for (const p of pts) {
    const pows: number[] = [1];
    for (let d = 1; d < 2 * m; d++) pows.push(pows[d - 1] * p.x);
    for (let i = 0; i < m; i++) {
      b[i] += pows[i] * p.y;
      for (let j = 0; j < m; j++) A[i][j] += pows[i + j];
    }
  }
  for (let i = 1; i < m; i++) A[i][i] += ridge;

  // Augmented matrix elimination with partial pivoting
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < m; col++) {
    let pivot = col;
    for (let r = col + 1; r < m; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const diag = M[col][col] || 1e-12;
    for (let c = col; c <= m; c++) M[col][c] /= diag;
    for (let r = 0; r < m; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let c = col; c <= m; c++) M[r][c] -= factor * M[col][c];
    }
  }
  return M.map((row) => row[m]);
}

function evalPoly(coeffs: number[], x: number): number {
  let acc = 0;
  let xp = 1;
  for (const c of coeffs) {
    acc += c * xp;
    xp *= x;
  }
  return acc;
}

function mse(pts: Pt[], coeffs: number[]): number {
  return pts.reduce((sum, p) => sum + (evalPoly(coeffs, p.x) - p.y) ** 2, 0) / pts.length;
}

export function BiasVarianceModel() {
  const [degree, setDegree] = useState(3);
  const [showTest, setShowTest] = useState(true);

  const data = useMemo(() => {
    const coeffsByDeg = Array.from({ length: 11 }, (_, d) => fitPoly(TRAIN_PTS, d, d >= 8 ? 1e-5 : 1e-6));
    const errors = coeffsByDeg.map((c, d) => ({
      d,
      train: mse(TRAIN_PTS, c),
      test: Math.min(2.4, mse(TEST_PTS, c)),
    }));

    const activeCoeffs = coeffsByDeg[degree];
    const activeErr = errors[degree];

    // Main fit plot dims
    const w = 560;
    const h = 190;
    const padL = 40;
    const padR = 16;
    const padT = 14;
    const padB = 26;
    const cw = w - padL - padR;
    const ch = h - padT - padB;
    const mapX = (x: number) => padL + ((x + 1) / 2) * cw;
    const mapY = (y: number) => padT + ((1.7 - Math.max(-1.7, Math.min(1.7, y))) / 3.4) * ch;

    const samples = 80;
    const truePath = Array.from({ length: samples + 1 }, (_, i) => {
      const x = -1 + (2 * i) / samples;
      return `${mapX(x).toFixed(1)},${mapY(TRUE_FN(x)).toFixed(1)}`;
    }).join(' ');

    const fitPath = Array.from({ length: samples + 1 }, (_, i) => {
      const x = -1 + (2 * i) / samples;
      return `${mapX(x).toFixed(1)},${mapY(evalPoly(activeCoeffs, x)).toFixed(1)}`;
    }).join(' ');

    // Error U-curve dims
    const eh = 122;
    const ePadL = 40;
    const ePadR = 16;
    const ePadT = 14;
    const ePadB = 24;
    const ecw = w - ePadL - ePadR;
    const ech = eh - ePadT - ePadB;
    const maxErr = Math.max(0.9, ...errors.map((e) => e.test));
    const emapX = (d: number) => ePadL + (d / 10) * ecw;
    const emapY = (v: number) => ePadT + (1 - Math.min(1, v / maxErr)) * ech;

    const trainErrPath = errors.map((e) => `${emapX(e.d).toFixed(1)},${emapY(e.train).toFixed(1)}`).join(' ');
    const testErrPath = errors.map((e) => `${emapX(e.d).toFixed(1)},${emapY(e.test).toFixed(1)}`).join(' ');

    const bestTest = errors.reduce((best, cur) => (cur.test < best.test ? cur : best), errors[0]);
    const regime =
      degree <= 1 ? 'Underfitting (High Bias)' : degree <= 4 ? 'Balanced Fit' : 'Overfitting (High Variance)';

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      cw,
      ch,
      truePath,
      fitPath,
      mapX,
      mapY,
      eh,
      ePadL,
      ePadR,
      ePadT,
      ePadB,
      ecw,
      ech,
      emapX,
      emapY,
      trainErrPath,
      testErrPath,
      activeErr,
      bestTest,
      regime,
    };
  }, [degree]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Bias–Variance Trade-Off</h3>
            <span className="font-sans tabular-nums text-xs text-[#9A9A9A]">
              Degree {degree} · {data.regime}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${data.w} ${data.h}`}
            className="w-full h-auto"
            role="img"
            aria-label="Polynomial regression curve of chosen degree fitted to noisy sine wave training points"
          >
            <line x1={data.padL} x2={data.w - data.padR} y1={data.mapY(0)} y2={data.mapY(0)} stroke="#1D1D1D" strokeWidth="1" />
            <line x1={data.padL} x2={data.padL} y1={data.padT} y2={data.h - data.padB} stroke="#333333" strokeWidth="1" />
            <line x1={data.padL} x2={data.w - data.padR} y1={data.h - data.padB} y2={data.h - data.padB} stroke="#333333" strokeWidth="1" />

            {/* True sine wave */}
            <polyline points={data.truePath} fill="none" stroke="#858585" strokeWidth="1.2" strokeDasharray="4 3" />
            {/* Fitted polynomial */}
            <polyline points={data.fitPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />

            {/* Test points */}
            {showTest &&
              TEST_PTS.map((p, i) => (
                <circle
                  key={`te-${i}`}
                  cx={data.mapX(p.x)}
                  cy={data.mapY(p.y)}
                  r="3.2"
                  fill="#0D0D0D"
                  stroke="#9A9A9A"
                  strokeWidth="1.3"
                />
              ))}

            {/* Training points */}
            {TRAIN_PTS.map((p, i) => (
              <circle key={`tr-${i}`} cx={data.mapX(p.x)} cy={data.mapY(p.y)} r="3.4" fill="#EFEFEF" />
            ))}

            <text x={data.padL - 8} y={data.mapY(1) + 3} textAnchor="end" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              1
            </text>
            <text x={data.padL - 8} y={data.mapY(0) + 3} textAnchor="end" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              0
            </text>
            <text x={data.padL - 8} y={data.mapY(-1) + 3} textAnchor="end" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              -1
            </text>
            <text x={data.padL} y={data.h - 8} fill="#858585" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              Solid dots: train · Hollow: test · Dashed: true sin(πx)
            </text>
          </svg>

          <div className="pt-4 border-t border-[#1E1E1E]">
            <svg
              viewBox={`0 0 ${data.w} ${data.eh}`}
              className="w-full h-auto"
              role="img"
              aria-label="Training and test mean squared error across polynomial degrees 0 to 10"
            >
              <line x1={data.ePadL} x2={data.ePadL} y1={data.ePadT} y2={data.eh - data.ePadB} stroke="#333333" strokeWidth="1" />
              <line x1={data.ePadL} x2={data.w - data.ePadR} y1={data.eh - data.ePadB} y2={data.eh - data.ePadB} stroke="#333333" strokeWidth="1" />

              <polyline points={data.trainErrPath} fill="none" stroke="#858585" strokeWidth="1.4" strokeDasharray="3 3" />
              <polyline points={data.testErrPath} fill="none" stroke="#EFEFEF" strokeWidth="1.8" />

              {/* Current degree marker */}
              <line
                x1={data.emapX(degree)}
                x2={data.emapX(degree)}
                y1={data.ePadT}
                y2={data.eh - data.ePadB}
                stroke="#555555"
                strokeWidth="1"
              />
              <circle cx={data.emapX(degree)} cy={data.emapY(data.activeErr.test)} r="3.8" fill="#EFEFEF" />
              <circle cx={data.emapX(degree)} cy={data.emapY(data.activeErr.train)} r="3" fill="#0D0D0D" stroke="#858585" strokeWidth="1.5" />

              {[0, 2, 4, 6, 8, 10].map((d) => (
                <text key={d} x={data.emapX(d)} y={data.eh - 8} textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
                  {d}
                </text>
              ))}
              <text x={data.ePadL - 8} y={data.ePadT + 6} textAnchor="end" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
                MSE
              </text>
              <text x={data.w - data.ePadR} y={data.ePadT + 6} textAnchor="end" fill="#9A9A9A" fontSize="9" fontFamily="DM Sans, sans-serif">
                Solid: Test MSE · Dashed: Train MSE
              </text>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Train MSE</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{data.activeErr.train.toFixed(3)}</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Test MSE</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{data.activeErr.test.toFixed(3)}</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Best Test Degree</div>
            <div className="text-sm font-medium text-[#B5B5B5] tabular-nums mt-0.5">
              d = {data.bestTest.d} ({data.bestTest.test.toFixed(3)})
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs text-[#858585] mb-2">Model Complexity</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Training error falls monotonically as polynomial degree rises, while test error forms a U-curve when the model memorizes noise.
          </p>
        </div>

        <div className="space-y-5 pt-5 border-t border-[#222222]">
          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="bv-degree" className="text-[#EFEFEF]">Polynomial Degree (d)</label>
              <span className="tabular-nums text-[#B5B5B5]">{degree}</span>
            </div>
            <input
              id="bv-degree"
              type="range"
              min={0}
              max={10}
              value={degree}
              onChange={(e) => setDegree(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <span className="text-xs text-[#EFEFEF] block mb-2.5">Held-Out Test Points</span>
            <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
              <button
                type="button"
                onClick={() => setShowTest(true)}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  showTest ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                Visible
              </button>
              <button
                type="button"
                onClick={() => setShowTest(false)}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  !showTest ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                Hidden
              </button>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#222222] text-xs text-[#9A9A9A] leading-relaxed">
          Total expected error decomposes into Bias² + Variance + irreducible noise. Regularization and cross-validation keep capacity near the minimum of the test curve.
        </div>
      </div>
    </div>
  );
}
