import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

const G = 9.81;

export function BrachistochroneModel() {
  const [dropHeight, setDropHeight] = useState(2.0);
  const [span, setSpan] = useState(4.0);
  const [progress, setProgress] = useState(0.55);

  const data = useMemo(() => {
    const N = 120;

    // Solve cycloid endpoint parameter theta_1 matching ratio span / dropHeight
    let lo = 0.05;
    let hi = Math.PI * 1.98;
    const ratio = span / dropHeight;
    for (let it = 0; it < 50; it++) {
      const mid = (lo + hi) / 2;
      const val = (mid - Math.sin(mid)) / (1 - Math.cos(mid));
      if (val < ratio) lo = mid;
      else hi = mid;
    }
    const th1 = (lo + hi) / 2;
    const R = dropHeight / (1 - Math.cos(th1));

    const timeAlong = (pts: { x: number; y: number }[]) => {
      let t = 0;
      for (let i = 1; i < pts.length; i++) {
        const dx = pts[i].x - pts[i - 1].x;
        const dy = pts[i].y - pts[i - 1].y;
        const ds = Math.hypot(dx, dy);
        const yAvg = Math.max(1e-4, 0.5 * (pts[i].y + pts[i - 1].y));
        t += ds / Math.sqrt(2 * G * yAvg);
      }
      return t;
    };

    const linePts = Array.from({ length: N + 1 }, (_, i) => {
      const u = i / N;
      return { x: u * span, y: u * dropHeight };
    });
    const parabolaPts = Array.from({ length: N + 1 }, (_, i) => {
      const u = i / N;
      return { x: u * span, y: dropHeight * (1 - (1 - u) * (1 - u)) };
    });
    const cycloidPts = Array.from({ length: N + 1 }, (_, i) => {
      const th = (i / N) * th1;
      return { x: R * (th - Math.sin(th)), y: R * (1 - Math.cos(th)) };
    });

    const tLine = timeAlong(linePts);
    const tPara = timeAlong(parabolaPts);
    const tCycl = Math.sqrt(R / G) * th1;

    const pointAtTime = (pts: { x: number; y: number }[], targetT: number) => {
      let t = 0;
      for (let i = 1; i < pts.length; i++) {
        const ds = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
        const yAvg = Math.max(1e-4, 0.5 * (pts[i].y + pts[i - 1].y));
        const dt = ds / Math.sqrt(2 * G * yAvg);
        if (t + dt >= targetT) return pts[i];
        t += dt;
      }
      return pts[pts.length - 1];
    };

    const curT = progress * tLine;
    return {
      linePts,
      parabolaPts,
      cycloidPts,
      tLine,
      tPara,
      tCycl,
      maxY: Math.max(dropHeight, ...cycloidPts.map((p) => p.y)) * 1.08,
      beadLine: pointAtTime(linePts, curT),
      beadPara: pointAtTime(parabolaPts, curT),
      beadCycl: pointAtTime(cycloidPts, curT),
    };
  }, [dropHeight, span, progress]);

  const W = 540;
  const H = 260;
  const pad = 28;
  const toSvg = (p: { x: number; y: number }) => ({
    sx: pad + (p.x / span) * (W - 2 * pad),
    sy: pad + (p.y / data.maxY) * (H - 2 * pad),
  });
  const toPath = (pts: { x: number; y: number }[]) =>
    pts
      .map((p, i) => {
        const { sx, sy } = toSvg(p);
        return `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Calculus of Variations · Ch. 20</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Brachistochrone Descent Comparison
          </h2>
        </div>
        <div className="text-right text-xs tabular-nums text-[#A8A8A8]">
          <p>Fastest path: <strong className="text-[#EFEFEF]">Cycloid ({data.tCycl.toFixed(3)} s)</strong></p>
          <p>vs. Line {data.tLine.toFixed(3)} s · Parabola {data.tPara.toFixed(3)} s</p>
        </div>
      </div>

      <div className="border border-[#1E1E1E] bg-[#080808] p-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Brachistochrone path comparison">
          <path d={toPath(data.linePts)} fill="none" stroke="#555555" strokeWidth="1.2" strokeDasharray="4 3" />
          <path d={toPath(data.parabolaPts)} fill="none" stroke="#9A9A9A" strokeWidth="1.5" />
          <path d={toPath(data.cycloidPts)} fill="none" stroke="#EFEFEF" strokeWidth="2.2" />

          <circle cx={toSvg(data.beadLine).sx} cy={toSvg(data.beadLine).sy} r="4" fill="#555555" />
          <circle cx={toSvg(data.beadPara).sx} cy={toSvg(data.beadPara).sy} r="4.5" fill="#9A9A9A" />
          <circle cx={toSvg(data.beadCycl).sx} cy={toSvg(data.beadCycl).sy} r="5.5" fill="#EFEFEF" stroke="#080808" strokeWidth="1.5" />

          <circle cx={toSvg({ x: 0, y: 0 }).sx} cy={toSvg({ x: 0, y: 0 }).sy} r="3" fill="#EFEFEF" />
          <circle cx={toSvg({ x: span, y: dropHeight }).sx} cy={toSvg({ x: span, y: dropHeight }).sy} r="3" fill="#EFEFEF" />
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Drop Δy (m)</span><span className="text-[#EFEFEF]">{dropHeight.toFixed(1)}</span>
          </div>
          <input type="range" min="1" max="4" step="0.1" value={dropHeight} onChange={(e) => setDropHeight(Number(e.target.value))} className="mono-slider" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Horizontal Δx (m)</span><span className="text-[#EFEFEF]">{span.toFixed(1)}</span>
          </div>
          <input type="range" min="1.5" max="8" step="0.1" value={span} onChange={(e) => setSpan(Number(e.target.value))} className="mono-slider" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Race progress</span><span className="text-[#EFEFEF]">{Math.round(progress * 100)}%</span>
          </div>
          <input type="range" min="0" max="1" step="0.01" value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="mono-slider" />
        </div>
      </div>

      <p className="text-xs text-[#858585] border-t border-[#1E1E1E] pt-3">
        <MathText text="Solid: cycloid (Beltrami optimal curve, may dip *below* the target endpoint when $\\Delta x / \\Delta y > \\pi/2$). Gray: concave parabola. Dashed: straight line." />
      </p>
    </div>
  );
}
