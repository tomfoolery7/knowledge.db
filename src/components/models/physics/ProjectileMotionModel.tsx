import { useMemo, useState } from 'react';
import { MathBlock, MathText } from '../../MathText';

const G = 9.81;

export function ProjectileMotionModel() {
  const [speed, setSpeed] = useState(28);
  const [angleDeg, setAngleDeg] = useState(45);

  const rad = (angleDeg * Math.PI) / 180;
  const vx = speed * Math.cos(rad);
  const vy = speed * Math.sin(rad);
  const flightTime = (2 * vy) / G;
  const range = vx * flightTime;
  const maxHeight = (vy * vy) / (2 * G);

  const w = 440;
  const h = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xMax = 165;
  const yMax = 85;

  const toX = (x: number) => padL + (x / xMax) * plotW;
  const toY = (y: number) => padT + (1 - y / yMax) * plotH;

  const arcPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * flightTime;
      const x = vx * t;
      const y = Math.max(0, vy * t - 0.5 * G * t * t);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(2)} ${toY(y).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [vx, vy, flightTime]);

  const refPath = useMemo(() => {
    const r45 = Math.PI / 4;
    const vx45 = speed * Math.cos(r45);
    const vy45 = speed * Math.sin(r45);
    const t45 = (2 * vy45) / G;
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * t45;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(vx45 * t).toFixed(2)} ${toY(Math.max(0, vy45 * t - 0.5 * G * t * t)).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [speed]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">2D Ballistics in Vacuum · Ch. 01</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Projectile Trajectory
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Horizontal Range</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{range.toFixed(1)} m</div>
        </div>
      </div>

      <MathBlock tex={`R = \\frac{v_0^2 \\sin(2\\theta)}{g} = ${range.toFixed(1)}\\,\\text{m}, \\qquad H_{\\max} = \\frac{v_0^2 \\sin^2\\theta}{2g} = ${maxHeight.toFixed(1)}\\,\\text{m}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Parabolic projectile motion trajectory">
            {[0, 20, 40, 60, 80].map((yv) => (
              <g key={`y-${yv}`}>
                <line x1={padL} y1={toY(yv)} x2={w - padR} y2={toY(yv)} stroke="#161616" strokeWidth="1" />
                <text x={padL - 8} y={toY(yv) + 3.5} textAnchor="end" fontSize="9.5" fill="#7A7A7A">{yv}m</text>
              </g>
            ))}
            {[0, 40, 80, 120, 160].map((xv) => (
              <text key={`x-${xv}`} x={toX(xv)} y={h - padB + 15} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">{xv}m</text>
            ))}
            <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="#3A3A3A" strokeWidth="1" />
            <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="#3A3A3A" strokeWidth="1" />
            <path d={refPath} fill="none" stroke="#5A5A5A" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d={arcPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <circle cx={toX(range / 2)} cy={toY(maxHeight)} r="3.5" fill="#080808" stroke="#EFEFEF" strokeWidth="1.5" />
            <circle cx={toX(range)} cy={toY(0)} r="3.5" fill="#EFEFEF" />
          </svg>
          <p className="text-[11px] text-[#7A7A7A] mt-2 px-1">
            Dashed curve shows the optimal <MathText text="$45^\circ$" /> range envelope at the same launch speed.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Initial Speed v₀</span><span className="text-[#EFEFEF]">{speed} m/s</span></div>
            <input type="range" min={10} max={40} step={1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Launch Angle θ</span><span className="text-[#EFEFEF]">{angleDeg}°</span></div>
            <input type="range" min={10} max={85} step={1} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[#1E1E1E] text-xs tabular-nums">
            <div><div className="text-[#7A7A7A]">Apex</div><div className="text-[#EFEFEF] text-base font-medium">{maxHeight.toFixed(1)} m</div></div>
            <div><div className="text-[#7A7A7A]">Flight</div><div className="text-[#B5B5B5] text-base font-medium">{flightTime.toFixed(2)} s</div></div>
            <div><div className="text-[#7A7A7A]">vx / vy</div><div className="text-[#858585] text-sm font-medium mt-0.5">{vx.toFixed(1)} / {vy.toFixed(1)}</div></div>
          </div>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Complementary angles (e.g., <MathText text="$30^\circ$" /> and <MathText text="$60^\circ$" />) hit the exact same flat-ground range because <MathText text="$\sin(2\theta)$" /> is symmetric around <MathText text="$45^\circ$" />.
          </p>
        </div>
      </div>
    </div>
  );
}
