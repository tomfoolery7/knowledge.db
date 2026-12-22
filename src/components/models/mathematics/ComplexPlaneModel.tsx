import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function ComplexPlaneModel() {
  const [radius, setRadius] = useState(1.0);
  const [angleDeg, setAngleDeg] = useState(40);
  const [power, setPower] = useState(5);

  const theta = (angleDeg * Math.PI) / 180;
  const cx = 160;
  const cy = 140;
  const scale = 68;

  const points = useMemo(() => {
    const out: { k: number; re: number; im: number; x: number; y: number }[] = [];
    for (let k = 0; k <= power; k++) {
      const r = Math.pow(radius, k);
      const a = k * theta;
      const re = r * Math.cos(a);
      const im = r * Math.sin(a);
      out.push({ k, re, im, x: cx + re * scale, y: cy - im * scale });
    }
    return out;
  }, [radius, theta, power]);

  const last = points[points.length - 1];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Argand Plane &amp; Euler Powers · Ch. 09</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Complex Exponentiation
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums text-xs text-[#858585]">
          z^{power} ≈ <span className="text-[#EFEFEF]">{last.re.toFixed(2)} {last.im >= 0 ? '+' : '−'} {Math.abs(last.im).toFixed(2)}i</span>
        </div>
      </div>

      <MathBlock tex={`z = ${radius.toFixed(2)}\\,e^{i\\,${angleDeg}^\\circ} \\implies z^{${power}} = ${Math.pow(radius, power).toFixed(2)}\\,e^{i\\,${(angleDeg * power) % 360}^\\circ}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-3">
          <svg viewBox="0 0 320 280" className="w-full h-auto" role="img" aria-label="Complex plane exponentiation spiral">
            <line x1="16" y1={cy} x2="304" y2={cy} stroke="#262626" strokeWidth="1" />
            <line x1={cx} y1="16" x2={cx} y2="264" stroke="#262626" strokeWidth="1" />
            {/* Unit circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#303030" strokeWidth="1" strokeDasharray="3 3" />

            {/* Polyline spiral */}
            <polyline
              points={points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              fill="none"
              stroke="#7A7A7A"
              strokeWidth="1.2"
            />

            {/* Ray to final point */}
            <line x1={cx} y1={cy} x2={last.x} y2={last.y} stroke="#EFEFEF" strokeWidth="1.4" />

            {points.map((p) => (
              <g key={p.k}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={p.k === power ? 5 : p.k === 1 ? 4 : 2.5}
                  fill={p.k === power || p.k === 1 ? '#EFEFEF' : '#858585'}
                />
                {(p.k === 0 || p.k === 1 || p.k === power) && (
                  <text x={p.x + 8} y={p.y - 6} fontSize="10" fill="#EFEFEF">
                    {p.k === 0 ? '1' : p.k === 1 ? 'z' : `z^${p.k}`}
                  </text>
                )}
              </g>
            ))}

            <text x="298" y={cy - 6} textAnchor="end" fontSize="10" fill="#7A7A7A">Re</text>
            <text x={cx + 8} y="24" fontSize="10" fill="#7A7A7A">Im</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-4 text-xs text-[#A8A8A8]">
            <label className="block space-y-1.5">
              <div className="flex justify-between tabular-nums"><span>Modulus |z|</span><span className="text-[#EFEFEF]">{radius.toFixed(2)}</span></div>
              <input type="range" min={0.6} max={1.2} step={0.02} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="mono-slider" />
            </label>
            <label className="block space-y-1.5">
              <div className="flex justify-between tabular-nums"><span>Argument θ</span><span className="text-[#EFEFEF]">{angleDeg}°</span></div>
              <input type="range" min={10} max={180} step={5} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="mono-slider" />
            </label>
            <label className="block space-y-1.5">
              <div className="flex justify-between tabular-nums"><span>Exponent n</span><span className="text-[#EFEFEF]">{power}</span></div>
              <input type="range" min={1} max={10} step={1} value={power} onChange={(e) => setPower(Number(e.target.value))} className="mono-slider" />
            </label>
          </div>
          <p className="text-xs text-[#858585] leading-relaxed">
            Multiplying by <em>z</em> rotates every vector by <em>θ</em> and stretches its length by |<em>z</em>|. When |<em>z</em>| = 1, powers orbit strictly on the unit circle; |<em>z</em>| &lt; 1 spirals inward; |<em>z</em>| &gt; 1 spirals outward.
          </p>
        </div>
      </div>
    </div>
  );
}
