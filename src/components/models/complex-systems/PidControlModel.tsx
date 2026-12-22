import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

interface SimMetrics {
  points: { t: number; y: number }[];
  overshootPct: number;
  steadyStateError: number;
  settlingTime: number | null;
}

function simulatePid(kp: number, ki: number, kd: number): SimMetrics {
  const dt = 0.04;
  const totalTime = 12;
  const steps = Math.floor(totalTime / dt);
  const setpoint = 1;

  // Second-order plant: y'' + 1.2 y' + 1.0 y = u
  let y = 0;
  let v = 0;
  let integral = 0;
  let prevError = setpoint;
  let maxY = 0;

  const points: { t: number; y: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    points.push({ t, y });
    if (y > maxY) maxY = y;

    const err = setpoint - y;
    integral += err * dt;
    integral = Math.max(-10, Math.min(10, integral));
    const deriv = (err - prevError) / dt;
    prevError = err;

    const u = Math.max(-18, Math.min(18, kp * err + ki * integral + kd * deriv));
    const acc = u - 1.2 * v - y;
    v += acc * dt;
    y += v * dt;
    y = Math.max(-0.5, Math.min(2.2, y));
  }

  let settlingTime: number | null = null;
  for (let i = points.length - 1; i >= 0; i--) {
    if (Math.abs(points[i].y - setpoint) > 0.05) {
      settlingTime = i === points.length - 1 ? null : points[i].t;
      break;
    }
  }
  if (settlingTime === null && Math.abs(points[points.length - 1].y - setpoint) <= 0.05) {
    settlingTime = 0;
  }

  const overshootPct = Math.max(0, (maxY - setpoint) * 100);
  const steadyStateError = setpoint - points[points.length - 1].y;
  return { points, overshootPct, steadyStateError, settlingTime };
}

export function PidControlModel() {
  const [kp, setKp] = useState(3.2);
  const [ki, setKi] = useState(0.9);
  const [kd, setKd] = useState(1.4);

  const sim = useMemo(() => simulatePid(kp, ki, kd), [kp, ki, kd]);

  const w = 440;
  const h = 210;
  const padL = 40;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const yMin = -0.1;
  const yMax = 1.8;

  const toX = (t: number) => padL + (t / 12) * plotW;
  const toY = (val: number) => padT + ((yMax - val) / (yMax - yMin)) * plotH;

  const curvePath = useMemo(
    () => sim.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.t).toFixed(2)} ${toY(pt.y).toFixed(2)}`).join(' '),
    [sim.points]
  );

  const applyPreset = (p: number, i: number, d: number) => {
    setKp(p);
    setKi(i);
    setKd(d);
  };

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Closed-Loop Feedback · Ch. 08</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            PID Step-Response Simulator
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset(2.0, 0.0, 0.0)}
            className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] hover:border-[#4A4A4A] cursor-pointer"
          >
            P-only
          </button>
          <button
            type="button"
            onClick={() => applyPreset(6.0, 1.8, 0.2)}
            className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] hover:border-[#4A4A4A] cursor-pointer"
          >
            Underdamped
          </button>
          <button
            type="button"
            onClick={() => applyPreset(3.2, 0.9, 1.4)}
            className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] hover:border-[#4A4A4A] cursor-pointer"
          >
            Tuned PID
          </button>
        </div>
      </div>

      <MathBlock
        tex={`u(t) = ${kp.toFixed(1)}\\,e(t) + ${ki.toFixed(1)}\\int_0^t e(\\tau)\\,d\\tau + ${kd.toFixed(1)}\\,\\frac{de}{dt}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="PID controller step response curve">
            {/* Tolerance band ±5% */}
            <rect
              x={padL}
              y={toY(1.05)}
              width={plotW}
              height={toY(0.95) - toY(1.05)}
              fill="#191919"
            />
            {[0, 0.5, 1.0, 1.5].map((tick) => (
              <g key={`y-${tick}`}>
                <line x1={padL} y1={toY(tick)} x2={w - padR} y2={toY(tick)} stroke={tick === 1 ? '#5A5A5A' : '#161616'} strokeDasharray={tick === 1 ? '4 3' : undefined} strokeWidth="1" />
                <text x={padL - 8} y={toY(tick) + 3.5} textAnchor="end" fontSize="9.5" fill="#7A7A7A">
                  {tick.toFixed(1)}
                </text>
              </g>
            ))}
            {[0, 3, 6, 9, 12].map((t) => (
              <text key={`x-${t}`} x={toX(t)} y={h - padB + 15} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">
                {t}s
              </text>
            ))}

            <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#383838" strokeWidth="1" />
            <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#383838" strokeWidth="1" />

            <path d={curvePath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <text x={w - padR} y={toY(1) - 6} textAnchor="end" fontSize="9" fill="#8A8A8A">
              Setpoint r = 1.0 (±5% band)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Proportional Gain Kp</span><span className="text-[#EFEFEF]">{kp.toFixed(1)}</span></div>
            <input type="range" min={0} max={8} step={0.1} value={kp} onChange={(e) => setKp(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Integral Gain Ki</span><span className="text-[#EFEFEF]">{ki.toFixed(1)}</span></div>
            <input type="range" min={0} max={4} step={0.1} value={ki} onChange={(e) => setKi(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Derivative Gain Kd</span><span className="text-[#EFEFEF]">{kd.toFixed(1)}</span></div>
            <input type="range" min={0} max={4} step={0.1} value={kd} onChange={(e) => setKd(Number(e.target.value))} className="mono-slider" />
          </label>

          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[#1E1E1E] text-xs font-sans tabular-nums">
            <div>
              <div className="text-[#7A7A7A]">Overshoot</div>
              <div className="text-[#EFEFEF] text-base font-medium">{sim.overshootPct.toFixed(1)}%</div>
            </div>
            <div>
              <div className="text-[#7A7A7A]">Settle ±5%</div>
              <div className="text-[#B5B5B5] text-base font-medium">
                {sim.settlingTime === null ? '—' : `${sim.settlingTime.toFixed(1)}s`}
              </div>
            </div>
            <div>
              <div className="text-[#7A7A7A]">Final Err</div>
              <div className="text-[#858585] text-base font-medium">{sim.steadyStateError.toFixed(3)}</div>
            </div>
          </div>

          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Pure proportional gain leaves steady-state droop against restoring loads. Adding integral action removes offset while derivative damping curbs overshoot.
          </p>
        </div>
      </div>
    </div>
  );
}
