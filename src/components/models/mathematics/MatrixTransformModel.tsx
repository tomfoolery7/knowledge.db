import { useState } from 'react';
import { MathBlock } from '../../MathText';

const PRESETS: { label: string; m: [number, number, number, number] }[] = [
  { label: 'Identity', m: [1, 0, 0, 1] },
  { label: 'Shear', m: [1, 0.8, 0, 1] },
  { label: 'Rotate 45°', m: [0.71, -0.71, 0.71, 0.71] },
  { label: 'Scale', m: [1.5, 0, 0, 0.7] },
  { label: 'Reflect', m: [0, 1, 1, 0] },
  { label: 'Singular', m: [1, 0.5, 1, 0.5] },
];

export function MatrixTransformModel() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0.8);
  const [c, setC] = useState(0);
  const [d, setD] = useState(1);

  const det = a * d - b * c;
  const trace = a + d;
  const disc = trace * trace - 4 * det;
  const eigenText =
    disc >= 0
      ? `\\lambda_1 = ${((trace + Math.sqrt(disc)) / 2).toFixed(2)},\\; \\lambda_2 = ${((trace - Math.sqrt(disc)) / 2).toFixed(2)}`
      : `\\lambda = ${(trace / 2).toFixed(2)} \\pm ${(Math.sqrt(-disc) / 2).toFixed(2)}i`;

  const cx = 180;
  const cy = 140;
  const scale = 42;
  const mapPt = (x: number, y: number) => [
    cx + (a * x + b * y) * scale,
    cy - (c * x + d * y) * scale,
  ];

  const gridLines: number[] = [-3, -2, -1, 0, 1, 2, 3];
  const [p00x, p00y] = mapPt(0, 0);
  const [p10x, p10y] = mapPt(1, 0);
  const [p11x, p11y] = mapPt(1, 1);
  const [p01x, p01y] = mapPt(0, 1);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">2×2 Linear Map · Ch. 04</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Matrix Transformation
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Determinant (Area Scale)</div>
          <div className="text-lg font-medium text-[#EFEFEF]">{det.toFixed(2)}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setA(p.m[0]);
              setB(p.m[1]);
              setC(p.m[2]);
              setD(p.m[3]);
            }}
            className="px-3 py-1.5 text-xs border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] hover:border-[#555555] transition-colors cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-3">
          <svg viewBox="0 0 360 280" className="w-full h-auto" role="img" aria-label="2D linear transformation grid">
            <defs>
              <marker id="mat-arrow-hi" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="#EFEFEF" />
              </marker>
              <marker id="mat-arrow-mid" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="#9A9A9A" />
              </marker>
            </defs>

            {/* Reference faint axes */}
            <line x1="10" y1={cy} x2="350" y2={cy} stroke="#1B1B1B" strokeWidth="1" />
            <line x1={cx} y1="10" x2={cx} y2="270" stroke="#1B1B1B" strokeWidth="1" />

            {/* Transformed grid lines */}
            {gridLines.map((k) => {
              const [vx1, vy1] = mapPt(k, -3);
              const [vx2, vy2] = mapPt(k, 3);
              const [hx1, hy1] = mapPt(-3, k);
              const [hx2, hy2] = mapPt(3, k);
              return (
                <g key={k}>
                  <line x1={vx1} y1={vy1} x2={vx2} y2={vy2} stroke={k === 0 ? '#444444' : '#242424'} strokeWidth="1" />
                  <line x1={hx1} y1={hy1} x2={hx2} y2={hy2} stroke={k === 0 ? '#444444' : '#242424'} strokeWidth="1" />
                </g>
              );
            })}

            {/* Transformed unit square */}
            <polygon
              points={`${p00x},${p00y} ${p10x},${p10y} ${p11x},${p11y} ${p01x},${p01y}`}
              fill="#EFEFEF"
              fillOpacity={Math.abs(det) < 0.02 ? 0.05 : 0.14}
              stroke="#7A7A7A"
              strokeWidth="1"
            />

            {/* Basis vectors */}
            <line x1={p00x} y1={p00y} x2={p10x} y2={p10y} stroke="#EFEFEF" strokeWidth="2" markerEnd="url(#mat-arrow-hi)" />
            <line x1={p00x} y1={p00y} x2={p01x} y2={p01y} stroke="#9A9A9A" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#mat-arrow-mid)" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <MathBlock tex={`A = \\begin{bmatrix} ${a.toFixed(2)} & ${b.toFixed(2)} \\\\ ${c.toFixed(2)} & ${d.toFixed(2)} \\end{bmatrix}, \\quad ${eigenText}`} />

          <div className="grid grid-cols-2 gap-4 text-xs text-[#A8A8A8]">
            {[
              { label: 'a (1,1)', val: a, set: setA },
              { label: 'b (1,2)', val: b, set: setB },
              { label: 'c (2,1)', val: c, set: setC },
              { label: 'd (2,2)', val: d, set: setD },
            ].map((s) => (
              <label key={s.label} className="space-y-1.5">
                <div className="flex justify-between tabular-nums">
                  <span>{s.label}</span>
                  <span className="text-[#EFEFEF]">{s.val.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  step={0.05}
                  value={s.val}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="mono-slider"
                />
              </label>
            ))}
          </div>

          <p className="text-xs text-[#858585] leading-relaxed tabular-nums">
            {Math.abs(det) < 0.02
              ? 'Singular matrix (rank < 2): unit square collapses onto a line or origin.'
              : det < 0
                ? `Orientation reversed; signed area scales by ${det.toFixed(2)}.`
                : `Orientation preserved; unit square area scales by ${det.toFixed(2)}.`}
          </p>
        </div>
      </div>
    </div>
  );
}
