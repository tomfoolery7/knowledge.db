import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

interface Point {
  x: number;
  y: number;
}

function solveCurveBranches(a: number, b: number) {
  const xMin = -3.2;
  const xMax = 3.2;
  const steps = 260;
  const segments: { upper: Point[]; lower: Point[] }[] = [];
  let current: { upper: Point[]; lower: Point[] } | null = null;

  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin);
    const rhs = x * x * x + a * x + b;
    if (rhs >= 0) {
      const y = Math.sqrt(rhs);
      if (!current) {
        current = { upper: [], lower: [] };
        segments.push(current);
      }
      current.upper.push({ x, y });
      current.lower.push({ x, y: -y });
    } else {
      current = null;
    }
  }
  return segments;
}

export function EllipticCurveModel() {
  const [a, setA] = useState(-1);
  const [b, setB] = useState(1);
  const [px, setPx] = useState(-0.9);
  const [qx, setQx] = useState(0.5);

  const disc = -16 * (4 * a * a * a + 27 * b * b);
  const singular = Math.abs(disc) < 0.05;

  const { segments, p, q, rRefl, rThird, mLine } = useMemo(() => {
    const segs = solveCurveBranches(a, b);
    const prhs = px * px * px + a * px + b;
    const qrhs = qx * qx * qx + a * qx + b;
    const ptP: Point | null = prhs >= 0 ? { x: px, y: Math.sqrt(prhs) } : null;
    const ptQ: Point | null = qrhs >= 0 ? { x: qx, y: Math.sqrt(qrhs) } : null;

    let third: Point | null = null;
    let sum: Point | null = null;
    let m: number | null = null;

    if (ptP && ptQ) {
      if (Math.abs(ptP.x - ptQ.x) < 0.04) {
        if (Math.abs(ptP.y) > 0.02) {
          m = (3 * ptP.x * ptP.x + a) / (2 * ptP.y);
          const x3 = m * m - 2 * ptP.x;
          const y3 = m * (x3 - ptP.x) + ptP.y;
          third = { x: x3, y: y3 };
          sum = { x: x3, y: -y3 };
        }
      } else {
        m = (ptQ.y - ptP.y) / (ptQ.x - ptP.x);
        const x3 = m * m - ptP.x - ptQ.x;
        const y3 = m * (x3 - ptP.x) + ptP.y;
        third = { x: x3, y: y3 };
        sum = { x: x3, y: -y3 };
      }
    }

    return { segments: segs, p: ptP, q: ptQ, rThird: third, rRefl: sum, mLine: m };
  }, [a, b, px, qx]);

  const W = 540;
  const H = 310;
  const toSvg = (pt: Point) => ({
    sx: W / 2 + pt.x * 78,
    sy: H / 2 - pt.y * 44,
  });

  const pathFor = (pts: Point[]) =>
    pts
      .map((pt, i) => {
        const { sx, sy } = toSvg(pt);
        return `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
      })
      .join(' ');

  const lineEndpoints = (() => {
    if (!p || mLine === null) return null;
    const x1 = -3.4;
    const x2 = 3.4;
    const y1 = mLine * (x1 - p.x) + p.y;
    const y2 = mLine * (x2 - p.x) + p.y;
    return { a: toSvg({ x: x1, y: y1 }), b: toSvg({ x: x2, y: y2 }) };
  })();

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Weierstrass Cubic · Ch. 15</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Elliptic Curve Group Law
          </h2>
        </div>
        <div className="text-right text-xs tabular-nums">
          <p className="text-[#7A7A7A]">Discriminant Δ = −16(4a³ + 27b²)</p>
          <p className={`font-medium ${singular ? 'text-[#B5B5B5]' : 'text-[#EFEFEF]'}`}>
            {disc.toFixed(1)} {singular ? '(Singular!)' : '(Smooth)'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 border border-[#1E1E1E] bg-[#080808] p-3 overflow-hidden">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Elliptic curve chord and tangent addition">
            <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="#242424" strokeWidth="1" />
            <line x1={W / 2} y1="0" x2={W / 2} y2={H} stroke="#242424" strokeWidth="1" />
            {segments.map((seg, i) => (
              <g key={i}>
                <path d={pathFor(seg.upper)} fill="none" stroke="#EFEFEF" strokeWidth="2" />
                <path d={pathFor(seg.lower)} fill="none" stroke="#EFEFEF" strokeWidth="2" />
              </g>
            ))}
            {lineEndpoints && (
              <line
                x1={lineEndpoints.a.sx}
                y1={lineEndpoints.a.sy}
                x2={lineEndpoints.b.sx}
                y2={lineEndpoints.b.sy}
                stroke="#7A7A7A"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            )}
            {rThird && rRefl && (
              <line
                x1={toSvg(rThird).sx}
                y1={toSvg(rThird).sy}
                x2={toSvg(rRefl).sx}
                y2={toSvg(rRefl).sy}
                stroke="#9A9A9A"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            )}
            {p && (
              <g>
                <circle cx={toSvg(p).sx} cy={toSvg(p).sy} r="4.5" fill="#EFEFEF" />
                <text x={toSvg(p).sx - 10} y={toSvg(p).sy - 8} fontSize="10" fill="#EFEFEF">P</text>
              </g>
            )}
            {q && (
              <g>
                <circle cx={toSvg(q).sx} cy={toSvg(q).sy} r="4.5" fill="#EFEFEF" />
                <text x={toSvg(q).sx + 8} y={toSvg(q).sy - 8} fontSize="10" fill="#EFEFEF">Q</text>
              </g>
            )}
            {rThird && (
              <g>
                <circle cx={toSvg(rThird).sx} cy={toSvg(rThird).sy} r="4" fill="#080808" stroke="#9A9A9A" strokeWidth="1.5" />
                <text x={toSvg(rThird).sx + 7} y={toSvg(rThird).sy - 6} fontSize="9" fill="#9A9A9A">R</text>
              </g>
            )}
            {rRefl && (
              <g>
                <circle cx={toSvg(rRefl).sx} cy={toSvg(rRefl).sy} r="5" fill="#EFEFEF" stroke="#080808" strokeWidth="1.5" />
                <text x={toSvg(rRefl).sx + 8} y={toSvg(rRefl).sy + 12} fontSize="10" fill="#EFEFEF" fontWeight="600">P+Q</text>
              </g>
            )}
          </svg>
        </div>

        <div className="lg:col-span-4 space-y-5 text-xs">
          <div className="space-y-2">
            <div className="flex justify-between tabular-nums text-[#A8A8A8]">
              <span>Coefficient a</span><span className="text-[#EFEFEF]">{a.toFixed(1)}</span>
            </div>
            <input type="range" min="-3" max="2" step="0.1" value={a} onChange={(e) => setA(Number(e.target.value))} className="mono-slider" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between tabular-nums text-[#A8A8A8]">
              <span>Coefficient b</span><span className="text-[#EFEFEF]">{b.toFixed(1)}</span>
            </div>
            <input type="range" min="-2" max="3" step="0.1" value={b} onChange={(e) => setB(Number(e.target.value))} className="mono-slider" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between tabular-nums text-[#A8A8A8]">
              <span>Point P (x-coord)</span><span className="text-[#EFEFEF]">{px.toFixed(2)}</span>
            </div>
            <input type="range" min="-2" max="1.6" step="0.05" value={px} onChange={(e) => setPx(Number(e.target.value))} className="mono-slider" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between tabular-nums text-[#A8A8A8]">
              <span>Point Q (x-coord)</span><span className="text-[#EFEFEF]">{qx.toFixed(2)}</span>
            </div>
            <input type="range" min="-2" max="1.6" step="0.05" value={qx} onChange={(e) => setQx(Number(e.target.value))} className="mono-slider" />
          </div>
          <div className="border-t border-[#1E1E1E] pt-3 space-y-1.5 text-[#A8A8A8] tabular-nums">
            <p><MathText text={`Curve: $y^2 = x^3 ${a >= 0 ? '+' : ''}${a.toFixed(1)}x ${b >= 0 ? '+' : ''}${b.toFixed(1)}$`} /></p>
            <p>P: {p ? `(${p.x.toFixed(2)}, ${p.y.toFixed(2)})` : 'off curve'}</p>
            <p>Q: {q ? `(${q.x.toFixed(2)}, ${q.y.toFixed(2)})` : 'off curve'}</p>
            <p className="text-[#EFEFEF]">P + Q: {rRefl ? `(${rRefl.x.toFixed(2)}, ${rRefl.y.toFixed(2)})` : '—'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
